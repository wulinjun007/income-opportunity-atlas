"""叙光的本地样题客户端。Python 3.10+。不读取个人素材。"""
import argparse
import hashlib
import json
import os
from pathlib import Path
import sqlite3
import time
import urllib.request
from urllib.parse import urlsplit

STORY = "闭馆前，林澈捡到一把缀着蓝线的黄铜钥匙。失物柜第三格已经锁上。隔着玻璃，里面的纸条写着她明天才会说的话。"
TASK = STORY + "\n只用上述剧情，写恰好四镜中文分镜，每镜五秒，分别是闭馆前的林澈、捡到蓝线黄铜钥匙、第三格已锁、隔玻璃看到写着明天才会说的话的纸条。写景别和具体动作。禁止开锁、写出纸条的具体内容或新增结局。"
FIELDS = ["镜一", "镜二", "镜三", "镜四"]
def schema(keys):
    return {"type":"object","properties":{k: {"type":"string"} for k in keys},
            "required":keys,"additionalProperties":False}
def dump(x):
    if isinstance(x,dict) and set(x)==set(FIELDS):
        x={k:x[k] for k in FIELDS}
    return json.dumps(x,ensure_ascii=False)
def digest(x):
    return hashlib.sha256(dump(x).encode()).hexdigest()

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,*a,**kw):
        return None

class Studio:
    def __init__(self,folder,model="qwen3:4b",remote=False,timeout=120):
        self.dir = Path(folder)
        self.dir.mkdir(mode=0o700,parents=True,exist_ok=True)
        self.db = sqlite3.connect(self.dir/"jobs.sqlite",timeout=15)
        self.db.execute("CREATE TABLE IF NOT EXISTS jobs(id TEXT PRIMARY KEY, step TEXT, receipt TEXT)")
        self.model,self.remote,self.timeout=model,remote,timeout

    def log(self,**event):
        with (self.dir/"events.jsonl").open("a",encoding="utf8") as f:
            print(dump({"ts":time.time(),**event}),file=f)
        print(event["step"],event["event"],event.get("seconds",""),event["id"][:12])

    def run(self,step,system,prompt,keys,*,external=False):
        remote = external and self.remote
        endpoint = "http://127.0.0.1:11434/api/chat"
        model = self.model
        headers = {"Content-Type":"application/json"}
        if remote:
            endpoint=os.environ["STUDIO_URL"]
            parts=urlsplit(endpoint)
            if parts.scheme!="https" or not parts.hostname or parts.username or parts.password or parts.query or parts.fragment:
                raise ValueError("需要 HTTPS chat/completions 完整地址，不接受网址内嵌凭证")
            headers["Authorization"]="Bearer "+os.environ["STUDIO_KEY"]
            model=os.environ["STUDIO_MODEL"]
        msg = [{"role":"system","content":system+" 只输出 JSON 对象，所有值为简短中文字符串。字段为 "+",".join(keys)},
               {"role":"user","content":prompt}]
        req={"model":model,"messages":msg,"stream":False}
        if remote:
            req.update(response_format={"type":"json_object"},temperature=0,max_tokens=600)
        else:
            req.update(format=schema(keys),think=False,options={"seed":42,"temperature":0,"num_predict":600})
        key=digest([step,endpoint,req])
        base=dict(id=key,step=step,model=model,route="remote" if remote else "local")
        with self.db:
            new=self.db.execute("INSERT OR IGNORE INTO jobs VALUES(?,?,NULL)",(key,step)).rowcount
            receipt=self.db.execute("SELECT receipt FROM jobs WHERE id=?",(key,)).fetchone()[0]
        if not new:
            self.log(**base,event="reuse" if receipt else "blocked")
            if not receipt:
                raise RuntimeError("状态未明，停止重复请求。请用回执核对后再执行 reconcile。")
            return json.loads(receipt)["output"]
        self.log(**base,event="start")
        start=time.perf_counter()
        try:
            request=urllib.request.Request(endpoint,dump(req).encode(),headers)
            with urllib.request.build_opener(urllib.request.ProxyHandler({}),NoRedirect).open(request,timeout=self.timeout) as r:
                data=json.load(r)
            content=data["choices"][0]["message"]["content"] if remote else data["message"]["content"]
            usage=data.get("usage") if remote else [data.get("prompt_eval_count"),data.get("eval_count")]
            seconds=round(time.perf_counter()-start,3)
            (self.dir/(key+".txt")).write_text(content,encoding="utf8")
            raw=json.loads(content)
            out={k:raw[k] for k in keys} if isinstance(raw,dict) and set(raw)==set(keys) else raw
            if set(out)!=set(keys) or not all(isinstance(v,str) and v.strip() for v in out.values()):
                raise ValueError("分镜结构检查未通过")
            record=dict(**base,seconds=seconds,usage=usage,output=out,sha256=digest(out))
            with self.db:
                self.db.execute("UPDATE jobs SET receipt=? WHERE id=?",(dump(record),key))
            self.log(**record,event="complete")
            return out
        except Exception as e:
            self.log(**base,event="uncertain",reason=type(e).__name__,seconds=round(time.perf_counter()-start,3))
            raise

    def run_pair(self):
        board=self.run("writer","分镜编写员。生成动作连续的镜头。",TASK,FIELDS)
        review=self.run("reviewer","审稿人。只对照原文检查四镜，引用违反原文的地方，不确定时标记待核。禁止改写。",
                        STORY+"\n"+dump(board),["结论","证据","最小修改"],external=True)
        return {"原文":STORY,"初稿":board,"审查":review,"状态":"等待人工确认"}

def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument("action",choices=["baseline","pair","return4","status","reconcile"])
    ap.add_argument("--dir",default="trial-records")
    ap.add_argument("--model",default="qwen3:4b")
    ap.add_argument("--remote-review",action="store_true",help="发送原创固定样题及生成初稿给显式设定的远程服务，可能计费")
    ap.add_argument("--confirmed-no-job",metavar="FULL_ID",help="只用于已向服务方确认未受理、未扣费的请求")
    args=ap.parse_args()
    c=Studio(args.dir,args.model,args.remote_review)
    if args.action=="status":
        print(*c.db.execute("SELECT id,step,receipt IS NOT NULL FROM jobs"),sep="\n")
        return
    if args.action=="reconcile":
        if not args.confirmed_no_job: ap.error("请先核实供应方确实没有受理该请求")
        with c.db:
            n=c.db.execute("DELETE FROM jobs WHERE id=? AND receipt IS NULL",(args.confirmed_no_job,)).rowcount
        if n:c.log(step="reconcile",id=args.confirmed_no_job,event="confirmed-no-job")
        print("解除挂起数",n)
        return
    if args.action=="baseline":
        result=c.run("baseline","你是分镜师。",TASK,FIELDS)
    else:
        result=c.run_pair()
        if args.action=="return4":
            result["修订"]=c.run("writer-fix","只改第四镜，保留悬念，隔着玻璃，纸条不出现具体台词。",
                STORY+"\n旧版："+dump(result["初稿"]),["镜四"])
    print(json.dumps(result,ensure_ascii=False,indent=2))
    (c.dir/(args.action+"-"+digest(result)[:12]+".json")).write_text(dump(result),encoding="utf8")
if __name__=="__main__":
    main()
