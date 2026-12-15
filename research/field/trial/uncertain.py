"""Probe the local model with a short deadline and block automatic retries."""
from pathlib import Path
from models import REVIEW, INBOX, BASE, dump, digest
import json, sqlite3, time, http.client, sys
def main(folder):
    path=folder/'baseline.json'
    draft=json.loads(path.read_text())['output']
    prompt=REVIEW+INBOX+'\n草稿\n'+draft
    model='qwen3:4b'
    key=digest('U01|review|'+model+'|'+prompt)
    store=folder/'uncertain.sqlite'
    log=folder/'uncertain.json'
    if store.exists():
        raise SystemExit('Use another trial folder. An existing request may have completed.')
    events=[]
    calls=0
    def attempt():
        nonlocal calls
        with sqlite3.connect(store) as db:
            db.execute('CREATE TABLE IF NOT EXISTS queue (k TEXT PRIMARY KEY, state TEXT)')
            if not db.execute('INSERT OR IGNORE INTO queue VALUES (?,?)',(key,'sent_or_sending')).rowcount:
                row=db.execute('SELECT state FROM queue WHERE k=?',(key,)).fetchone()
                events.append({'event':'blocked','because':row[0]})
                return
        body=json.dumps(dict(model=model,prompt=prompt,stream=False,think=False,options={'num_predict':32})).encode()
        conn=http.client.HTTPConnection('127.0.0.1',11434,timeout=5)
        conn.connect()
        started=time.perf_counter()
        try:
            conn.request('POST','/api/generate',body=body,headers={'Content-Type':'application/json'})
            calls+=1
            events.append({'event':'request_sent'})
            conn.sock.settimeout(.001)
            resp=conn.getresponse()
            resp.read()
            state='responded'
        except TimeoutError:
            state='unknown'
        finally:
            conn.close()
        events.append({'event':state,'seconds':round(time.perf_counter()-started,6)})
        with sqlite3.connect(store) as db:
            db.execute('UPDATE queue SET state=? WHERE k=?',(state,key))
    attempt()
    attempt()
    unchanged=digest(json.loads(path.read_text())['output'])==digest(draft)
    dump(log,dict(model=model,read_deadline_ms=1,request_key=key,draft_sha=digest(draft),events=events,calls=calls,draft_unchanged=unchanged))
    assert events[-1].get('because')=='unknown' and calls==1 and unchanged
    print(log.read_text())
if __name__=='__main__':
    main(BASE/sys.argv[1])
