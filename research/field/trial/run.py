"""Run the synthetic U01 sample on three real orchestration libraries."""
import os, sys, json, time, threading, socket, urllib.request
from pathlib import Path
from http.server import BaseHTTPRequestHandler, HTTPServer
from typing import TypedDict
from models import BASE, TASK, INBOX, local, remote, dump, digest

os.environ.update(OTEL_SDK_DISABLED='true', CREWAI_DISABLE_TELEMETRY='true', HAYSTACK_TELEMETRY_ENABLED='false', LANGSMITH_TRACING='false', LANGCHAIN_TRACING_V2='false')
SENT_BACK='退回。界面弹窗次数和实际到账笔数必须分列。补上可以交给开发与测试的样件，暂不发送。'
RULE='模拟人工修订。交付一页状态图和三行核验表，分别记录首次点击、断网重试、恢复联网后的界面提示、请求标识和服务端发奖流水。请先提供脱敏录屏及同一笔领取可关联的请求、流水与前后余额。界面多次提示不能证明实际重复到账，无法关联就标记为待证。'
class Delayed(BaseHTTPRequestHandler):
    def do_GET(self):
        time.sleep(0.17)
        self.send_response(200)
        self.end_headers()
    def log_message(self,*args):
        pass
def inject_timeout():
    with HTTPServer(('127.0.0.1',0),Delayed) as s:
        thread=threading.Thread(target=s.handle_request,daemon=True)
        thread.start()
        try:
            with urllib.request.urlopen('http://127.0.0.1:%d'%s.server_port,timeout=.025) as r:
                r.read()
        except (TimeoutError, socket.timeout) as err:
            raise TimeoutError('U01 controlled endpoint delay') from err
        finally:
            thread.join(.3)
    raise AssertionError('Timeout did not occur')
class Trial:
    def __init__(self, name, folder):
        self.name=name
        self.folder=folder/name
        self.folder.mkdir(parents=True,exist_ok=False)
        os.environ['CREWAI_STORAGE_DIR']=str(self.folder/'crew-local')
        os.environ['CREWAI_TRACING_ENABLED']='false'
        self.events=[]
        self.start=time.perf_counter()
        self.drafts=0
        self.reviews=0
        self.started=False
        self.fix_count=0
    def log(self,event,**extra):
        self.events.append(dict(t=round(time.perf_counter()-self.start,3),event=event,**extra))
        dump(self.folder/'events.json',self.events)
    def draft(self,ask):
        assert ask==INBOX
        self.drafts+=1
        self.log('local_called',count=self.drafts)
        record=local()
        dump(self.folder/'draft.json',record)
        assert set(json.loads(record['output']))=={'已知','待证','样件','需补材料','拒绝保证','下一步'}
        self.log('draft_saved',sha=digest(record['output']))
        return record['output']
    def review(self,draft):
        assert draft==json.loads((self.folder/'draft.json').read_text())['output']
        if not self.started:
            self.started=True
            self.log('inject_timeout_before_remote',sha=digest(draft))
            inject_timeout()
        self.reviews+=1
        self.log('remote_called',count=self.reviews,sha=digest(draft))
        record=remote(draft)
        dump(self.folder/'review.json',record)
        self.log('review_saved',sha=digest(record['output']))
        return record['output']
    def revise(self,review,decision):
        assert decision==SENT_BACK
        assert review==json.loads((self.folder/'review.json').read_text())['output']
        self.fix_count+=1
        original=json.loads((self.folder/'draft.json').read_text())['output']
        dump(self.folder/'returned.json',{'draft_sha':digest(original),'review_sha':digest(review),'decision':decision,'appendix':RULE,'status':'待人工确认，未发出'})
        self.log('return_saved',sha=digest(original))
        return 'held'
    def finish(self):
        assert self.drafts==self.reviews==self.fix_count==1
        self.log('end',local_calls=self.drafts,remote_calls=self.reviews,returns=self.fix_count)
        print(self.name,self.events[-1])
    def assert_timeout(self,err):
        while err and not isinstance(err,TimeoutError):
            err=err.__cause__ or err.__context__
        if not err or 'U01 controlled' not in str(err):
            raise
        self.log('timeout_observed')
class State(TypedDict,total=False):
    ask:str
    draft:str
    review:str
    decision:str
    status:str

