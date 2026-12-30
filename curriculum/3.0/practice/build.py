"""Compile Korean follow-up activities in inventory order; no changes to publication."""
from pathlib import Path
import csv,json
here=Path(__file__).resolve().parent
root=here.parents[2]
def lines(k):
 return [l.split('|') for l in (here/(k+'.txt')).read_text().splitlines()]
adj={k:v for k,*v in lines('adjacent')}
sets={k:lines(k) for k in 'math physics economy biology music communication philosophy'.split()}
hints={r:(here/(r+'-hints.txt')).read_text().splitlines() for r in ('math','physics','economy')}
physics='push shadow sound matter balance friction machines magnet transfer gravity speed measurement force collision energy thermal waves fields circuit kinematics projectile dynamics circular work momentum optics reflection refraction ohm induction modern rotation fluid thermo photons integral gauss rc'.split()
def bio(i,g):
 measure,a,b,relation,control,test=sets['biology'][i]
 n=1 if g<2 else 3 if g<5 else 5
 base=4+(i*5+g)%6
 x=[base,base+2,base-1,base+1,base][:n]
 delta=[2+i%3,1+g%4,0 if g==3 else -1 if g>=4 else 2,3,9 if g==7 else 2][:n]
 y=[u+v for u,v in zip(x,delta)]
 scene=f'연습용 관찰 기록 · {measure}. A는 {a}, B는 {b}입니다. 같은 순서끼리 짝지어요. A = {", ".join(map(str,x))} / B = {", ".join(map(str,y))}.'
 q,why=[
 ('어느 쪽이 얼마나 큰지 점을 그려 비교해요.',f'한 점씩 짝지으면 B 쪽에 {delta[0]}개가 남아요.'),
 ('A에서 B로 얼마나 변했나요? 한 번 보고 언제나 같다고 해도 될까요?',f'{y[0]}−{x[0]}={delta[0]}만큼 늘었어요. 다른 날에는 달라질 수 있어요.'),
 ('세 쌍의 차이 B−A를 각각 구하고 가장 작은 차이를 찾아요.',f'가장 작은 차이는 {min(delta)}예요. 큰 값 하나보다 세 쌍의 방향을 함께 봐요.'),
 ('B가 매번 더 크다는 문장을 고쳐 보세요.','세 번째는 같아요. 세 쌍 중 두 쌍에서만 B가 컸어요.'),
 ('예상과 반대인 쌍을 찾아 그 값을 빼도 되는지 판단해요.','세 번째는 1만큼 작아요. 오류의 증거 없이 반대 결과를 지우면 차이를 부풀려요.'),
 ('차이의 평균을 구하고 모든 쌍을 대표하는지 설명하세요.',f'평균은 {sum(delta)}/5={sum(delta)/5:g}입니다. 세 번째 음수 차이를 가립니다.'),
 ('차이의 범위와 방향이 일치한 비율을 구해 결론을 제한하세요.',f'범위는 {max(delta)}−(−1)={max(delta)+1}입니다. 4/5에서만 B가 커요.'),
 ('마지막 쌍을 포함할 때와 제외할 때 평균 차이가 얼마나 바뀌나요?',f'{sum(delta)/5:g}에서 {sum(delta[:-1])/4:g}로 내려갑니다. 마지막 기록의 조건부터 점검한 후 두 결과를 보고합니다.'),
 ('평균 차이로 인과관계를 확정할 수 있나요? 반례와 후속 비교를 설계하세요.',f'평균은 {sum(delta)/5:g}이지만 세 번째는 반대입니다. 독립된 표본을 더 확보하고 조건을 맞춘 비교가 필요합니다.')][g]
 return scene,q,f'첫 쌍부터 같은 단위로 차이를 구해요. B−A = {y[0]}−{x[0]}입니다.',f'{why} {relation}의 관계를 보려면 다른 조건도 확인해요. 확인할 항목은 {control}입니다. {test}',f'{control} 조건을 맞춘 다음에도 차이가 없다면 처음 설명을 어떻게 바꿀까요?'
