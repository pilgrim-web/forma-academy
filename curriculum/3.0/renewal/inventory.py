"""Preserve existing placements and make review decisions reproducible."""
from pathlib import Path
from collections import Counter
import json,csv
here=Path(__file__).resolve().parent
base=here.parent
questions=json.loads((base/'audit/questions.json').read_text())['rows']
q={(a[0],a[2]):a for a in questions}
groups={'수학':'math','물리':'physics','돈과 경제':'economy','생물학':'biology','음악':'music','철학':'philosophy','소통의 기술':'communication'}
rows=[]
for line in (base/'inventory.md').read_text().splitlines():
 if line.startswith('## '): subject=line[3:]
 if not line.startswith('|') or line.count('|')!=8: continue
 uid,topic,track,g,std,act,task=line.strip('|').split('|')
 if act in ['처리','---']:continue
 item=q[subject,uid]
 assert item[1]==g and item[3]==topic,(item[:4],g,topic)
 anchor={'math':'lesson-'+uid,'physics':'lesson-'+uid,'economy':'week-'+uid[:-1]+('-reader' if uid.endswith('A') else '-practice')}.get(groups[subject],'unit-'+uid)
 rows.append([subject,g,uid,topic,groups[subject]+'.html#'+anchor,std,act,task,item[5]])
assert len(rows)==len(q)==662
counts=Counter((row[0],row[3]) for row in rows)
with (here/'inventory.csv').open('w',encoding='utf-8-sig',newline='') as out:
 w=csv.writer(out,lineterminator='\n')
 w.writerow(['과목','권장학년','ID','주제','기존 주소','기준 후보','기존 분류','추가할 수행','기존 대표 발문','처리 제안','동일 과목 동명 수'])
 for r in rows:
  repeats=counts[r[0],r[3]]
  action='수정 · 학년 연결 재검토' if r[6] in ['타 학년 연계','이동·보강'] else '유지 · 독립 전이 추가' if r[6] in ['유지·보강','사료·개념','선택 심화'] else '수정 · 수행 보강'
  w.writerow(r+[action,repeats])
print('rows',len(rows),'repeated titles',sum(v>1 for v in counts.values()))