def langgraph(t):
    from langgraph.graph import StateGraph,START,END
    from langgraph.types import interrupt, Command
    from langgraph.checkpoint.sqlite import SqliteSaver
    def gate(s):
        decision=interrupt('通过或退回')
        return {'status':t.revise(s['review'],decision)}
    def assemble(store):
        g=StateGraph(State)
        g.add_node('write',lambda s:{'draft':t.draft(s['ask'])})
        g.add_node('check',lambda s:{'review':t.review(s['draft'])})
        g.add_node('gate',gate)
        g.add_edge(START,'write')
        g.add_edge('write','check')
        g.add_edge('check','gate')
        g.add_edge('gate',END)
        return g.compile(checkpointer=store)
    cfg={'configurable':{'thread_id':'U01'}}
    store_path=str(t.folder/'state.sqlite')
    with SqliteSaver.from_conn_string(store_path) as store:
        g=assemble(store)
        try:
            g.invoke({'ask':INBOX},cfg)
        except TimeoutError as e:
            t.assert_timeout(e)
    with SqliteSaver.from_conn_string(store_path) as store:
        g=assemble(store)
        snapshot=g.get_state(cfg)
        assert snapshot.next==('check',) and snapshot.values.get('draft')
        t.log('sqlite_reopen',next=snapshot.next)
        result=g.invoke(None,cfg)
        assert result.get('__interrupt__')
        t.log('gate_interrupt',next=g.get_state(cfg).next)
    with SqliteSaver.from_conn_string(store_path) as store:
        g=assemble(store)
        result=g.invoke(Command(resume=SENT_BACK),cfg)
        assert result['status']=='held'
    t.finish()

def haystack(t):
    from haystack import Pipeline, component
    from haystack.core.errors import PipelineRuntimeError, BreakpointException
    from haystack.dataclasses.breakpoints import Breakpoint, PipelineSnapshot
    @component
    class Write:
        @component.output_types(draft=str)
        def run(self,ask:str):
            return {'draft':t.draft(ask)}
    @component
    class Check:
        @component.output_types(review=str)
        def run(self,draft:str):
            return {'review':t.review(draft)}
    @component
    class Gate:
        @component.output_types(status=str)
        def run(self,review:str):
            return {'status':t.revise(review,SENT_BACK)}
    def graph():
        p=Pipeline()
        p.add_component('write',Write())
        p.add_component('check',Check())
        p.add_component('gate',Gate())
        p.connect('write.draft','check.draft')
        p.connect('check.review','gate.review')
        return p
    def save(s):
        path=t.folder/('snapshot-'+s.break_point.component_name+'.json')
        dump(path,s.to_dict())
        return str(path)
    def restore(stage):
        s=PipelineSnapshot.from_dict(json.loads((t.folder/('snapshot-'+stage+'.json')).read_text()))
        assert s.break_point.component_name==stage
        t.log('snapshot_reloaded',next=stage)
        return s
    try:
        graph().run({'write':{'ask':INBOX}},snapshot_callback=save)
    except PipelineRuntimeError as e:
        t.assert_timeout(e)
    try:
        graph().run({},pipeline_snapshot=restore('check'),break_point=Breakpoint(component_name='gate'),snapshot_callback=save)
    except BreakpointException:
        t.log('gate_breakpoint')
    result=graph().run({},pipeline_snapshot=restore('gate'),snapshot_callback=save)
    assert result['gate']['status']=='held'
    t.finish()

def crewai(t):
    from crewai.flow.flow import Flow, start, listen
    from crewai.flow.persistence.sqlite import SQLiteFlowPersistence
    store=SQLiteFlowPersistence(str(t.folder/'state.sqlite'))
    class Approval(Flow):
        @start()
        def write(self):
            if not self.state.get('draft'):
                self.state['draft']=t.draft(self.state['ask'])
                store.save_state(self.state['id'],'write',self.state)
            else:
                t.log('sqlite_skip_write')
            return self.state['draft']
        @listen(write)
        def check(self,draft):
            if not self.state.get('review'):
                self.state['review']=t.review(draft)
                store.save_state(self.state['id'],'check',self.state)
            else:
                t.log('sqlite_skip_check')
            return self.state['review']
        @listen(check)
        def gate(self,review):
            if not self.state.get('decision'):
                return 'awaiting'
            self.state['status']=t.revise(review,self.state['decision'])
            store.save_state(self.state['id'],'gate',self.state)
            return self.state['status']
    init=Approval(persistence=store,tracing=False)
    try:
        init.kickoff(inputs={'ask':INBOX})
    except Exception as e:
        t.assert_timeout(e)
    sid=init.state['id']
    assert store.load_state(sid).get('draft')
    t.log('restore',next='check')
    result=Approval(persistence=store,tracing=False).kickoff(inputs={'id':sid})
    assert result=='awaiting' and store.load_state(sid).get('review')
    t.log('gate_waiting')
    final=Approval(persistence=store,tracing=False).kickoff(inputs={'id':sid,'decision':SENT_BACK})
    assert final=='held' and store.load_state(sid).get('status')=='held'
    t.finish()

if __name__=='__main__':
    import argparse
    parser=argparse.ArgumentParser(description=__doc__)
    runners={'langgraph':langgraph, 'haystack':haystack, 'crewai':crewai}
    parser.add_argument('engine',choices=runners)
    parser.add_argument('directory',type=Path,help='New run folder such as replay')
    args=parser.parse_args()
    runners[args.engine](Trial(args.engine, BASE/args.directory))