def comm(i,g):
 scene,example,extra,person=sets['communication'][g]
 q,why=[
 ('친구와 처음 온 사람에게 각각 필요한 말을 써요.',example),
 ('상대의 말을 요약하고 내가 맞게 들었는지 확인해요.',f'제가 들은 내용은 이렇습니다. “{scene}” 빠뜨린 조건이 있나요?'),
 ('아직 알 수 없는 일을 묻는 열린 질문을 만드세요.',f'{person}에게 “처음 참여하는 사람이 놓치기 쉬운 절차가 무엇인가요?”라고 묻습니다.'),
 ('확인된 사실과 별도로 확인해야 하는 정보를 구분해요.',f'안내에 적힌 내용은 전달할 수 있지만 변경이나 결정의 이유를 더 지어내면 안 돼요. 출처는 {person}입니다.'),
 ('다음 행동이 드러나게 안내 순서를 정하세요.',example+' 지금 할 일을 앞으로 옮겨도 핵심 조건은 남겨요.'),
 ('처음 보는 사람과 운영하는 사람이 각각 염려할 일을 말해요.',f'처음 온 사람은 “어디서 확인하죠?”라고, {person}은 “빠진 사람 없이 전달됐나요?”라고 물을 수 있어요. 실제 생각은 직접 확인해요.'),
 ('친구가 늦은 안내 때문에 화났어요. 탓하지 않고 답하세요.',f'준비하기 어려웠겠어. {person}에게 지금 가능한 방법을 같이 물어보자.'),
 ('한 가지 주장과 그 출처를 쓰고 확인 범위를 밝혀요.',f'{person}의 추가 안내에 따르면 “{extra}”입니다. 모두가 안내를 읽었다는 증거는 없어요.'),
 ('“안내가 별로야”를 상대가 고칠 수 있는 조언으로 바꿔요.',f'“{extra}”를 별도 줄에 적으면 처음 읽는 사람도 조건을 놓치지 않을 것 같아요.'),
 ('주인공이 소식을 듣고 행동을 바꾸는 짧은 이야기를 지어요.',f'처음 참여한 민지는 무엇을 해야 할지 몰랐어요. “{extra}”라는 답을 받고 친구에게도 확인한 내용을 전했어요.'),
 ('색이나 소리 없이도 전달되도록 문자 안내를 쓰고 읽어 주세요.',example+' 색 대신 글자로 대상을 구분하고 읽은 사람에게 다시 말해 달라고 해요.'),
 ('추가 안내가 누락된 공지를 정정하세요.',f'정정합니다. 앞서 빠진 조건입니다. {extra} 기존 안내와 함께 확인해 주세요. 문의는 {person}에게 부탁드립니다.')][i]
 return f'{person}의 안내입니다. {scene} 추가 안내입니다. {extra}',q,'원문에 밑줄을 긋고 내 추측은 괄호로 분리해요.',why,[
 '친구가 다시 말할 수 있게 한 문장으로 줄여요.','새로 온 친구가 모를 말을 바꿔요.','상대가 되물을 질문에 답해요.','두 시각이나 대상을 혼동하지 않았는지 확인해요.','잘못 이해한 친구의 답장에 다시 답해요.','아직 확인되지 않은 점을 명시해요.','문자와 방송 두 방식으로 다시 전달해요.','숫자를 인용할 때 분모와 대표성을 밝혀요.','공개 후 조건 하나가 바뀌면 어떻게 정정하고 수신 여부를 확인할까요?'][g]
def activity(room,uid):
 k=room+'/'+uid
 if k in adj:return adj[k]
 if room in ('math','physics','economy'):
  j=int(uid) if room=='math' else physics.index(uid) if room=='physics' else (int(uid[:-1])-1)*2+int(uid[-1]=='B')
  q,answer=sets[room][j]
  hint=hints[room][j]
  assert hint!='@' and len(hints[room])==len(sets[room])
  extend={
  'math':'숫자나 조건 하나를 바꿔 다시 풀어요. 처음 방법을 그대로 써도 되는 이유를 말해요.',
  'physics':'예상과 다르게 나오면 먼저 무엇을 확인할지 설명해요.',
  'economy':'결론을 바꿀 수 있는 추가 자료를 하나 고르고 누구의 판단이 달라질지 쓰세요.'}[room]
  return '',q,hint,answer,extend
 g,i=divmod(int(uid)-1,12)
 if room=='biology':return bio(i,g)
 if room=='communication':return comm(i,g)
 if room=='philosophy':
  q,answer=sets[room][g//3*12+i]
  task=['내 선택과 까닭을 이야기해요.','반대편 친구가 할 법한 말을 덧붙여요.','처음 규칙에 맞지 않는 예를 하나 만들어요.','판단 기준을 정하고 사례의 두 사실에 연결하세요.','서로 충돌하는 가치와 각각의 대가를 적으세요.','강한 반론 하나를 받아들여 규칙을 수정하세요.','전제 두 개와 결론을 구분하고 숨은 가정을 찾으세요.','같은 원리를 반대 사례에 적용해 모순이 생기는지 검토하세요.','경쟁하는 두 원리를 가장 설득력 있게 제시하고 어느 조건에서 입장을 바꿀지 논증하세요.'][g]
  return q,task,'내 규칙에 “언제나”를 붙여 보세요. 그래도 받아들일 수 있나요?',answer,'예시와 다른 결론도 가능해요. 예시에서 가장 약한 이유를 고쳐 다시 주장해요.'
 if room=='music':
  theme,q,answer=sets[room][i]
  task=['한 번 해 보고 달라진 곳을 손으로 짚어요.','표시한 곳을 보며 두 번째에도 재현해요.','기호로 기록한 뒤 기호를 가리고 한 번 더 해요.','바꿀 요소를 정하고 나머지는 유지한 두 버전을 비교해요.','다른 사람이 따라 할 수 있게 기호의 뜻과 순서를 남겨요.','두 버전의 차이가 의도한 느낌과 맞는지 근거를 들어요.','두 번 재현해 우연한 변화와 의도한 변화를 구별해요.','순서를 바꿔 비교하고 먼저 한 버전에 끌렸는지 검토해요.','판정 기준을 먼저 쓰고 녹음 또는 기호 기록을 대조해 수정안을 시험해요.'][g]
  return theme+' 연습 · 말이나 몸짓으로 해도 좋아요. 실제로 듣거나 연주한 부분과 계획만 세운 부분을 나눠요.',q+' '+task,'한 번에 어렵다면 두 박씩 나누고 천천히 이어 보세요.',answer,'시도한 위치와 두 번째에 달라진 점을 적어요. 기호만 사용했다면 소리로 확인할 점을 남겨요.'
 raise KeyError(k)
data={}
with (here.parent/'renewal/inventory.csv').open(encoding='utf-8-sig') as file:
 for row in list(csv.reader(file))[1:]:
  room=row[4].split('.')[0]
  key=room+'/'+row[2]
  fields=activity(room,row[2])
  assert len(fields) in (5,7) and all(fields[1:]),key
  data[key]=[row[3],*fields]
assert len(data)==662
for room in sets:
 course={k:v for k,v in data.items() if k.startswith(room+'/')}
 (root/'subjects'/room/'practice.js').write_text('// Generated by curriculum/3.0/practice/build.py\nconst appliedLessons='+json.dumps(course,ensure_ascii=False,indent=1)+';\n')
