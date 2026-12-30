'use strict';
// One ungraded, multilingual retrieval exercise in each representative study-room unit.
const roomPractice={
 math:['lesson-69',
 'A line passes through (1, 7) and (3, 11). Find its starting value at x = 0.|직선이 (1, 7)과 (3, 11)을 지납니다. x=0에서의 처음 값을 구하세요.|Una recta pasa por (1, 7) y (3, 11). Halla el valor inicial cuando x = 0.|直线经过 (1, 7) 和 (3, 11)。求 x = 0 时的初始值。|Mstari unapita kwenye (1, 7) na (3, 11). Tafuta thamani ya mwanzo wakati x = 0.',
 '7|7|7|7|7','5|5|5|5|5',
 'The slope is (11−7)÷2 = 2. Go back one step from 7. Check y = 2x + 5 at both points.|기울기는 (11−7)÷2=2입니다. 7에서 한 칸 거슬러 올라가면 5입니다. y=2x+5에 두 점을 넣어 보세요.|La pendiente es (11−7)÷2 = 2. Retrocede un paso desde 7. Comprueba y = 2x + 5 en ambos puntos.|斜率是 (11−7)÷2 = 2。从 7 往回算一步，再把两点代入 y = 2x + 5 验证。|Mteremko ni (11−7)÷2 = 2. Rudi hatua moja kutoka 7. Hakiki y = 2x + 5 kwa nukta zote mbili.',1],
 physics:['lesson-force',
 'A goes from 7 to 9 m/s and B from 1 to 5 m/s in 2 s. Which has greater average acceleration?|2초 동안 A는 7→9m/s, B는 1→5m/s가 됩니다. 평균 가속도가 더 큰 것은?|En 2 s, A pasa de 7 a 9 m/s y B de 1 a 5 m/s. ¿Cuál tiene mayor aceleración media?|2 秒内 A 从 7 增至 9 m/s，B 从 1 增至 5 m/s。谁的平均加速度更大？|Katika sekunde 2, A hubadilika kutoka 7 hadi 9 m/s na B kutoka 1 hadi 5 m/s. Kipi kina mchapuko wa wastani mkubwa zaidi?',
 'B|B|B|B|B','A|A|A|A|A',
 'Divide each change by 2 s. A gains 1 m/s each second on average and B gains 2. Compare the changes, not just the final speeds.|속도 변화량을 2초로 나누세요. A는 평균 1m/s², B는 2m/s²입니다. 마지막 속도만 보면 순서가 바뀝니다.|Divide cada cambio entre 2 s. A gana en promedio 1 m/s por segundo y B gana 2. Compara los cambios.|速度变化量除以 2 秒，A 的平均加速度是 1 m/s²，B 是 2 m/s²。请比较变化量。|Gawa badiliko la kila kasi kwa sekunde 2. Kwa wastani A huongeza 1 m/s kila sekunde na B huongeza 2. Linganisha mabadiliko.',0],
 biology:['unit-72',
 'Counts change from (3, 3, 3) to (10, 1, 0). How many species were observed the second time?|세 종의 개체 수가 (3, 3, 3)에서 (10, 1, 0)으로 달라졌습니다. 나중에 관찰된 종은 몇 종인가요?|Los conteos cambian de (3, 3, 3) a (10, 1, 0). ¿Cuántas especies se observaron la segunda vez?|三种生物的个体数从 (3, 3, 3) 变成 (10, 1, 0)。第二次观察到了几种？|Idadi imebadilika kutoka (3, 3, 3) hadi (10, 1, 0). Spishi ngapi zilionekana mara ya pili?',
 '11|11|11|11|11','2|2|2|2|2',
 'Count positive entries. Eleven individuals belong to two observed species. A zero does not prove extinction.|양수인 칸만 세세요. 11개체는 관찰된 두 종에 속합니다. 0은 멸종의 증거로 충분하지 않습니다.|Cuenta las entradas positivas. Hay once individuos de dos especies observadas. Un cero no demuestra la extinción.|只数大于零的项。11 个个体属于观察到的两种生物。零不能证明已经灭绝。|Hesabu thamani zilizo zaidi ya sifuri. Viumbe 11 ni vya spishi mbili zilizoonekana. Sifuri haithibitishi kutoweka kwa spishi.',1],
 economy:['week-1',
 'Only one activity fits. You choose A, worth 10 points. B is worth 7 and C is worth 4. What is the opportunity cost?|한 가지만 가능합니다. 10점인 A를 택했고 B는 7점, C는 4점입니다. 기회비용은?|Solo cabe una actividad. Eliges A, de 10 puntos. B vale 7 y C vale 4. ¿Cuál es el coste de oportunidad?|只能选一项。选了价值 10 分的 A，B 值 7 分，C 值 4 分。机会成本是多少？|Unaweza kuchagua shughuli moja tu. Umechagua A yenye pointi 10. B ina 7 na C ina 4. Gharama ya fursa ni ipi?',
 '7|7|7|7|7','11|11|11|11|11',
 'B is the best alternative you give up. You cannot take B and C together.|포기한 최선의 대안은 B입니다. B와 C를 동시에 할 수 없어 합산하지 않습니다.|B es la mejor alternativa descartada. No puedes hacer B y C a la vez.|放弃的最佳选择是 B。不能同时做 B 和 C。|B ndiyo chaguo bora uliloacha. Huwezi kufanya B na C kwa pamoja.',0],
 communication:['unit-51',
 'A friend has not replied. Which question leaves room for an explanation?|친구가 답하지 않았습니다. 설명할 여지를 주는 질문은?|Un amigo no ha respondido. ¿Qué pregunta permite que se explique?|朋友还没有回复。哪一个问题给对方解释的机会？|Rafiki hajajibu. Swali lipi linampa nafasi ya kueleza?',
 'Why did you ignore me?|왜 나를 무시했어?|¿Por qué me ignoraste?|为什么故意不理我？|Kwa nini ulinipuuza?',
 'Did you see my message?|내 메시지를 봤어?|¿Viste mi mensaje?|你看到我的消息了吗？|Uliona ujumbe wangu?',
 'Check receipt before assuming intent. Ask a follow-up based on the reply.|의도를 짐작하기 전에 수신 여부를 확인하세요. 답에 따라 다음 질문을 바꿔 보세요.|Comprueba si lo recibió antes de suponer su intención. Haz otra pregunta según su respuesta.|先确认是否收到，再根据回答追问，不要先入为主。|Hakikisha kama alipokea ujumbe kabla ya kudhani nia yake. Uliza swali jingine kulingana na jibu.',1],
 philosophy:['unit-13',
 'Each child gets two pens. One pen is broken. What is guaranteed to be equal?|두 아이가 펜을 두 자루씩 받았는데 하나가 고장 났어요. 확실히 같은 것은?|Dos niños reciben dos bolígrafos cada uno. Uno está roto. ¿Qué es igual con certeza?|两个孩子各得两支笔，其中一支坏了。能确定相同的是什么？|Kila mtoto anapewa kalamu mbili. Kalamu moja imeharibika. Ni nini kilicho sawa kwa hakika?',
 'Number given|받은 개수|Cantidad entregada|收到的数量|Idadi iliyotolewa','Number that work|쓸 수 있는 개수|Cantidad que funciona|能用的数量|Idadi inayofanya kazi',
 'A broken pen still counts as a pen. What would you change if the goal were equal use?|고장 난 펜도 받은 수에 들어가요. 쓸 기회를 같게 하려면 규칙을 어떻게 바꿀까요?|El bolígrafo roto también se cuenta. ¿Qué cambiarías para que ambos puedan usarlos por igual?|坏笔也算在收到的笔里。若想让使用机会相同，你会怎么改规则？|Kalamu iliyoharibika pia inahesabiwa. Ungebadilisha nini ili watoto wapate nafasi sawa ya kutumia kalamu?',0],
 music:['unit-25',
 '● ○ ○ ●. Each symbol lasts one beat. When do you clap again after the two rests?|● ○ ○ ● 기호 하나가 한 박이에요. 두 박 쉰 뒤 몇 박에 다시 칠까요?|● ○ ○ ●. Cada símbolo dura un pulso. ¿En qué pulso vuelves a aplaudir tras los dos silencios?|● ○ ○ ●。每个符号占一拍。休止两拍后在第几拍再拍手？|● ○ ○ ●. Kila alama ni mpigo mmoja. Unapiga makofi tena kwenye mpigo gani baada ya mapumziko mawili?',
 '3|3|3|3|3','4|4|4|4|4',
 'Keep the pulse with your foot through beats 2 and 3. Check the clap on beat 4.|둘째와 셋째 박에도 발은 계속 짚어요. 네 번째 박에 손뼉을 쳐요.|Marca los pulsos 2 y 3 con el pie. Aplaude en el cuarto.|第 2、3 拍继续用脚打拍子，第 4 拍再拍手。|Endelea kuhesabu mipigo 2 na 3 kwa mguu. Piga makofi kwenye mpigo wa 4.',1]
};
function refreshRoomPractice(){
 const card=document.getElementById('retrieval');
 if(!card)return;
 const room=document.body.dataset.subject,language=document.querySelector('#language,#lang').selectedIndex;
 const [anchor,question,a,b,why,correct]=roomPractice[room];
 const active=document.querySelector('#lessons button.on');
 const unit=document.querySelector('#unit-progress')?.dataset.unit;
 const current=unit?'unit-'+unit:room==='economy'?'week-'+document.querySelector('#lessons [data-week].on')?.dataset.week:'lesson-'+(active?.dataset.k??active?.dataset.lesson);
 renderApplication(room,current);
 const token=current+'-'+language;
 if(card.dataset.state===token)return;
 card.dataset.state=token;
 card.hidden=current!==anchor||!lessonVisible(room,anchor);
 card.open=false;card.replaceChildren();
 if(card.hidden)return;
 const text=s=>FormaI18n.text(s,language);
 function put(tag,label){
  const el=document.createElement(tag);el.textContent=text(label);card.append(el);return el;
 }
 put('summary','Check your reasoning|근거 확인 연습|Revisa tu razonamiento|检查你的推理|Kagua hoja yako');
 put('p',question);
 const result=document.createElement('p');result.setAttribute('role','status');
 [a,b].forEach((option,i)=>{
  const button=put('button',option);button.type='button';
  button.onclick=()=>{result.textContent=text(i===correct?'Correct. |맞아요. |Correcto. |正确。|Sahihi. ':'Try again. |다시 생각해 보세요. |Inténtalo de nuevo. |再想一想。|Jaribu tena. ')+text(why)};
 });
 card.append(result);
}
