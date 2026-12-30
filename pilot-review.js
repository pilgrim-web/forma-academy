'use strict';
const localReview=location.protocol==='file:'||['localhost','127.0.0.1','[::1]'].includes(location.hostname);
const cards=[
 ['biology-4',2,'생물 4학년 · 30분','잎이 있으면 물이 어디로 갈까요?','물 높이를 비교한 뒤, 관찰한 사실과 물이 이동한 길을 구별해서 설명할 수 있나요?','leaf'],
 ['communication-8',51,'소통 8학년 · 35분','두 사람의 말이 모두 맞을 수 있을까?','질문을 골라 두 사람의 말을 읽고 새 단서에 따라 추측을 바꿀 수 있나요?','talk'],
 ['biology-9',72,'생물 9학년 · 45분','개체가 늘면 복원에 성공한 걸까?','총수를 유지하며 종 수를 바꾸고, 생태계 복원 주장을 수치로 검토할 수 있나요?','forest']
];
for(const [key,c] of Object.entries(newCourses))cards.push([key,null,c.subject+' '+key.split('-')[1]+'학년 · '+c.time+'분',c.title,c.goal,key.split('-')[0]]);
for(const [key,unit,label,title,question,icon] of cards){
 const sub=publication[key.split('-')[0]];
 if((!localReview&&sub.status!=='published')||sub.hiddenLessons.includes(newCourses[key]?.anchor.replace(/-reader$/,'')||'unit-'+unit))continue;
 const card=document.createElement('article');
 card.className=icon;
 card.innerHTML=`<div aria-hidden="true"></div><strong>${label}</strong><h2>${title}</h2><p>${question}</p><a class="button primary" href="pilot.html?lesson=${key}">학생용 시작</a><a class="button button-quiet" href="pilot.html?lesson=${key}&review=1">과제와 해설 검토 →</a>`;
 document.querySelector('.reviews').append(card);
}

if(localReview){
 const a=document.createElement('a');
 a.href='curriculum.html?review=1';a.textContent='7과목 학년별 과정 검토 →';
 document.querySelector('#intro').append(a);
}
