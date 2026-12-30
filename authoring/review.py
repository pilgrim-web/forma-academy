"""Compile the course map from browser observations, never from student storage."""
from pathlib import Path
from html import escape
from collections import Counter, defaultdict
import sys,json,re,csv,shutil,zipfile
src=Path(sys.argv[1])
dest=Path(sys.argv[2])
dest.mkdir(exist_ok=True)
def clean(x):
    return re.sub(r'</?(?:br|small|p|sup|b|span|sub)[^>]*>', ' ',str(x)).strip()
def table(name,head,rows):
    with (dest/name).open('w',encoding='utf-8-sig',newline='') as f:
        w=csv.writer(f)
        w.writerow(head.split('/'))
        for row in rows:
            w.writerow([("'" if str(x).startswith(('=','+','-','@')) else '')+str(x) for x in row])
names=dict(philosophy='철학',music='음악',communication='소통의 기술',biology='생물학',math='수학',physics='물리',economy='돈과 경제')
old=[];new=[];dups=[];locales=[];groups=defaultdict(lambda:defaultdict(list))
for key,name in names.items():
    data=json.loads((src/(key+'.json')).read_text())
    if isinstance(data,list):
        assert len(data)==432
        for l,lang in enumerate(['en','ko','es','zh-Hans']):
            records=data[108*l:108*l+108]
            counts=[Counter(r[k].strip() for r in records) for k in [0,2]]
            for n,r in enumerate(records,1):
                pair=[counts[j][r[i].strip()] for j,i in enumerate([0,2])]
                dups.append([name,n,lang,*pair])
                flags=[]
                body=' '.join(r)
                if lang!='ko' and re.search('[가-힣]',body):flags.append('한글')
                if lang!='zh-Hans' and re.search('[一-鿿]',body):flags.append('한자')
                locales.append([name,n,lang,'학습 목표 3개·본문·서술 3개·도움말'+('·확인 문제 2개' if key=='biology' else ''),','.join(flags) or '누락·한글/한자 혼입 신호 없음','대기'])
                if l!=1:continue
                grade=4+(n-1)//12
                band=['4–6','7–9','10–12'][(grade-4)//3]
                group=band+'학년 / '+str(grade)+'학년'
                title,goal,scene,*qs,criteria=r
                criteria=re.sub('^확인하고 다시 해 보기','',criteria).replace('다시 쓰기','')
                act=' '.join(qs)
                href=key+'.html#unit-'+str(n)
                new.append([name,grade,f"{(n-1)%12+1:02}",n,title,goal,scene,act,criteria,href,'교과·언어 대기'])
                groups[key][group].append((f"{(n-1)%12+1:02}",title,goal,scene,act,criteria,href))
    else:
        assert len(data['rows'])==dict(math=156,physics=38,economy=36)[key]
        for index,row in enumerate(data['rows']):
            n,group,title,goal,pre,act,error,answer,apply,source=map(clean,row)
            href=key+'.html#lesson-'+n
            if key=='math':
                j=int(n)
                group=('초등' if j>=84 else '중등' if j>=48 else '고등')+' / '+group
                change='도입·힌트를 원리와 오개념에 연결' if 8<=j<84 else '기존 유지'
                if j==7:act='더 큰 근을 구하세요. '+act;apply='더 큰 근을 구하세요. '+apply
                criterion='풀이의 각 단계와 답을 비교하고 다른 수로 검산한다. '+answer
            elif key=='physics':
                change='모형별 조건·한계 대조'
                criterion=answer
            else:
                href=key+'.html#week-'+n[:-1]+('-practice' if n.endswith('B') else '')
                change='근거와 한계를 서술하는 질문 추가'
                criterion='자료의 세부 사실과 주장 사이의 관계, 불확실성을 설명한다. '+answer
                group='고등 / '+n[:-1]+'주'
            old.append([name,n,group,title,goal,pre,act,error,answer,apply,source,'4언어 5탭 열람',change,'독립 풀이·교과·번역 검토 대기',href])
            for l,lang in enumerate(['en','ko','es','zh-Hans']):
                flags=[a for a in data['issues'] if a[0]==index and a[1]==l]
                locales.append([name,n,lang,'5탭(경제는 주 단위)','undefined 5건 · 수직선 설명' if flags else 'undefined/NaN 미검출','대기'])
            groups[key][group].append((n,title,goal,pre,act+' · '+apply,criterion,href))
table('existing.csv','과목/ID/과정/제목/목표/선수 개념 또는 조건/활동/오해 또는 점검 질문/정답·해설 근거/적용/출처/언어/변경 범위/미결/주소',old)
table('lessons.csv','과목/학년/번호/ID/제목/목표/자료/활동/평가/주소/검토',new)
table('duplicates.csv','과목/단원/언어/동일 제목 건수(자기 포함)/동일 자료 건수(자기 포함)',dups)
table('languages.csv','과목/단원/언어/열람/기계 검사/원어민',locales)
print('duplicate rows',sum(max(r[-2:])>1 for r in dups),'flags',Counter(r[4] for r in locales))
page=['''<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Forma Academy · 과정표</title>
<style>body{font:17px/1.65 system-ui;color:#1b1b2d;background:#f8f7f4;max-width:860px;margin:5vw auto;padding:0 5vw;overflow-wrap:anywhere}a{color:#4d3db8}nav{display:flex;gap:1rem;flex-wrap:wrap}summary{cursor:pointer;font-weight:650;padding:1rem 0}details{border-top:1px solid #dedee6}article{background:white;padding:1rem 5%;margin:1rem 0;border-radius:12px}b{color:#4d3db8}h2{margin-top:2em}small{color:#5e6072}</style>
<small>FORMA ACADEMY　/　2.1　·　내부 검토용</small><h1>일곱 과목 과정표</h1>
<p>철학·음악·소통·생물학은 각각 4~12학년 108개 단원입니다. 신규 432개 단원을 네 언어로 열어 확인했습니다. 교과·원어민 검토 대기 432개 단원입니다.</p>
<p>기존 수학 156단원, 물리 38단원, 경제 18주 36차시도 교과 검토 대기입니다. 경제 A는 사례와 읽기, B는 적용과 평가로 구분했습니다. 과정표에 교사용 풀이와 일부 영어 원문이 있습니다.</p><nav>''']
for key,name in names.items():page.append(f'<a href="#{key}">{name}</a>')
page.append('</nav>')
for key,name in names.items():
    page.append(f'<h2 id="{key}">{name}</h2>')
    for level,items in groups[key].items():
        page.append(f'<details><summary>{escape(level)} · {len(items)}</summary>')
        for n,title,goal,scene,act,criteria,href in items:
            page.append(f'<article><h3><a href="student/{escape(href)}">#{n}　{escape(title)} ↗</a></h3>')
            for label,value in zip(['목표','내용·조건','활동','평가 기준·근거'],[goal,scene,act,criteria]):
                page.append(f'<p><b>{label}</b>　{escape(value)}</p>')
            page.append('</article>')
        page.append('</details>')
page.append('</html>')
(dest/'index.html').write_text('\n'.join(page))
for x in ('DOMPurify-LICENSE.txt','teacher/review.html'):
    shutil.copy(x,dest/x)
for file in Path('economy-materials').rglob('*'):
    if file.suffix.lower() in ('.pdf','.epub','.csv','.md'):
        target=dest/('teacher' if 'Teacher' in file.name else 'student')/file
        target.parent.mkdir(parents=True,exist_ok=True)
        shutil.copy(file,target)
shutil.copy('teacher/RESTORE.md',dest/'README.md')
for n,x in enumerate('AB',1):
    r=['attempted','revised','open']
    sample=dict(course='philosophy',version='2.1',reportId=str(n)*32,language='ko',responses=r,units=[dict(id=i,responses=r,retries=i%3,review=i%5==0) for i in range(1,109 if n==1 else 15)])
    (dest/'teacher'/(x+'.json')).write_text(json.dumps(sample))
# The seven-file bundle can link to sibling courses. A single download cannot.
for key in names:
    file=dest/'student'/(key+'.html')
    html=file.read_text()
    if '<nav class="course-switch"' not in html:
        assert '<div class="study-brand">' in html
        start=html.index('<div class="study-brand">')
        end=html.index('</a>',start)+4
        file.write_text(html[:end]+'<nav class="course-switch"></nav>'+html[end:])
files=sorted(p for p in dest.rglob('*') if p.is_file())
assert all((dest/'student'/(k+'.html')).is_file() for k in names)
assert all(not p.is_symlink() for p in files)
with zipfile.ZipFile(dest.with_suffix('.zip'),'w',zipfile.ZIP_DEFLATED) as z:
    for p in files:z.write(p,p.relative_to(dest))
with zipfile.ZipFile(dest.with_suffix('.zip')) as z:
    assert len(z.namelist())==len(files) and all(z.read(str(p.relative_to(dest)))==p.read_bytes() for p in files)
print('ZIP compared',len(files))
