"""Compile local Korean manuscripts, plus a reproducible teaching-time estimate."""
from pathlib import Path
import json

here = Path(__file__).resolve().parent
root = here.parents[2]
routes = json.loads((root/'curriculum-data.js').read_text().split(' = ',1)[1].strip()[:-1])

def rows(name, columns):
    parsed = {}
    for line in (here/(name+'.txt')).read_text().splitlines():
        key, *parts = line.split('|')
        if len(parts)!=columns or key in parsed or not all(p.strip() for p in parts):
            raise ValueError((name,key))
        parsed[key] = parts
    return parsed

def timing(subject, grade, item):
    # Guided reading, activity, independent explanation, optional home review.
    if subject=='economy' and grade==12:
        return (20,20,20,10) if item.endswith('A') else (8,42,10,10)
    if grade<=2: return (5,10,5,0)
    if grade<=5: return (8,12,10,5)
    if subject=='math':
        return (10,12,13,10) if grade<9 else (12,15,18,15)
    if subject=='physics':
        return (10,20,10,5) if grade<9 else (12,23,15,10)
    if subject=='biology':
        return (10,15,10,5) if grade<9 else (12,18,15,10)
    return (10,15,10,5)

bridges = rows('continuity',3)
report=['# 3.0 한국어 학년별 시수와 연결 검토','',
'수학·물리·생물은 학년마다 개념과 탐구 각 1블록을 추가했다. 블록에는 설명 읽기, 직접 수행, 근거 기록과 자기점검이 포함된다. 여러 날 관찰하는 경우 실제 관찰 시간만 센다. 아래는 원고와 활동을 기준으로 편성한 **계획 분**이다. 수업 관찰이나 성취도 측정값이 아니다. K는 유치 입문, 9·10학년 물리는 선택, 12학년 과학·수학은 심화 주제다. 한 학년 전체나 공식 이수 시수 충족을 뜻하지 않는다.','',
'기존 단원 한 개를 수업 블록 하나로 세며, 본문과 연결한 적용 문제를 다시 별도 차시로 더하지 않는다. 기존 단원이 없는 신규 입문·연결 수업은 묶음당 한 블록으로 산정했다. 일반 블록은 K~2 20분, 3~5학년 30분이다. 6~8학년은 자료 해석·풀이 35분 또는 물리 탐구 40분, 고등은 45분 또는 물리 탐구 50분을 둔다. 실제 장기 관찰의 대기 시간은 제외한다.','',
'퀴즈는 독립 설명 시간 안에 포함한다. 중간·기말은 각각 K~2 10분, 3~5학년 15분, 중등 25분, 고등 35분을 추가했다. 고등 경제는 기존 A 60분과 B 60분 계획에 맞춰 9·18주 B의 자료 분석과 이해 확인을 중간·기말로 대체한다. 해당 평가 28분씩은 B 활동 18분과 설명 10분에 포함한다. 과제는 선택 복습이며 합계에서 제외한다.','',
'**깊이 검토 기준**　선수 활동을 스스로 할 수 있는지, 개념의 원인을 사례로 설명하는지, 자료가 달라져도 독립적으로 적용하는지, 결론의 범위를 말하는지 확인한다. 아래의 부족한 부분은 원고와 과제의 대응을 검토한 편집 판단이다. 새 학년 첫 활동이 어렵다면 앞 과정의 도착 과제부터 다시 해 본다. 같은 주제의 반복은 그림·계산·모형·논증 중 요구하는 수행이 실제로 달라지는지 검토한다.','']
matrix=['# 단원별 수업 편성표','','시간은 분 단위이며 중간·기말 별도 시간은 [학년별 표](README.md)를 참고한다. 각 수업 뒤의 질문은 새 상황에서 스스로 적용할 과제다. 연결 수업은 앞서 만든 학년별 과정 안에서 진행한다.','']
for subject,data in routes.items():
    text=rows(subject,2)
    lessons={}
    label=data['label']
    report += ['## '+label,'','|학년|블록|읽기|활동|독립 설명|추가 평가|수업 합계|선택 과제|','|---|---:|---:|---:|---:|---:|---:|---:|']
    depth=[]
    for grade,course in sorted(data['courses'].items(),key=lambda pair:int(pair[0].replace('K','0'))):
        number=int(grade.replace('K','0'))
        ready,exit_task,gap=bridges.pop(subject+' '+grade)
        summary=[]
        sequence=[]
        matrix+=['## '+label+' '+grade+' · '+course['title'],'','|ID|학습 주제|읽기·활동·설명|과제 분|독립 적용|','|---|---|---|---:|---|']
        for step in course['steps']:
            if step['kind']!='Q':
                matrix.append('|'+step['kind']+'|수행평가|학년별 표 참조|0|'+step['prompt']+'|')
                continue
            for link in step['links'] or [None]:
                if link:
                    key=link['anchor'].split('-')[1]
                    if subject=='economy':
                        key+='A' if link['anchor'].endswith('reader') else 'B'
                    body=text.pop(key)
                    title=link['topic']
                    question=link['task']
                    sequence.append(key)
                else:
                    key=step.get('phase','연결')
                    title=step.get('title') or step['lesson'].split(' · ')[0][:28]
                    question=step['prompt']
                minutes=timing(subject,number,key)
                summary.append(minutes)
                matrix.append(f'|{key}|{title}|{" · ".join(map(str,minutes[:3]))}|{minutes[3]}|{question}|')
                if link:
                    lessons[key]=dict(grade=grade,title=title,body=body,minutes=minutes,question=question,answer=link['guide'])
        for j,key in enumerate(sequence):
            lessons[key].update(ready=ready,goal=exit_task,prev=sequence[j-1] if j else None,
                                next=sequence[j+1] if j+1<len(sequence) else None)
        matrix.append('')
        read,act,explain,home=map(sum,zip(*summary))
        assess=0 if subject=='economy' and number==12 else 2*(10 if number<=2 else 15 if number<=5 else 25 if number<=8 else 35)
        total=read+act+explain+assess
        report.append(f'|{grade}|{len(summary)}|{read}|{act}|{explain}|{assess}|{total}분 ({total//60}시간 {total%60}분)|{home}|')
        extension=next((s['title'] for s in course['steps'] if s.get('phase')=='탐구'),'기존 과정')
        depth.append(f'|{grade}|{ready}|{exit_task}|{gap}|{extension}|')
    report+=['','|학년|진입 확인|다음 과정으로 가기 전 보여 줄 수행|보강 전 진단과 확인할 점|추가 단원|','|---|---|---|---|---|']+depth+['']
    assert not text,text
    assert len(set(tuple(v['body']) for v in lessons.values()))==len(lessons)
    print(subject,len(lessons))
    (root/'subjects'/subject/'textbook.js').write_text('// Generated by curriculum/3.0/textbook/build.py\nconst koreanTextbook = '+json.dumps(lessons,ensure_ascii=False,indent=1)+';\n')
assert not bridges
report+=['[단원별 수업 편성표](sequence.md) · [학년별 과정](../../../curriculum.html)','',
'재생성 순서　저장소 루트에서 `python3 curriculum/3.0/core/build.py` 다음 `python3 curriculum/3.0/textbook/build.py`를 실행한다. 과목별 원고 한 줄은 기존 ID와 두 본문 문단이며, 단원별 적용 문제 및 해설은 core의 practice 원고를 사용한다. 다른 언어의 기존 원고는 유지한다.']
(here/'README.md').write_text('\n'.join(report)+'\n')
(here/'sequence.md').write_text('\n'.join(matrix).rstrip()+'\n')
