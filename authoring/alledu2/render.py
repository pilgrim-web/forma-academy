from html import escape

rows=[[6,2,3,6],[6,3,2,4],[12,2,6,12]]
copy={
'ko':[
'알짜힘은 방향을 고려해 모든 힘을 더한 값입니다. 오른쪽으로 8 N, 왼쪽으로 2 N이면 오른쪽으로 6 N입니다. 가속도는 속도가 시간에 따라 얼마나 빠르게 변하는지 나타냅니다.',
'A의 마지막 속도에서 처음 속도를 빼면 6 − 0 = 6 m/s입니다. 2초에 걸친 변화이므로 (6 − 0) ÷ 2 = 3 m/s²입니다. 매초 속도가 3 m/s씩 증가한 셈입니다.',
'A와 B는 모두 6 N입니다. B는 2초 동안 4 m/s 빨라져 가속도는 2 m/s²입니다. 질량이 2 kg에서 3 kg으로 늘자 가속도가 A의 ⅔가 됩니다. A와 C는 모두 2 kg입니다. 6 N에서 12 N으로 힘을 두 배로 키우면 가속도도 3에서 6 m/s²로 두 배가 됩니다.',
'B의 4 m/s는 2초 뒤 속도입니다. 매초 얼마나 변했는지를 묻는다면 2초로 나누세요.',
'4 × (6 ÷ 3) = 8 N입니다. 다시 정지 상태에서 시작하면 8 ÷ 8 × 3 = 3 m/s입니다. 힘은 같고 질량이 두 배라서 같은 시간에 얻는 속도는 절반입니다.',
'먼저 속도 변화를 시간으로 나누세요. 알짜힘은 질량과 가속도의 곱입니다. 두 번째 수레에서는 무엇이 그대로인가요?'],
'en':[
'Net force adds all forces with their directions. A push of 8 N right and 2 N left gives 6 N right. Acceleration measures how quickly velocity changes.',
'For A, subtract the starting velocity from the final velocity. The change is 6 − 0 = 6 m/s over two seconds. Divide by elapsed time to get (6 − 0) ÷ 2 = 3 m/s². Velocity increases by 3 m/s each second.',
'A and B both have 6 N. B gains 4 m/s in two seconds, so its acceleration is 2 m/s². Increasing mass from 2 to 3 kg reduces acceleration to ⅔ of A’s. A and C both have 2 kg. Doubling force from 6 N to 12 N doubles acceleration from 3 to 6 m/s².',
'B’s 4 m/s is its velocity at two seconds. To find the change per second, divide the gain by two seconds.',
'4 × (6 ÷ 3) = 8 N. Starting again at rest gives 8 ÷ 8 × 3 = 3 m/s. Doubling mass at fixed force halves the velocity gain over the same time.',
'Divide the velocity change by time. Net force equals mass times acceleration. What stays constant for the second cart?'],
'es':[
'La fuerza neta suma las fuerzas según su dirección. Con 8 N hacia la derecha y 2 N hacia la izquierda quedan 6 N hacia la derecha. La aceleración mide qué tan rápido cambia la velocidad.',
'En A, resta la velocidad inicial de la final. El cambio es de 6 − 0 = 6 m/s en dos segundos. Divide entre el tiempo transcurrido para obtener (6 − 0) ÷ 2 = 3 m/s². Cada segundo la velocidad aumenta 3 m/s.',
'A y B reciben 6 N. B gana 4 m/s en dos segundos, así que acelera a 2 m/s². Al pasar de 2 a 3 kg, la aceleración baja a ⅔ de la de A. A y C tienen 2 kg. Al duplicar la fuerza de 6 N a 12 N, la aceleración se duplica de 3 a 6 m/s².',
'Los 4 m/s de B indican su velocidad a los dos segundos. Para hallar el cambio por segundo, divide el aumento entre dos segundos.',
'4 × (6 ÷ 3) = 8 N. Al partir otra vez del reposo se obtiene 8 ÷ 8 × 3 = 3 m/s. Con la misma fuerza y el doble de masa, la velocidad aumenta la mitad en el mismo tiempo.',
'Divide el cambio de velocidad entre el tiempo. La fuerza neta es la masa por la aceleración. ¿Qué se mantiene constante en el segundo caso?'],
'zh-Hans':[
'把各个力按方向相加就得到合力。向右 8 N 和向左 2 N 合起来是向右 6 N。加速度表示速度变化的快慢。',
'A 车的末速度减去初速度，得到速度变化量 6 − 0 = 6 m/s。变化用了两秒，所以加速度为 (6 − 0) ÷ 2 = 3 m/s²。也就是说，每秒速度增加 3 m/s。',
'A 和 B 的合力都是 6 N。B 两秒内速度增加 4 m/s，加速度为 2 m/s²。质量从 2 kg 增加到 3 kg，加速度降为 A 的三分之二。A 和 C 的质量都是 2 kg。合力从 6 N 加倍到 12 N，加速度也从 3 增加到 6 m/s²。',
'4 m/s 是 B 在两秒末的速度。求每秒的变化量时，要把速度的增量除以两秒。',
'4 × (6 ÷ 3) = 8 N。再次从静止出发，8 ÷ 8 × 3 = 3 m/s。合力不变，质量加倍，相同时间内速度的增量减半。',
'先把速度变化量除以时间。合力等于质量乘以加速度。第二次哪些条件保持不变？']}
labels={
'ko':'한국어|수업|탐구|연습|평가|자료|모형 자료 · 화살표 길이는 알짜힘의 크기, 표의 속도 단위는 m/s|풀이|힌트|확인|두 값이 맞습니다. 이유도 설명해 보세요.|두 수레의 질량과 단위를 다시 확인하세요.|근거를 적어 보세요. 입력은 저장되지 않습니다.',
'en':'English|Lesson|Explore|Practice|Assessment|Resources|Model data · Arrow length shows net force magnitude. Velocities in m/s.|Solution|Hint|Check|Both values are correct. Explain why.|Check both masses and units.|Explain with evidence. Entries are not saved.',
'es':'Español|Lección|Explora|Práctica|Evaluación|Recursos|Modelo · La longitud indica la magnitud de la fuerza neta. Velocidades en m/s.|Solución|Pista|Verificar|Ambos valores son correctos. Explica por qué.|Revisa ambas masas y las unidades.|Justifica con datos. Las respuestas no se guardan.',
'zh-Hans':'中文|课程|探究|练习|测评|资料|模型数据 · 箭头长度表示合力大小，速度单位为 m/s。|解析|提示|检查|两个数值都正确。请说明原因。|请检查两个质量和单位。|请写出依据。输入不会保存。'}

