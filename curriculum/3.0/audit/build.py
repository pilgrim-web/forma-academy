"""Run from repository root: python3 -B curriculum/3.0/audit/build.py"""
from pathlib import Path
import json,subprocess,re,math,collections
from fractions import Fraction
out=Path(__file__).resolve().parent
a=json.loads(subprocess.check_output(['node',str(out/'probe.cjs')]))
mapping=json.loads((out.parent/'mapping.json').read_text())
def data(name):return json.JSONDecoder().raw_decode(Path(name+'.js').read_text().split('=',1)[1].strip())[0]
def ko(s):return s.split('|')[1]
courses={k:data(k) for k in ['biology','philosophy','communication','music']}
eco=data('economy-data')
assert len(a['math'])==156 and len(a['physics'])==38 and len(eco)==len(a['eco'])==18
def check(n,q):
 s=q.split('<')[0].replace('−','-')
 v=list(map(int,re.findall(r'-?\d+',s)))
 if n==2:return Fraction(v[3]-v[1],v[2]-v[0])
 if n in [53,54,124,137]:
  x,y=s.replace(' ','').split('=')
  if "□" in x:return (Fraction(y)-sum(Fraction(z) for z in x.split("+") if "□" not in z))*int(next(z for z in x.split("+") if "□" in z).split("/")[1])
  return sum(Fraction(z) for z in x.split('+'))*int(y.split('/')[-1])
 if n in [108,142]:return math.prod(v)
 if n==109:return Fraction(*v)
 if n==84:return s.count('●')
 if n==90:return 10-v[0]
 if n==85:return sum(v)
tests=collections.Counter();errors=[]
for n,levels in enumerate(a['math']):
 for level in levels:
  for q,answer,work,*other in level:
   assert q and work and math.isfinite(answer)
   r=check(n,q)
   if r!=None:
    tests[n]+=1
    if abs(float(r)-answer)>1e-8:errors.append([n,q,answer,str(r)])
print(tests,errors[:4])
ph={meta[1]:(ls,svg) for meta,ls,svg in a['physics']}
for ls,svg in ph.values():
 assert svg>0
 for q in ls:
  assert q['question'] and (q['correct'] in q['choices'] and len(set(q['choices']))==2 if 'choices' in q else math.isfinite(q['answer']) and q['work'])
for j,e in enumerate(eco):
 assert 0<=e['quiz']['answer']<len(e['quiz']['choices'])==len(a['eco'][j]['choices']) and e['write'] and e['rubric']
rows=[]
for x in mapping['items']:
 k=x['url'].split('.')[0];i=x['id'];n=int(i) if i.isdigit() else 0
 if k=='math':
  q,ans,w,*_=a['math'][n][0][0];q=re.sub('<[^>]+>',' ',q);ans=str(ans)+' · '+w
  note='20개 수치 대조' if n in tests else '20개 형식 검사'
  if any(y[0]==n for y in errors):note='불일치 재검토'
 elif k=='physics':
  ls,svg=ph[i];y=ls[0];q=ko(y['question'])+' '+y.get('givens','');ans=ko(y['correct']) if 'correct' in y else str(y['answer'])+' '+y['unit']
  note=str(len(ls))+'개 예제 형식 · 모형 생성'
 elif k=='economy':
  j=int(i[:-1])-1;y=a['eco'][j];z=eco[j];q=y['quiz' if i.endswith('A') else 'write'].split('|')[0];ans=y['choices'][z['quiz']['answer']].split('|')[0] if i.endswith('A') else z['rubric'];note='주별 공통 평가 · A/B는 표시용 구분'
 else:
  d=courses[k];g=(n-1)//12;t=d['themes'][(n-1)%12]
  q=' / '.join(d['lessons']['ko'][3:]) if n==d['original'] else ko(d['tasks'][g])
  ans=x['required_evidence'];note='공통 발문 원고 · 판정 기준은 제안'
  if k=='biology':q=ko(t['depth'][2])+' / '+q;ans=ko(t['depth'][3]);note='첫 선택형의 지정 답 · 서술 별도'
  if k=='philosophy' and g>=3:q=ko(t['seminar'][g//3-1][2+g%3])+' / '+q
  if k=='philosophy' and g<3 and n!=13:q=ko(t['elementary'][g]);note='초등 핵심 발문 · 판정 기준은 제안'
 rows.append([x['subject'],x['grade'],i,x['title'],x['target'],q,ans,note])
assert len(rows)==len(set((r[0],r[2]) for r in rows))==662
(out/'questions.json').write_text(json.dumps({'fields':['과목','권장학년','ID','기존 주제','연결 후보','대표 문항 또는 발문 원고','현행 답 또는 제안 기준','범위'],'rows':rows,'math_mismatches':errors},ensure_ascii=False,indent=1))
print(len(rows),sum(len(x[0]) for x in ph.values()),sum(tests.values()),len(errors))
html=(out/'template.html').read_text().replace('DATASET',json.dumps(rows,ensure_ascii=False).replace('<',r'\u003c'))
(out/'review.html').write_text(html)
subprocess.run(['node','--check'],input=html.split('<script>')[1].split('</script>')[0],text=True,check=True)
