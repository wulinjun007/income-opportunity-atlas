"""Read-only verification of published run logs, with no model calls."""
from pathlib import Path
from models import digest, TASK, REVIEW, INBOX
import sys,json
root=Path(__file__).resolve().parent/(sys.argv[1] if len(sys.argv)>1 else 'results')
def read(f):
    return json.loads((root/f).read_text())
def check(ok,why):
    if not ok:
        raise ValueError(why)
base=read('baseline.json')
check(base['input_hash']==digest(TASK),'baseline input')
for engine in ('langgraph','crewai','haystack'):
    p=Path(engine)
    d,r,h,e=[read(p/f'{name}.json') for name in ('draft','review','returned','events')]
    check(d['input_hash']==base['input_hash'],engine+' input')
    check(set(json.loads(d['output']))=={'已知','待证','样件','需补材料','拒绝保证','下一步'},engine+' fields')
    check(digest(REVIEW+INBOX+'\n草稿\n'+d['output'])==r['input_hash'],engine+' handoff')
    check(h['draft_sha']==digest(d['output']) and h['review_sha']==digest(r['output']),engine+' hashes')
    actions=[v['event'] for v in e]
    expected=['local_called','draft_saved','timeout_observed','remote_called','review_saved','return_saved','end']
    check([v for v in actions if v in expected]==expected,engine+' order and de-duplication')
    check(e[-1]['returns']==e[-1]['local_calls']==e[-1]['remote_calls']==1,engine+' count')
    print(engine,'OK',e[-1]['t'],'s',d['model'],r['model'],'same draft as baseline',d['output']==base['output'])
u=read('uncertain.json')
check(u['draft_sha']==digest(base['output']) and u['draft_unchanged'] and u['calls']==1 and u['events'][-1]=={'event':'blocked','because':'unknown'},'uncertain request')
print('Unknown outcome: retry blocked. This validates log consistency, not server execution.')
