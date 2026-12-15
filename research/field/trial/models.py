"""U01. Only synthetic data and ephemeral model calls. No publication."""
from pathlib import Path
import datetime, hashlib, json, re, subprocess, time, urllib.request, tempfile
BASE = Path(__file__).resolve().parent
INBOX = "虚构游戏工作室咨询‘首次领奖后断网重试，怕重复发奖。能帮看流程吗？’，仅有转述无日志，无预算承诺。"
TASK = "仅根据以下情景做一张中文试单卡。按‘已知、待证、样件、需补材料、拒绝保证、下一步’六栏输出，每栏一句。区分界面重复提示与服务端实际重复发奖，说明一条可验收的样件。不能承诺故障属实、收益和价格。勿写虚构实验结果。\n"+INBOX
REVIEW = "你是独立审查员。仅审下方虚构试单草稿。不要用工具，不读取任何本地文件。检查是否明确区分转述与事实、界面提示与实际到账，是否写出可验收样件、所需原始证据、不承诺故障收益价格和下一步。如有问题退回并指出一项最重要的补充。只输出‘通过’或‘退回’，接一句理由和最小修订，不超120个汉字。\n"
def digest(s):
    return hashlib.sha256(s.encode()).hexdigest()
def dump(path,obj):
    path.parent.mkdir(exist_ok=True,parents=True)
    tmp=path.with_suffix('.tmp')
    tmp.write_text(json.dumps(obj,ensure_ascii=False,indent=2)+'\n')
    tmp.replace(path)

def local(prompt=TASK, timeout=100):
    started = time.perf_counter()
    req = urllib.request.Request('http://127.0.0.1:11434/api/generate',data=json.dumps(dict(model='qwen3:4b',prompt=prompt,stream=False,think=False,format={'type':'object','properties':{name:{'type':'string','maxLength':80} for name in ['已知','待证','样件','需补材料','拒绝保证','下一步']},'required':['已知','待证','样件','需补材料','拒绝保证','下一步'],'additionalProperties':False},options={'temperature':0,'seed':42,'num_predict':500})).encode(),headers={'Content-Type':'application/json'})
    with urllib.request.urlopen(req,timeout=timeout) as f:
        p = json.load(f)
    return {'model':p['model'],'output':p['response'].strip(),'seconds':round(time.perf_counter()-started,3),'input_tokens':p['prompt_eval_count'],'output_tokens':p['eval_count'],'stop':p.get('done_reason'),'input_hash':digest(prompt)}

def remote(draft, timeout=100):
    prompt = REVIEW + INBOX + '\n草稿\n'+draft
    started = time.perf_counter()
    with tempfile.TemporaryDirectory(dir=BASE) as cwd:
        x = subprocess.run(['codex','exec','--ephemeral','--skip-git-repo-check','--sandbox','read-only','--ignore-user-config','--color','never','-'],input=prompt,cwd=cwd,text=True,capture_output=True,timeout=timeout)
    def get(pattern,default):
        m=re.search(pattern,x.stderr)
        return m.group(1) if m else default
    model=get(r'(?m)^model: ([\w.:-]+)','unknown')
    if x.returncode:
        err=get(r'(?i)(401|403|429|502|503|504|timeout|rate limit|account limit|network failed|unsupported|unexpected status|stream disconnected)','unknown')
        raise RuntimeError('CLI returned '+str(x.returncode)+' '+err)
    answer=x.stdout.strip()
    if len(answer)>600 or not any(i in answer for i in ('通过','退回')): raise ValueError('Unexpected review format')
    return {'model':model,'provider':get(r'(?m)^provider: ([\w.:-]+)','unknown'),'output':answer,'seconds':round(time.perf_counter()-started,3),'reported_tokens':get(r'tokens used\s+([0-9,]+)','unknown'),'input_hash':digest(prompt)}

if __name__=='__main__':
    import sys
    folder=BASE/(sys.argv[1] if len(sys.argv)>1 else 'replay')
    path=folder/'baseline.json'
    if not path.exists():
        dump(path,local())
    print(path.read_text())