exam=[[8,2,4,8],[8,4,2,4],[16,2,8,16]]

def figure(label,data):
    svg='<svg viewBox="0 0 320 150" aria-hidden="true">'
    table='<table><caption>'+label+'</caption><tr><th>№</th><th>F (N)</th><th>m (kg)</th>'+''.join(f'<th>{i} s</th>' for i in range(3))+'</tr>'
    for i,(name,(f,m,v,w)) in enumerate(zip('ABC',data)):
        end=100+f*10
        svg+=f'''<g transform="translate(0 {50*i})"><text x="4" y="26">{name}</text>
        <rect x="28" y="6" width="60" height="26" rx="5" fill="#bef2e3"/>
        <text x="42" y="24">{m} kg</text><circle cx="40" cy="36" r="5"/><circle cx="76" cy="36" r="5"/>
        <path fill="#7741bc" d="M100 16 H{end-12} V10 L{end} 19 L{end-12} 28 V22 H100 Z"/>
        <text x="{end+6}" y="24">{f} N</text><path stroke="#aabbbc" d="M24 42H310"/></g>'''
        table+=f'<tr><th>{name}</th><td>{f}</td><td>{m}</td><td>0</td><td>{v}</td><td>{w}</td></tr>'
    return '<figure>'+svg+'</svg>'+table+'</table></figure>'

evidence={
'ko':'A와 B, A와 C를 각각 비교하세요. 각 쌍에서 무엇을 일정하게 유지했나요? 세 수레의 가속도를 표에서 계산한 뒤 질량과 힘의 영향을 각각 설명하세요.',
'en':'Compare A with B, then A with C. What stays fixed in each pair? Calculate all three accelerations from the table and use them to explain each effect.',
'es':'Compara A con B y luego A con C. ¿Qué se mantiene fijo en cada par? Calcula las tres aceleraciones con la tabla y explica cada efecto con los resultados.',
'zh-Hans':'分别比较 A 与 B、A 与 C。每组什么量保持不变？根据表格算出三辆车的加速度，用结果分别解释质量和合力的影响。'}

def chapter(lang,parts):
    l=labels[lang].split('|')
    title,goal,scene,observe,practice,task=map(escape,parts)
    definition,example,compare,trap,solution,hint=map(escape,copy[lang])
    chart=figure(l[6],rows)
    answer=f'<textarea aria-label="{l[12]}" placeholder="{l[12]}"></textarea>'
    def reveal(name,body):
        return f'<details><summary>{name}</summary>{body}</details>'
    blocks=[
        f'<strong>{goal}</strong><p>{scene}</p>{chart}<p>{definition}</p>',
        f'{observe}{chart}<p>{example}</p>'+reveal('B',trap),
        practice+chart+answer+reveal(l[7],compare),
        f'''<b>01</b> {evidence[lang]}{figure(l[6],exam)}{answer}<p><b>02</b> {task}</p><form data-good="{l[10]}" data-retry="{l[11]}">
        <label>F (N) <input type="number" step="any" required></label>
        <label>v (m/s) <input type="number" step="any" required></label>
        <button>{l[9]}</button><output aria-live="polite"></output></form>'''+answer+reveal(l[8],hint)+reveal(l[7],solution),
        f'<a href="https://www2.cde.ca.gov/cacs/id/web/29147">California NGSS · HS-PS2-1 ↗</a><p>a = Δv / Δt　 ·　 F = ma</p>{chart}']
    nav=''.join(f'<button type="button">{name}</button>' for name in l[1:6])
    return f'<article lang="{lang}" hidden><h1>{title}</h1><nav>{nav}</nav>'+''.join(f'<section hidden><h2>{l[i+1]}</h2>{b}</section>' for i,b in enumerate(blocks))+'</article>'

def page(lesson):
    options=''.join(f'<option value="{k}">{v.split("|")[0]}</option>' for k,v in labels.items())
    return '''<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Forma · HS-PS2-1</title><style>
*{box-sizing:border-box}body{background:#f4f7f5;color:#163338;font:17px/1.65 system-ui;margin:auto;padding:20px;max-width:820px}
header,nav,form{display:flex;align-items:center;gap:7px;flex-wrap:wrap}header{justify-content:space-between;color:#14665f;font-size:14px}
h1{font-size:clamp(24px,4vw,36px);line-height:1.3;word-break:keep-all}button,select,input,textarea{background:white;border:1px solid #c3d7d5;border-radius:9px;padding:9px;font:inherit;color:inherit}
button,summary{cursor:pointer}button[aria-pressed=true],form button{background:#11675e;color:white}figure,details,form{background:white;margin:16px 0;padding:12px;border-radius:14px}
svg{display:block;width:100%;max-width:450px;margin:auto;font:14px system-ui;fill:#173739}
table,textarea,output{width:100%}table{text-align:center;font-size:clamp(12px,3vw,16px);border-spacing:0}td,th{border-bottom:1px solid #deebe8;padding:4px 0}caption{color:#654398;padding:8px}input{width:75px}summary,a{color:#11675e}textarea{min-height:110px}
@media print{article:not([hidden]) section{display:block!important}nav,select,button{display:none}figure{break-inside:avoid}}
</style><header>FORMA / PHYSICS　·　20 min　·　REVIEW<select aria-label="Language">'''+options+'</select></header>'+''.join(chapter(k,v) for k,v in lesson['locales'].items())+'''
<script>
const select=document.querySelector('select');
let index=0;
function show(){
 document.documentElement.lang=select.value;
 for(const a of document.querySelectorAll('article')){
  a.hidden=a.lang!==select.value;
  a.querySelectorAll('section').forEach((s,i)=>s.hidden=i!==index);
  a.querySelectorAll('nav button').forEach((b,i)=>{
   b.setAttribute('aria-pressed',String(i===index));
   b.onclick=()=>{index=i;show()};
  });
 }
}
select.onchange=show;show();
for(const f of document.forms){
 f.oninput=()=>f.querySelector('output').value='';
 f.onsubmit=e=>{
  e.preventDefault();
  const [x,y]=f.querySelectorAll('input');
  f.querySelector('output').value=x.valueAsNumber===8&&y.valueAsNumber===3?f.dataset.good:f.dataset.retry;
 };
}
</script></html>'''
