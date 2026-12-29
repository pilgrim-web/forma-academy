const $=s=>document.querySelector(s),T=s=>FormaI18n.text(s,L),langs=FormaI18n.codes
let L=1,k=0,d=1,n=100,set=[],i=0,wrong=[],checked=false,retry=false
const topics=[
['Linear equations|일차방정식|Ecuaciones lineales|一元一次方程','Keep both sides equal. Subtract the constant from both sides, then divide by the coefficient of x.|등식의 양변에서 같은 상수항을 뺀 뒤 x의 계수로 양변을 나눕니다.|Resta la constante en ambos lados y divide ambos lados por el coeficiente de x.|等式两边同时减去常数项，再同时除以 x 的系数。','3x + 6 = 18','3x = 12   ⇒   x = 4'],
['Linear inequalities|일차부등식|Desigualdades lineales|一元一次不等式','Isolate x. Dividing by a negative number reverses the inequality. Find the boundary and the sign.|x만 남기세요. 음수로 나누면 부등호 방향이 바뀝니다. 경계값과 방향을 찾으세요.|Despeja x. Al dividir por un negativo, invierte el signo. Busca el límite y el signo.|将 x 单独留在一边。除以负数时要改变不等号方向。求出边界值和方向。','−2x + 5 < 11','−2x < 6   ⇒   x > −3'],
['Slope of a line|직선의 기울기|Pendiente de una recta|直线的斜率','Divide the change in y by the change in x. Subtract coordinates in the same order.|y의 변화량을 x의 변화량으로 나눕니다. 두 좌표를 같은 순서로 빼세요.|Divide el cambio en y por el cambio en x. Resta las coordenadas en el mismo orden.|用纵坐标的变化量除以横坐标的变化量，注意相减顺序一致。','(1, 3), (4, 9)','m = (9 − 3) / (4 − 1) = 2'],
['Function values|함숫값|Valores de funciones|函数值','Replace every x with the input in parentheses. Evaluate powers before multiplying.|모든 x 자리에 입력값을 괄호로 묶어 넣습니다. 거듭제곱부터 계산하세요.|Sustituye cada x por la entrada entre paréntesis. Calcula primero las potencias.|把输入值加上括号代入每个 x，先算乘方。','f(x) = 2x² − 1','f(−3) = 2(−3)² − 1 = 17'],
['Systems of equations|연립방정식|Sistemas de ecuaciones|二元一次方程组','Find x by eliminating y. Multiply one equation if necessary so the y terms cancel when you add.|y를 소거해 x를 구합니다. 필요하면 한 식에 수를 곱해 두 식을 더할 때 y항이 사라지게 하세요.|Elimina y para hallar x. Si hace falta, multiplica una ecuación para que los términos en y se cancelen al sumar.|消去 y 求 x。必要时把一个方程两边同乘一个数，使相加后 y 项抵消。','2x + y = 9,   x − y = 3','3x = 12   ⇒   x = 4'],
['Exponent rules|지수법칙|Leyes de exponentes|指数运算','For the same nonzero base, add exponents in products and subtract them in quotients. Multiply exponents for a power of a power.|밑이 같고 0이 아닐 때 곱셈은 지수를 더하고 나눗셈은 뺍니다. 거듭제곱의 거듭제곱은 지수를 곱합니다.|Con la misma base no nula, suma exponentes al multiplicar y réstalos al dividir. En una potencia de potencia, multiplícalos.|同一非零底数的幂相乘时指数相加，相除时相减。幂的乘方则指数相乘。','(x³)² · x⁴ / x² = xⁿ','n = 3 × 2 + 4 − 2 = 8'],
['Polynomial products|다항식의 곱셈|Productos de polinomios|多项式乘法','Find the coefficient of x. Multiply the outer terms and the inner terms, then add their coefficients.|x의 계수를 구하세요. 바깥쪽 두 항의 곱과 안쪽 두 항의 곱에서 x의 계수를 더합니다.|Halla el coeficiente de x. Suma los coeficientes de los productos externo e interno.|求一次项系数。将外侧两项相乘，再将内侧两项相乘，把所得的一次项系数相加。','(2x + 3)(x − 4)','2x² − 8x + 3x − 12   ⇒   −5'],
['Quadratic equations|이차방정식|Ecuaciones cuadráticas|一元二次方程','Find the larger root. Factor by looking for two numbers whose sum is the coefficient of x and whose product is the constant for a monic quadratic. Set each factor to zero.|큰 근을 구하세요. 최고차항 계수가 1이면 합이 일차항의 계수이고 곱이 상수항인 두 수를 찾아 인수분해한 뒤 각 인수를 0으로 놓습니다.|Halla la raíz mayor. Si el coeficiente principal es 1, busca dos números cuya suma sea el coeficiente de x y cuyo producto sea la constante. Iguala cada factor a cero.|求较大的根。首项系数为 1 时，找出和为一次项系数、积为常数项的两个数，分解因式后令各因式为零。','x² − 5x + 6 = 0','(x − 2)(x − 3) = 0   ⇒   3']
]
const r=m=>1+Math.floor(rand8()*m),sign=()=>r(2)==1?1:-1,add=a=>a<0?' − '+(-a):' + '+a,coef=a=>a==1?'':a==-1?'−':a,lin=(a,b)=>coef(a)+'x'+(b?add(b):''),pow=a=>String(a).split('').map(x=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[x]).join('')
function gen(){if(k>=84)return small8(k-84);
if(k>=8)return makeItem(k,d)
let a=r(3*d)+1,b=r(24*d),x=r(24*d),c=r(3*d),y=r(20*d),m=r(10*d)
if(d>1){x*=sign();b*=sign();y*=sign()}
if(d>2){a*=sign();c*=sign()}
let e=d==4?sign()*r(5):0;if(e==a)e=-e
let h=(a-e)*x+b,op=r(2)==1?'<':'>',v=a-e<0?(op=='<'?'>':'<'):op
let A=d>=3?r(5):1,B=d==4?r(4):1
let u=d==1?0:r(10*d),w=d<3?0:r(10*d),t=d<4?0:r(10*d)
if(y==x)y++;if(k==7&&d==4){x*=2;y*=3;if(y==x)y++}
switch(k){
case 0:case 1:return [lin(a,b)+' '+(k?op:'=')+' '+(e?lin(e,h):h),x,coef(a-e)+'x '+(k?op:'=')+' '+(h-b)+' ⇒ x '+(k?v:'=')+' '+x,k?v:'']
case 2: {let z=d==1?1:r(3*d),j=d>2?-z:z;return ['('+b+', '+y+'), ('+(b+j)+', '+(y+j*a)+')   m = ?',a,j*a+' / '+j+' = '+a]}
case 3:{let p=d<3?1:2,g=d==4?c:0;x=x%13||2;let f=a*x**p+g*x+b;return ['f(x) = '+coef(a)+'x'+(p==2?'²':'')+(g?add(g)+'x':'')+add(b)+';   f('+x+') = ?',f,a+' × ('+x+')'+(p==2?'²':'')+(g?add(g*x):'')+add(b)+' = '+f]}
case 4:{let l=d==1?1:Math.abs(a),j=d<3?1:Math.abs(c),z=d==4?r(6)+1:1;return [coef(l)+'x + y = '+(l*x+y)+'<br>'+coef(j)+'x − '+coef(z)+'y = '+(j*x-z*y)+'<br>x = ?',x,z+' × ('+(l*x+y)+') + ('+(j*x-z*y)+') = '+(l*z+j)+'x ⇒ x = '+x]}
case 5:{let j=d>=3?r(6)+1:1;let q=Math.abs(b),g=Math.abs(x);return [(j>1?'(x'+pow(q)+')'+pow(j):'x'+pow(q))+' · x'+pow(g)+(u?' / x'+pow(u):'')+(t?' · x'+pow(t):'')+' = xⁿ,   n = ?',q*j+g-u+t,q+' × '+j+add(g)+add(-u)+add(t)+' = '+(q*j+g-u+t)]}
case 6:return ['('+lin(A,b)+')('+lin(B,y)+')',A*y+B*b,A+' × ('+y+') + '+B+' × ('+b+') = '+(A*y+B*b)]
case 7:{let z=Math.max(x,y),f='('+lin(1,-x)+')('+lin(1,-y)+')';return [(d==1?f:'x²'+(x+y?add(-x-y)+'x':'')+add(x*y))+' = 0',z,f+' = 0 ⇒ '+Math.min(x,y)+' < '+z]}
}}
const art=`<svg viewBox="0 0 240 180" aria-hidden="true"><defs><pattern id="grid" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0H0V18" fill="none" stroke="#cbdfff"/></pattern></defs><rect width="240" height="180" fill="url(#grid)"/><g stroke="#254992" stroke-width="3" stroke-linejoin="round" fill="#9cbfff"><path d="M98 150L120 79L142 150Z"/><rect x="12" y="75" width="216" height="9" rx="4"/><circle cx="120" cy="80" r="7" fill="white"/><path d="M82 151H158"/></g><g fill="#396eea"><rect x="20" y="43" width="31" height="31" rx="5"/><rect x="54" y="43" width="31" height="31" rx="5"/></g><circle cx="199" cy="53" r="21" fill="#ffb450"/><g font-size="23" font-family="Georgia" font-style="italic" fill="white"><text x="30" y="65">x</text><text x="64" y="65">x</text><text x="188" y="60" fill="#653800">8</text></g></svg>`
function linearContent(){

const steps=[
['Expand brackets|괄호 풀기|Quita paréntesis|去括号','Distribute the outside number to every term inside.|분배법칙은 괄호 앞의 수를 안쪽의 각 항에 빠짐없이 곱하는 방법이에요. −3에도 2를 곱해요.|Multiplica cada término por el número de fuera.|把括号外的数乘到里面的每一项。','2(x − 3) = 2x − 6'],
['Clear fractions and decimals|계수를 정수로 만들기|Elimina fracciones y decimales|化为整数系数','Multiply every term on both sides by 10, 100 or another power of ten for decimals. For fractions use the least common multiple of the denominators.|소수 첫째 자리까지 있으면 양변에 10을, 둘째 자리까지 있으면 100을 곱해요. 분수는 분모의 최소공배수, 즉 모든 분모로 나누어떨어지는 가장 작은 양의 정수를 곱해요. 분모가 2와 3이면 6이에요. 양변의 모든 항에 곱하세요.|Multiplica ambos lados por 10, 100 u otra potencia de diez. Para fracciones usa el mínimo común múltiplo de los denominadores.|小数可在两边同乘10、100等。分数可同乘各分母的最小公倍数。每一项都要乘。','½x + ⅓ = 2　→　3x + 2 = 12'],
['Move terms|이항하기|Transpón los términos|移项','Collect x terms on the left and numbers on the right. Subtracting x from both sides explains the minus sign.|x가 있는 항은 왼쪽으로, 수만 있는 항은 오른쪽으로 모아요. 이항은 양쪽에 같은 수나 식을 더하거나 빼는 과정을 줄여 쓴 거예요. 오른쪽의 +x를 없애려 양쪽에서 x를 빼면 왼쪽에 −x가 보이죠.|Agrupa las x a la izquierda y los números a la derecha. El signo menos aparece porque restamos x en ambos lados.|含x的项放左边，常数放右边。两边同时减x，左边就出现−x。','3x − 2 − x = x + 4 − x'],
['Combine like terms|동류항 정리하기|Reduce términos semejantes|合并同类项','Like terms have the same letters raised to the same powers. Count the x’s together and add the numbers separately.|동류항은 문자와 그 차수가 같은 항이에요. 3x와 x는 같은 종류라서 사탕 세 봉지에서 한 봉지를 빼듯 계산해요. 숫자끼리도 계산하면 ax = b 꼴이 돼요.|Los términos semejantes tienen las mismas letras y exponentes. Junta las x y calcula los números por separado.|字母与次数相同的项是同类项。含x的项和常数分别合并。','3x − x = 4 + 2　→　2x = 6'],
['Divide by the coefficient|x의 계수로 나누기|Divide por el coeficiente|两边除以系数','For ax = b with a ≠ 0, divide both sides by a, or multiply by its reciprocal 1/a.|2x는 x 두 개를 더한 값이에요. 두 개가 6이면 한 개는 6 ÷ 2예요. 일반적으로 ax = b에서 a가 0이 아니면 양변을 a로 나눠요. a의 역수인 1/a를 곱해도 같아요.|Si ax = b y a ≠ 0, divide ambos lados por a o multiplica por su recíproco 1/a.|若ax = b且a不为0，两边同除以a，或同乘倒数1/a。','2x ÷ 2 = 6 ÷ 2　→　x = 3<br>ax = b　→　x = b/a　(a ≠ 0)']]
const examples=[
['Moving terms|기본형 · 이항|Transposición|移项','3x − 2 = x + 4',[
['Subtract x on both sides|양변에서 x 빼기|Resta x en ambos lados|两边减x','The x on the right cancels.|오른쪽의 x − x는 0이 돼요.|A la derecha queda cero al restar x de x.|右边的x抵消。','3x − x − 2 = 4'],
['Add 2 on both sides|양변에 2 더하기|Suma 2 a ambos lados|两边加2','Cancel −2 on the left.|왼쪽의 −2를 없애려고 양쪽에 2를 더해요.|Así se cancela −2.|左边的−2抵消。','3x − x = 4 + 2'],
['Simplify and divide|정리하고 나누기|Simplifica y divide|合并再相除','Divide both sides by 2.|3x − x는 2x예요. 양변을 2로 나눠요.|Divide ambos lados entre 2.|两边同除以2。','2x = 6　→　x = 3']],'3 × 3 − 2 = 7　✓　3 + 4 = 7'],
['Brackets|괄호가 있는 식 · 분배법칙|Paréntesis|含括号','2(x − 3) = x + 1',[
['Expand|괄호 풀기|Distribuye|展开','Multiply both x and −3 by 2.|2 × x는 2x이고, 2 × (−3)은 −6이에요.|Multiplica x y −3 por 2.|x和−3都要乘2。','2x − 6 = x + 1'],
['Move and simplify|이항하고 정리하기|Transpón y simplifica|移项并合并','Subtract x, then add 6 on both sides.|양변에서 x를 빼고 양변에 6을 더해요. 2x에서 x를 빼면 x 하나만 남아요.|Resta x y suma 6 a ambos lados.|两边减x，再加6。','2x − x = 1 + 6　→　x = 7']],'2(7 − 3) = 8　✓　7 + 1 = 8'],
['Fractions and decimals|분수와 소수가 섞인 식|Fracciones y decimales|分数与小数','½x + 0.3 = 1.8',[
['Multiply by 10|모든 항에 10 곱하기|Multiplica por 10|各项乘10','10 is divisible by 2 and clears the tenths.|10은 2로 나누어떨어지고 소수점도 한 칸 옮겨 줘요. ½ × 10은 5, 0.3 × 10은 3이에요.|10 es múltiplo de 2 y elimina las décimas.|10是2的倍数，也能消去一位小数。','10 × ½x + 10 × 0.3 = 10 × 1.8<br>5x + 3 = 18'],
['Isolate x|x만 남기기|Despeja x|求x','Subtract 3 and divide by 5 on both sides.|양변에서 3을 빼면 5x가 15예요. 양변을 5로 나눠요.|Resta 3 y divide entre 5 en ambos lados.|两边先减3再除以5。','5x = 15　→　x = 3']],'½ × 3 + 0.3 = 1.5 + 0.3 = 1.8 ✓']]
const lead='A linear equation has x to the first power after simplification. Keep both sides equal as you collect x terms on the left and constants on the right. Aim for x = a number.|일차방정식은 양변을 정리해 한쪽으로 모았을 때 미지수 x의 가장 높은 차수가 1인 방정식이에요. 등식의 성질과 이항을 이용해 x가 있는 항은 왼쪽에, 수만 있는 항은 오른쪽에 모아 x = (수) 꼴로 풀어요.|En una ecuación lineal, la mayor potencia de x al simplificar es 1. Mantén la igualdad y reúne las x a la izquierda y las constantes a la derecha hasta obtener x = un número.|一元一次方程整理后未知数的最高次数是1。利用等式性质和移项，把含x的项放在左边，常数放在右边，得到x等于一个数。'
const vocab='The unknown x is what we want to find. A solution makes the equation true. The left and right sides of = must balance, so do the same operation on both.|미지수는 아직 모르는 수 x이고, 해는 x에 넣었을 때 등식이 맞는 값이에요. 등호 왼쪽은 좌변, 오른쪽은 우변이에요. 양팔저울처럼 양쪽에 같은 수를 더하거나 빼도 균형이 유지돼요. 이것이 등식의 성질이에요.|La incógnita x es el número que buscamos. La solución hace verdadera la igualdad. Haz lo mismo a ambos lados de = para conservar el equilibrio.|未知数x是要找的数，使等式成立的值就是解。等号左右两边同时加减相同的数，等式仍成立。'
const hint='Skip steps 1 and 2 if unnecessary.|괄호가 없고 계수가 모두 정수라면 3단계부터 시작해요.|Omite los dos primeros pasos si no hacen falta.|没有括号且都是整数时从第3步开始。'
return {lead,vocab,hint,steps,examples,tips:[
['Signs|부호 확인|Signos|符号','Negative times negative is positive.|−2를 −3에도 곱하세요. 음수끼리 곱하면 양수가 돼요.|Negativo por negativo da positivo.|负负得正。','−2(x − 3) = −2x + 6'],
['Check|검산하기|Comprueba|验算','Substitute into the original equation. Both sides must agree.|구한 수를 처음 식의 모든 x 자리에 넣어 보세요. 왼쪽과 오른쪽이 다르면 이항한 줄과 괄호를 푼 줄부터 다시 살펴보세요.|Sustituye en la ecuación original y compara ambos lados.|把解代回原式，检查左右是否相等。'],
['Proportions|비례식 활용|Proporciones|比例式','For nonzero B and D, cross multiply.|B와 D가 0이 아닐 때 안쪽 두 수의 곱과 바깥쪽 두 수의 곱이 같아요. 예를 들어 x와 3의 비가 4와 6의 비와 같다면 아래처럼 풀어요.|Si B y D no son cero, multiplica en cruz.|B和D不为0时，内项之积等于外项之积。','A : B = C : D　→　B × C = A × D<br>x : 3 = 4 : 6　→　6x = 12　→　x = 2']]}}
// Each example references a zero-based step and supplies its own calculation.
const chapters=[null,
{"lead": "An inequality describes a range of values that make a comparison true.|일차부등식은 두 식의 크기를 비교해요. 답은 조건에 맞는 x를 모두 모은 범위예요.|Una desigualdad describe todos los valores que hacen cierta la comparación.|一元一次不等式的解是使比较成立的所有数。", "vocab": "The boundary is where both sides are equal. ≤ and ≥ include it, < and > exclude it.|경계값은 양쪽 값이 같아지는 수예요. ≤와 ≥의 밑줄은 ‘같아도 된다’는 뜻이라 경계값도 포함해요. <와 >는 포함하지 않아요.|En el límite ambos lados son iguales. ≤ y ≥ lo incluyen, < y > lo excluyen.|边界值使两边相等。≤和≥包含边界，<和>不包含。", "steps": [["Read the sign|부등호 읽기|Lee el signo|读符号", "The point faces the smaller side.|뾰족한 끝이 작은 쪽을 가리켜요. 식을 왼쪽부터 읽어 보세요.|La punta señala el menor.|尖端指向较小的一边。", "2 < 5"], ["Collect x|x항 모으기|Agrupa las x|合并未知项", "Subtract the same x term on both sides.|오른쪽에도 x가 있으면 양쪽에서 그 항을 빼요. 더하거나 뺄 때는 부등호가 그대로예요.|Resta el mismo término en ambos lados.|两边减去相同的含x项，方向不变。", "3x > x + 8 → 2x > 8"], ["Remove constants|상수항 없애기|Quita constantes|消去常数", "Undo addition or subtraction on both sides.|왼쪽에 5를 더했다면 양쪽에서 5를 빼서 되돌려요.|Deshaz la suma o resta en ambos lados.|两边同时加减相同的数。", "2x + 5 < 11 → 2x < 6"], ["Divide|계수로 나누기|Divide|除以系数", "Reverse only when dividing by a negative here.|양변을 양수로 나누면 그대로, 음수로 나누면 방향을 뒤집어요. 수직선에서 2와 3을 0의 반대편으로 옮기면 −2가 −3보다 오른쪽에 있어요.|Al dividir por un negativo invierte el signo.|除以负数要改变方向。", "−2x < 6 → x > −3"], ["Test the range|범위 확인하기|Prueba el intervalo|检验范围", "Try a value inside and one outside.|범위 안과 밖의 수를 하나씩 원래 식에 넣고 경계도 확인해요.|Prueba un valor dentro y otro fuera.|各取范围内外一个数代入。", "x > −3　✓ 0　✗ −4"]], "examples": [["Positive coefficient|양수로 나누기|Coeficiente positivo|正系数", "2x + 5 < 11", [[2, "2x < 11 − 5 → 2x < 6"], [3, "x < 3"]], "x = 2 → 9 < 11 ✓　x = 3 → 11 < 11 ✗"], ["Negative coefficient|음수로 나누기|Coeficiente negativo|负系数", "−2x + 5 < 11", [[2, "−2x < 6"], [3, "x > −3"]], "x = 0 → 5 < 11 ✓　x = −4 → 13 < 11 ✗"], ["Both sides|양쪽에 x가 있는 식|Ambos lados|两边都有x", "3x − 1 ≥ x + 7", [[1, "2x − 1 ≥ 7"], [2, "2x ≥ 8"], [3, "x ≥ 4"]], "x = 4 → 11 ≥ 11 ✓　x = 3 → 8 ≥ 10 ✗"]], "tips": [["Common mistake|자주 하는 실수|Error frecuente|常见错误", "Multiplication by a negative also reverses order.|음수를 곱할 때도 부등호를 뒤집어요. 음수를 더할 때는 그대로예요.|Multiplicar por un negativo también invierte el orden.|乘负数也要反向。", "2 < 3 → −2 > −3"], ["Remember|기억할 점|Recuerda|请记住", "On a number line, fill the dot only if equality is allowed.|수직선에서는 경계값을 포함하면 색칠한 점, 제외하면 빈 점으로 표시해요.|Usa punto lleno si se admite igualdad.|含等号用实心点，否则用空心点。"]]},
{"lead": "Slope measures vertical change for each unit to the right.|기울기는 오른쪽으로 한 칸 움직일 때 높이가 얼마나 달라지는지 알려 주는 수예요.|La pendiente mide el cambio de altura por cada unidad a la derecha.|斜率表示向右走一格时高度的变化。", "vocab": "In (x₁,y₁) the small 1 labels the first point. Δ means change, or end minus start.|좌표 (x₁, y₁)의 작은 1은 첫 번째 점이라는 표시예요. Δ는 변화량, 즉 도착한 값에서 출발한 값을 뺀 차이예요. m은 기울기를 나타내요.|El 1 pequeño indica el primer punto. Δ significa cambio, final menos inicio.|下标1表示第一个点。Δ表示变化量，即终点值减起点值。", "steps": [["Label points|두 점 구분하기|Identifica puntos|标出两点", "Choose a start and an end.|두 점 중 하나를 출발점으로 정해요. 각 점의 첫 수가 x, 다음 수가 y예요.|Elige inicio y final.|选定起点和终点。", "(x₁, y₁) → (x₂, y₂)"], ["Find rise|세로 변화 구하기|Cambio vertical|纵向变化", "Subtract starting height from final height.|도착한 높이에서 처음 높이를 빼요. 내려가면 음수가 나와요.|Resta la altura inicial de la final.|终点高度减起点高度。", "Δy = y₂ − y₁"], ["Find run|가로 변화 구하기|Cambio horizontal|横向变化", "Use the same point order for x.|같은 순서로 도착한 x에서 처음 x를 빼요. 왼쪽으로 가면 음수예요.|Mantén el mismo orden para x.|横坐标按同样顺序相减。", "Δx = x₂ − x₁"], ["Divide|한 칸당 변화 계산하기|Divide|求比值", "Divide rise by run if run is nonzero.|가로로 움직인 칸 수로 세로 변화를 나눠요. 가로 변화가 0이면 나눌 수 없어요.|Divide el cambio vertical por el horizontal si no es cero.|横向变化不为零时，用纵向变化除以它。", "m = Δy / Δx"], ["Check height|높이로 검산하기|Verifica la altura|验算高度", "Recover the final height.|처음 높이에 기울기와 가로 변화의 곱을 더하면 마지막 높이가 나와요.|Recupera la altura final.|还原终点高度。", "y₁ + m × Δx = y₂"]], "examples": [["Rising|오른쪽으로 올라가는 직선|Ascendente|上升", "(1, 3) → (4, 9)", [[1, "9 − 3 = 6"], [2, "4 − 1 = 3"], [3, "m = 6 ÷ 3 = 2"]], "3 + 2 × 3 = 9"], ["Falling|오른쪽으로 내려가는 직선|Descendente|下降", "(−1, 5) → (2, −1)", [[1, "−1 − 5 = −6"], [2, "2 − (−1) = 3"], [3, "m = −6 ÷ 3 = −2"]], "5 + (−2) × 3 = −1"], ["Moving left|왼쪽으로 이동하는 경우|Hacia la izquierda|向左", "(5, 7) → (1, 5)", [[1, "5 − 7 = −2"], [2, "1 − 5 = −4"], [3, "m = −2 ÷ (−4) = ½"]], "7 + ½ × (−4) = 5"]], "tips": [["Common mistake|자주 하는 실수|Error frecuente|常见错误", "A horizontal line has zero slope.|수평선은 높이가 그대로라서 기울기가 0이에요.|Una recta horizontal tiene pendiente cero.|水平线斜率为零。", "0 ÷ 4 = 0"], ["Remember|기억할 점|Recuerda|请记住", "A vertical line has undefined slope.|수직선은 가로 변화가 0이라 기울기를 정의할 수 없어요. 기울기 0과 구별하세요.|Una recta vertical no tiene pendiente definida.|竖直线的斜率无定义。", "Δx = 0"]]},
{"lead": "A function assigns exactly one output to each allowed input.|함수는 넣을 수 있는 수 하나에 결과가 하나씩 정해지는 규칙이에요. 그 결과를 함숫값이라고 해요.|Una función asigna una sola salida a cada entrada permitida.|函数给每个允许的输入指定唯一的输出。", "vocab": "In f(a), f names the rule and a is the input. Substitution means replacing every x with a.|f(a)에서 f는 규칙의 이름이고 a는 입력값이에요. 대입은 식의 모든 x를 그 입력값으로 바꾸는 일이에요.|En f(a), f nombra la regla y a es la entrada. Sustituir es cambiar cada x por a.|f是规则的名称，a是输入。代入就是把每个x换成a。", "steps": [["Read the input|입력값 찾기|Lee la entrada|读输入", "Keep the sign inside the parentheses.|괄호 안의 수를 부호까지 읽어요. f와 괄호를 곱한다는 뜻이 아니에요.|Conserva el signo de la entrada.|看清括号内的正负号。", "f(−3) → x = −3"], ["Substitute|모든 x에 대입하기|Sustituye|代入", "Put parentheses around each replacement.|x가 여러 번 나오면 모두 같은 수로 바꿔요. 음수는 괄호에 넣어야 제곱할 범위가 보여요.|Sustituye cada x entre paréntesis.|每个x都要换，负数加括号。", "x² + x → (−3)² + (−3)"], ["Powers|거듭제곱 계산하기|Potencias|算乘方", "Square the whole input before multiplying.|제곱은 그 수를 자기 자신과 곱하는 거예요. 앞의 계수는 아직 곱하지 않아요.|Eleva la entrada al cuadrado antes de multiplicar.|先平方，再乘系数。", "(−3)² = (−3) × (−3) = 9"], ["Multiply|곱셈 먼저 하기|Multiplica|乘法", "Multiply each term by its coefficient.|계수와 입력값 사이에는 곱하기 기호가 숨어 있어요. 덧셈과 뺄셈은 잠시 기다려요.|Multiplica por cada coeficiente antes de sumar.|先乘系数，再加减。", "2 × 9 − 1 = 18 − 1"], ["Finish|함숫값 적기|Calcula la salida|写出结果", "Add or subtract and label the output.|남은 덧셈과 뺄셈을 계산하고 어떤 입력의 답인지 함께 적어요.|Suma o resta e indica la entrada.|完成加减并写明输入。", "f(−3) = 17"]], "examples": [["Linear rule|일차식에 대입|Regla lineal|一次式", "f(x) = 3x + 2　f(4) = ?", [[1, "3 × (4) + 2"], [3, "12 + 2"], [4, "f(4) = 14"]], "(14 − 2) ÷ 3 = 4"], ["Negative input|음수의 제곱|Entrada negativa|负数平方", "f(x) = 2x² − 1　f(−3) = ?", [[1, "2 × (−3)² − 1"], [2, "2 × 9 − 1"], [4, "f(−3) = 18 − 1 = 17"]], "(17 + 1) ÷ 2 = 9 = (−3)²"], ["Repeated x|x가 두 번 있는 식|Varias x|多个x", "f(x) = x² − 3x + 1　f(−2) = ?", [[1, "(−2)² − 3 × (−2) + 1"], [2, "4 − 3 × (−2) + 1"], [4, "f(−2) = 4 + 6 + 1 = 11"]], "(−2) × (−2 − 3) + 1 = 11"]], "tips": [["Common mistake|자주 하는 실수|Error frecuente|常见错误", "Check which part is squared.|괄호가 없으면 제곱이 먼저예요. 마이너스가 괄호 안에 있는지 보세요.|Fíjate en qué se eleva al cuadrado.|看清平方范围。", "−3² = −9　(−3)² = 9"], ["Remember|기억할 점|Recuerda|请记住", "Different inputs may share an output.|입력이 달라도 결과는 같을 수 있어요. 제곱하는 규칙이 그 예예요.|Dos entradas pueden dar la misma salida.|不同输入可以有相同输出。", "f(x) = x²　f(2) = f(−2) = 4"]]},
{"lead": "A solution must satisfy both equations at once. This worksheet asks for x.|연립방정식은 같은 x와 y로 두 식을 동시에 맞추는 문제예요. 이 학습지에는 x만 입력하지만 y까지 구하면 두 식을 검산할 수 있어요.|La solución cumple ambas ecuaciones a la vez. Aquí se pide x.|解要同时满足两个方程。练习只需填写x。", "vocab": "Elimination cancels one variable. Back substitution uses the known value to find the other.|소거는 한 문자의 합이나 차를 0으로 만들어 없애는 방법이에요. 대입은 이미 구한 값을 원래 식에 넣는 일이에요.|Eliminar es cancelar una variable. Sustituir permite hallar la otra.|消元是消去一个未知数，回代是把已知值代回原式。", "steps": [["Align terms|같은 문자끼리 줄 맞추기|Alinea términos|对齐同类项", "Label the equations and line up x, y and constants.|두 식에 ①과 ②를 붙이고 x는 x 아래, y는 y 아래에 적어요.|Numera las ecuaciones y alinea x, y y constantes.|给方程编号，对齐各项。", "① 2x + y = 9<br>② x − y = 3"], ["Match sizes|y 계수의 크기 맞추기|Iguala magnitudes|配平系数", "Multiply a whole equation if needed.|y와 −2y라면 첫 식의 양변 전체를 2배 해서 2y와 −2y로 만들어요.|Si hace falta multiplica toda la ecuación.|必要时把整个方程两边同乘一个数。", "x + y = 5 → 2x + 2y = 10"], ["Eliminate y|y 없애기|Elimina y|消去y", "Add for opposite coefficients, subtract for equal ones.|크기가 같고 부호가 반대면 두 식을 더해요. 부호까지 같으면 한 식에서 다른 식 전체를 빼요.|Suma si son opuestos y resta si son iguales.|系数互为相反数就相加，相同就相减。", "y + (−y) = 0"], ["Solve for x|x 구하기|Despeja x|求x", "Divide by the remaining nonzero coefficient.|남은 x의 계수가 0이 아니면 양변을 그 수로 나눠요.|Divide por el coeficiente no nulo.|两边除以非零系数。", "3x = 12 → x = 4"], ["Find y|y 구하고 검산하기|Halla y|回代求y", "Substitute x and check both equations.|쉬운 식에 x를 넣고 y를 찾아요. 두 값이 처음 두 식을 모두 맞추는지 확인해요.|Sustituye x y verifica ambas ecuaciones.|代入x求y，检验两个方程。", "4 − y = 3 → y = 1"]], "examples": [["Addition|두 식 더하기|Suma|相加", "① 2x + y = 9<br>② x − y = 3", [[2, "① + ② → 3x = 12"], [3, "x = 4"], [4, "8 + y = 9 → y = 1"]], "8 + 1 = 9　4 − 1 = 3"], ["Subtraction|두 식 빼기|Resta|相减", "① 3x + y = 11<br>② x + y = 5", [[2, "① − ② → 2x = 6"], [3, "x = 3"], [4, "3 + y = 5 → y = 2"]], "9 + 2 = 11　3 + 2 = 5"], ["Scaling|한 식을 먼저 두 배로 만들기|Multiplicación previa|先倍乘", "① x + y = 5<br>② 3x − 2y = 5", [[1, "① × 2 → 2x + 2y = 10"], [2, "2 × ① + ② → 5x = 15"], [3, "x = 3"], [4, "3 + y = 5 → y = 2"]], "3 + 2 = 5　9 − 4 = 5"]], "tips": [["Common mistake|자주 하는 실수|Error frecuente|常见错误", "Subtract the whole expression.|식을 뺄 때는 뒤에 오는 식 전체에 괄호를 씌워 부호를 확인해요.|Resta la expresión completa.|减去整个式子时注意变号。", "3x + y − (x + y) = 2x"], ["Remember|기억할 점|Recuerda|请记住", "If both letters disappear, check consistency.|두 문자가 모두 사라지면 남은 등식을 보세요. 두 직선의 식에서 0 = 5라면 해가 없고 0 = 0이면 두 직선이 겹쳐 해가 무수히 많아요.|Para dos rectas, 0 = 5 indica que no hay solución y 0 = 0 indica infinitas soluciones.|两条直线消元后若得0 = 5则无解，若得0 = 0则有无穷多解。"]]},
{"lead": "Exponent rules count repeated factors. Assume x ≠ 0 in these exercises.|지수법칙은 같은 수가 몇 번 곱해지는지 세는 방법이에요. 이 단원에서는 나눗셈과 음의 지수를 다루므로 x는 0이 아니라고 약속해요.|Las leyes de exponentes cuentan factores repetidos. Aquí x ≠ 0.|指数法则用来计算重复因子的个数。这里设x ≠ 0。", "vocab": "A factor is one part of a product. In xⁿ, n is the requested exponent.|인수는 곱셈을 이루는 각각의 수나 식이에요. xⁿ에서 n은 지수예요. 문제의 답 칸에는 x까지 쓰지 말고 n에 해당하는 수만 적어요.|Un factor es parte de un producto. Escribe solo el exponente n.|因数是乘积中的一部分。只填指数n。", "steps": [["Compare bases|밑 확인하기|Compara bases|比较底数", "Check that all bases match.|작은 숫자 아래에 있는 밑이 모두 같은지 보세요. x와 y는 서로 다른 문자라 한데 모을 수 없어요.|Comprueba que las bases coinciden.|先确认底数相同。", "x² · x³"], ["Power of a power|괄호 밖 지수 처리하기|Potencia de potencia|幂的乘方", "Multiply the exponents.|x 세 개짜리 묶음이 두 번 곱해지면 모두 여섯 개예요. 괄호 안팎의 지수를 곱해요.|Multiplica los exponentes.|内外指数相乘。", "(x³)² = x³ · x³ = x⁶"], ["Product|곱셈은 지수 더하기|Producto|同底数幂相乘", "Add exponents with the same base.|x 두 개와 세 개를 이어 곱하면 다섯 개예요. 작은 숫자끼리 더해요.|Suma los exponentes de igual base.|底数相同，指数相加。", "x² · x³ = x⁵"], ["Quotient|나눗셈은 지수 빼기|Cociente|同底数幂相除", "Subtract the denominator exponent.|분자와 분모에 공통으로 있는 x를 하나씩 지워요. 위쪽 지수에서 아래쪽 지수를 빼면 돼요.|Resta el exponente del denominador.|分子指数减去分母指数。", "x⁵ / x² = x³"], ["Read n|최종 지수 적기|Lee n|写出n", "A negative exponent means a reciprocal.|지수가 0이면 값은 1이에요. 음수라면 분모에 인수가 남았다는 뜻이에요. 지수의 부호도 답에 적어요.|Un exponente negativo indica un recíproco.|负指数表示取倒数。", "x⁰ = 1　x⁻² = 1/x²"]], "examples": [["Product|같은 밑의 곱|Producto|乘积", "x² · x³ = xⁿ", [[2, "x² · x³ = x⁵"], [4, "n = 2 + 3 = 5"]], "x = 2 → 4 × 8 = 32 = 2⁵"], ["Mixed rules|괄호와 나눗셈|Operaciones mixtas|混合运算", "(x³)² · x⁴ / x² = xⁿ", [[1, "(x³)² = x⁶"], [2, "x⁶ · x⁴ = x¹⁰"], [3, "x¹⁰ / x² = x⁸"], [4, "n = 8"]], "x = 2 → 64 × 16 ÷ 4 = 256 = 2⁸"], ["Negative exponent|분모의 지수가 더 큰 경우|Exponente negativo|负指数", "x² / x⁵ = xⁿ", [[3, "x² / x⁵ = 1/x³"], [4, "n = 2 − 5 = −3"]], "x = 2 → 4 ÷ 32 = ⅛ = 2⁻³"]], "tips": [["Common mistake|자주 하는 실수|Error frecuente|常见错误", "Addition is different from multiplication.|덧셈에서는 지수를 더하지 않아요. 같은 항이 두 개면 앞에 2를 붙여요.|No sumes exponentes en una suma.|相加时不能把指数相加。", "x³ + x³ = 2x³"], ["Remember|기억할 점|Recuerda|请记住", "A numerical check is a spot check, not a proof.|x에 2를 넣으면 계산 실수를 찾기 좋아요. 수 하나를 넣어 맞아도 모든 수에서 맞는다는 증명은 아니에요.|Un ejemplo numérico no demuestra la identidad.|代一个数只能检查，不能证明恒等式。"]]},
{"lead": "Multiply every term in one bracket by every term in the other. Find the coefficient of x.|두 괄호를 곱할 때는 첫 괄호의 각 항을 둘째 괄호의 모든 항과 한 번씩 곱해요. 여기서는 x가 하나만 있는 항의 계수를 찾아요.|Multiplica cada término del primer paréntesis por todos los del segundo. Busca el coeficiente de x.|第一组的每一项都乘第二组的每一项，求一次项系数。", "vocab": "A polynomial is a sum of terms with nonnegative integer powers. The sign belongs to the term.|다항식은 x의 지수가 0 이상의 정수인 항들을 더해 만든 식이에요. x − 4의 두 항은 x와 −4예요. 부호도 항의 일부예요.|Un polinomio suma términos de exponentes enteros no negativos. El signo pertenece al término.|多项式由非负整数次幂的项相加而成。符号是项的一部分。", "steps": [["Label terms|각 항과 부호 읽기|Identifica términos|识别各项", "Keep the minus sign with the number.|뺄셈은 음수를 더한다고 생각하세요. x 앞에 수가 없으면 계수는 1이에요.|Conserva el signo de cada número.|保留每一项前面的符号。", "(2x + 3)(x − 4)"], ["First term|첫 항으로 두 번 곱하기|Distribuye el primero|展开第一项", "Multiply the first term by both terms.|첫 괄호의 첫 항을 둘째 괄호의 두 항에 각각 곱해요. x끼리 곱하면 x²이에요.|Multiplica el primer término por los dos del otro paréntesis.|第一项分别乘另一组的两项。", "2x(x − 4) = 2x² − 8x"], ["Second term|둘째 항으로 두 번 곱하기|Distribuye el segundo|展开第二项", "Repeat with the second term.|남은 항도 똑같이 두 번 곱해요. 이제 곱한 결과가 네 개 있어야 해요.|Repite con el segundo término.|第二项也分别乘两项。", "3(x − 4) = 3x − 12"], ["Combine|동류항끼리 모으기|Combina términos|合并同类项", "Combine the two terms containing exactly one x.|x²과 수만 있는 항은 그대로 두고 x가 하나씩 있는 두 항의 계수를 더해요.|Suma los coeficientes de los dos términos de grado uno.|把两个一次项的系数相加。", "−8x + 3x = −5x"], ["Read the coefficient|계수만 쓰기|Lee el coeficiente|读系数", "Report the signed number multiplying x.|정리한 식에서 x 바로 앞의 수를 부호까지 적어요. x항이 사라지면 계수는 0이에요.|Escribe el número con su signo. Si desaparece el término, escribe 0.|写出带符号的系数，若一次项消失则为0。", "−5x → −5"]], "examples": [["Two sums|두 덧셈식|Dos sumas|两和相乘", "(x + 2)(x + 3)", [[1, "x² + 3x"], [2, "2x + 6"], [3, "x² + 5x + 6"], [4, "3 + 2 = 5"]], "x = 1 → 3 × 4 = 1 + 5 + 6 = 12"], ["Negative term|음수가 있는 식|Término negativo|含负项", "(2x + 3)(x − 4)", [[1, "2x² − 8x"], [2, "3x − 12"], [3, "2x² − 5x − 12"], [4, "−8 + 3 = −5"]], "x = 1 → 5 × (−3) = 2 − 5 − 12 = −15"], ["Cancellation|일차항이 사라지는 경우|Cancelación|一次项抵消", "(2x − 3)(2x + 3)", [[1, "4x² + 6x"], [2, "−6x − 9"], [3, "4x² + 0x − 9"], [4, "6 − 6 = 0"]], "x = 1 → (−1) × 5 = 4 − 9 = −5"]], "tips": [["Common mistake|자주 하는 실수|Error frecuente|常见错误", "Multiply the coefficients too.|문자만 곱하면 앞의 수를 놓치기 쉬워요. 숫자끼리 먼저 곱해 보세요.|Multiplica también los coeficientes.|系数也要相乘。", "2x · 3x = 6x²"], ["Remember|기억할 점|Recuerda|请记住", "Check all four products before combining.|먼저 네 개의 곱을 모두 쓴 뒤 합쳐 보세요. 익숙해지면 아래 식에서 일차항만 골라 확인할 수 있어요.|Comprueba los cuatro productos antes de simplificar.|先检查四个乘积，再合并。", "(ax + b)(cx + d) = acx² + (ad + bc)x + bd"]]},
{"lead": "A quadratic equation has highest power 2. Here we factor equations with integer roots and select the larger root.|이차방정식은 한쪽을 0으로 정리했을 때 가장 높은 차수가 2인 방정식이에요. 이 학습지에서는 정수인 두 근을 인수분해로 찾고 더 큰 근을 골라요.|Una ecuación cuadrática tiene grado 2. Aquí factorizamos para hallar dos raíces enteras y elegimos la mayor.|二次方程的最高次数为2。这里用因式分解求两个整数根，选较大的根。", "vocab": "In x² + bx + c, b is the coefficient of x and c is the constant. A root makes this expression zero.|x² + bx + c에서 b는 일차항의 계수, c는 상수항이에요. 근은 식의 값을 0으로 만드는 x예요. 곱셈을 이루는 각 괄호를 인수라고 불러요.|En x² + bx + c, b es el coeficiente de x y c la constante. Una raíz hace cero la expresión.|b是一次项系数，c是常数项。使式子为零的x叫作根。", "steps": [["Make one side zero|한쪽을 0으로 만들기|Iguala a cero|整理为零", "Read b and c when the leading coefficient is 1.|모든 항을 왼쪽에 모아요. x² 앞의 수가 1일 때 x 앞의 수와 마지막 수를 부호까지 읽어요.|Si el coeficiente principal es 1, identifica b y c.|二次项系数为1时，读出b和c。", "x² − 5x + 6 = 0　b = −5, c = 6"], ["Find a pair|두 수 찾기|Busca una pareja|找两个数", "List factor pairs of c and choose the pair adding to b.|곱해서 c가 되는 두 정수를 짝지어 써 보세요. 그중 더해서 b가 되는 짝을 골라요. 곱이 양수이고 합이 음수면 둘 다 음수예요.|Busca dos números con producto c y suma b.|找积为c、和为b的两个数。", "(−2) × (−3) = 6　(−2) + (−3) = −5"], ["Factor|두 괄호로 묶기|Factoriza|因式分解", "Write each number next to x in its own bracket.|찾은 두 수를 각각 x에 더하는 모양으로 써요. 곱셈을 다시 풀면 처음 식이 나와야 해요.|Escribe cada número sumado a x en un factor.|把两个数分别与x相加写成两个因式。", "(x − 2)(x − 3) = 0"], ["Solve both|각 괄호를 0으로 놓기|Resuelve ambos factores|分别令因式为零", "A product is zero when at least one factor is zero.|곱이 0이려면 적어도 한 인수가 0이어야 해요. 첫 괄호가 0일 때와 둘째 괄호가 0일 때를 따로 풀어요.|Al menos un factor debe valer cero. Resuelve cada caso.|乘积为零时至少一个因式为零，分别求解。", "x − 2 = 0 → x = 2<br>x − 3 = 0 → x = 3"], ["Compare|큰 근 선택하기|Compara|比较", "Choose the root farther right on the number line.|수직선에서 오른쪽에 놓이는 수가 더 커요. 두 수가 모두 음수라면 0에 가까운 쪽을 선택해요.|Elige la raíz más a la derecha en la recta numérica.|选择数轴上靠右的根。", "2 < 3 → 3"]], "examples": [["Already factored|이미 곱으로 주어진 식|Ya factorizada|已分解", "(x − 2)(x − 5) = 0", [[3, "x − 2 = 0 → x = 2<br>x − 5 = 0 → x = 5"], [4, "2 < 5 → 5"]], "(5 − 2)(5 − 5) = 3 × 0 = 0"], ["Opposite signs|두 근의 부호가 다른 경우|Signos opuestos|异号根", "x² − x − 12 = 0", [[0, "b = −1, c = −12"], [1, "(−4) × 3 = −12　−4 + 3 = −1"], [2, "(x − 4)(x + 3) = 0"], [3, "x = 4, −3"], [4, "−3 < 4 → 4"]], "4² − 4 − 12 = 0"], ["Negative roots|두 근이 모두 음수인 경우|Raíces negativas|两个负根", "x² + 7x + 10 = 0", [[1, "2 × 5 = 10　2 + 5 = 7"], [2, "(x + 2)(x + 5) = 0"], [3, "x = −2, −5"], [4, "−5 < −2 → −2"]], "(−2)² + 7 × (−2) + 10 = 0"]], "tips": [["Common mistake|자주 하는 실수|Error frecuente|常见错误", "The number in the bracket and the root have opposite signs.|괄호 속 수를 그대로 답으로 적지 마세요. 3에 어떤 수를 더하면 0이 될까요?|La raíz tiene el signo opuesto al número del paréntesis.|根与括号内常数符号相反。", "x + 3 = 0 → x = −3"], ["Remember|기억할 점|Recuerda|请记住", "If no integer pair works, another method may be needed.|맞는 정수 짝이 없다고 해서 해가 없는 건 아니에요. 완전제곱식이나 근의 공식을 쓸 수 있어요.|Si no hay pareja entera, prueba la fórmula cuadrática.|找不到整数对时可用求根公式。", "x² − 2 = 0 → x = ±√2"]]}]
function textbook(){
const {lead,vocab,hint=topics[k][1],steps,examples:cases,tips}=k===0?linearContent():chapters[k]
const examples=cases.map(([title,q,work,check])=>[title,q,work.map(row=>typeof row[0]==='number'?[steps[row[0]][0],null,row[1],row[0]]:row),check])
const h=T,rows=(lines)=>lines.map(([title,body,eq,ref])=>'<li><b>'+h(title)+'</b>'+(body?'<div>'+h(body)+'</div>':'')+(eq?'<div class="math">'+eq+'</div>':'')+(ref==null?'':'<details class=why><summary>'+h('Review step|풀이 원리 다시 보기|Repasar paso|复习步骤')+' '+(ref+1)+'</summary>'+h(steps[ref][1])+'<div class=math>'+steps[ref][2]+'</div></details>')+'</li>').join('')
return '<div class="lesson"><b>'+h('Key concept|핵심 개념|Concepto clave|核心概念')+'</b><p class="lead">'+h(lead)+'</p><div class="balance"><div class="math">' + topics[k][2] + '</div>'+guide()+'<div class="math">' + topics[k][3] + '</div></div><details open><summary>'+h('Vocabulary|용어 설명|Vocabulario|术语')+'</summary><p>'+h(vocab)+'</p></details><h2>'+h('Five steps|기본 풀이 순서 5단계|Cinco pasos|五步解法')+'</h2><small>'+h(hint)+'</small><ol>'+rows(steps)+'</ol><h2>'+h('Worked examples|유형별 실전 풀이 예시|Ejemplos resueltos|分类例题')+'</h2>'+examples.map(([title,q,work,check],j)=>'<details '+(!j?'open':'')+'><summary>0'+(j+1)+'　'+h(title)+'<div class="math">'+q+'</div></summary><ol>'+rows(work)+'</ol><div class="proof">'+h('Check|검산|Comprobación|验算')+'　'+check+'</div></details>').join('')+'<h2>'+h('Watch for mistakes|풀이 시 주의사항과 팁|Consejos|解题提示')+'</h2><ul>'+rows(tips)+'</ul></div>'}
let view6=-1,last6=-1,reader6=false
const labState=[{v:0},{v:-3,closed:false},{v:6}],trials=Array(156).fill(0)
const tabs6=['Explore|그림으로 이해|Explorar|探索','Steps|개념과 풀이|Pasos|步骤','Examples|예제|Ejemplos|例题','Try it|이해 확인|Prueba|自测','Practice|학습지|Práctica|练习']
function attach6(){
 const article=$('article')
 article.classList.add('pilot')

 if(last6!==k){last6=k;view6=set.length?4:0}
 if(view6<0)view6=0
 const lesson=$('.lesson'),split=lesson.querySelectorAll('h2')[1],sample=document.createElement('div')
 sample.className='lesson'
 while(split.nextSibling)sample.append(split.nextSibling)
 sample.prepend(split)
 renderLesson($('.concept'), '<div class="menu6">'+tabs6.map((x,i)=>'<button data-tab="'+i+'">'+T(x)+'</button>').join('')+'<button id="large6" class="reader-size" aria-label="'+T('Larger type|큰 글씨|Texto grande|大字')+'">A+</button></div><section id="explore"></section><section class="concept full" id="samples"></section><section class="card" id="quiz6"></section>', 'beforebegin')
 $('#samples').append(sample)
 lesson.querySelector('.lead').after(mathReading(k,T,k>=84?topics[k][1]:(chapters[k]?.hint||topics[k][1])))
 if(document.documentElement.lang==='ko') lesson.querySelector('.lead').replaceWith(authoredLesson('math',k))
 article.classList.toggle('big6',reader6)
 $('#large6').setAttribute('aria-pressed',reader6)
 const panes=[$('#explore'),lesson.parentElement,$('#samples'),$('#quiz6'),$('#practice')]
 panes.forEach((el,i)=>{
 el.classList.add('pane6')
 if(i<4)renderLesson(el, '<div class="tail6"><button class="primary" data-tab="'+(i+1)+'">'+T(tabs6[i+1])+' →</button></div>', 'beforeend')
 })
 function change(i){end9();
 view6=i;panes.forEach((p,j)=>p.hidden=i!==j);show9(i)
 document.querySelectorAll('.menu6 [data-tab]').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 }
 article.querySelectorAll('[data-tab]').forEach(btn=>btn.onclick=()=>{change(+btn.dataset.tab);$('.menu6').scrollIntoView({block:'nearest'})})
 $('#large6').onclick=()=>{reader6=!reader6;article.classList.toggle('big6',reader6);$('#large6').setAttribute('aria-pressed',reader6);$('#large6').textContent=reader6?'A−':'A+'}
 $('#large6').textContent=reader6?'A−':'A+'
 explore6();quiz6();change(view6)
}
function explore6(){if(k>=84)return kidsExplore();
 if(k>=3)return start7()
 const state=labState[k]
 const title=T(['How many marbles are in one bag?|한 봉지에 구슬이 몇 개 들어 있을까요?|¿Cuántas canicas hay en cada bolsa?|每袋有几颗弹珠？','Which numbers make the comparison true?|어떤 수를 넣으면 부등식이 맞을까요?|¿Qué números cumplen la desigualdad?|哪些数能使不等式成立？','How steep is this path?|이 길은 한 걸음마다 얼마나 높아질까요?|¿Cuánto sube el camino por paso?|向右走一步，高度变化多少？'][k])
 const scene=T(['Three identical bags and six loose marbles balance 18 marbles. Each marble weighs the same.|왼쪽에는 같은 수의 구슬이 든 봉지 3개와 낱개 6개, 오른쪽에는 구슬 18개가 있어요. 구슬의 무게는 모두 같고 빈 봉지의 무게는 무시해요.|Tres bolsas iguales y seis canicas sueltas equilibran 18 canicas. Las bolsas vacías no pesan y las canicas pesan lo mismo.|左边有三袋数量相同的弹珠和六颗散珠，右边有18颗。弹珠一样重，忽略空袋重量。','A game starts at 5 points. Each step right costs 2 points. A step left adds 2. Can you finish below 11?|게임을 5점에서 시작해요. 오른쪽으로 한 칸 가면 2점이 줄고 왼쪽으로 가면 2점이 늘어요. 어디에 서면 11점보다 낮을까요?|Empiezas con 5 puntos. Cada paso a la derecha resta 2 y cada paso a la izquierda suma 2. ¿Dónde quedas por debajo de 11?|从5分开始，向右一步减2分，向左一步加2分。站在哪里能低于11分？','Two paths cover the same three squares to the right. The one with more rise is steeper. Move the endpoint up or down.|가로로 똑같이 세 칸을 가도 도착하는 높이에 따라 길의 가파른 정도가 달라져요. 도착점 B를 위아래로 옮겨 보세요.|Avanza tres cuadros a la derecha. Cambia la altura del punto B y observa la inclinación.|向右走三格，改变终点B的高度，看看坡度怎样变化。'][k])
 const term=T(['What do x and 3x mean?|x와 3x는 무슨 뜻일까요?|¿Qué significan x y 3x?|x和3x是什么意思？','Why does the sign flip?|왜 부등호 방향이 바뀔까요?|¿Por qué cambia el signo?|为什么不等号反向？','What is a change?|변화량은 무엇인가요?|¿Qué es un cambio?|什么是变化量？'][k])
 const def=T(['x is the unknown number per bag. The coefficient 3 counts bags, so 3x = x + x + x. The constant 6 counts loose marbles.|미지수 x는 아직 모르는 한 봉지 속 구슬 수예요. 계수 3은 봉지 수예요. 그래서 3x는 x + x + x예요. 상수항 6은 따로 놓인 구슬 수예요.|La incógnita x cuenta las canicas por bolsa. El coeficiente 3 cuenta bolsas, así que 3x = x + x + x. La constante 6 cuenta las sueltas.|未知数x是每袋的数量，系数3是袋数。3x就是x+x+x，常数6是散珠数。','Multiplying by −1 reflects the number line around zero. For example 2 < 3, but −2 > −3. Dividing by −2 also reverses order.|2는 3보다 왼쪽에 있어요. 둘 다 −1을 곱하면 0을 기준으로 자리가 뒤집혀 −2가 −3보다 오른쪽에 와요. −2로 나눌 때도 부호가 바뀌면서 순서가 뒤집혀요.|Multiplicar por −1 refleja los puntos alrededor del cero. Si 2 < 3, entonces −2 > −3. Dividir entre −2 también invierte el orden.|乘以−1使数轴上的点关于0对称。2 < 3，但−2 > −3。除以−2也要反向。','Change means end minus start. Δy is vertical change, Δx is horizontal change. A vertical line has Δx = 0, so its slope is undefined.|변화량은 도착한 값에서 출발한 값을 뺀 수예요. Δy는 세로 변화량, Δx는 가로 변화량이에요. 수직선은 가로 변화가 0이어서 기울기를 구할 수 없어요.|Cambio significa final menos inicio. Δy es el cambio vertical y Δx el horizontal. Si Δx = 0, la pendiente no está definida.|变化量是终点值减起点值。Δy表示纵向变化，Δx表示横向变化。竖直线的Δx为零，斜率无定义。'][k])
 const input=k===0?'<div id="actions6">'+['Start|처음|Inicio|开始','Subtract 6|양쪽에서 6 빼기|Restar 6|两边减6','Divide by 3|3으로 나누기|Dividir entre 3|除以3'].map((t,i)=>'<button data-stage="'+i+'">'+T(t)+'</button>').join('')+'</div>':'<label for="slide6">'+(k===1?'x':T('Vertical change|세로 변화량|Cambio vertical|纵向变化'))+'　<output id="out6"></output></label><input type="range" id="slide6" min="'+(k===1?-7:-6)+'" max="'+(k===1?1:6)+'" step="'+(k===1?.5:1)+'" value="'+state.v+'">'+(k===1?'<div id="actions6"><button data-closed="0">&lt; 11</button><button data-closed="1">≤ 11</button></div>':'')
 renderLesson($('#explore'), '<h2>'+title+'</h2><p>'+scene+'</p><div class="spread6"><figure><svg role="img" viewBox="0 0 420 258"></svg>'+input+'<figcaption></figcaption></figure><div class="note6"><h3></h3><div class="eq6" aria-live="polite"></div><p></p><details><summary>'+term+'</summary>'+def+'</details></div></div>', 'afterbegin')
 if(k)$('#slide6').oninput=e=>{state.v=+e.target.value;paint6()}
 document.querySelectorAll('#actions6 button').forEach(b=>b.onclick=()=>{if(!k)state.v=+b.dataset.stage;else state.closed=!!+b.dataset.closed;paint6()})
 paint6()
}
function paint6(){
 const {v,closed}=labState[k],svg=$('#explore svg'),blue='#2054be',teal='#007367',rust='#ae490c',ink='#263f59'
 let g='',eq='',heading='',body='',hint=''
 const line=(x,y,a,b,c=ink,w=2,d='')=>g+='<line x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+d+'"/>'
 const text=(x,y,t,c=ink)=>g+='<text x="'+x+'" y="'+y+'" fill="'+c+'">'+t+'</text>'
 const dot=(x,y,r,c,border=c,w=1)=>g+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+border+'" stroke-width="'+w+'"/>'
 const box=(x,y,w,h,color,c)=>g+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="8" fill="'+color+'" stroke="'+c+'" stroke-width="2"/>'
 if(k)$('#out6').textContent=v
 document.querySelectorAll('#actions6 button').forEach((b,i)=>b.setAttribute('aria-pressed',i===(k?+closed:v)))
 if(!k){
 text(210,26,['3x + 6 = 18','3x = 12','x = 4'][v],blue)
 line(35,165,385,165,ink,5);line(210,166,210,228,ink,8);line(163,228,257,228,ink,7);dot(210,165,9,'white',ink,4)
 for(let x of [101,319]){line(x-81,151,x+81,151,blue,6);line(x,151,x,165,ink,4)}
 for(let i=0;i<(v===2?1:3);i++){
 let a=101+(v===2?0:i-1)*50,b=a+218
 box(a-20,87,40,57,'#dceaff',blue);line(a-12,81,a+12,81,blue,4);text(a,122,'x',blue)
 box(b-21,87,42,57,'#dcf5ee',teal)
 for(let j=0;j<4;j++)dot(b-9+18*(j%2),104+22*Math.floor(j/2),7,teal)
 }
 if(!v)for(let x of [101,319])for(let i=0;i<6;i++)dot(x-60+24*i,56,8,rust)
 text(101,200,['3x + 6','3x','x'][v],blue);text(319,200,[18,12,4][v],teal)
 eq=['3x + 6 = 18','3x + 6 − 6 = 18 − 6<br>3x = 12','3x ÷ 3 = 12 ÷ 3<br>x = 4'][v]
 heading=T(['What can we remove?|무엇을 먼저 덜어낼까요?|¿Qué quitamos primero?|先拿走什么？','Three equal groups|남은 구슬을 세 묶음으로|Tres grupos iguales|剩下三等份','Check the balance|저울이 맞는지 확인해요|Comprueba el equilibrio|检验平衡'][v])
 body=T(['The six orange marbles on the left sit outside the bags. Taking six from only one side tips the scale. Take six from both sides.|주황색 구슬 6개는 봉지 밖에 있어요. 왼쪽에서만 빼면 오른쪽이 더 무거워져요. 양쪽에서 똑같이 6개씩 빼 보세요.|Las seis canicas naranjas están sueltas. Si quitas seis solo a la izquierda, la derecha pesa más. Quita seis a cada lado.|左边六颗橙色弹珠在袋外。只拿走左边的，右边会更重。两边各拿走六颗。','The bags together hold 12 marbles. Each bag gets one of the three equal groups on the right. Divide both sides by 3.|이제 봉지 3개의 무게가 구슬 12개와 같아요. 오른쪽을 같은 크기의 세 묶음으로 나누면 봉지 하나에 한 묶음씩 짝지을 수 있어요.|Las tres bolsas equivalen a doce canicas. Divide ambos lados entre tres para emparejar una bolsa con un grupo.|三袋共12颗。两边同除以3，每袋对应一组。','Four in each bag gives 4 + 4 + 4 = 12. Put the six loose marbles back and you have 18 again.|한 봉지에 4개씩이면 4 + 4 + 4 = 12개예요. 처음의 낱개 6개까지 더하면 18개로 오른쪽과 같아져요.|Con cuatro por bolsa sumas 12. Devuelve las seis sueltas para recuperar 18.|每袋4颗，三袋12颗，再加6颗正好是18。'][v])
 hint=!v?T('Predict what will remain on each side.|구슬을 빼고 나면 양쪽에 무엇이 남을지 먼저 생각해 보세요.|Predice qué quedará en cada lado.|先猜一猜两边各剩下什么。'):T('Each green group has four marbles.|초록색 한 묶음은 구슬 4개예요.|Cada grupo verde tiene cuatro canicas.|每组绿色弹珠有4颗。')
 }
 if(k===1){
 const x=210+(v+3)*44,y=5-2*v,ok=closed?y<=11:y<11,op=closed?'≤':'<',rev=closed?'≥':'>'
 text(210,31,'−2x + 5 '+op+' 11',blue)
 line(12,124,406,124,ink,2);line(210,124,406,124,teal,6);line(395,114,407,124,teal,4);line(395,134,407,124,teal,4)
 for(let i=-7;i<=1;i++){let xx=210+(i+3)*44;line(xx,116,xx,132);text(xx,155,i)}
 dot(210,124,9,closed?teal:'white',teal,4)
 line(x,80,x,110,rust,2,'4 3');dot(x,110,5,rust)
 text(Math.min(375,Math.max(45,x)),71,'x = '+v,rust)
 text(210,201,'−2 × ('+v+') + 5 = '+y)
 text(210,235,(ok?'✓ ':'✗ ')+y+' '+op+' 11',ok?teal:rust)
 heading=T(ok?'This value works|조건에 맞아요|Sí cumple|成立':'Try moving right|오른쪽으로 옮겨 보세요|Prueba a la derecha|试着向右移动')
 eq='−2x '+op+' 11 − 5<br>−2x '+op+' 6<br>x '+rev+' −3'
 body=T('Subtract 5 from both sides. Divide by −2 and reverse the sign. The green ray shows every solution.|양쪽에서 5를 빼면 −2x와 6만 남아요. 양쪽을 −2로 나눌 때 부등호를 뒤집어요. 초록색 선 위의 수들이 답이에요.|Resta 5 a ambos lados. Divide entre −2 e invierte el signo. La semirrecta verde muestra las soluciones.|两边减5，再除以−2，不等号要反向。绿色射线表示解集。')+' '+T(closed?'11 is allowed, so the dot at −3 is filled.|11점도 괜찮으니 −3을 포함해 점을 채워요.|Se permite 11, así que −3 lleva punto lleno.|允许等于11，−3用实心点。':'11 is too high. Leave the dot at −3 open.|정확히 11점이면 조건에 맞지 않아서 −3에 빈 점을 그려요.|No se permite 11. El punto en −3 queda abierto.|不能等于11，−3用空心点。')
 hint=T('At x = −3, switch signs. Then try −2.5.|x를 −3에 놓고 부등호를 바꾼 뒤 −2.5도 넣어 보세요.|En −3 cambia el signo. Prueba también −2.5.|在−3处切换符号，再试−2.5。')
 }
 if(k===2){
 const X=155,Y=128,s=18,H=Y-s*v
 for(let i=-8;i<=14;i++)line(X+i*s,7,X+i*s,249,'#dce5ef',1)
 for(let j=-6;j<=6;j++)line(10,Y+s*j,407,Y+s*j,'#dce5ef',1)
 line(X,6,X,251);line(10,Y,408,Y);text(398,119,'x');text(142,17,'y')
 line(X,Y,X+3*s,Y,teal,6);line(X+3*s,Y,X+3*s,H,rust,5,'7 3')
 for(let i=0;i<3;i++){
 const x=X+s*i,y=Y-v*s*i/3
 if(v){line(x,y,x+s,y,teal,2);line(x+s,y,x+s,y-v*s/3,rust,2,'3 2')}}
 line(X-170,Y+170*v/3,X+270,Y-270*v/3,blue,3)
 dot(X,Y,5,blue);dot(X+3*s,H,5,blue)
 text(91,Y+(v>=0?-15:24),'A (0, 0)',blue);text(285,H+5,'B (3, '+v+')',blue)
 text(182,Y+(v<0?-18:32),'Δx = 3',teal)
 text(305,Y+(v>=0?34:-32),'Δy = '+v,rust)
 const rate=v%3===0?v/3:v+'/3'
 eq='m = Δy ÷ Δx<br>= ('+v+' − 0) ÷ (3 − 0)<br>= '+rate
 heading=T(v===0?'A level path|평평한 길이에요|Un camino plano|水平直线':v>0?'An uphill path|오르막길이에요|Una subida|上坡':'A downhill path|내리막길이에요|Una bajada|下坡')
 body=T('From A to B, move three squares right. Share the vertical change equally across three steps.|A에서 B까지 오른쪽으로 세 칸 가요. 높이 변화를 세 걸음에 똑같이 나눠 보세요.|De A a B avanza tres cuadros. Reparte el cambio vertical en tres pasos iguales.|从A向右走三格到B，把高度变化平均分成三份。')+' '+(v?T(v>0?'Rise per step|한 칸마다 올라가는 높이|Subida por paso|每格上升':'Drop per step|한 칸마다 내려가는 높이|Bajada por paso|每格下降')+' = '+String(rate).replace('-',''):T('No height change means zero slope.|높이가 변하지 않아 기울기는 0이에요.|Sin cambio vertical la pendiente es cero.|高度不变，斜率为零。'))
 hint=T('Try 6, 0 and −3. Compare the directions.|6, 0, −3으로 바꾸며 선의 방향을 비교해요.|Prueba 6, 0 y −3 y compara las direcciones.|试试6、0和−3，比较方向。')
 }
 renderLesson(svg, g);svg.setAttribute('aria-label',heading+' '+eq.replaceAll('<br>',' '))
 $('#explore h3').textContent=heading;renderLesson($('.eq6'), eq);$('.note6 p').textContent=body;$('#explore figcaption').textContent=hint
}
const special7=[
 ['f(x) = 2x² − 1','2 × a² − 1',(a,b)=>2*a*a-1,'f(a)'],
 ['x + y = a + b,　x − y = a − b','(a+b+a−b) ÷ 2',(a,b)=>a,'x'],
 ['xᵃ · xᵇ = xⁿ','a + b',(a,b)=>a+b,'n'],
 ['(x + a)(x + b)','a + b',(a,b)=>a+b,'[x]'],
 ['(x − a)(x − b) = 0','max(a,b)',(a,b)=>Math.max(a,b),'max(x₁,x₂)']
]
const valid7=j=>[47,57,76,83].includes(j)

const states7={}
function model7(j,a,b){
 if(j>=8){
 let u=units[j-8],v=values(u,a,b,0)
 return {y:v.answer,formula:concrete(u,a,b,v.answer,0),eq:v.sol,why:T(u.meaning),hint:T(u.tip),rule:u.bridge,name:T(words[j-8][0])}
 }
 const [q,e,f,tag]=special7[j-3],y=f(a,b)
 const formula=['f('+a+') = 2 × ('+a+')² − 1','x + y = '+(a+b)+'<br>x − y = '+(a-b),'x'+pow(a)+' · x'+pow(b)+' = xⁿ','(x + '+a+')(x + '+b+')','(x − '+a+')(x − '+b+') = 0'][j-3]
 const eq=['2 × '+a*a+' − 1','2x = '+(2*a)+' → x = '+2*a+' ÷ 2',a+' + '+b,a+' + '+b,'max('+a+', '+b+')'][j-3]+' = '+y
 return {formula,eq,y,why:T(topics[j][1]),hint:T(chapters[j].tips[0][1]),rule:q,name:j===6?T('Coefficient of x|x의 계수|Coeficiente de x|一次项系数'):tag}
}
function start7(){
 const ordered=valid7(k)||k===7
 const [min,max]=[12,13,14,15,70].includes(k)?[10,k===12?40:75]:k===3?[-4,4]:[1,7]
 const state=states7[k]??={a:min===10?30:3,b:min===10?40:5}
 if(k===4&&!states7[k].init){state.a=4;state.b=2;state.init=1}
 const controls=['a','b'].slice(0,k===3?1:2).map(id=>'<label for="range'+id+'">'+id+' = <output id="value'+id+'"></output></label><input class="range7" id="range'+id+'" type="range" min="'+min+'" max="'+max+'" value="'+state[id]+'">').join('')
 const head=T(({
 3:'Do opposite inputs give the same result?|입력값의 부호를 바꿔도 결과가 같을까요?|¿Dan lo mismo dos entradas opuestas?|输入互为相反数时结果相同吗？',
 4:'Where do both equations hold?|두 식이 동시에 맞는 점은 어디일까요?|¿Dónde se cumplen ambas ecuaciones?|哪一点同时满足两个方程？',
 6:'Which two tiles contain just one x?|어느 두 조각에 x가 한 번씩 나올까요?|¿Qué piezas contienen una sola x?|哪两块只含一个x？',
 7:'Which crossing is farther right?|가로축과 만나는 두 점 중 어느 쪽이 큰 근일까요?|¿Qué corte está más a la derecha?|哪个交点的横坐标更大？',
 17:'Why divide the rectangle in half?|직사각형을 대각선으로 나누면 왜 절반이 될까요?|¿Por qué la diagonal divide el área en dos?|对角线为什么把面积平分？',
 18:'How do the squares on the legs fit together?|두 직각변의 제곱을 더하면 무엇이 될까요?|¿Qué da la suma de los cuadrados?|两直角边的平方和是多少？',
 27:'Where does the curve turn?|그래프가 내려가다 다시 올라가는 곳은 어디일까요?|¿Dónde cambia de dirección la curva?|曲线在哪里转弯？',
 41:'How steep is the line between A and B?|두 점 A와 B를 이은 선의 기울기는 얼마일까요?|¿Cuál es la pendiente entre A y B?|连接A和B的线有多陡？',
 42:'How does the tangent change as A moves?|A를 옮기면 주황색 접선의 기울기는 어떻게 달라질까요?|¿Cómo cambia la tangente al mover A?|移动A时切线如何变化？',
 43:'Can you split the area into two shapes?|그래프 아래 넓이를 어떤 두 도형으로 나눌 수 있을까요?|¿Cómo dividir el área en dos figuras?|图下的面积能分成哪两个图形？',
 48:'From a negative number, can you cross zero?|음수에서 출발해 언제 0을 넘을까요?|¿Cuándo cruzas el cero?|从负数出发，何时越过零？',
 54:'How many quarters equal one half?|반 조각 하나를 4분의 1 조각 몇 개로 바꿀까요?|¿Cuántos cuartos forman un medio?|二分之一等于几个四分之一？',
 59:'What if both piles were equal?|두 바구니에 똑같이 나누면 몇 개씩일까요?|¿Cuánto recibe cada montón?|平均分后每份有几个？',
 68:'Why does the line go through zero?|이 직선은 왜 원점을 지날까요?|¿Por qué pasa por el origen?|为什么直线过原点？',
 69:'Where does the line start when x is zero?|x가 0일 때 직선은 어디에서 출발할까요?|¿Dónde está la recta cuando x vale cero?|当x为零时直线在哪里？',
 75:'Where does the middle term come from?|가운데 항 2ab는 어느 두 조각일까요?|¿Qué dos piezas forman 2ab?|哪两块组成2ab？',
 82:'Which counters belong in the denominator?|분모에는 어느 색 구슬을 세어야 할까요?|¿Qué colores cuentan para el denominador?|分母要数哪些颜色的球？'
 })[k]||'What changes when you move the slider?|숫자를 바꾸면 무엇이 달라질까요?|¿Qué cambia al mover el control?|移动滑块会发生什么变化？')
 renderLesson($('#explore'), '<h2>'+head+'</h2><p id="story7"></p><div class="spread6"><figure><svg role="img" viewBox="0 0 420 258"></svg>'+controls+'<figcaption></figcaption></figure><div class="note6"><h3></h3><div class="eq6" aria-live="polite"></div><p></p><details><summary>'+T('Where does this come from?|이 식은 어떻게 나왔을까요?|¿De dónde sale?|公式从哪里来？')+'</summary><div class="math" id="bridge7"></div></details></div></div>', 'afterbegin')
 function update(){
 let {a,b}=state
 if(ordered){$('#rangea').max=b-1;$('#rangeb').min=a+1}
 for(let id of ['a','b'])if($('#value'+id))$('#value'+id).textContent=state[id]
 const m=model7(k,a,b)
 const change=k===3?1:k===12||k===13||k===14||k===15||k===70?5:1
 const nextA=a+change<=+$('#rangea').max?a+change:a-change
 const tryB=nextA<min
 const trialB=tryB?(b<max?b+1:b-1):b
 const prediction=tryB&&trialB<=a?null:model7(k,tryB?a:nextA,trialB)
 const trialLabel=tryB?'b = '+trialB:'a = '+nextA
 $('#story7').textContent=m.why
 $('#explore h3').textContent=m.name
 renderLesson($('.eq6'), m.formula+'<br>'+m.eq)
 $('.note6 p').textContent=m.hint
 renderLesson($('#bridge7'), m.rule)
 $('#explore figcaption').textContent=T('Change one number. Predict the result before moving it again.|한 수만 바꿔 보세요. 다음에는 결과를 먼저 예상하고 움직여 보세요.|Cambia un número y predice el siguiente resultado.|只改变一个数，先预测再验证。')
 if(prediction){
 const cap=$('#explore figcaption')
 renderLesson(cap, T('Predict before moving|움직이기 전에 예상해 보세요|Predice antes de mover|移动前先预测')+'　<b>'+trialLabel+'</b><details><summary>'+T('Check prediction|예상한 값 확인|Verificar|验证')+'</summary>'+prediction.eq+'</details>')
 }
 let svg=$('#explore svg');renderLesson(svg, graph7(k,a,b,m.y));svg.setAttribute('aria-label',T(topics[k][0])+' '+m.eq)
 }
 for(let id of ['a','b'])if($('#range'+id))$('#range'+id).oninput=e=>{state[id]=+e.target.value;update()}
 update()
}
function graph7(j,a,b,y){
 const B='#2054be',G='#007367',R='#ac4509',D='#253e57',P='#dae7ff',M='#c8eee3',O='#fbe2c7'
 let g=''
 const line=(x,v,u,w,c=D,n=2,d='')=>g+='<line x1="'+x+'" y1="'+v+'" x2="'+u+'" y2="'+w+'" stroke="'+c+'" stroke-width="'+n+'" stroke-dasharray="'+d+'"/>'
 const text=(x,v,t,c=D,size=17)=>g+='<text x="'+x+'" y="'+v+'" fill="'+c+'" style="font-size:'+size+'px">'+t+'</text>'
 const dot=(x,v,c=B,r=5,fill=c)=>g+='<circle cx="'+x+'" cy="'+v+'" r="'+r+'" stroke="'+c+'" stroke-width="2" fill="'+fill+'"/>'
 const box=(x,v,w,h,c=P,s=B)=>g+='<rect x="'+x+'" y="'+v+'" width="'+w+'" height="'+h+'" fill="'+c+'" stroke="'+s+'" stroke-width="1.5"/>'
 const poly=(p,c=P,s=B)=>g+='<polygon points="'+p.map(t=>t.join(',')).join(' ')+'" fill="'+c+'" stroke="'+s+'" stroke-width="2.5"/>'
 const path=(p,c=B,n=3)=>g+='<polyline points="'+p.map(t=>t.join(',')).join(' ')+'" fill="none" stroke="'+c+'" stroke-width="'+n+'"/>'
 const bars=(nums,labels)=>{let mx=Math.max(...nums,1),dx=340/nums.length
 line(29,208,390,208)
 nums.forEach((v,i)=>{let x=40+dx*(i+.5),h=v/mx*155;box(x-dx*.32,208-h,dx*.64,h,i%2?M:P,i%2?G:B);text(x,197-h,Math.round(v*100)/100,D,15);text(x,231,labels[i],D,15)})}
 function plot(x0,x1,y0,y1,funcs,pts=[],seg=[]){
 const X=t=>36+351*(t-x0)/(x1-x0),Y=t=>218-181*(t-y0)/(y1-y0)
 for(let i=0;i<=8;i++){line(36+351*i/8,37,36+351*i/8,218,'#d5e0f1',1);line(36,37+181*i/8,387,37+181*i/8,'#d5e0f1',1)}
 line(X(0),28,X(0),225);line(26,Y(0),398,Y(0));text(405,Y(0)+5,'x');text(X(0),19,'y');text(X(0)-12,Y(0)+17,'0',D,14)
 g+='<defs><clipPath id="window7"><rect x="36" y="37" width="351" height="181"/></clipPath></defs><g clip-path="url(#window7)">'
 funcs.forEach((f,i)=>path(Array.from({length:181},(_,h)=>{let t=x0+(x1-x0)*h/180;return [X(t),Y(f(t))]}),[B,R,G][i]))
 seg.forEach(([u,v,w,z])=>line(X(u),Y(v),X(w),Y(z),G,2,'5 3'));g+='</g>'
 pts.forEach(([x,v,l,c=G])=>{dot(X(x),Y(v),c);text(Math.min(360,Math.max(65,X(x))),Y(v)<56?Y(v)+23:Y(v)-11,l,c,16)})
 }
 function grid(cols,rows,kind){
 let s=Math.min(320/cols,169/rows),x=210-cols*s/2,v=127-rows*s/2
 for(let i=0;i<cols;i++)for(let h=0;h<rows;h++){let c=kind&&i>=(j===77?b:a)
 if(j===52)dot(x+(i+.5)*s,v+(h+.5)*s,h%2?G:B,s*.26)
 else box(x+i*s,v+h*s,s,s,c?M:P,c?G:B)}
 text(210,v-10,cols,B);text(x-20,131,rows,G);if(j===31){line(x+3,v+3,x+s-3,v+s-3,R,3);line(x+s-3,v+3,x+3,v+s-3,R,3)}
 text(210,243,cols+' × '+rows+(j===31?' − 1':'')+' = '+(cols*rows-(j===31?1:0)))}
 function numberLine(from,to,ray=false){
 let lo=Math.min(from,to,0)-2,hi=Math.max(from,to,0)+2,X=x=>25+368*(x-lo)/(hi-lo)
 line(15,144,405,144)
 for(let i=lo;i<=hi;i++){line(X(i),138,X(i),150);if(hi-lo<18||[from,to,0].includes(i))text(X(i),174,i,D,15)}
 if(ray){line(17,144,X(to),144,G,5);dot(X(to),144,G,8,'white');text(210,72,'x < '+to,G);return}
 dot(X(from),144,B);dot(X(to),144,R);line(X(from),120,X(to),120,R,3)
 let dir=Math.sign(to-from);if(dir)poly([[X(to),120],[X(to)-dir*9,115],[X(to)-dir*9,125]],R,R)
 text(210,68,from+' → '+to,B,22);text(210,220,'Δ = '+(to-from),R)}
 function steps(seq){
 let n=seq.length
 seq.forEach((v,i)=>{let w=374/n,x=23+w*(i+.5);box(x-w*.38,83,w*.76,80,i%2?M:P,i%2?G:B);text(x,130,v,D,18);if(i<n-1)text(x+w/2,130,'→',G,15)})}
 const deg=Math.PI/180
 switch(j){
 case 3:plot(-5,5,-6,43,[x=>2*x*x-1],[[a,y,'('+a+', '+y+')']],[[a,0,a,y],[0,y,a,y]]);break
 case 4:plot(-2,10,-3,10,[x=>a+b-x,x=>x-a+b],[[a,b,'('+a+', '+b+')']]);break
 case 5:case 33:case 74:{
 let base=j===5?'x':j===33?'2':'10'
 for(let h=0;h<2;h++){let n=h?b:a;for(let i=0;i<n;i++){let x=210+(i-(n-1)/2)*47;box(x-20,32+h*62,40,43,h?M:P,h?G:B);text(x,59+h*62,base)}}
 text(210,183,base+pow(a)+' × '+base+pow(b)+' = '+base+pow(y),B,23);text(210,225,a+' + '+b+' = '+y,G);break}
 case 6:case 75:{
 let w=j===6?75:175*a/(a+b),h=j===6?75:w,z=175,x=122,t=36
 box(x,t,w,h);box(x+w,t,z-w,h,M,G);box(x,t+h,w,z-h,M,G);box(x+w,t+h,z-w,z-h,O,R)
 let m=j===6?'x²':a*a
 text(x+w/2,t+h/2+5,m);text(x+(w+z)/2,t+h/2+5,j===6?b+'x':a*b,G);text(x+w/2,t+(z+h)/2+5,j===6?a+'x':a*b,G);text(x+(z+w)/2,t+(z+h)/2+5,j===6?a*b:b*b,R)
 text(210,241,j===6?a+'x + '+b+'x = '+y+'x':a+'² + 2 × '+a+' × '+b+' + '+b+'² = '+y,B);break}
 case 7:case 28:case 78:{
 let s=Math.min(a,b),t=Math.max(a,b)
 plot(-1,t+2,-Math.max(3,(t-s)**2/3),Math.max(5,t*1.8),[x=>(x-a)*(x-b)],[[s,0,s],...(s===t?[]:[[t,0,t,R]])]);text(210,247,'x₁ = '+s+'     x₂ = '+t);break}
 case 8:{
 for(let i=0;i<b;i++)for(let h=0;h<a;h++)dot(210+(i-(b-1)/2)*42,127+(h-(a-1)/2)*26,i?G:B,8)
 text(210,22,'1 : '+a+' = '+b+' : '+y);text(210,246,b+' × '+a+' = '+y,G);break}
 case 22:{
 for(let i=0;i<2;i++){let f=i?b:1,s=Math.min(130/(a*b),134/(2*b)),x=i?222:48,z=(j===8?1:2)*f
 poly([[x,190],[x+z*s,190],[x,190-a*f*s]],i?M:P,i?G:B);text(x+z*s/2,216,z);text(x-17,191-a*f*s/2,a*f)}
 text(210,32,'× '+b,G,21);break}
 case 9:case 62:case 63:{
 for(let i=0;i<100;i++){let c=i<b;box(35+i%10*19,34+Math.floor(i/10)*19,17,17,c?O:P,c?R:'#abbed6')}
 text(310,83,'100 × '+a);text(310,126,(j===62?'+':j===63?'−':'')+b+'%',R,24);text(310,177,'= '+y,G,23);break}
 case 10:numberLine(-a,b);break
 case 11:bars([a,a+b,a+2*b,y],['1','2','3','4']);break
 case 12:case 13:case 70:{
 let angle=a+b,ox=j===12?117:210,oy=j===70?130:197,r=j===70?104:142
 const pt=(t,rr=r)=>[ox+Math.cos(t*deg)*rr,oy-Math.sin(t*deg)*rr]
 function sector(start,end,col,stroke){poly([[ox,oy],...Array.from({length:41},(_,i)=>pt(start+(end-start)*i/40,r*.66))],col,stroke)}
 sector(0,angle,P,B);sector(j===70?180:angle,j===70?180+angle:j===12?90:180,M,G)
 for(let t of [0,angle,j===70?angle+180:j===12?90:180,...(j===70?[180]:[])])line(ox,oy,...pt(t))
 text(210,246,angle+'° '+(j===70?'=':'+')+' '+y+'°'+(j===70?'':' = '+(j===12?90:180)+'°'),G,20);break}
 case 14:case 15:{
 let base=270,h=base/(1/Math.tan(a*deg)+1/Math.tan(b*deg)),scale=Math.min(1,144/h),x=53,w=base*scale,H=h*scale,top=x+H/Math.tan(a*deg)
 poly([[x,197],[x+w,197],[top,197-H]])
 text(x,222,a+'°');text(x+w,222,b+'°')
 if(j===15)line(top,197-H,top+38*Math.cos(a*deg),197-H-38*Math.sin(a*deg),R,3)
 text(top+(j===15?58:0),197-H-9,y+'°',R);break}
 case 16:{
 let s=Math.min(285/a,142/b),x=210-a*s/2,z=125-b*s/2
 box(x,z,a*s,b*s,'white',B);line(x,z,x+a*s,z,G,5);line(x,z+b*s,x+a*s,z+b*s,G,5)
 text(210,z-9,a,G);text(210,z+b*s+23,a,G);text(x-17,130,b,B);text(x+a*s+17,130,b,B);text(210,246,'P = '+a+' + '+b+' + '+a+' + '+b+' = '+y);break}
 case 58:case 44:case 52:grid(a,b);break
 case 17:case 18:case 38:case 80:case 71:case 36:case 37:{
 let w=j===17?2*a:j===38?b:j===36?Math.sqrt(3)*a:j===37?a+b:a,h=j===38?y:j===36?a:j===37?Math.sqrt(3)*w:b,s=Math.min(258/w,149/h),x=65,t=201,W=w*s,H=h*s
 if(j===71){poly([[x,t],[x+W,t],[x+W+43,t-H],[x+43,t-H]]);line(x+43,t,x+43,t-H,R,2,'4 3')}
 else{poly([[x,t],[x+W,t],[x+W,t-H]]);line(x+W,t,x+W,t-H,R,3);if(j===17)path([[x,t],[x,t-H],[x+W,t-H]],G,2)}
 text(x+W/2,226,Math.round(w*100)/100,B);text(x+W+27,t-H/2+6,Math.round(h*100)/100,R)
 if(j===36||j===37)text(x+W/2-20,t-H/2-14,j===36?2*a:2*w)
 text(210,24,j===36?'2 × '+a+' × sin 30° + '+b+' = '+y:j===37?'60°':j===18||j===80?'d² = '+y:j===38?'tan θ = '+a:'A = '+y,G);break}
 case 19:case 20:{
 let r=37+(a+b)*4;dot(210,125,B,r,j===19?'white':P);line(210-r,125,210+r,125,G,2);line(210,125,210+r,125,R,4);dot(210,125,D,3);text(210+r/2,114,a+b,R);text(210,245,(j===19?'C':'A')+' = '+y+'π',B);break}
 case 21:{
 let w=a*30,h=b*12,x=178-w/2,t=190,depth=b*9
 for(let p=0;p<3;p++){let u=t-p*16;poly([[x,u],[x+w,u],[x+w+depth,u-depth*.62],[x+depth,u-depth*.62]],M,G);box(x,u,w,16,P,B);poly([[x+w,u],[x+w+depth,u-depth*.62],[x+w+depth,u-depth*.62+16],[x+w,u+16]],O,R)}
 text(210,25,a+' × '+b+' × 3 = '+y);text(x+w/2,t+40,a);text(x+w+depth+15,t-30-depth*.62,b);text(x-18,t,3);break}
 case 23:plot(-1,16,-1,6,[...(a===b?[]:[x=>4*(x-2*a)/(2*b-2*a)])],[[2*a,0,'A'],[2*b,4,'B'],[y,2,'M ('+y+', 2)',R]],[[2*a,0,2*b,4]]);break
 case 24:bars([a,a*b,y],['1','2','3']);break
 case 25:bars(Array.from({length:6},(_,i)=>a+i*(b-a)/5),[1,2,3,4,5,6]);break
 case 26:case 27:case 29:case 40:case 79:{
 let f=j===26?x=>x*x+b:j===27?x=>(x-a)**2+y:j===29?x=>x*x+a*x-b:j===40?x=>x*x+b*x:x=>a*x*x
 if(j===29){let l=(-a-Math.sqrt(y))/2,r=(-a+Math.sqrt(y))/2;plot(l-2,r+2,-y/4-4,12,[f],[[l,0,'x₁'],[r,0,'x₂']])}
 else if(j===79)plot(-b-1,b+1,-1,y*1.3,[f],[[b,y,y],[-b,y,y]],[[b,y,-b,y]])
 else plot(-3,a+2,-3,Math.max(y*1.3,y+6),[f],[[a,y,'('+a+', '+y+')']],[[a,0,a,y],[0,y,a,y]])
 break}
 case 30:case 72:case 73:{
 let s=18
 if(j===72){for(let [x,v] of [[52,a],[238,b]]){box(x,193-v*s,v*s,v*s);text(x+v*s/2,218,v);text(x+v*s/2,184-v*s,v*v,G)}}
 else{let w=j===30?a:a*b,u=70+2*w;box(210-u/2,126-u/2,u,u);text(210,132,w*w);text(210,233,'√'+w*w+' = '+w,G);if(j===30)text(210,24,y+' − '+b+' = '+w*w)}
 break}
 case 31:grid(a,b);break
 case 32:bars(Array.from({length:b+1},(_,i)=>a*2**i),Array.from({length:b+1},(_,i)=>i));break
 case 34:steps([a,'+'+b,a+b,'×2',y]);break
 case 35:steps([y,'−'+b,a]);text(210,210,a+' + '+b+' = '+y,G);break
 case 39:bars([2*a,3*b,y],['2 × '+a,'3 × '+b,'Σ']);break
 case 41:case 42:{
 let f=j===41?x=>x*x:x=>x*x+b*x,t=j===41?a+b:a+2
 plot(-1,t+1,-3,f(t)*1.15,[f,x=>f(a)+y*(x-a)],[[a,f(a),'A'],...(j===41?[[t,f(t),'B']]:[])])
 text(210,247,'m = '+y,R);break}
 case 43:{
 let h=160/(2*a+b),v=216-b*h;box(80,v,250,b*h,M,G);poly([[80,v],[330,v],[330,56]]);line(80,216,370,216);line(80,216,80,30);text(340,240,2);text(55,v,b);text(210,25,'A = '+2*b+' + '+2*a+' = '+y);break}
 case 45:case 59:case 46:{
 const vals=j===46?[3*a,3*b,3*b]:[2*a,2*b]
 bars(vals,vals.map((_,i)=>i+1));line(26,208-y/Math.max(...vals)*155,397,208-y/Math.max(...vals)*155,R,3,'6 4');text(210,22,'μ = '+y,R);break}
 case 47:case 83:{
 let f=j===47?2:1;numberLine(f*a,f*b);dot(209,144,G,5);text(210,29,'μ = '+(a+b)*f/2,G);break}
 case 48:numberLine(-a,y);break
 case 49:numberLine(a,y);break
 case 50:{
 line(30,155,390,155);for(let i=0;i<=b;i++){let x=380-340*i/b;dot(x,155,i?R:B);text(x,184,-a*i);if(i<b){line(x,138,x-340/b,138,R,2);text(x-170/b,120,'−'+a,R)}}text(210,52,'0 → '+y,B,22);break}
 case 51:case 56:case 61:case 64:case 65:case 77:{
 let n=j===56||j===61?3:j===77?a:2,first=j===51?b:j===77?b:a,second=j===51?a:j===77?2:b
 if(j===51)steps([a,'+',b,'+',b]);else grid(first+second,n,true);break}
 case 53:case 54:{
 let den=j===53?8:4,n=j===53?a:2*a,s=34
 for(let i=0;i<Math.ceil(y/den)*den;i++){let c=i<n?P:i<y?M:'white';box(210-den*s/2+i%den*s,33+Math.floor(i/den)*29,s,23,c,i<n?B:i<y?G:'#c7d1e3')}
 text(210,238,n+'/'+den+' + '+b+'/'+den+' = '+y+'/'+den);break}
 case 55:bars([10*a,b,y],['10 × '+a,b,'Σ']);break
 case 57:case 66:case 67:if(j===67)numberLine(0,y,true);else if(j===57)steps([b,'−'+a,y]);else steps([2*b,'−'+2*a,2*y,'÷2',y]);break
 case 60:case 68:case 69:{
 let x=j===69?2:b,f=t=>j===69?a*t+b:t*a
 plot(-1,x+1,-2,y+a+2,[f],[[x,y,'('+x+', '+y+')'],...(j===69?[[0,b,b,R]]:[])],[[x,0,x,y],[0,y,x,y]]);break}
 case 76:{let s=164/b;box(123,42,164,164);box(123,42,a*s,a*s,'white',R);text(205,231,b,B);text(123+a*s/2,30,a,R);text(346,145,y,B);break}
 case 81:{let s=Math.min(162/b,218/(b*Math.sqrt(a)));box(18,195-s,s*Math.sqrt(a),s,M,G);text(63,225,a,G);for(let h=0;h<b;h++)for(let i=0;i<b;i++)box(149+i*s*Math.sqrt(a),195-(h+1)*s,s*Math.sqrt(a),s);text(256,225,y,B);text(210,22,'× '+b+'²');break}
 case 82:{for(let i=0;i<y;i++)dot(58+i%7*50,76+Math.floor(i/7)*60,i<a?B:G,15);text(210,218,'P = '+a+'/'+y,B,23);break}
 default:throw Error('Missing diagram '+j)
 }
 return g
}
function quick7(j,n){if(j>=84)return kidQuick(j-84,n);
 let a=2+n%6,b=3+(n*3)%7
 if(valid7(j)||j===7)b=a+1+n%3
 if(j===3&&n%2)a=-a
 if(j===45&&a===b)b++
 if(j>=12&&j<=15||j===70){a*=5;b*=5}
 const m=model7(j,a,b),right=m.y
 const q=j>=8?m.formula+'<br>a = '+a+'　b = '+b:m.formula+'<br>'+m.name+' = ?'
 let wrong=[right+1,right-1]
 const spec={3:[2*a-1,2*a*a],4:[b,2*a],5:[a*b,a-b],6:[a*b,a-b],7:[Math.min(a,b),a+b],12:[a+b,180-a-b],13:[90-a-b,a+b],14:[a+b,90-a-b],16:[a*b,a+b],17:[2*a*b,a+b],18:[a+b,(a+b)**2],19:[a+b,(a+b)**2],20:[2*(a+b),a*a+b*b],24:[a*b,a+2*b],25:[a+b,6*(a+b)],29:[a*a-4*b,a*a+b],32:[2*a*b,a+b],41:[a+b,b],42:[a*a+a*b,2*a],48:[a+b,a-b],49:[a+b,b-a],50:[a*b,-a-b],53:[a*b,2*(a+b)],54:[a+b,a+2*b],62:[a*b,a*(100-b)],63:[a*b,a*(100+b)],75:[a*a+b*b,2*a*b],76:[(b-a)**2,b*b+a*a],78:[a+b,b-a],79:[a*b,(a*b)**2],81:[a*b,a+b],82:[a,b],83:[a+b,b]}
 const options=[...new Set([right,...(spec[j]||[]),...wrong,right+2])].slice(0,3)
 return {problem:q,question:j===3?T('Find the function value.|함숫값을 구하세요.|Halla el valor.|求函数值。'):j===4?T('Find x.|x를 구하세요.|Halla x.|求x。'):j===5?T('Find the exponent n.|지수 n을 구하세요.|Halla el exponente n.|求指数n。'):j===6?T('Find the coefficient of x.|x의 계수를 찾아요.|Halla el coeficiente de x.|求一次项系数。'):j===7?T('Choose the larger root.|큰 근을 고르세요.|Elige la raíz mayor.|选较大的根。'):T(intro),options,feedback:[m.eq,m.hint,T('Try this rule first. |이 식부터 다시 확인해 보세요. |Revisa esta regla. |先检查这个式子。')+m.rule.replaceAll('<br>',' ')]}
}

function quiz6(){
 const num=trials[k],a=num%5+2,b=num%4+3,c=a*b+2
 let options,feedback,problem,question,answer
 if(k>=3){({problem,question,options,feedback}=quick7(k,num))}else if(!k){
 question=T('Each bag holds x marbles. Two marbles are loose. How many are in one bag?|봉지 하나에 구슬이 x개씩 있고 낱개가 2개 있어요. 봉지 하나에 몇 개씩 들어 있을까요?|Cada bolsa tiene x canicas y hay dos sueltas. ¿Cuántas hay en una bolsa?|每袋有x颗，另有两颗散珠。每袋几颗？')
 problem=a+'x + 2 = '+c;options=[b,a*b,c-2-a]
 if(options[2]===b)options[2]=b+1
 feedback=[c+' − 2 = '+(a*b)+'　→　'+(a*b)+' ÷ '+a+' = '+b+'　✓ '+a+' × '+b+' + 2 = '+c,T('That is the total in all bags. Share it equally.|모든 봉지에 들어 있는 구슬 수를 구했어요. 이제 봉지 수로 나눠 보세요.|Ese es el total en las bolsas. Repártelo.|这是所有袋子的总数，还要平均分。'),T('The number before x counts bags. Divide by it after removing 2.|x 앞의 수는 봉지 개수예요. 낱개 2개를 뺀 다음 봉지 개수로 나눠요.|Quita dos y divide entre el número de bolsas.|先去掉两颗，再除以袋数。')]
 }else if(k===1){
 const closed=num%2,op=closed?'≤':'<',rev=closed?'≥':'>'
 question=T('Which range contains exactly the solutions?|조건을 만족하는 수 전체를 올바르게 나타낸 것은 무엇일까요?|¿Qué intervalo contiene exactamente las soluciones?|哪个范围恰好是解集？')
 problem='−'+a+'x + 2 '+op+' '+c;options=['x '+rev+' −'+b,'x '+op+' −'+b,'x '+(closed?'>':'≥')+' −'+b]
 feedback=['−'+a+'x '+op+' '+a*b+'　→　x '+rev+' −'+b+'　✓ x = 0 → 2 '+op+' '+c,T('Try x = 0. It works, so the range must include it. Dividing by a negative reverses the order.|0을 넣으면 조건에 맞으니 0을 포함하는 쪽이어야 해요. 음수로 나누면 부등호 방향이 뒤집혀요.|El 0 cumple. Al dividir por un negativo invierte la desigualdad.|0符合条件。除以负数时不等号要反向。'),T('Try the boundary. Is equality allowed?|경계값을 넣으면 양쪽이 같아요. 원래 기호에 등호가 포함되어 있나요?|Prueba el límite. ¿Se permite la igualdad?|代入边界值，原式允许相等吗？')]
 }else{
 let m=num%2?b:-b
 question=T('What is the slope from A to B?|A에서 B로 가는 직선의 기울기는 얼마일까요?|¿Cuál es la pendiente de A a B?|从A到B的斜率是多少？')
 problem='A (1, 2)　B ('+(1+a)+', '+(2+a*m)+')';options=[m,-m,a*m]
 feedback=['Δy = '+(2+a*m)+' − 2 = '+a*m+'　Δx = '+(1+a)+' − 1 = '+a+'　→　m = '+m,T('Subtract in the same order, B minus A, for both coordinates.|가로와 세로 모두 B의 값에서 A의 값을 빼야 해요. 올라가는지 내려가는지도 보세요.|Resta B menos A en ambas coordenadas.|横纵坐标都用B减A。'),T('That is the total rise. Divide it by the horizontal change.|전체 높이 변화를 찾았어요. 한 칸당 변화를 구하려면 가로 변화로 나눠요.|Divide el cambio vertical entre el horizontal.|这是总高度变化，还要除以水平变化量。')]
 }
 const q=$('#quiz6')
 renderLesson(q, '<div class="row"><b>'+T('Quick check|스스로 풀어보기|Comprueba|小测')+'</b><button id="more6">'+T('New numbers|다른 숫자로|Otros números|换一题')+'</button></div><h2>'+question+'</h2><div class="eq6">'+problem+'</div><div class="choices"></div><p role="status"></p><div class="tail6"><button class="primary" id="sheet6">'+T(tabs6[4])+' →</button></div>')
 $('#sheet6').onclick=()=>$('.menu6 [data-tab="4"]').click()
 $('#more6').onclick=()=>{trials[k]++;quiz6()}
 for(let j=0;j<3;j++){
 const i=(j+num+k+1)%3,btn=document.createElement('button')
 btn.textContent=options[i];btn.onclick=()=>{
 q.querySelectorAll('.choices button').forEach(b=>b.setAttribute('aria-pressed',b===btn))
 const msg=q.querySelector('p');msg.textContent=(i?T('Try again. |다시 생각해 볼까요? |Inténtalo de nuevo. |再试一次。'):T('Correct! |맞아요! |¡Correcto! |答对了！'))+feedback[i];msg.style.color=i?'#99400b':'#006658'}
 q.querySelector('.choices').append(btn)}
}

function render(){end9();stop9();bar();hub8();
document.documentElement.lang=langs[L];$('#lang').selectedIndex=L
localizeStudy(T)
$('#lang').setAttribute('aria-label', T('Language|언어|Idioma|语言'))
$('#outline').textContent=T('Course outline|학습 목차|Temario|课程目录')
renderLesson($('#course'), (standalone8<0?[0,1,2]:[standalone8]).map(c=>'<optgroup label="'+T(schools8[c])+'">'+years8[c].filter(j=>year(openMath(j*12))===j).map(j=>'<option value="'+(j*12)+'" '+(j===year(k)?'selected':'')+'>'+schoolName8(j*12)+' · '+T(tracks[j])+'</option>').join('')+'</optgroup>').join(''))
renderLesson($('#lessons'), topics.map(([s],j)=>!lessonVisible("math","lesson-"+j)||year(j)!==year(k)?'':'<button data-k="'+j+'"'+(k===j?' class="on" aria-current="true"':'')+'><span>'+ordinal(j)+'</span>'+T(s)+'</button>').join(''))
$('#course').onchange=e=>visit(+e.target.value)
let [title]=topics[k]
document.title=T(title)+' · Forma Academy'
let group=(arr,key,val)=>'<div class="choices">'+arr.map(a=>'<button data-'+key+'="'+a+'" class="'+(a==val?'on':'')+'">'+a+'</button>').join('')+'</div>'
renderLesson($('article'), `<p class="lesson-path">${T(tracks[year(k)])} / ${T('Lesson|단원|Lección|课')} ${ordinal(k)}</p><h1>${T(title)}</h1><section class="concept"></section><section class="card" id="practice"></section><footer class="progress-note" role="status">${T('Progress stays in this browser when storage is available.|저장 공간을 사용할 수 있으면 이 브라우저에 진도가 저장됩니다.|El progreso se guarda en este navegador si es posible.|若存储可用，进度将保存在此浏览器中。')}</footer>`)
{let c=$('.concept');renderLesson(c, textbook());c.classList.add('full');}
if(!set.length)renderLesson($('#practice'), `<h2>${T('Practice setup|연습 설정|Configurar práctica|练习设置')}</h2><div class="row"><div><label>${T('Difficulty|난이도|Dificultad|难度')}</label>${group([1,2,3,4],'d',d)}</div><div><label>${T('Problems|문제 수|Ejercicios|题量')}</label>${group([10,15,30,50,100,150,200],'n',n)}</div></div><hr><label>${T("Per page|한 쪽 문제 수|Por página|每页题数")} · ${Math.ceil(n/size)} ${T("pages|쪽|páginas|页")}</label>${group([10,15],"size",size)}<hr><div class="row"><small>${T('Fresh problems every round|매번 새로운 문제|Nuevos ejercicios en cada ronda|每轮生成新题')}</small><button class="primary" id="start">${T('Start practice|연습 시작|Empezar|开始练习')}</button></div>`)
else draw()
attach6()
if(k===7)addChallenge($('#samples .lesson'),T,
 'A ball touches the ground at t = 0 and t = 4. Which root of t(t − 4) = 0 tells you when it lands again?|공이 땅에 닿는 시각은 0초와 4초예요. t(t − 4) = 0의 두 근 중 다시 땅에 닿는 시각은 무엇인가요?|La pelota toca el suelo en los segundos 0 y 4. ¿Cuál raíz de t(t − 4) = 0 indica cuándo vuelve a caer?|球在第0秒和第4秒接触地面。t(t − 4) = 0 的哪个根表示球再次落地？',
 'Both roots solve the equation. Zero is the start, so the return is at 4 seconds. What if the question asked for the launch time?|두 근 모두 식을 만족해요. 0초는 출발이므로 다시 닿는 시각은 4초예요. 출발 시각을 묻는다면요?|Ambas raíces sirven. Cero es el inicio y vuelve a los 4 segundos. ¿Y si se pregunta por el lanzamiento?|两个根都成立。0秒是起点，所以4秒时再次落地。如果问起始时间呢？')
save()
}
const notes=[
'Both sides are the parts left and right of =. The coefficient 3 means three equal bags. The constant 6 is loose pieces. Remove 6 from both sides. Share the remaining 12 among 3 bags.|양변은 등호(=) 왼쪽과 오른쪽이에요. 3x는 같은 수의 사탕이 든 봉지 3개예요. 봉지 수 3을 계수, 따로 놓인 사탕 6개처럼 x 없이 적힌 수를 상수항이라고 해요. 모두 18개라면 따로 둔 6개를 빼 보세요. 남은 12개를 세 봉지에 똑같이 나누면 한 봉지에 몇 개일까요?|Los lados son las partes a izquierda y derecha de =. El coeficiente 3 indica tres bolsas iguales. La constante 6 son dulces sueltos. Quita 6 de 18 y reparte 12 entre 3 bolsas.|等号左右叫两边。系数3表示三袋，每袋有x颗糖。常数项6是散装的糖。从18颗里拿走6颗，把剩下12颗平分成3袋。',
'The open end of < faces the larger number. Subtract 5 to get −2x < 6. Negatives reverse order, just as 2 < 3 becomes −2 > −3. Try x = 0 to check.|부등호는 두 수의 크기를 비교하는 기호예요. 벌어진 쪽이 더 커요. 양쪽에서 5를 빼면 −2x < 6이에요. 2 < 3이지만 −2 > −3이죠. 음수로 나눌 때도 순서가 바뀌어요. 경계값 −3을 넣으면 양쪽이 같아져서 답에 포함되지 않아요.|La abertura apunta al mayor. Resta 5 y queda −2x < 6. Los negativos invierten el orden, como 2 < 3 y −2 > −3. Prueba con 0.|不等号开口朝大数。两边减5得到 −2x < 6。像 2 < 3 变成 −2 > −3 一样，除以负数要反向。试代入0。',
'Coordinates give horizontal position first, height second. Move right 3 and up 6. Slope means how far you rise per step right, so 6 ÷ 3 = 2.|좌표는 점의 주소예요. 앞의 수 x는 가로 위치, 뒤의 수 y는 세로 위치예요. 1에서 4까지 오른쪽으로 3칸, 3에서 9까지 위로 6칸 이동해요. 기울기는 오른쪽 한 칸마다 얼마나 올라가는지예요. 6칸을 3번에 나누어 올라가면 한 번에 2칸이에요.|Las coordenadas indican posición horizontal y altura. Avanza 3 y sube 6. La pendiente es la subida por paso, 6 ÷ 3 = 2.|坐标先横后纵。向右3格，向上6格。斜率是每向右一格上升多少，6 ÷ 3 = 2。',
'A function is a rule. f(−3) asks for the output when x is −3. Squaring means multiplying by itself. (−3) × (−3) = 9, then double 9 and subtract 1.|함수는 수를 넣으면 정해진 규칙에 따라 답이 나오는 기계와 같아요. f(−3)은 x 자리에 −3을 넣으라는 뜻이에요. 제곱은 같은 수를 두 번 곱하는 거예요. (−3) × (−3)은 9예요. 9를 두 배로 만든 다음 1을 빼세요.|Una función es una regla. En f(−3) entra −3. Elevar al cuadrado es multiplicar por sí mismo. (−3) × (−3) = 9. Duplica 9 y resta 1.|函数是规则。f(−3)表示输入−3。平方就是自己乘自己，(−3) × (−3) = 9。把9加倍再减1。',
'Both equations use the same x and y. Elimination means making a letter disappear. Add the equations. The +y and −y make zero, leaving 2x + x = 9 + 3.|연립은 두 식의 x와 y가 각각 같은 수이고 두 식이 모두 맞아야 한다는 뜻이에요. 소거는 한 글자를 없애는 방법이에요. 왼쪽끼리 더하면 y와 −y는 합이 0이라 2x + x만 남아요. 오른쪽도 9 + 3을 계산해요. 3x가 12라면 x는 얼마일까요?|Las dos ecuaciones comparten x e y. Eliminar es quitar una letra. Al sumar, y y −y dan cero. Queda 2x + x = 9 + 3.|两式中的x和y分别相同。消元就是让一个字母消失。两式相加，y和−y抵消，剩下2x + x = 9 + 3。',
'In x³ the base x is repeated. The exponent 3 counts copies. Two groups of three give six copies. Add four more, then cancel two.|x³은 x × x × x예요. 반복되는 x를 밑, 몇 개를 곱하는지 알려 주는 작은 숫자 3을 지수라고 해요. 세 개씩 두 묶음이면 여섯 개예요. 네 개를 더 곱하고 두 개를 약분하면 몇 개가 남을까요?|En x³ la base x se repite y el exponente 3 dice cuántas veces. Dos grupos de tres dan seis. Añade cuatro y cancela dos.|x³中底数x重复相乘，指数3表示有三个x。两组三个共六个，再添四个，约去两个。',
'An x term contains exactly one x. Pair 2x with −4 and 3 with x. Count the x’s together, −8 + 3. The x² and number alone do not count.|항은 더하거나 빼는 식의 각 부분이에요. x가 딱 하나 들어간 항을 찾아요. 첫 괄호의 2x와 둘째 괄호의 −4를 곱하면 −8x, 3과 x를 곱하면 3x예요. 두 항을 합치면 −5x예요. x 앞의 수인 계수만 쓰면 −5예요.|El término en x lleva una sola x. Multiplica 2x por −4 y 3 por x. Suma los coeficientes −8 + 3. No cuentes x² ni el número solo.|一次项只含一个x。用2x乘−4，再用3乘x。系数相加为−8 + 3，不算平方项和常数。',
'A root makes the equation true. Factoring rewrites a sum as a product. −2 and −3 add to −5 and multiply to 6. A product is zero if either part is zero. Try 2 and 3.|근은 x 자리에 넣었을 때 식을 맞게 만드는 수예요. 인수분해는 식을 곱셈 모양으로 바꾸는 일이에요. −2와 −3은 더하면 −5, 곱하면 6이라서 (x − 2)(x − 3)이 돼요. 둘 중 하나만 0이어도 곱은 0이에요. 2와 3을 각각 넣어 보고 큰 수를 고르세요.|Una raíz hace cierta la igualdad. Factorizar es escribir un producto. −2 y −3 suman −5 y su producto es 6. Basta que un factor sea cero. Prueba 2 y 3.|根是让等式成立的数。因式分解就是写成乘积。−2与−3的和是−5，积是6。一个因式为零，积就为零。试试2和3。']
const tracks=['Algebra I|대수 기초|Álgebra I|基础代数','Geometry|기하|Geometría|几何','Algebra II|심화 대수|Álgebra II|进阶代数','Calculus & statistics|미적분·통계|Cálculo y estadística|微积分与统计']
const year=j=>Math.floor(j/12),ordinal=j=>String(j%12+1).padStart(2,'0')
const units=[
{"title": "Proportions|비례식|Proporciones|比例式", "meaning": "Equal ratios scale together. Multiply both parts by the same factor.|비는 두 양을 나눠 비교한 값이에요. 한 묶음이 a개라면 b묶음은 a를 b번 더한 양이에요.|En razones iguales, multiplica ambas partes por el mismo factor.|比表示两个量的关系。前后项要同倍扩大。", "q": "1 : a = b : y", "expr": "a × b", "ia": "Y ÷ B", "ib": "Y ÷ A", "bridge": "1 × y = a × b", "tip": "Match corresponding positions.|비의 앞뒤 순서를 맞춰요. 한쪽 비만 뒤집으면 값이 달라져요.|Mantén el orden de ambas razones.|两组比的前后顺序要一致。",calc:(a,b)=>a*b},
{"title": "Percent of a number|백분율|Porcentajes|百分数", "meaning": "Percent means per hundred. Divide the whole by 100 before scaling.|퍼센트는 전체를 100칸으로 나눈 것 중 몇 칸인지 나타내요. 전체가 100a라면 한 칸은 a예요.|Un porcentaje indica partes de cien. Divide el total entre 100 primero.|百分数表示每一百份中的份数。先求一份。", "q": "(100 × a) × b% = y", "expr": "a × b", "ia": "Y ÷ B", "ib": "Y ÷ A", "bridge": "100a × b/100 = a × b", "tip": "Divide by 100 only once.|% 기호를 없앨 때 100으로 한 번만 나눠요.|Divide entre 100 solo una vez.|只除以100一次。",calc:(a,b)=>a*b},
{"title": "Absolute distance|절댓값과 거리|Distancia absoluta|绝对距离", "meaning": "Absolute value measures distance from zero. Distance between two points is never negative.|절댓값은 0에서 떨어진 거리예요. 수직선에서 −a와 b가 0의 반대쪽에 있으면 두 거리를 더해요.|El valor absoluto mide distancia al cero. En lados opuestos suma las distancias.|绝对值是到零的距离。两点在零的两侧时距离相加。", "q": "|−a − b| = y", "expr": "a + b", "ia": "Y − B", "ib": "Y − A", "bridge": "|−(a + b)| = a + b", "tip": "Distance cannot be negative.|절댓값 안을 먼저 계산한 다음 거리를 읽어요.|Calcula primero el interior.|先算绝对值里面的式子。",calc:(a,b)=>a+b},
{"title": "Arithmetic sequences|등차수열|Sucesiones aritméticas|等差数列", "meaning": "A common difference is the amount added at each step. Four terms have three gaps.|등차수열은 매번 같은 수를 더하는 수열이에요. 첫째항 a에서 넷째항까지는 세 번만 공차 b를 더해요.|La diferencia común se suma en cada paso. Hay tres saltos hasta el cuarto término.|每次增加的数叫公差。从第一项到第四项走三步。", "q": "a, a+b, a+2b, y", "expr": "a + 3 × b", "ia": "Y − 3 × B", "ib": "(Y − A) ÷ 3", "bridge": "a → a+b → a+2b → a+3b", "tip": "Count gaps, not terms.|항 네 개 사이의 빈칸은 세 개예요.|Cuenta los intervalos.|数间隔，不要数项数。",calc:(a,b)=>a+3*b},
{"title": "Complementary angles|여각|Ángulos complementarios|余角", "meaning": "Complementary angles fill a right angle. Here a and b are two parts of the first angle in degrees.|두 각을 합쳐 직각이 되면 서로 여각이에요. 한 각을 a도와 b도로 쪼갰다면 나머지는 90도에서 둘 다 뺀 값이에요.|Dos ángulos complementarios suman 90°. El primero mide a + b grados.|两角之和为90°时互为余角。第一个角为a+b度。", "q": "(a + b)° + y° = 90°", "expr": "90 − a − b", "ia": "90 − B − Y", "ib": "90 − A − Y", "bridge": "y = 90 − (a+b)", "tip": "A right angle is one quarter turn.|한 바퀴의 4분의 1이므로 360을 4로 나눠요.|Un ángulo recto es un cuarto de vuelta.|直角是四分之一圈。",calc:(a,b)=>90-a-b},
{"title": "Straight angles|평각과 보각|Ángulos suplementarios|补角", "meaning": "A straight turn is half a revolution. Supplementary angles sum to 180 degrees.|평각은 직선처럼 쭉 펴진 180도예요. 두 각의 합이 평각이면 서로 보각이라 해요. 첫 각은 a+b도예요.|Un ángulo llano mide 180°. Dos suplementarios lo completan.|平角为180°。互补的两个角合成平角。", "q": "(a + b)° + y° = 180°", "expr": "180 − a − b", "ia": "180 − B − Y", "ib": "180 − A − Y", "bridge": "y = 180 − (a+b)", "tip": "A straight line makes a half turn.|직선 위에서는 90도가 두 번 들어가요.|Una vuelta media son 180°.|平角等于两个直角。",calc:(a,b)=>180-a-b},
{"title": "Triangle angles|삼각형의 내각|Ángulos del triángulo|三角形内角", "meaning": "Interior angles are the three inside corners. Together they form a straight angle.|내각은 삼각형 안쪽의 각이에요. 세 모서리를 잘라 한 점에 나란히 모으면 180도가 돼요.|Los tres ángulos interiores juntos forman un ángulo llano.|三角形三个内角拼在一起是180°。", "q": "△　a°, b°, y°", "expr": "180 − (a + b)", "ia": "180 − B − Y", "ib": "180 − A − Y", "bridge": "a + b + y = 180", "tip": "All three interior angles must be positive.|계산한 각이 0 이하라면 세 각으로 삼각형을 만들 수 없어요.|Los tres ángulos deben ser positivos.|三个内角都要大于零。",calc:(a,b)=>180-a-b},
{"title": "Exterior angles|삼각형의 외각|Ángulo exterior|三角形外角", "meaning": "Extend one side. The exterior angle y equals the sum of the two remote interior angles.|한 변을 연장하면 바깥에 외각 y가 생겨요. 바로 옆 내각을 제외한 나머지 두 내각 a와 b를 더해요.|El ángulo exterior y suma los dos interiores no adyacentes.|外角y等于两个不相邻内角之和。", "q": "△　a°, b° → ∠ext = y°", "expr": "a + b", "ia": "Y − B", "ib": "Y − A", "bridge": "180 − [180 − (a+b)] = a+b", "tip": "Exclude the adjacent angle.|외각 바로 옆의 내각까지 더하지 마세요.|Excluye el ángulo contiguo.|不要加相邻内角。",calc:(a,b)=>a+b},
{"title": "Rectangle perimeter|직사각형 둘레|Perímetro rectangular|矩形周长", "meaning": "Perimeter is a trip around the boundary. Each side length appears twice.|둘레는 가장자리를 한 바퀴 돈 거리예요. 가로 a와 세로 b를 각각 두 번씩 지나가요.|El perímetro recorre el borde. Cada longitud aparece dos veces.|周长是沿边走一圈的长度。长和宽各算两次。", "q": "▭　a × b　P = y", "expr": "2 × (a + b)", "ia": "Y ÷ 2 − B", "ib": "Y ÷ 2 − A", "bridge": "a + b + a + b = 2(a+b)", "tip": "Use length units for perimeter.|둘레는 길이예요. 넓이 단위인 cm² 대신 cm를 써요.|Usa unidades de longitud.|周长用长度单位。",calc:(a,b)=>2*(a+b)},
{"title": "Triangle area|삼각형 넓이|Área del triángulo|三角形面积", "meaning": "Two identical triangles make a parallelogram. Use base 2a and perpendicular height b.|삼각형 두 개를 붙이면 평행사변형이 돼요. 밑변은 2a, 높이 b는 밑변에 직각인 거리예요. 넓이는 곱의 절반이에요.|La base es 2a y la altura perpendicular b. Toma la mitad del producto.|底为2a，垂直高度为b。三角形面积是底乘高的一半。", "q": "△　ℓ = 2a　h = b　A = y", "expr": "a × b", "ia": "Y ÷ B", "ib": "Y ÷ A", "bridge": "(2a × b) ÷ 2 = ab", "tip": "Use perpendicular height.|기울어진 변의 길이와 수직 높이를 구별하세요.|Usa la altura perpendicular.|用垂直高度。",calc:(a,b)=>a*b},
{"title": "Right triangles|피타고라스 정리|Teorema de Pitágoras|勾股定理", "meaning": "For perpendicular legs a and b, y is the square of the longest side, not its length.|직각을 끼고 있는 변 a와 b에 각각 정사각형을 그려 보세요. 두 넓이의 합이 빗변 위 정사각형의 넓이 y예요. 여기서는 빗변의 제곱을 구해요.|Para catetos a y b, y es el cuadrado de la hipotenusa.|直角边为a和b。y表示斜边的平方。", "q": "△ 90°　a² + b² = y", "expr": "a² + b²", "ia": "√(Y − B²)", "ib": "√(Y − A²)", "bridge": "c² = a² + b²　y = c²", "tip": "Only take the root to find c.|여기서 y를 구할 때는 루트를 씌우지 않아요.|Solo extrae la raíz para hallar c.|只在求c时开方。",calc:(a,b)=>a*a+b*b},
{"title": "Circle circumference|원의 둘레|Circunferencia|圆周长", "meaning": "A radius runs from center to edge. With radius a+b, y counts how many π fit the circumference.|반지름은 중심부터 원의 가장자리까지 거리예요. 반지름 a+b를 두 배 하면 지름이에요. 원주는 지름의 π배이니 π 앞의 수를 구해요.|Con radio a+b, el diámetro es el doble. Busca el coeficiente de π en la circunferencia.|半径为a+b，直径是半径的两倍。求周长中π的系数。", "q": "r = a + b　C = yπ", "expr": "2 × (a + b)", "ia": "Y ÷ 2 − B", "ib": "Y ÷ 2 − A", "bridge": "C = 2πr = 2π(a+b)", "tip": "The diameter is already twice the radius.|지름을 구한 뒤 다시 두 배 하지 마세요.|No dupliques otra vez el diámetro.|直径不必再乘二。",calc:(a,b)=>2*(a+b)},
{"title": "Circle area|원의 넓이|Área del círculo|圆面积", "meaning": "Area measures the inside. Square the entire radius a+b to find the coefficient of π.|넓이는 원 안을 덮는 양이에요. 반지름 a+b 전체를 제곱하고 π를 곱해요. 여기서는 π 앞의 수만 적어요.|Eleva el radio completo a+b al cuadrado para hallar el coeficiente de π.|面积等于π乘半径的平方。先把半径a+b相加。", "q": "r = a + b　A = yπ", "expr": "(a + b)²", "ia": "√Y − B", "ib": "√Y − A", "bridge": "A = π(a+b)² = π(a²+2ab+b²)", "tip": "Keep the middle term.|합을 제곱하면 가운데 2ab가 생겨요.|Conserva el término central.|不要漏掉中间项。",calc:(a,b)=>(a+b)**2},
{"title": "Box volume|직육면체 부피|Volumen de una caja|长方体体积", "meaning": "Volume counts unit cubes. Each layer has a times b cubes, and there are three layers.|부피는 단위 정육면체가 들어가는 개수예요. 한 층에 가로 a개, 세로 b개씩 채우고 세 층을 쌓아요.|Hay a por b cubos en cada una de tres capas.|每层有a乘b个小方块，共三层。", "q": "a × b × 3　V = y", "expr": "3 × a × b", "ia": "Y ÷ (3 × B)", "ib": "Y ÷ (3 × A)", "bridge": "V = (a × b) × 3", "tip": "Volume uses cubic units.|한 층의 넓이에 높이를 곱해야 부피가 돼요.|El volumen usa unidades cúbicas.|体积用立方单位。",calc:(a,b)=>3*a*b},
{"title": "Similar triangles|닮은 삼각형|Triángulos semejantes|相似三角形", "meaning": "Corresponding sides face equal angles. Scaling a side of length 2 to 2b multiplies every length by b.|닮은 도형은 모양이 같고 크기가 달라질 수 있어요. 같은 각의 맞은편이 대응변이에요. 2가 2b가 되면 다른 변 a도 b배 해요.|Los lados correspondientes miran ángulos iguales. Si 2 pasa a 2b, multiplica cada lado por b.|对应边面对相等的角。2变成2b时，其他边也乘b。", "q": "△ ∼ △　2 → 2b　a → y", "expr": "a × b", "ia": "Y ÷ B", "ib": "Y ÷ A", "bridge": "y / a = 2b / 2 = b", "tip": "Area scales by the square of the length factor.|길이는 b배, 넓이는 b²배예요. 여기서는 길이를 물어요.|El área cambia por el factor al cuadrado.|长度倍数与面积倍数不同。",calc:(a,b)=>a*b},
{"title": "Midpoint|선분의 중점|Punto medio|中点", "meaning": "The midpoint is halfway along a segment. Average the two x coordinates.|중점은 두 끝에서 같은 거리만큼 떨어진 선분 위의 점이에요. 두 x좌표를 더하고 2로 나누면 중점의 x좌표가 나와요.|La coordenada horizontal del punto medio es el promedio de las dos coordenadas x.|中点到两端距离相等。横坐标取两端横坐标的平均值。", "q": "(2a, 0)　(2b, 4)　M = (y, 2)", "expr": "a + b", "ia": "Y − B", "ib": "Y − A", "bridge": "(2a+2b)/2 = a+b", "tip": "Average each coordinate separately.|x와 y를 섞지 말고 가로끼리, 세로끼리 계산해요.|Promedia cada coordenada por separado.|横纵坐标分别平均。",calc:(a,b)=>a+b},
{"title": "Geometric sequences|등비수열|Progresiones geométricas|等比数列", "meaning": "A common ratio multiplies each term. Starting at a, multiply twice by b to reach the third term.|공비는 다음 항을 만들 때 매번 곱하는 수예요. 첫째항 a에서 셋째항까지 b를 두 번 곱해요.|La razón b multiplica cada término. Desde a se multiplica dos veces.|从首项a到第三项，公比b要乘两次。", "q": "a, ab, y　×b", "expr": "a × b²", "ia": "Y ÷ B²", "ib": "√(Y ÷ A)", "bridge": "a → ab → ab²", "tip": "Multiply twice, not three times.|첫째항에는 아직 공비를 곱하지 않았어요.|Multiplica solo dos veces.|到第三项只乘两次。",calc:(a,b)=>a*b*b},
{"title": "Series sums|등차수열의 합|Suma aritmética|等差数列求和", "meaning": "Pair opposite ends. Six evenly spaced terms with endpoints a and b make three equal pairs.|등차수열의 첫 항과 끝 항을 더해요. 양 끝에서 한 칸씩 안으로 와도 합은 같아요. 여섯 항은 세 쌍이에요.|Seis términos equidistantes forman tres parejas con suma a+b.|等差数列首尾配对，六项共三对，每对和为a+b。", "q": "u₁ = a　u₆ = b　S₆ = y", "expr": "3 × (a + b)", "ia": "Y ÷ 3 − B", "ib": "Y ÷ 3 − A", "bridge": "6(a+b)/2 = 3(a+b)", "tip": "Pairing works even for a fractional difference.|공차가 분수여도 양 끝을 짝짓는 방법은 같아요.|También funciona con diferencia fraccionaria.|公差是分数也能配对。",calc:(a,b)=>3*(a+b)},
{"title": "Quadratic values|이차함수의 값|Valores cuadráticos|二次函数值", "meaning": "A quadratic contains a squared input. Square the input before adding the constant.|이차함수는 입력값의 제곱이 들어가는 함수예요. a를 두 번 곱한 뒤 높이를 b만큼 올려요.|Eleva la entrada al cuadrado antes de sumar la constante.|先把输入a平方，再加常数b。", "q": "f(x) = x² + b　f(a) = y", "expr": "a² + b", "ia": "√(Y − B)", "ib": "Y − A²", "bridge": "f(a) = a · a + b", "tip": "Only the input is squared.|b까지 제곱하지 않도록 제곱 기호의 위치를 봐요.|Solo se eleva la entrada.|只平方输入值。",calc:(a,b)=>a*a+b},
{"title": "Vertex form|이차함수의 꼭짓점|Forma de vértice|顶点式", "meaning": "The vertex is the turning point. The square vanishes at x=a, giving minimum height y.|꼭짓점은 그래프가 내려가다가 다시 올라가는 지점이에요. 제곱은 음수가 될 수 없어서 x=a일 때 가장 낮아요.|El vértice es el mínimo aquí. El cuadrado se anula cuando x=a.|平方最小为零。x=a时达到顶点，最低高度为y。", "q": "f(x) = (x − a)² + 2a + b　min f = y", "expr": "2 × a + b", "ia": "(Y − B) ÷ 2", "ib": "Y − 2 × A", "bridge": "f(a) = 0² + 2a + b", "tip": "Distinguish the input from minimum height.|꼭짓점의 가로 위치 a와 최솟값 y는 달라요.|Distingue la posición y la altura.|区分顶点横坐标和最小值。",calc:(a,b)=>2*a+b},
{"title": "Sum of roots|두 근의 합|Suma de raíces|两根之和", "meaning": "A root makes a factor zero. Add the two roots to get y.|근은 곱을 0으로 만드는 수예요. 두 괄호를 하나씩 0으로 만드는 수를 찾아 더해요. 같은 근도 두 번 세요.|Cada raíz anula un factor. Suma ambas contando repeticiones.|分别令每个因式为零，再把两根相加，重根算两次。", "q": "(x − a)(x − b) = 0　x₁ + x₂ = y", "expr": "a + b", "ia": "Y − B", "ib": "Y − A", "bridge": "x₁ = a, x₂ = b → y = a+b", "tip": "The signs inside the brackets reverse.|x−a가 0이 되는 값은 −a가 아니라 a예요.|Cambia el signo del término constante.|注意括号内常数的符号。",calc:(a,b)=>a+b},
{"title": "Discriminant|판별식|Discriminante|判别式", "meaning": "The discriminant is the part under the square root in the quadratic formula. Its sign counts real roots.|판별식은 근의 공식에서 루트 안에 있는 값이에요. 양수면 서로 다른 두 실근, 0이면 중근, 음수면 실근이 없어요. 상수항은 −b예요.|El discriminante está bajo la raíz. Con constante −b, restar 4 por −b suma 4b.|判别式在求根公式的根号内。常数项为−b，所以减去负数变为加法。", "q": "x² + ax − b = 0　D = y", "expr": "a² + 4 × b", "ia": "√(Y − 4 × B)", "ib": "(Y − A²) ÷ 4", "bridge": "D = a² − 4(1)(−b)", "tip": "Keep the negative constant in parentheses.|상수항 −b를 괄호로 묶으면 마이너스 두 개가 보여요.|Usa paréntesis para la constante negativa.|负常数要加括号。",calc:(a,b)=>a*a+4*b},
{"title": "Radical equations|무리방정식|Ecuaciones radicales|根式方程", "meaning": "The square root asks for a nonnegative number whose square gives the input. Square both sides and check.|제곱근 기호는 제곱해서 안쪽 수가 되는 음이 아닌 값을 뜻해요. 양쪽을 제곱한 뒤 처음 식에도 맞는지 확인해요.|La raíz principal es no negativa. Eleva ambos lados al cuadrado y verifica.|算术平方根非负。两边平方后代回原式检验。", "q": "√(y − b) = a", "expr": "a² + b", "ia": "√(Y − B)", "ib": "Y − A²", "bridge": "y − b = a² → y = a²+b", "tip": "Squaring can introduce invalid solutions.|양변을 제곱하면 원래 없던 답이 생길 수도 있어요. 원래 식에 넣어 보세요.|Comprueba tras elevar al cuadrado.|平方后要验根。",calc:(a,b)=>a*a+b},
{"title": "Rational equations|분수방정식|Ecuaciones racionales|分式方程", "meaning": "A denominator cannot be zero. Multiply both sides by the positive denominator b.|분모는 나누는 수라서 0일 수 없어요. 양쪽에 분모 b를 곱하면 나눗셈이 사라져요.|El denominador no puede ser cero. Multiplica ambos lados por b.|分母不能为零。两边同乘正分母b。", "q": "(y + 1) / b = a", "expr": "a × b − 1", "ia": "(Y + 1) ÷ B", "ib": "(Y + 1) ÷ A", "bridge": "y + 1 = ab → y = ab−1", "tip": "Multiply the entire numerator as a unit.|분자 전체가 한 묶음이에요. 1도 분자 안에 있어요.|Trata el numerador como un grupo.|分子要看成整体。",calc:(a,b)=>a*b-1},
{"title": "Exponential growth|지수 성장|Crecimiento exponencial|指数增长", "meaning": "Doubling means multiplying by two each period. Start with a and double b times.|한 기간마다 두 배가 되면 매번 2를 곱해요. 처음 양이 a이고 b기간이 지나면 2를 b번 곱해요.|Empieza con a y duplica la cantidad b veces.|初始量为a，每期翻倍，共b期。", "q": "y = a · 2ᵇ", "expr": "a × 2^b", "ia": "Y ÷ 2^B", "ib": "log₂(Y ÷ A)", "bridge": "a → 2a → 4a → … → a · 2ᵇ", "tip": "After two periods the factor is four.|두 번 두 배가 되면 처음의 네 배예요. 처음 양을 첫 기간으로 세지 마세요.|Dos periodos dan un factor de cuatro.|两期后是原来的四倍。",calc:(a,b)=>a*2**b},
{"title": "Logarithms|로그|Logaritmos|对数", "meaning": "A logarithm asks for an exponent. Multiplying powers of two adds their exponents.|로그는 밑을 몇 번 곱했는지 묻는 기호예요. 밑이 2인 거듭제곱끼리 곱하면 2의 개수를 더해요.|Un logaritmo pide el exponente. Al multiplicar potencias de dos suma exponentes.|对数求指数。同底数幂相乘时指数相加。", "q": "log₂(2ᵃ · 2ᵇ) = y", "expr": "a + b", "ia": "Y − B", "ib": "Y − A", "bridge": "log₂(2ᵃ⁺ᵇ) = a + b", "tip": "The product rule does not apply to a sum.|로그 안이 곱셈인지 확인하세요. 덧셈에서는 이 규칙을 쓸 수 없어요.|La regla no sirve para una suma.|真数是和时不能用乘积法则。",calc:(a,b)=>a+b},
{"title": "Composition|합성함수|Composición|复合函数", "meaning": "Composition feeds one output into the next function. Work from the inside out.|합성함수는 첫 기계에서 나온 수를 다음 기계에 넣는 것과 같아요. 안쪽 g에 a를 넣고 나온 수를 f로 보내요.|La salida de g entra en f. Empieza por dentro.|先计算内层g，再把结果输入f。", "q": "g(x) = x + b　f(x) = 2x　f(g(a)) = y", "expr": "2 × (a + b)", "ia": "Y ÷ 2 − B", "ib": "Y ÷ 2 − A", "bridge": "g(a) = a+b → f(g(a)) = 2(a+b)", "tip": "Changing the order changes the result.|순서를 바꾸면 g(f(a))는 2a+b가 돼요.|El orden cambia el resultado.|顺序会影响结果。",calc:(a,b)=>2*(a+b)},
{"title": "Inverse functions|역함수|Funciones inversas|反函数", "meaning": "An inverse undoes the original rule. Recover the input by undoing subtraction first.|역함수는 결과에서 출발해 처음 넣었던 수를 찾아요. b를 뺀 결과가 a이면 b를 다시 더해요.|La inversa recupera la entrada. Deshaz la resta sumando b.|反函数从结果找回输入。减去b的逆操作是加上b。", "q": "f(x) = x − b　f⁻¹(a) = y", "expr": "a + b", "ia": "Y − B", "ib": "Y − A", "bridge": "f(y) = a → y − b = a", "tip": "An inverse function is not a reciprocal.|f⁻¹은 되돌리는 함수예요. 1/f와 달라요.|La función inversa no es el recíproco.|反函数不同于倒数。",calc:(a,b)=>a+b},
{"title": "Sine ratios|사인과 높이|Seno y altura|正弦与高度", "meaning": "Sine is opposite side divided by hypotenuse. At 30° the opposite side is half the hypotenuse.|사인은 각의 맞은편 변을 빗변으로 나눈 값이에요. 30도에서 빗변의 절반이 높이예요. 그 높이에 받침대 b를 더해요.|A 30° el cateto opuesto mide la mitad de la hipotenusa. Suma la base b.|正弦是对边除以斜边。30度时对边为斜边的一半，再加底座高度b。", "q": "y = 2a · sin(30°) + b", "expr": "a + b", "ia": "Y − B", "ib": "Y − A", "bridge": "sin(30°) = ½ → 2a × ½ + b", "tip": "Add the base after finding the rise.|받침대 높이는 기울어진 길이가 아니므로 마지막에 더해요.|Suma la base al final.|最后再加底座高度。",calc:(a,b)=>a+b},
{"title": "Cosine projections|코사인과 수평 거리|Proyección con coseno|余弦投影", "meaning": "Cosine compares adjacent side to hypotenuse. Two segments at 60° each project half their lengths.|코사인은 각에 붙은 밑변을 빗변으로 나눈 값이에요. 60도로 기울어진 두 선분의 수평 길이는 각각 원래 길이의 절반이에요.|El coseno compara el cateto adyacente con la hipotenusa. A 60° la proyección es la mitad.|余弦是邻边比斜边。60度时水平投影为长度的一半。", "q": "y = (2a + 2b) · cos(60°)", "expr": "a + b", "ia": "Y − B", "ib": "Y − A", "bridge": "cos(60°) = ½ → (2a+2b)/2", "tip": "Use degree mode for the ° symbol.|계산기에서는 각도를 도 단위로 설정하세요.|Usa el modo de grados.|计算器选角度制。",calc:(a,b)=>a+b},
{"title": "Tangent ratios|탄젠트와 경사|Tangente y pendiente|正切与坡度", "meaning": "Tangent measures rise per horizontal unit. Multiply by the horizontal distance to get height.|탄젠트는 가로 한 칸마다 올라가는 높이예요. 경사가 a이고 가로로 b칸 가면 높이는 그 곱이에요.|La tangente es subida por unidad horizontal. Multiplica por la distancia horizontal.|正切表示每一单位水平距离上升的高度，乘水平距离得到总高度。", "q": "tan θ = a　Δx = b　Δh = y", "expr": "a × b", "ia": "Y ÷ B", "ib": "Y ÷ A", "bridge": "Δh / b = a → Δh = ab", "tip": "Use horizontal distance, not the slanted side.|가로 거리는 빗변 길이와 달라요.|Usa la distancia horizontal.|使用水平距离。",calc:(a,b)=>a*b},
{"title": "Vector dot product|벡터의 내적|Producto escalar|向量点积", "meaning": "A vector records movement in two directions. Multiply matching components and add.|벡터는 가로와 세로 이동을 한 쌍으로 적은 것이에요. 내적은 같은 자리끼리 곱한 두 값을 더해 수 하나를 만들어요.|Multiplica las componentes correspondientes y suma los productos.|向量记录两个方向的位移。对应分量相乘再相加。", "q": "(a, b) · (2, 3) = y", "expr": "2 × a + 3 × b", "ia": "(Y − 3 × B) ÷ 2", "ib": "(Y − 2 × A) ÷ 3", "bridge": "a · 2 + b · 3 = 2a+3b", "tip": "A dot product gives a single number.|가로와 세로를 서로 바꿔 곱하지 마세요.|El resultado es un solo número.|对应位置相乘。",calc:(a,b)=>2*a+3*b},
{"title": "Limits|함수의 극한|Límites|极限", "meaning": "A limit is the value approached nearby. A polynomial has no break, so substitute the target.|극한은 x가 어떤 수에 가까워질 때 결과가 다가가는 값이에요. 여기서는 그래프가 끊기지 않는 다항식이라 a를 바로 넣어도 돼요.|El límite es el valor al que se acerca la función. En un polinomio sustituye directamente.|极限是函数趋近的值。多项式连续，可直接代入。", "q": "lim (x → a) (x² + bx) = y", "expr": "a² + b × a", "ia": "(√(B² + 4 × Y) − B) ÷ 2", "ib": "(Y − A²) ÷ A", "bridge": "a² + ba = a(a+b)", "tip": "Check continuity before substituting.|분모가 0이 되는 식은 바로 대입할 수 없어요.|Verifica continuidad antes de sustituir.|代入前检查连续性。",calc:(a,b)=>a*a+b*a},
{"title": "Average rate|평균변화율|Tasa media|平均变化率", "meaning": "Average rate divides output change by input change. The difference of squares cancels the interval length.|평균변화율은 함숫값의 차를 입력값의 차로 나눈 값이에요. x²에서 두 입력이 a와 a+b이면 제곱의 차를 b로 나눠요.|Divide el cambio de la función por el cambio de x. Factoriza la diferencia de cuadrados.|函数值的变化量除以输入变化量。利用平方差约去b。", "q": "f(x) = x²　[f(a+b) − f(a)] / b = y", "expr": "2 × a + b", "ia": "(Y − B) ÷ 2", "ib": "Y − 2 × A", "bridge": "[(a+b)²−a²]/b = (2ab+b²)/b", "tip": "The interval width is b.|변화량 b는 끝점 a+b에서 시작점 a를 뺀 값이에요.|La anchura es b.|区间宽度为b。",calc:(a,b)=>2*a+b},
{"title": "Derivatives|미분과 접선 기울기|Derivadas|导数", "meaning": "A derivative gives the slope at a point. The slope of x² is 2x and that of bx is b.|미분계수는 한 점에서 그래프에 그은 접선의 기울기예요. x²의 기울기는 2x이고 bx는 직선이라 기울기가 언제나 b예요.|La derivada da la pendiente local. Deriva x² como 2x y bx como b.|导数表示切线斜率。x²的导数为2x，bx的导数为b。", "q": "f(x) = x² + bx　f′(a) = y", "expr": "2 × a + b", "ia": "(Y − B) ÷ 2", "ib": "Y − 2 × A", "bridge": "f′(x) = 2x + b → f′(a) = 2a+b", "tip": "Differentiate before substituting.|먼저 x에 대해 미분하고 그다음 a를 넣어요.|Deriva antes de sustituir.|先求导再代入。",calc:(a,b)=>2*a+b},
{"title": "Definite integrals|정적분과 넓이|Integrales definidas|定积分", "meaning": "An integral adds signed areas. Here a rectangle and triangle are both above the axis.|정적분은 부호를 고려해 넓이를 더해요. 여기서는 그래프가 x축 위에 있어요. 가로 2, 높이 b인 직사각형에 밑변 2, 높이 2a인 삼각형을 더해요.|Suma el rectángulo de base 2 y altura b y el triángulo de base 2 y altura 2a.|定积分累计有向面积。这里相加的是宽2高b的矩形和底2高2a的三角形。", "q": "∫₀² (ax + b) dx = y", "expr": "2 × a + 2 × b", "ia": "Y ÷ 2 − B", "ib": "Y ÷ 2 − A", "bridge": "½ × 2 × 2a + 2b = 2a + 2b", "tip": "Include the rectangle as well.|기울어진 부분만 계산하면 아래쪽 직사각형이 빠져요.|Incluye también el rectángulo.|别漏掉矩形。",calc:(a,b)=>2*a+2*b},
{"title": "Counting principle|경우의 수와 곱의 법칙|Principio multiplicativo|乘法原理", "meaning": "Each first choice can pair with every second choice. Count the cells in a grid.|윗옷 a벌마다 바지 b벌을 모두 고를 수 있어요. 표에 한 가지 조합을 한 칸씩 적으면 전체 칸 수가 경우의 수예요.|Cada primera opción admite todas las segundas opciones. Cuenta las celdas de la tabla.|每个第一步选择都能搭配所有第二步选择，数表格中的格子。", "q": "|A| = a　|B| = b　|A × B| = y", "expr": "a × b", "ia": "Y ÷ B", "ib": "Y ÷ A", "bridge": "b + … + b = a × b", "tip": "The product assumes every pairing is allowed.|금지된 조합이 있으면 전체에서 빼야 해요.|Comprueba que todas las parejas sean válidas.|检查是否允许所有搭配。",calc:(a,b)=>a*b},
{"title": "Expected value|기댓값|Valor esperado|期望值", "meaning": "Expected value is a long-run average. With equal chances of 2a and 2b, average the two payouts.|기댓값은 같은 실험을 많이 반복했을 때 기대하는 평균이에요. 동전 앞뒤가 같은 확률로 나오고 점수가 2a와 2b라면 둘을 더해 반으로 나눠요.|Con dos premios igualmente probables, el valor esperado es su promedio.|期望是长期平均值。两种等可能的得分取平均。", "q": "X₁ = 2a, X₂ = 2b　p₁ = p₂ = ½　E(X) = y", "expr": "a + b", "ia": "Y − B", "ib": "Y − A", "bridge": "½ × 2a + ½ × 2b = a+b", "tip": "The average need not be a possible payout.|기댓값이 실제로 나올 수 있는 점수일 필요는 없어요.|El promedio puede no ser un premio posible.|期望不一定是可能的得分。",calc:(a,b)=>a+b},
{"title": "Weighted mean|가중평균|Media ponderada|加权平均", "meaning": "Weights count repetitions. One score of 3a and two of 3b share a total weight of three.|가중치는 각 값이 몇 번 들어가는지 알려 줘요. 3a가 한 번, 3b가 두 번이면 세 값을 더해 3으로 나눠요.|Los pesos cuentan repeticiones. Divide entre tres la suma de las tres notas.|权重表示出现次数。把三个分数相加除以三。", "q": "(3a + 3b + 3b)/3 = y", "expr": "a + 2 × b", "ia": "Y − 2 × B", "ib": "(Y − A) ÷ 2", "bridge": "(3a + 2 × 3b)/3 = a+2b", "tip": "Divide by total weight.|서로 다른 점수가 두 개여도 자료는 세 개예요.|Divide entre el peso total.|除以权重之和。",calc:(a,b)=>a+2*b},
{"title": "Population variance|모분산|Varianza poblacional|总体方差", "meaning": "Variance averages squared distances from the mean. For two values 2a and 2b the mean is a+b.|분산은 평균으로부터 떨어진 거리를 제곱한 뒤 평균한 값이에요. 두 값 2a와 2b의 평균은 a+b라서 거리가 둘 다 b−a예요. 여기서는 b가 더 커요.|La varianza promedia distancias al cuadrado. La media es a+b y b es mayor que a.|总体方差是离均差平方的平均。均值为a+b，这里b大于a。", "q": "σ²(2a, 2b) = y", "expr": "(b − a)²", "ia": "B − √Y", "ib": "A + √Y", "bridge": "[(a−b)²+(b−a)²]/2 = (b−a)²", "tip": "Population variance divides by the number of values.|모분산은 자료의 개수인 2로 나눠요. 표본분산과 구별하세요.|Divide entre dos para la población.|总体方差除以数据个数。",calc:(a,b)=>(b-a)**2}
]
const target=['Find the result|결과 구하기|Halla el resultado|求结果','Recover a|a를 거꾸로 찾기|Recupera a|反求a','Recover b|b를 거꾸로 찾기|Recupera b|反求b']
function values(u,a,b,m){
 const y=u.calc(a,b),symbol=['y','a','b'][m],answer=[y,a,b][m]
 const pair=['a = '+a+', b = '+b,'b = '+b+', y = '+y,'a = '+a+', y = '+y][m]
 const rule=[u.expr,u.ia,u.ib][m].toLowerCase()
 const sub=rule.replace(/[aby]/g,key=>{let n=({a,b,y})[key];return n<0?'('+n+')':n})
 const check=m?u.expr.replace(/[ab]/g,key=>({a,b})[key])+' = '+y:u.ia.replace(/[BY]/g,key=>{let n=({B:b,Y:y})[key];return n<0?'('+n+')':n})+' = '+a
 return {symbol,answer,pair,rule,sub,check,q:pair+'　·　'+symbol+' = ?',sol:symbol+' = '+sub+' = '+answer}
}
function concrete(u,a,b,y,m){
 const names={a:m===1?'□':a,b:m===2?'□':b,y:m===0?'□':y}
 return u.q.replace(/([0-9])([aby])/g,'$1×$2').replace(/([ab])([bx])/g,'$1×$2').replace(/(?<!t)[abyᵃᵇʸ]/g,key=>key==='ᵃ'||key==='ᵇ'||key==='ʸ'?'<sup>'+names[key==='ᵃ'?'a':key==='ᵇ'?'b':'y']+'</sup>':names[key])
}
function makeItem(j,level){
 let u=units[j-8],cap=[0,16,23,30,40][level],a=r(cap),b=r(cap)
 if(j===32){a=r(42+level*4);b=r(4+level)}
 if(valid7(j)){a=r(21+level*3);b=a+r(12+level*2)}
 if(j===45&&a===b)b++
 let m=level<=2?0:level===3?r(2)-1:r(2)
 let t=values(u,a,b,m)
 return [concrete(u,a,b,u.calc(a,b),m)+'<br><small>'+t.q+'</small>',t.answer,t.sol+'　✓ '+t.check]
}
const pos='a, b > 0',order='0 &lt; a &lt; b'
const intro='Find the missing value. Repeated boxes stand for the same number.|빈칸에 들어갈 수를 찾아요. 한 문제 안의 □는 모두 같은 수예요.|Usa la relación para hallar el valor que falta.|用下列关系求未知数。'
const how='Letters stand for numbers. Replace only the letters you know.|문자는 수를 대신해요. 먼저 주어진 문자만 숫자로 바꿔요.|Las letras representan números. Sustituye los conocidos.|字母代表数，只代入已知值。'
const words=[["Scale factor|배율|Factor de escala|倍数", "b"], ["Whole|전체량|Total|总量", "100a"], ["Distance|거리|Distancia|距离", "|−a−b|"], ["Common difference|공차|Diferencia común|公差", "b"], ["Right angle|직각|Ángulo recto|直角", "90°"], ["Half turn|반 바퀴|Media vuelta|半圈", "180°"], ["Interior sum|내각의 합|Suma interior|内角和", "180°"], ["Remote angles|이웃하지 않은 두 내각|Ángulos no adyacentes|不相邻内角", "a°, b°"], ["Perimeter|둘레|Perímetro|周长", "P"], ["Height|수직 높이|Altura|高", "b"], ["Hypotenuse|빗변|Hipotenusa|斜边", "c"], ["Diameter|지름|Diámetro|直径", "2(a+b)"], ["Radius|반지름|Radio|半径", "a+b"], ["Layers|층의 수|Capas|层数", "3"], ["Length ratio|닮음비|Razón de semejanza|相似比", "b"], ["Horizontal coordinate|가로 좌표|Coordenada horizontal|横坐标", "y"], ["Common ratio|공비|Razón común|公比", "b"], ["Number of pairs|쌍의 수|Número de pares|配对数", "3"], ["Input|입력값|Entrada|输入", "a"], ["Axis of symmetry|대칭축|Eje de simetría|对称轴", "x = a"], ["Roots|두 근|Raíces|两根", "a, b"], ["Constant term|상수항|Término constante|常数项", "−b"], ["Radicand|근호 안의 식|Radicando|被开方数", "y−b"], ["Denominator|분모|Denominador|分母", "b"], ["Periods|기간 수|Periodos|期数", "b"], ["Base|밑|Base|底数", "2"], ["Inner function|안쪽 함수|Función interior|内层函数", "g"], ["Original output|원래 함수의 출력값|Salida original|原函数输出", "a"], ["Hypotenuse|빗변|Hipotenusa|斜边", "2a"], ["Projection ratio|수평 성분의 비율|Factor de proyección|投影比", "½"], ["Horizontal change|가로 변화량|Cambio horizontal|水平变化量", "b"], ["Components|성분|Componentes|分量", "(a, b)"], ["Approach point|다가가는 값|Punto límite|趋近点", "a"], ["Interval width|구간의 길이|Ancho del intervalo|区间长度", "b"], ["Tangent slope|접선의 기울기|Pendiente tangente|切线斜率", "f′(a)"], ["Integration interval|적분 구간|Intervalo de integración|积分区间", "[0, 2]"], ["Choices at each stage|단계별 선택지 수|Opciones por etapa|每步选择数", "a, b"], ["Probability per outcome|각 결과의 확률|Probabilidad por resultado|每种结果的概率", "½"], ["Weights|가중치|Pesos|权重", "1, 2"], ["Mean|평균|Media|均值", "a+b"]]
tracks.push("Numbers & shapes|수와 도형|Números y figuras|数与图形","Ratios & functions|비율과 함수|Razones y funciones|比例与函数","Algebra & data|대수와 자료|Álgebra y datos|代数与数据")
units.push(
{"title": "Signed addition|정수의 덧셈|Suma de enteros|整数加法", "meaning": "Start at −a on a number line and move b steps right. Your landing point is the sum.|수직선에서 0보다 a칸 왼쪽인 −a에 서요. 양수 b를 더하면 오른쪽으로 b칸 움직여요. 도착한 위치가 합이에요.|Empieza en −a y avanza b pasos a la derecha. La llegada es la suma.|从−a向右移动b格，终点就是和。", "q": "−a + b = y", "expr": "b − a", "ia": "B − Y", "ib": "Y + A", "bridge": "−a + b = b − a", "tip": "Count steps, not marks.|출발점은 걸음 수에 넣지 않아요.|Cuenta pasos, no marcas.|起点不算一步。",calc:(a,b)=>b-a},
{"title": "Subtracting integers|정수의 뺄셈|Resta de enteros|整数减法", "meaning": "Subtracting a positive number means moving left. From a move b spaces left, even past zero.|기온이 a도에서 b도 내려가면 수직선에서 왼쪽으로 b칸 가요. 0을 지나면 영하가 돼요.|Desde a retrocede b pasos, incluso pasando por cero.|从a向左走b格，可以越过零。", "q": "a − b = y", "expr": "a − b", "ia": "Y + B", "ib": "A − Y", "bridge": "a − b = a + (−b)", "tip": "Order matters in subtraction.|앞뒤 수를 바꾸면 차의 부호도 바뀌어요.|Importa el orden de la resta.|交换两数会改变差的符号。",calc:(a,b)=>a-b},
{"title": "Negative products|음수의 곱셈|Producto con negativos|负数乘法", "meaning": "A loss of a points repeated b times is a total loss of ab points.|한 번에 a점씩 잃는 일을 b번 반복해요. 잃은 점수를 음수로 나타내면 −a를 b번 더한 값이에요.|Perder a puntos b veces equivale a perder ab puntos.|每次损失a分，共b次，总变化为负。", "q": "(−a) × b = y", "expr": "−a × b", "ia": "−Y ÷ B", "ib": "−Y ÷ A", "bridge": "−a × b = −(ab)", "tip": "One negative factor gives a negative product here.|두 수 중 하나만 음수이면 곱은 음수예요.|Un solo factor negativo da producto negativo.|两因数一正一负，积为负。",calc:(a,b)=>-a*b},
{"title": "Order of operations|혼합 계산|Jerarquía de operaciones|混合运算", "meaning": "A ticket costs a and each of two snacks costs b. Count the snacks first, then add the ticket.|입장료 a원과 한 개에 b원인 간식 두 개의 값을 합쳐요. 같은 값 두 개를 먼저 묶어 계산해요.|Una entrada cuesta a y dos meriendas cuestan b cada una. Multiplica primero.|门票a元，两份点心各b元。先算点心总价。", "q": "a + 2 × b = y", "expr": "a + 2 × b", "ia": "Y − 2 × B", "ib": "(Y − A) ÷ 2", "bridge": "a + b + b = a + 2b", "tip": "Only b is doubled.|입장료까지 두 배로 만들지 마세요.|Solo b se duplica.|只有b要乘二。",calc:(a,b)=>a+2*b},
{"title": "Multiples|배수와 묶음|Múltiplos|倍数", "meaning": "A multiple of a is made from whole groups of a. Count b equal rows of a dots.|한 줄에 점을 a개씩 놓고 b줄을 만들어요. 이렇게 같은 묶음을 몇 번 모아 얻는 수를 배수라고 해요.|Un múltiplo de a reúne b grupos iguales de a puntos.|每行a个点，共b行，总数是a的倍数。", "q": "a × b = y", "expr": "a × b", "ia": "Y ÷ B", "ib": "Y ÷ A", "bridge": "a + … + a = ab", "tip": "Count rows and dots per row separately.|줄 수와 한 줄의 점 수를 더하지 않고 곱해요.|Multiplica filas por puntos por fila.|行数乘每行个数。",calc:(a,b)=>a*b},
{"title": "Like fractions|분모가 같은 분수|Fracciones homogéneas|同分母分数", "meaning": "Each piece is one eighth. Combine a pieces and b pieces without changing their size. Enter the numerator.|한 판을 8조각으로 나눴어요. 같은 크기 조각을 a개와 b개 모으면 크기는 그대로이고 개수만 늘어요. 분자만 적어요.|Cada pieza es un octavo. Suma las cantidades y escribe el numerador.|每块是八分之一，合并块数，填写分子。", "q": "a/8 + b/8 = y/8", "expr": "a + b", "ia": "Y − B", "ib": "Y − A", "bridge": "a/8 + b/8 = (a+b)/8", "tip": "Keep the denominator 8 even for more than one whole.|한 판이 넘어도 한 조각의 크기는 8분의 1이에요.|El denominador sigue siendo 8.|超过一个整体时分母仍是8。",calc:(a,b)=>a+b},
{"title": "Unlike fractions|분모가 다른 분수|Fracciones heterogéneas|异分母分数", "meaning": "Cut each half into two quarters. Now combine a halves and b quarters in quarter units.|반 조각 하나를 다시 둘로 자르면 4분의 1 조각 두 개예요. 반 조각 a개를 작은 조각 2a개로 바꿔야 b개와 함께 셀 수 있어요.|Cada mitad son dos cuartos. Convierte a mitades en 2a cuartos y añade b.|每个二分之一等于两个四分之一，先通分再相加。", "q": "a/2 + b/4 = y/4", "expr": "2 × a + b", "ia": "(Y − B) ÷ 2", "ib": "Y − 2 × A", "bridge": "a/2 = 2a/4", "tip": "Multiply numerator and denominator together.|분모를 두 배 할 때 분자도 두 배 해야 원래 크기가 같아요.|Duplica numerador y denominador.|分子分母同时乘二。",calc:(a,b)=>2*a+b},
{"title": "Decimal place value|소수와 자릿값|Valor decimal|小数位值", "meaning": "Each tenth contains ten hundredths. Convert both quantities to hundredths before adding.|0.1 한 개는 0.01 열 개와 같아요. a개의 0.1을 0.01 단위로 바꾸고 b개를 더해요.|Una décima equivale a diez centésimas. Suma en centésimas.|一个十分之一是十个百分之一。统一成百分之一再加。", "q": "0.1 × a + 0.01 × b = 0.01 × y", "expr": "10 × a + b", "ia": "(Y − B) ÷ 10", "ib": "Y − 10 × A", "bridge": "0.1 = 10 × 0.01", "tip": "Use columns with the same place value.|소수점 위치를 맞춰 같은 자리끼리 더해요.|Alinea los puntos decimales.|小数点对齐。",calc:(a,b)=>10*a+b},
{"title": "Writing expressions|문자로 나타내기|Expresiones algebraicas|用字母表示数", "meaning": "Three bags hold a marbles each. Add b loose marbles. A letter stands for a number that can change.|한 봉지에 a개씩 든 구슬 세 봉지와 낱개 b개가 있어요. 구슬 수가 바뀌어도 같은 식을 쓸 수 있게 문자를 써요.|Tres bolsas de a canicas y b sueltas. Las letras permiten cambiar cantidades.|三袋各a颗，另有b颗。字母代表可变的数量。", "q": "3a + b = y", "expr": "3 × a + b", "ia": "(Y − B) ÷ 3", "ib": "Y − 3 × A", "bridge": "a + a + a + b = 3a + b", "tip": "3a means three groups of a.|3a는 3과 a를 붙인 숫자가 아니라 3과 a의 곱이에요.|3a significa tres grupos de a.|3a表示3乘a。",calc:(a,b)=>3*a+b},
{"title": "One-step equations|한 단계 방정식|Ecuaciones de un paso|一步方程", "meaning": "An unknown number plus a equals b. Subtract a from both sides to recover the number, which may be negative.|어떤 수 y에 a를 더하니 b가 됐어요. 양변에서 a를 똑같이 빼면 처음 수가 남아요. 그 수는 음수일 수도 있어요.|A un número y le sumas a y obtienes b. Resta a en ambos lados.|未知数y加上a得到b，两边同时减a。", "q": "y + a = b", "expr": "b − a", "ia": "B − Y", "ib": "Y + A", "bridge": "y + a − a = b − a", "tip": "Substitute into the original equation.|답을 처음 식의 빈칸에 넣어 양변이 같은지 확인해요.|Sustituye en la ecuación original.|代回原式检查。",calc:(a,b)=>b-a},
{"title": "Rectangle area|직사각형 넓이|Área rectangular|矩形面积", "meaning": "Area counts unit squares inside a shape. Each of b rows holds a squares.|한 변이 1인 정사각형을 빈틈없이 채워요. 한 줄에 a칸씩 b줄이면 안쪽을 덮는 칸 수가 넓이예요.|El área cuenta cuadrados unitarios. Hay b filas de a cuadrados.|每行a个单位正方形，共b行。总格数就是面积。", "q": "▭　a × b　A = y", "expr": "a × b", "ia": "Y ÷ B", "ib": "Y ÷ A", "bridge": "A = ab", "tip": "Count the inside, not the boundary.|둘레는 가장자리의 길이이고 넓이는 안쪽의 칸 수예요.|Cuenta el interior, no el borde.|面积数内部格子。",calc:(a,b)=>a*b},
{"title": "Arithmetic mean|산술평균|Media aritmética|算术平均数", "meaning": "Share two piles of 2a and 2b equally. The amount per pile after sharing is the mean.|2a개와 2b개가 든 두 바구니의 구슬을 한데 모아 똑같이 나눠요. 한 바구니에 돌아가는 수가 평균이에요.|Reparte dos montones de 2a y 2b por igual. Cada parte es la media.|把两堆2a和2b合起来平分，每份就是平均数。", "q": "(2a + 2b) / 2 = y", "expr": "a + b", "ia": "Y − B", "ib": "Y − A", "bridge": "(2a + 2b) ÷ 2 = a + b", "tip": "Divide the sum by the number of piles.|두 바구니의 합을 구한 다음 2로 나눠요.|Divide la suma entre dos.|总数除以堆数。",calc:(a,b)=>a+b},
{"title": "Unit rates|단위당 비율|Tasa unitaria|单位率", "meaning": "At a units of distance per hour, b hours give b equal stretches.|한 시간에 a km씩 같은 속도로 가면 b시간 동안 같은 거리를 b번 가요. 한 시간당 거리를 단위율이라고 해요.|A una velocidad de a km por hora recorres b tramos iguales en b horas.|每小时走a千米，b小时走b段等长的路。", "q": "a km/h × b h = y km", "expr": "a × b", "ia": "Y ÷ B", "ib": "Y ÷ A", "bridge": "km/h × h = km", "tip": "Match time units.|분을 시간으로 바꾼 뒤 계산해요.|Usa la misma unidad de tiempo.|先统一时间单位。",calc:(a,b)=>a*b},
{"title": "Equivalent ratios|동치인 비|Razones equivalentes|等价比", "meaning": "Multiply both quantities by the same number to keep the ratio unchanged.|두 양을 똑같이 세 배 하면 많아지는 양은 달라도 비는 같아요. 비의 앞과 뒤를 같은 순서로 읽어요.|Multiplica ambos términos por tres para mantener la razón.|比的前后项同时乘三，比值不变。", "q": "a : b = 3a : 3b　(a+b) × 3 = y", "expr": "3 × (a + b)", "ia": "Y ÷ 3 − B", "ib": "Y ÷ 3 − A", "bridge": "3a + 3b = 3(a+b)", "tip": "Scale both parts before adding.|한쪽만 세 배 하면 원래 비가 달라져요.|Escala ambas partes.|两项都要乘三。",calc:(a,b)=>3*(a+b)},
{"title": "Percent increase|백분율 증가|Aumento porcentual|百分比增加", "meaning": "Each percent of 100a is a. Add b such shares to the original amount.|원래 값 100a를 100칸으로 나누면 한 칸은 a예요. b퍼센트 증가했다면 b칸을 원래 값에 더해요.|El uno por ciento de 100a es a. Suma b partes al valor inicial.|100a的百分之一是a。把增加的b份加到原值。", "q": "100a × (1 + b/100) = y", "expr": "a × (100 + b)", "ia": "Y ÷ (100 + B)", "ib": "Y ÷ A − 100", "bridge": "100a + ab = a(100+b)", "tip": "Include the original amount.|증가량과 증가한 뒤의 전체 값을 구별해요.|Incluye la cantidad inicial.|别漏掉原值。",calc:(a,b)=>a*(100+b)},
{"title": "Percent discount|할인율|Descuento|折扣", "meaning": "Remove b of 100 equal shares of the original price. Pay for the rest.|가격을 100조각으로 나누고 그중 b조각을 빼요. 남은 조각 수에 한 조각의 값 a를 곱하면 실제 지불액이에요.|Quita b de cien partes y paga las restantes.|原价分成100份，减去b份，支付剩余部分。", "q": "100a × (1 − b/100) = y", "expr": "a × (100 − b)", "ia": "Y ÷ (100 − B)", "ib": "100 − Y ÷ A", "bridge": "100a − ab = a(100−b)", "tip": "Discount is subtracted.|할인율을 100에서 빼야 남은 비율이 나와요.|Resta el descuento.|用100减折扣百分数。",calc:(a,b)=>a*(100-b)},
{"title": "Distributive law|분배법칙|Propiedad distributiva|分配律", "meaning": "Two rows each contain a blue and b green squares. Count by rows or by color.|두 줄에 각각 파란 칸 a개와 초록 칸 b개가 있어요. 줄별로 세어도 색깔별로 세어도 전체는 같아요.|Dos filas tienen a cuadros azules y b verdes cada una. Cuenta por fila o color.|每行a个蓝格和b个绿格，共两行。按行或颜色数都一样。", "q": "2(a + b) = y", "expr": "2 × (a + b)", "ia": "Y ÷ 2 − B", "ib": "Y ÷ 2 − A", "bridge": "2(a+b) = 2a + 2b", "tip": "Multiply both terms.|괄호 안 두 항 모두에 2를 곱해요.|Multiplica ambos términos.|两项都要乘二。",calc:(a,b)=>2*(a+b)},
{"title": "Like terms|동류항 정리|Términos semejantes|合并同类项", "meaning": "A pair is worth two. Add the counts of pairs before multiplying by two.|한 묶음이 두 개인 물건을 a묶음과 b묶음 샀어요. 같은 묶음 수끼리 먼저 더해도 돼요. 문자 x도 같은 원리예요.|Cada par vale dos unidades. Suma los pares antes de multiplicar.|每组两个。先合并组数，再乘二。", "q": "x = 2　ax + bx = y", "expr": "2 × (a + b)", "ia": "Y ÷ 2 − B", "ib": "Y ÷ 2 − A", "bridge": "ax + bx = (a+b)x", "tip": "Keep the same variable.|x를 두 번 더해도 x²이 되지 않아요.|Conserva la variable.|合并后字母不变。",calc:(a,b)=>2*(a+b)},
{"title": "Two-step equations|두 단계 방정식|Ecuaciones de dos pasos|两步方程", "meaning": "Two equal shares and a fee of 2a total 2b. Subtract the fee and halve the rest.|어떤 수를 두 배 하고 2a를 더했더니 2b예요. 더한 수를 빼고 두 배를 되돌려 원래 수를 찾아요.|Resta 2a del total 2b y divide el resto por dos.|先减去2a，再把余数除以二。", "q": "2y + 2a = 2b", "expr": "b − a", "ia": "B − Y", "ib": "Y + A", "bridge": "2y = 2b − 2a", "tip": "Divide the entire remainder.|뺄셈 결과 전체를 2로 나눠요.|Divide toda la diferencia.|整个差除以二。",calc:(a,b)=>b-a},
{"title": "Inequality boundaries|부등식의 경계|Límite de desigualdad|不等式边界", "meaning": "The boundary is where equality holds. For x+a below b, solutions lie to its left.|x에 a를 더한 값이 b보다 작아야 해요. 두 값이 같아지는 위치 y를 먼저 구하면 답은 그 왼쪽이에요.|El límite y da la igualdad. Las soluciones de x+a menor que b quedan a la izquierda.|先求相等时的边界y，解在其左侧。", "q": "x + a < b　⇔　x < y", "expr": "b − a", "ia": "B − Y", "ib": "Y + A", "bridge": "x < b − a", "tip": "The open endpoint is excluded.|빈 점은 경계값 자체를 포함하지 않아요.|El punto abierto queda excluido.|空心点不包含端点。",calc:(a,b)=>b-a},
{"title": "Direct variation|정비례|Proporción directa|正比例", "meaning": "Each step right adds a units of height. The line passes through zero.|오른쪽으로 한 칸 갈 때마다 높이가 a씩 늘어요. 0에서 출발하므로 b칸 뒤 높이는 ab예요.|La recta pasa por el origen y sube a por paso.|直线过原点，每向右一格上升a。", "q": "f(x) = ax　f(b) = y", "expr": "a × b", "ia": "Y ÷ B", "ib": "Y ÷ A", "bridge": "f(b) / b = a", "tip": "The starting height is zero.|정비례 그래프는 원점을 지나야 해요.|La recta pasa por el origen.|正比例图像过原点。",calc:(a,b)=>a*b},
{"title": "Linear graphs|일차함수 그래프|Gráficas lineales|一次函数图像", "meaning": "Start at height b. Each step right adds a. Take two steps.|처음 높이 b에서 오른쪽으로 한 칸마다 a씩 올라가요. 두 칸 뒤 높이는 처음 높이와 올라간 양의 합이에요.|Empieza a altura b y sube a en cada uno de dos pasos.|起始高度为b，向右两格共上升2a。", "q": "f(x) = ax + b　f(2) = y", "expr": "2 × a + b", "ia": "(Y − B) ÷ 2", "ib": "Y − 2 × A", "bridge": "f(0) = b → f(2) = b + 2a", "tip": "Include the starting height.|올라간 양에 처음 높이를 더해요.|Incluye la altura inicial.|别漏掉初始高度。",calc:(a,b)=>2*a+b},
{"title": "Vertical angles|맞꼭지각|Ángulos opuestos|对顶角", "meaning": "When two lines cross, opposite angles are equal. Add both parts of the first angle.|두 직선이 만나 생긴 각 중 마주 보는 두 각은 같아요. 양쪽 모두 같은 옆 각과 합하면 180도이기 때문이에요.|Los opuestos son iguales porque ambos suplementan al mismo ángulo.|对顶角与同一邻角互补，所以相等。", "q": "∠1 = (a + b)°　∠3 = y°", "expr": "a + b", "ia": "Y − B", "ib": "Y − A", "bridge": "∠1 = ∠3", "tip": "Adjacent angles need not match.|바로 옆 각과 마주 보는 각을 구분해요.|Distingue el ángulo adyacente.|分清邻角和对顶角。",calc:(a,b)=>a+b},
{"title": "Parallelogram area|평행사변형의 넓이|Área del paralelogramo|平行四边形面积", "meaning": "Slide the triangular end to the other side. The area matches a rectangle of base a and height b.|한쪽 끝 삼각형을 잘라 반대편으로 옮기면 직사각형이 돼요. 밑변 a와 수직 높이 b를 곱해요.|Traslada el triángulo lateral para formar un rectángulo de base a y altura b.|把一端的三角形移到另一端，得到底a高b的矩形。", "q": "▱　ℓ = a　h = b　A = y", "expr": "a × b", "ia": "Y ÷ B", "ib": "Y ÷ A", "bridge": "A = ℓ × h", "tip": "Do not use the slanted side as the height.|높이는 기울어진 변이 아니라 밑변까지의 수직 거리예요.|Usa la altura perpendicular.|高必须垂直于底。",calc:(a,b)=>a*b},
{"title": "Square roots|제곱근|Raíces cuadradas|平方根", "meaning": "The principal square root of an area is the side of its square. Here a and b are positive.|정사각형의 넓이에서 한 변의 길이를 거꾸로 찾아요. a와 b가 양수라서 각각의 제곱에 루트를 씌우면 원래 길이가 돼요.|La raíz principal del área da el lado del cuadrado. a y b son positivos.|正方形面积的算术平方根就是边长。a和b为正数。", "q": "√(a²) + √(b²) = y", "expr": "a + b", "ia": "Y − B", "ib": "Y − A", "bridge": "√(a²) = a　(a > 0)", "tip": "Take each root separately.|루트 두 개를 더할 때 안의 수부터 더하면 안 돼요.|Calcula cada raíz por separado.|两个根号要分别计算。",calc:(a,b)=>a+b},
{"title": "Products of radicals|근호의 곱|Producto de radicales|根式乘法", "meaning": "For positive inputs the product of two roots is the root of the product.|양수의 제곱근끼리 곱하면 근호 안의 수끼리 먼저 곱해도 돼요. a²과 b²의 곱은 한 변이 ab인 정사각형의 넓이예요.|Para números positivos, multiplica dentro de la raíz.|正数的平方根相乘可把乘积放进同一个根号。", "q": "√(a² × b²) = y", "expr": "a × b", "ia": "Y ÷ B", "ib": "Y ÷ A", "bridge": "√((ab)²) = ab", "tip": "Products and sums follow different rules.|이 성질을 덧셈에 그대로 쓰지 마세요.|No apliques esta regla a sumas.|加法不能照搬这个规则。",calc:(a,b)=>a*b},
{"title": "Powers of ten|10의 거듭제곱|Potencias de diez|十的幂", "meaning": "The exponent counts factors of ten. Joining two products adds their counts.|지수는 10이 몇 개 곱해졌는지 세는 수예요. 두 묶음을 이어 붙이면 10의 개수를 더해요.|El exponente cuenta factores de diez. Suma las cantidades.|指数表示因数10的个数，两组相乘就把个数相加。", "q": "10ᵃ × 10ᵇ = 10ʸ", "expr": "a + b", "ia": "Y − B", "ib": "Y − A", "bridge": "10ᵃ × 10ᵇ = 10ᵃ⁺ᵇ", "tip": "Enter the exponent only.|답은 큰 수 전체가 아니라 지수만 적어요.|Escribe solo el exponente.|只填指数。",calc:(a,b)=>a+b},
{"title": "Square of a sum|합의 제곱|Cuadrado de una suma|完全平方", "meaning": "Split each side of a square into a and b. Two rectangles of area ab appear between the squares.|정사각형의 가로와 세로를 각각 a와 b로 나눠요. 작은 정사각형 두 개 사이에 넓이가 ab인 직사각형이 두 개 생겨요.|Divide cada lado en a y b. Aparecen dos rectángulos de área ab.|每边分成a和b，得到两个面积为ab的矩形。", "q": "(a + b)² = y", "expr": "(a + b)²", "ia": "√Y − B", "ib": "√Y − A", "bridge": "(a+b)² = a² + 2ab + b²", "tip": "Count both rectangles.|가운데 두 직사각형을 빠뜨리지 마세요.|Cuenta ambos rectángulos.|两个矩形都要算。",calc:(a,b)=>(a+b)**2},
{"title": "Difference of squares|제곱의 차|Diferencia de cuadrados|平方差", "meaning": "Remove a square of side a from a larger square of side b. Rearrange the remainder as a rectangle.|한 변이 b인 큰 정사각형에서 한 변이 a인 작은 정사각형을 빼요. 남은 두 조각을 붙이면 가로 b+a, 세로 b−a인 직사각형이 돼요.|Quita el cuadrado de lado a del de lado b. Reordena el resto como rectángulo.|从边长b的正方形剪去边长a的正方形，余下部分可拼成长方形。", "q": "(b + a)(b − a) = y", "expr": "b² − a²", "ia": "√(B² − Y)", "ib": "√(Y + A²)", "bridge": "(b+a)(b−a) = b² − a²", "tip": "Square each side before subtracting.|두 제곱의 차와 차의 제곱은 달라요.|No eleves la diferencia al cuadrado.|平方差不是差的平方。",calc:(a,b)=>b*b-a*a},
{"title": "Factoring|공통인수로 묶기|Factor común|提公因式", "meaning": "Two adjacent rectangles have the same height a. Combine widths b and 2 before multiplying.|높이가 같은 직사각형 두 개를 나란히 붙여요. 공통 높이 a는 한 번만 쓰고 너비 b와 2를 더해요.|Dos rectángulos tienen altura a. Suma sus bases b y 2.|两个矩形高度同为a，宽度相加得到b+2。", "q": "ab + 2a = y", "expr": "a × (b + 2)", "ia": "Y ÷ (B + 2)", "ib": "Y ÷ A − 2", "bridge": "ab + 2a = a(b+2)", "tip": "Expand to check.|다시 괄호를 풀어 두 항이 모두 나오는지 확인해요.|Distribuye para comprobar.|展开检验两项。",calc:(a,b)=>a*(b+2)},
{"title": "Roots of a quadratic|이차방정식의 두 근|Raíces cuadráticas|二次方程的根", "meaning": "Each bracket can become zero. Find the two x values and multiply them.|괄호 두 개의 곱이 0이면 적어도 하나가 0이에요. 괄호를 하나씩 0으로 만드는 x를 구한 뒤 두 근을 곱해요.|Iguala cada factor a cero y multiplica las raíces.|分别令各因式为零，再把两个根相乘。", "q": "(x − a)(x − b) = 0　x₁ × x₂ = y", "expr": "a × b", "ia": "Y ÷ B", "ib": "Y ÷ A", "bridge": "x₁ = a　x₂ = b", "tip": "Use the product, not the sum.|두 근이 같을 때도 두 번 곱해요.|Cuenta dos veces una raíz doble.|重根也要乘两次。",calc:(a,b)=>a*b},
{"title": "Parabolas|포물선과 대칭|Parábolas|抛物线", "meaning": "Squaring opposite inputs gives the same height. The line through zero is the symmetry axis.|서로 부호가 반대인 수를 제곱하면 같은 값이 돼요. 같은 높이에 두 점이 생겨 세로축을 기준으로 거울처럼 대칭이에요.|Entradas opuestas dan la misma altura. El eje vertical es el de simetría.|相反数的平方相等，图像关于纵轴对称。", "q": "f(x) = ax²　f(b) = y", "expr": "a × b²", "ia": "Y ÷ B²", "ib": "√(Y ÷ A)", "bridge": "f(b) = f(−b)", "tip": "Square the input before scaling.|제곱하는 것은 입력값 b이고 a는 나중에 곱해요.|Primero eleva b al cuadrado.|先平方b，再乘a。",calc:(a,b)=>a*b*b},
{"title": "Distance in the plane|두 점 사이의 거리|Distancia en el plano|平面距离", "meaning": "Horizontal and vertical movements make a right triangle. Find the squared distance from the origin.|원점에서 가로 a칸, 세로 b칸 움직이면 직각삼각형이 생겨요. 빗변이 두 점 사이 거리예요. 여기서는 거리의 제곱을 구해요.|Los desplazamientos forman un triángulo rectángulo. Halla la distancia al cuadrado.|横纵位移形成直角三角形，求距离的平方。", "q": "O(0,0)　P(a,b)　d² = y", "expr": "a² + b²", "ia": "√(Y − B²)", "ib": "√(Y − A²)", "bridge": "d² = (a−0)² + (b−0)²", "tip": "Check whether d or d² is requested.|거리와 거리의 제곱을 구별해요.|Distingue d de d².|分清距离与距离平方。",calc:(a,b)=>a*a+b*b},
{"title": "Similar areas|닮은 도형의 넓이비|Áreas semejantes|相似面积", "meaning": "Doubling each side doubles both rows and columns. Area scales by the square of the length factor.|가로를 b배, 세로도 b배 늘리면 칸 수는 b를 두 번 곱한 만큼 늘어나요. 처음 넓이 a에 b²을 곱해요.|Si cada longitud se multiplica por b, el área se multiplica por b al cuadrado.|长宽各扩大b倍，面积扩大b的平方倍。", "q": "A₁ = a　ℓ₂/ℓ₁ = b　A₂ = y", "expr": "a × b²", "ia": "Y ÷ B²", "ib": "√(Y ÷ A)", "bridge": "A₂ / A₁ = b²", "tip": "Length and area scale differently.|길이가 두 배면 넓이는 네 배예요.|Duplicar lados cuadruplica el área.|长度两倍，面积四倍。",calc:(a,b)=>a*b*b},
{"title": "Probability|확률과 전체 경우|Probabilidad|概率", "meaning": "There are a blue and b green counters. Draw one at random. Find the total number of equally likely outcomes before reducing the fraction.|파란 구슬 a개와 초록 구슬 b개 중 하나를 뽑아요. 모두 뽑힐 가능성이 같아요. 약분하기 전 분모에는 전체 구슬 수가 들어가요.|Hay a fichas azules y b verdes. Halla el total antes de simplificar la probabilidad.|有a个蓝球和b个绿球，等可能抽一个。求约分前分母的总数。", "q": "P(●) = a/y　y = a + b", "expr": "a + b", "ia": "Y − B", "ib": "Y − A", "bridge": "P(●) = a/(a+b)", "tip": "Include both colors in the total.|분모에 다른 색 구슬도 포함해야 해요.|Incluye ambos colores.|分母包括两种颜色。",calc:(a,b)=>a+b},
{"title": "Range of data|자료의 범위|Rango de datos|极差", "meaning": "The range is the distance between the maximum and minimum. A middle observation does not change that distance.|가장 큰 값에서 가장 작은 값을 빼면 자료가 퍼진 폭을 알 수 있어요. 그 사이에 있는 수는 양 끝의 거리를 바꾸지 않아요.|El rango es el máximo menos el mínimo. Un dato intermedio no lo cambia.|最大值减去最小值就是极差，中间的值不影响它。", "q": "{a, (a+b)/2, b}　R = y", "expr": "b − a", "ia": "B − Y", "ib": "Y + A", "bridge": "R = max − min", "tip": "Use only the endpoints.|모든 수를 더하는 평균과 구별해요.|Usa solo los extremos.|只用最大值和最小值。",calc:(a,b)=>b-a})
words.push(...[["Start|출발점|Inicio|起点", "-a"], ["Difference|차|Diferencia|差", "y"], ["Factor|인수|Factor|因数", "−a"], ["Product|곱|Producto|积", "2b"], ["Multiple|배수|Múltiplo|倍数", "ab"], ["Numerator|분자|Numerador|分子", "y"], ["Common denominator|공통분모|Denominador común|公分母", "4"], ["Hundredth|백분의 일|Centésima|百分之一", "0.01"], ["Coefficient|계수|Coeficiente|系数", "3"], ["Unknown|미지수|Incógnita|未知数", "y"], ["Area|넓이|Área|面积", "A"], ["Mean|평균|Media|平均数", "y"], ["Speed|속력|Velocidad|速度", "a"], ["Ratio|비|Razón|比", "a : b"], ["Increase|증가량|Aumento|增加量", "ab"], ["Remaining percent|남은 비율|Porcentaje restante|剩余百分比", "100−b"], ["Factor|공통인수|Factor común|公因数", "2"], ["Like terms|동류항|Términos semejantes|同类项", "ax, bx"], ["Solution|해|Solución|解", "y"], ["Boundary|경계값|Límite|边界", "y"], ["Constant of variation|비례상수|Constante|比例系数", "a"], ["Intercept|세로축 절편|Ordenada al origen|纵截距", "b"], ["Opposite angle|맞꼭지각|Ángulo opuesto|对顶角", "y"], ["Height|높이|Altura|高", "b"], ["Principal root|음이 아닌 제곱근|Raíz principal|算术平方根", "√(a²)"], ["Radicand|근호 안의 수|Radicando|被开方数", "a²b²"], ["Exponent|지수|Exponente|指数", "y"], ["Cross terms|가운데 항|Término cruzado|交叉项", "2ab"], ["Difference|차|Diferencia|差", "b−a"], ["Common factor|공통인수|Factor común|公因式", "a"], ["Product of roots|두 근의 곱|Producto de raíces|两根之积", "y"], ["Axis of symmetry|대칭축|Eje de simetría|对称轴", "x = 0"], ["Squared distance|거리의 제곱|Distancia al cuadrado|距离平方", "d²"], ["Scale factor|길이의 배율|Factor de escala|相似比", "b"], ["Total outcomes|전체 경우의 수|Total de casos|总结果数", "y"], ["Range|범위|Rango|极差", "y"]])
function buildUnits(){
 units.forEach((u,i)=>{
 const j=i+8,t=values(u,3,5,0),domain=valid7(j)?order:pos
 const steps=[
 ['Read the question|구할 값 찾기|Lee la pregunta|读题',u.meaning,u.q],
 ['Identify the values|주어진 값 표시하기|Identifica los datos|标出已知量',how,t.q],
 ['Build the rule|관계식 만들기|Forma la regla|建立关系',u.meaning,u.bridge],
 ['Calculate|순서대로 계산하기|Calcula|计算','Use parentheses first, then powers, products and sums.|괄호 안을 먼저 계산하고 거듭제곱, 곱셈과 나눗셈, 덧셈과 뺄셈 순으로 풀어요.|Primero paréntesis, luego potencias, productos y sumas.|先括号，再乘方、乘除、加减。',t.sol],
 ['Check in reverse|거꾸로 검산하기|Comprueba al revés|逆向检验','Recover the original a using your result and b.|방금 구한 y와 처음 주어진 b로 출발값 a가 다시 나오는지 확인해요.|Usa el resultado y b para recuperar a.|用结果和b反求a。', 'a = '+t.check]]
 const examples=[[2,4],[4,6],[5,7]].map(([a,b],idx)=>{
 let v=values(u,a,b,idx)
 return [target[idx],concrete(u,a,b,u.calc(a,b),idx)+'<br>'+v.q,[
 ['Start|출발식|Inicio|起式',u.meaning,u.bridge+'<br>y = '+u.expr],
 [idx?'Undo operations|계산 순서 되돌리기|Invierte las operaciones|逆运算':'Simplify|식 정리하기|Simplifica|化简',idx?'Undo the outer operation first. Choose the positive value.|가장 바깥 계산부터 되돌려요. 더했다면 빼고 곱했다면 나눠요. 제곱을 되돌릴 때는 조건에 맞는 양수를 골라요.|Deshaz primero la operación exterior y elige el valor positivo.|先逆转最外层运算，取符合条件的正值。':how,idx?u.calc(a,b)+' = '+u.expr.replace(/[ab]/g,key=>key===v.symbol?key:key==='a'?a:b)+'<br>'+v.symbol+' = '+v.rule:'y = '+v.sub],
 ['Substitute|값을 넣어 계산하기|Sustituye|代入',steps[3][1],v.sol]],v.check]})

 topics.push([u.title,u.meaning,u.q,t.q+'<br>'+t.sol])
 notes.push(words[i][0].split("|").map(w=>w+"　"+words[i][1]).join("|"))
 chapters.push({lead:u.meaning,vocab:words[i][0].split("|").map((w,l)=>w+"　"+words[i][1]+"<br>"+how.split('|')[l]+'<br>'+domain).join("|"),hint:u.tip,steps,examples,tips:[['Watch out|틀리기 쉬운 부분|Cuidado|注意',u.tip,u.bridge],['Allowed values|값의 조건|Valores permitidos|取值范围','Check the sign of each input.|거꾸로 구한 값이 아래 조건에 맞는지도 살펴보세요.|Revisa los signos y las condiciones.|检查结果是否符合条件。',domain]]})
 })
}
function openMath(j){
 const first=Math.floor(j/12)*12;
 return visibleNumber('math','lesson-',j,first+11) ?? visibleNumber('math','lesson-',first,first+11) ?? visibleNumber('math','lesson-',0,topics.length-1);
}
function visit(j, updateLocation=true){end9();
 j=openMath(j);if(j===k)return
 sheets[k]={code8,set,marks,answers,page,size,n,d}
 k=j
 if(updateLocation && location.hash!=='#lesson-'+j)history.pushState(null,'','#lesson-'+j)
 ;({code8=0,set=[],marks={},answers={},page=0,size=10,n=k>=84?10:100,d=1}=sheets[k]||{})
 delete sheets[k];render();window.scrollTo(0,0)
}

function linkedLesson(){
 const match=/^#lesson-(\d+)$/.exec(location.hash)
 const lesson=match?Number(match[1]):-1
 return lesson<topics.length?lesson:-1
}
function overview(){
 return tracks.map((track,j)=>{
 if(standalone8>=0&&school8(j*12)!==standalone8)return "";const list=events.filter(e=>year(e[2])===j),attempted=new Set(list.map(e=>e[2])).size
 return '<p><b>'+schoolName8(j*12)+' · '+T(track)+'</b>　'+attempted+' / 12<progress value="'+attempted+'" max=12></progress><small>'+T('Correct|정답|Aciertos|正确')+' '+list.filter(e=>e[1]).length+' / '+list.length+'</small></p>'}).join('')
}

let sheets={}
buildUnits()
const koreanHints=["센 점 위에 연필로 작은 표시를 해요. 같은 점을 두 번 세지 않게 돼요.", "하나를 더 놓고 수를 처음부터 다시 세어도 돼요. 익숙해지면 바로 다음 수를 말해요.", "손가락을 그 수만큼 펴고 하나만 접어요. 손가락이 하나도 안 남으면 0이에요.", "두 줄을 왼쪽 끝부터 맞춰요. 짝이 없는 점이 남은 줄의 수가 더 커요.", "첫 무더기의 수를 기억해요. 두 번째 무더기의 점을 하나씩 짚으며 이어서 세어요.", "처음에 있던 개수만큼 동그라미를 그려요. 빼는 수만큼 줄을 긋고 남은 것만 세어요.", "다섯 칸씩 두 줄을 그려요. 처음 수만큼 색칠한 뒤 하얀 칸만 세어요.", "처음 수에서 마지막 수까지 한 칸씩 뛰어요. 출발한 칸은 세지 않아요.", "막대 열 개를 고무줄 하나로 묶었어요. 묶음은 열씩 세고 낱개는 하나씩 세어요.", "신발 한 켤레를 그릴 때마다 신발이 두 짝씩 늘어요. 2, 4, 6처럼 세어요.", "한 손에 같은 수의 구슬을 쥐었다고 생각해요. 두 손을 모으면 몇 개일까요?", "긴 리본에서 짧은 리본과 겹치는 만큼을 가려요. 보이는 길이가 두 길이의 차이예요.", "백 묶음이 세 개면 먼저 300을 적어요. 낱개가 네 개면 십의 자리를 0으로 남겨 304예요.", "일의 자리끼리 먼저 더해요. 10개가 모이면 십의 자리에 1을 올려요.", "일의 자리에서 뺄 수 없으면 십 묶음 하나를 풀어 낱개 열 개로 바꿔요.", "두 번째 수에서 첫 번째 수를 빼요. 세 번째 수에서도 같은 만큼 뛰었는지 확인해요.", "한 접시에 담긴 수를 접시 수만큼 더해요. 반복해서 더한 것을 짧게 쓴 기호가 ×예요.", "둘씩 손을 잡아요. 모두 짝이 있으면 짝수라서 0, 한 명이 남으면 홀수라서 1을 써요.", "접시 두 개에 번갈아 하나씩 놓아요. 마지막에 한 접시에 담긴 개수만 써요.", "큰 동전을 한 개씩 짚으며 10, 20, 30으로 세고 작은 동전은 1씩 더해요.", "시계의 긴바늘이 한 바퀴 돌면 60분이에요. 시간 수만큼 60을 더하고 남은 분을 더해요.", "미터 줄자 한 개를 펼치면 100cm예요. 몇 개를 이어 붙였는지 세고 짧은 조각을 더해요.", "두 줄에서 점을 하나씩 짝지어 지워요. A에만 남은 점이 표 차이예요.", "삼각형 한 개의 테두리를 따라가며 세 변을 짚어요. 정사각형은 네 변씩 따로 세어요.", "가로로 의자를 몇 개 놓았나요? 같은 줄을 아래로 몇 번 놓았는지 세어 봐요.", "한 사람에게 한 개씩 나누는 일을 몇 바퀴 할 수 있나요? 그 수가 한 사람 몫이에요.", "곱셈을 거꾸로 읽어요. 전체를 이미 아는 수로 나누면 빈칸에 들어갈 짝이 나와요.", "일, 십, 백의 자리를 맞춰 적어요. 오른쪽부터 더하고 열 개씩 왼쪽으로 묶어 보내요.", "오른쪽부터 빼요. 낱개가 부족할 때 십 묶음도 없다면 먼저 백 묶음 하나를 십 묶음 열 개로 바꿔요.", "색칠한 것과 빈 것을 모두 세어요. 아래에 쓰는 분모는 전체 조각 수, 위의 1은 고른 한 조각이에요.", "아래 수는 모든 조각의 수예요. 위에 쓸 수는 안이 꽉 찬 동그라미만 세어요.", "가로와 세로를 한 번씩 걸으면 정원의 절반을 돌아요. 한 바퀴는 그 길이의 두 배예요.", "한 줄에 든 타일 수가 가로 길이예요. 같은 줄이 몇 줄인지 세어 곱하면 안쪽의 넓이가 돼요.", "예를 들어 2시 57분부터 3시까지는 60에서 57을 뺀 3분이에요. 3시 이후의 분을 이어 더해요.", "킬로그램 수 뒤에 0을 세 개 붙여 그램으로 읽어요. 이제 작은 무게도 같은 단위라 더할 수 있어요.", "낱개 세 자루는 상자 밖에 있어요. 상자마다 세 자루씩 더하면 너무 많아져요.", "천 단위 수 뒤에 세 자리를 마련해요. 남은 수를 오른쪽 끝에 쓰고 빈자리에 0을 채워요.", "양쪽에 있는 십의 배수까지 몇 칸인지 세어요. 거리가 같을 때는 큰 쪽을 골라요.", "열 개짜리 봉투와 낱개를 나눠 생각해요. 둘 다 같은 횟수만큼 반복해야 해요.", "나누는 수의 배수 중 처음 수를 넘지 않는 가장 큰 것을 빼요. 남은 수는 나누는 수보다 작아야 해요.", "한 조각마다 선을 하나씩 더 그어요. 칠한 조각 수도, 전체 조각 수도 똑같이 두 배가 돼요.", "분모는 조각의 크기를 알려 줘요. 같은 크기 조각을 합쳐도 한 조각의 크기는 달라지지 않아요.", "처음 색칠한 조각 중에서 빼는 개수만큼 지워요. 아직 색이 남은 조각을 세어요.", "1.3에는 한 묶음인 1과 낱개 0.1 세 개가 있어요. 한 묶음을 풀면 모두 13개예요.", "종이 모서리를 한 번 돌릴 때마다 90도예요. 네 번 돌리면 제자리로 돌아와 360도예요.", "곧은 선을 반원처럼 생각해요. 반원 180도에서 표시된 부분을 덜어 낸 나머지를 찾아요.", "접은 선에서 양쪽으로 같은 길이의 화살표를 그려요. 두 화살표의 길이를 합쳐요.", "다섯 점 사이에 화살표를 그리면 네 개예요. 첫 수에 한 번의 변화량을 네 번 더해요.", "전체를 같은 크기의 묶음으로 나눠요. 묶음 수와 한 묶음의 개수를 곱해 처음 수가 나오면 맞아요.", "한 번 뛸 때마다 첫 수만큼 커져요. 두 번째 수는 뛰는 횟수예요.", "두 수를 각각 나누어떨어지게 하는 수를 적어요. 두 목록에서 겹치는 수 중 가장 큰 것을 골라요.", "두 간격을 각각 한 번, 두 번, 세 번씩 늘려 적어요. 두 줄에 함께 나타나는 가장 작은 양수를 찾아요.", "위와 아래를 똑같은 수로 나눠야 크기가 같아요. 새 분모를 보고 몇으로 나눴는지 찾아도 돼요.", "반쪽마다 선을 하나 더 그으면 4분의 1이 두 개예요. 그래서 첫 분자만 두 배로 바꿔요.", "전체를 아래 수만큼 나눠 한 묶음의 크기를 정해요. 그 크기에 위 수를 곱해요.", "0.3과 0.4를 더하면 0.1이 세 개와 네 개예요. 이 문제의 답칸에는 개수인 7을 적어요.", "두 번째 수를 10과 나머지 곱으로 나눠요. 소수에 먼저 10을 곱하면 계산하기 쉬워요.", "높이는 밑변과 직각으로 만나는 길이예요. 기울어진 변의 길이를 높이로 쓰지 않아요.", "바닥의 가로와 세로를 곱해 한 층을 세어요. 바닥과 똑같은 층이 모두 세 층이에요.", "좌표의 앞 수는 가로, 뒤 수는 세로예요. 모퉁이까지 걸은 거리와 위로 걸은 거리를 더해요.", "왼쪽 비의 첫 수 1을 오른쪽 첫 수로 바꾸려면 몇 배 해야 할까요? 두 번째 수도 같은 배수로 바꿔요.", "가격표가 모두 같아요. 한 개 가격에 산 개수를 곱해서 영수증 금액이 나오면 맞아요.", "전체를 100으로 나눠 1%를 먼저 찾아요. 예를 들어 300의 2%는 3이 두 번이라서 6이에요.", "할인율이 4%라면 100%에서 4%를 덜어 96%를 내요. 할인액과 내는 돈을 구별해요.", "한 판을 4등분하면 4분의 1 조각이 네 개예요. 나눗셈은 그 작은 조각이 몇 번 들어가는지 묻고 있어요.", "두 수를 0.1짜리 조각 수로 바꾸면 정수끼리 나눌 수 있어요. 한쪽만 열 배 하면 답도 변해요.", "먼저 0도까지 몇 도 올라야 하는지 살펴요. 거기까지 못 가면 답은 여전히 음수예요.", "더한 수만큼 거꾸로 돌아가요. 찾아낸 처음 수를 빈칸에 넣고 다시 더해 확인해요.", "반지름 r 두 개를 이어 붙이면 지름이에요. 원주 C는 지름의 π배이므로 빈칸에는 지름만 적어요.", "한 변이 반지름 r인 정사각형의 넓이를 구해요. 원의 넓이 A는 그 넓이의 π배예요.", "높은 막대에서 낮은 막대로 조금씩 옮겨 높이를 같게 해요. 두 값의 한가운데가 평균이에요.", "공마다 뽑힐 기회가 같아요. 전체 공의 수는 아래에, 원하는 공인 ●의 개수는 위에 써요."]
const kids8=[["Counting dots|점 세기|Contar puntos|数点", "Touch each dot once. The last number tells how many.|점을 하나씩 손가락으로 짚어요. 마지막으로 말한 수가 점의 개수예요.|Toca cada punto una vez. El último número dice cuántos hay.|每个点数一次，最后的数就是总数。"], ["One more|하나 더|Uno más|多一个", "Add one block and say the next number.|쌓아 둔 블록에 하나를 더 놓아요. 바로 다음 수를 말해요.|Añade un bloque y di el número siguiente.|加一块积木，说出下一个数。"], ["One less|하나 덜|Uno menos|少一个", "Take one away and count what remains.|사과 한 개를 먹었어요. 남은 것은 처음 수 바로 앞의 수만큼이에요.|Quita uno y cuenta lo que queda.|拿走一个，数数还剩几个。"], ["Larger number|더 큰 수|Número mayor|较大的数", "Pair the dots. The row with dots left over has more. Write the larger number.|두 줄의 점을 하나씩 짝지어요. 점이 남는 쪽이 더 많아요. 더 큰 수를 써요.|Empareja los puntos. Escribe el número mayor.|将两排点一一配对，写出较大的数。"], ["Joining groups|모아서 더하기|Juntar grupos|合起来", "Join two groups of buttons. Count on from the first group.|단추 두 묶음을 모아요. 첫 묶음 수부터 이어 세면 빨라요.|Junta los botones y sigue contando desde el primer grupo.|把两组扣子合起来，从第一组接着数。"], ["Taking away|덜어 내기|Quitar|拿走", "Cross out the ones you give away. Count the rest.|친구에게 준 만큼 줄을 그어요. 줄이 없는 것만 세어 봐요.|Tacha los que regalas y cuenta el resto.|划去送出去的，只数剩下的。"], ["Make ten|10 만들기|Formar diez|凑十", "Ten fingers make a full set. How many more do you need?|손가락을 모두 펴면 열 개예요. 몇 개를 더 펴야 열 개일까요?|¿Cuántos dedos faltan para llegar a diez?|还要伸出几根手指才满十？"], ["Missing part|빈칸 채우기|Parte que falta|缺少的部分", "Count from the first number up to the total. Write the number of steps.|처음 수부터 합까지 한 칸씩 가요. 움직인 칸 수를 빈칸에 적어요.|Cuenta los pasos desde el inicio hasta el total.|从起点数到总数，把走的步数填进去。"], ["Tens and ones|십 묶음과 낱개|Decenas y unidades|十和一", "A bundle of ten sticks is one ten. Add the loose sticks.|막대 열 개를 묶으면 십 묶음 하나예요. 묶음 수를 세고 낱개를 더해요.|Cada paquete tiene diez palitos. Añade los sueltos.|十根小棒捆成一捆，再加散棒。"], ["Counting by twos|둘씩 세기|De dos en dos|两个两个数", "Shoes come in pairs. Add two for every pair.|신발 한 켤레는 두 짝이에요. 한 켤레가 늘 때마다 둘씩 세어요.|Cada par de zapatos añade dos.|一双鞋有两只，每次多两只。"], ["Doubles|같은 수 더하기|Dobles|加倍", "Put the same number on both hands. Count both groups.|두 접시에 딸기를 똑같이 놓아요. 같은 수를 두 번 더해요.|Pon la misma cantidad en dos platos y suma.|两个盘子放一样多的草莓，把两份相加。"], ["Compare lengths|길이 비교|Comparar longitudes|比较长度", "Start both ribbons at zero. Subtract the shorter length from the longer.|리본의 한쪽 끝을 맞춰요. 긴 리본에서 짧은 리본의 길이를 빼면 더 긴 부분만 남아요.|Alinea los extremos. Resta la longitud menor de la mayor.|对齐一端，长的减去短的就是相差的长度。"], ["Hundreds|백 묶음|Centenas|百位", "Ten bundles of ten make a hundred. Add the hundreds and the leftover count.|십 묶음 열 개가 백이에요. 백 묶음이 몇 개인지 보고 남은 수를 더해요.|Diez decenas forman cien. Suma lo que queda.|十个十是一百。数百位，再加剩下的。"], ["Two-digit sums|두 자리 수 덧셈|Sumas de dos cifras|两位数加法", "Add the ones first. Trade ten ones for one ten.|낱개끼리 먼저 더해요. 열 개가 모이면 묶음 하나로 바꿔 십의 자리에 보내요.|Suma unidades y cambia diez por una decena.|先加个位，满十向十位进一。"], ["Two-digit differences|두 자리 수 뺄셈|Resta de dos cifras|两位数减法", "If there are too few ones, open one ten into ten ones.|낱개가 부족하면 십 묶음 하나를 풀어서 낱개 열 개로 바꿔요.|Si faltan unidades cambia una decena por diez unidades.|个位不够减就从十位借一当十。"], ["Skip counting|뛰어 세기|Contar a saltos|跳数", "Find the distance between neighbors. Jump the same distance again.|옆 수까지 몇 칸 뛰었나요? 같은 만큼 한 번 더 뛰어 보세요.|Busca el salto entre vecinos y repítelo.|看相邻两个数差多少，再跳同样远。"], ["Equal groups|같은 수씩 묶기|Grupos iguales|相同的组", "Count how many groups and how many in each. Multiply them.|한 봉지마다 사탕 수가 같아요. 한 봉지의 수와 봉지 수를 곱하면 모두 몇 개인지 알아요.|Multiplica grupos por objetos de cada grupo.|每袋一样多，用袋数乘每袋的个数。"], ["Pairs and odd ones|짝과 홀수|Pares y sobrantes|配对与余数", "Make pairs. Write 0 if none remain or 1 if one remains.|둘씩 짝을 지어요. 남는 것이 없으면 0, 하나 남으면 1을 써요.|Forma parejas. Escribe 0 o 1 según lo que sobra.|两个一组，写出剩下的0或1。"], ["Half of a set|똑같이 둘로 나누기|La mitad|一半", "Share equally between two friends. Write one friend's share.|두 친구에게 하나씩 번갈아 나눠 줘요. 한 명이 받은 수가 절반이에요.|Reparte entre dos por igual. Escribe una parte.|平均分给两人，写出一人的份数。"], ["Coin values|동전 모으기|Valor de monedas|硬币总值", "Each dime is ten cents. Add pennies one cent at a time.|10센트 동전은 하나에 10센트예요. 1센트 동전은 한 개씩 더해요. 센트로 써요.|Cuenta monedas de diez y de un centavo. Responde en centavos.|先数十美分硬币，再加一美分硬币，写美分数。"], ["Hours and minutes|시간과 분|Horas y minutos|小时和分钟", "One trip of the minute hand takes 60 minutes. Add extra minutes.|긴바늘이 한 바퀴 돌면 60분이에요. 몇 바퀴인지 보고 더 지난 분을 더해요.|Una hora son 60 minutos. Añade los minutos extra.|一小时是60分钟，再加多出的分钟。"], ["Meters and centimeters|미터와 센티미터|Metros y centímetros|米和厘米", "One meter holds 100 centimeters. Convert before adding.|1미터에는 1센티미터가 100개 있어요. 먼저 모두 센티미터로 바꿔요.|Un metro son cien centímetros. Convierte antes de sumar.|一米是100厘米，先统一成厘米。"], ["Reading a bar chart|막대그래프 읽기|Leer barras|读条形图", "Read the two bar heights. How many more votes did the taller bar get?|두 막대의 높이를 읽어요. 높은 쪽이 몇 표 더 많은지 차이를 구해요.|Lee las dos alturas. ¿Cuántos votos más tiene la mayor?|读出两根柱子的高度，高的多几票？"], ["Sides of shapes|도형의 변 세기|Lados de figuras|数图形的边", "Each triangle has three sides and each square four. Count all sides of separate shapes.|삼각형은 변이 셋, 정사각형은 넷이에요. 떨어져 있는 도형들의 변을 모두 세어요.|Cada triángulo tiene tres lados y cada cuadrado cuatro. Suma todos.|三角形三条边，正方形四条边。分别数再相加。"], ["Times tables|곱셈구구|Tablas de multiplicar|乘法口诀", "Picture a row of chairs. Multiply the number in each row by the number of rows.|한 줄에 의자가 몇 개 있나요? 같은 줄이 몇 줄인지 보고 곱해요.|Multiplica las sillas por fila por el número de filas.|每排椅子数乘排数。"], ["Fair sharing|나누어 가지기|Reparto igual|平均分", "Divide the total equally among the people. Multiply back to check.|모두 몇 개인지 먼저 보고 사람 수로 나눠요. 한 명 몫을 사람 수만큼 모아 확인해요.|Divide entre las personas y comprueba multiplicando.|总数除以人数，再用乘法检查。"], ["Missing factor|곱셈 빈칸|Factor perdido|未知因数", "Which number of equal rows makes this total? Divide the total by one row.|한 줄의 수를 알아요. 전체를 한 줄의 수로 나누면 줄 수를 찾을 수 있어요.|Divide el total por la cantidad de una fila.|总数除以每排个数，得到排数。"], ["Three-digit addition|세 자리 수 덧셈|Suma de tres cifras|三位数加法", "Line up hundreds, tens and ones. Regroup ten of a kind.|일의 자리끼리, 십의 자리끼리 맞춰요. 열 개가 모이면 바로 왼쪽 자리로 하나 올려요.|Alinea centenas, decenas y unidades y reagrupa.|数位对齐，从个位加起，满十进一。"], ["Three-digit subtraction|세 자리 수 뺄셈|Resta de tres cifras|三位数减法", "Exchange a hundred for ten tens when needed. Add back to check.|십 묶음이 모자라면 백 하나를 십 묶음 열 개로 바꿔요. 뺀 수를 다시 더해 확인해요.|Cambia una centena por diez decenas cuando haga falta.|十位不够就从百位借一，再用加法验算。"], ["Unit fractions|단위분수|Fracciones unitarias|单位分数", "Cut one bar into equal parts. Write the bottom number for one piece.|한 판을 똑같이 나눠요. 그중 한 조각을 나타낼 때 아래에 적는 수는 전체 조각 수예요.|Divide una barra por igual. Escribe el denominador de una pieza.|整体平均分，写出一份的分母。"], ["Parts of a whole|색칠한 부분의 분수|Partes de un todo|部分与整体", "Count the shaded pieces. That count goes on top of the fraction.|똑같이 나눈 조각 중 색칠한 조각만 세어요. 그 수가 분수 위에 쓰는 분자예요.|Las partes coloreadas dan el numerador.|数出涂色的份数，填入分子。"], ["Rectangle perimeter|직사각형 둘레|Perímetro rectangular|长方形周长", "Walk all the way around a garden. Each side length is used twice.|정원을 한 바퀴 걸어요. 가로 두 번과 세로 두 번을 모두 더해요.|Da la vuelta al jardín. Cada lado se cuenta dos veces.|绕花园一圈，两条长和两条宽都要加。"], ["Rectangle area|직사각형 넓이|Área rectangular|长方形面积", "Count unit squares inside. Multiply rows by columns.|안쪽을 한 칸짜리 타일로 채워요. 한 줄의 칸 수와 줄 수를 곱해요.|Cuenta los cuadrados interiores multiplicando filas y columnas.|每行格数乘行数，得到内部格数。"], ["Elapsed time|걸린 시간|Tiempo transcurrido|经过时间", "Count from the starting minute to the next hour, then add the remaining minutes.|시작한 시각에서 다음 정각까지 몇 분인지 세고 그 뒤에 지난 분을 더해요.|Cuenta hasta la hora siguiente y suma los minutos restantes.|先数到下一个整点，再加剩下的分钟。"], ["Kilograms and grams|킬로그램과 그램|Kilos y gramos|千克和克", "One kilogram equals 1000 grams. Use grams for both parts.|1킬로그램은 1000그램이에요. 두 무게를 모두 그램으로 바꾼 뒤 합쳐요.|Un kilo equivale a mil gramos. Suma en gramos.|一千克等于1000克，统一成克再加。"], ["Two operations|두 번 계산하는 문제|Dos operaciones|两步运算", "Count equal boxes of pencils first, then add three loose pencils.|한 상자마다 연필이 똑같이 들어 있어요. 상자 속 연필을 먼저 세고 낱개 세 자루를 더해요.|Cuenta los lápices de las cajas y añade tres sueltos.|先算盒内铅笔总数，再加三支。"], ["Place value|큰 수의 자릿값|Valor posicional|大数的位值", "Write thousands first. Leave a zero in each empty place.|천 묶음을 먼저 쓰고 남은 자리를 채워요. 비어 있는 자리에는 0을 적어요.|Escribe los millares y pon cero en posiciones vacías.|先写千位，空位用零补齐。"], ["Rounding to tens|십의 자리로 반올림|Redondear a decenas|四舍五入到十位", "Look at the ones digit. At five or more go to the next ten.|일의 자리 숫자가 5 이상이면 다음 십으로 가요. 4 이하면 아래쪽 십에 머물러요.|Con cinco unidades o más sube a la siguiente decena.|个位满五向上取整，否则舍去个位。"], ["Multiply by parts|나누어 곱하기|Multiplicar por partes|拆分乘法", "Split a two-digit number into tens and ones. Multiply both parts and add.|두 자리 수를 십 묶음과 낱개로 나눠요. 두 부분에 각각 곱한 뒤 합쳐요.|Separa decenas y unidades, multiplica y suma.|拆成整十数和个位数，分别乘再加。"], ["Remainders|나머지|Residuos|余数", "Make as many full groups as possible. Write only what is left.|같은 크기 묶음을 최대한 많이 만들어요. 한 묶음이 못 되어 남은 수만 적어요.|Haz grupos completos y escribe solo lo que sobra.|尽量分成完整的组，只写剩余数。"], ["Equivalent fractions|크기가 같은 분수|Fracciones equivalentes|等值分数", "Cut every piece into two. Both the top and bottom counts double.|조각을 하나도 버리지 않고 모두 반으로 잘라요. 분자와 분모가 두 배여도 먹는 양은 같아요.|Divide cada pieza en dos. Numerador y denominador se duplican.|每份再平分，分子分母同时加倍。"], ["Adding fractions|같은 분모 더하기|Sumar fracciones|同分母相加", "Keep the piece size and add the shaded counts. Write the new numerator.|조각의 크기는 같아요. 분모는 그대로 두고 색칠한 개수만 더해 분자를 써요.|Mantén el denominador y suma los numeradores.|分母不变，分子相加。"], ["Subtracting fractions|같은 분모 빼기|Restar fracciones|同分母相减", "Take pieces away and count the rest. Write the numerator before simplifying.|같은 크기 조각을 덜어 내요. 남은 조각 수를 약분하기 전 분자에 적어요.|Quita piezas y escribe el numerador sin simplificar.|拿走几份，填约分前的分子。"], ["Tenths|소수 첫째 자리|Décimas|十分位", "Each whole has ten tenths. Count all the tenths including whole parts.|1 안에는 0.1이 열 개 있어요. 완성된 한 판도 열 조각으로 세어 보세요.|Una unidad tiene diez décimas. Cuenta todas.|一个整体有十个十分之一，算总份数。"], ["Right angles|직각과 회전|Ángulos rectos|直角旋转", "One quarter turn is 90 degrees. Count the degrees in several turns.|한 번에 직각만큼 돌면 90도예요. 몇 번 돌았는지 보고 회전한 각도를 모두 더해요.|Un cuarto de vuelta son 90 grados. Suma los giros.|每个直角90度，计算转过的总角度。"], ["Angles on a line|일직선 위의 각|Ángulos en una recta|平角", "Two adjacent angles on a straight line make 180 degrees. Find the missing part.|일직선 위의 두 각을 합치면 180도예요. 알고 있는 각을 빼면 남은 각을 찾아요.|Dos ángulos juntos forman 180 grados. Resta el conocido.|平角180度，减去已知角。"], ["Symmetry|선대칭과 점의 거리|Simetría|轴对称", "A point and its reflection are equally far from the mirror. Add both distances.|종이를 접은 선에서 점까지 거리를 재요. 반대편 짝도 같은 거리만큼 떨어져 있어 두 점 사이는 그 두 배예요.|Cada punto está a igual distancia del espejo. Suma las dos distancias.|对称点到对称轴距离相等，两点间距离是两倍。"], ["Growing patterns|늘어나는 규칙|Patrones crecientes|增长规律", "Find the amount added each time. Count the jumps before the fifth term.|옆 수와의 차이를 구해요. 첫째 수부터 다섯째 수까지는 네 번 뛰어요.|Busca el incremento. Hay cuatro saltos hasta el quinto término.|找出每次增加的数，到第五项要跳四次。"], ["Factors|약수 찾기|Divisores|因数", "A factor divides evenly. Find the partner that makes the given product.|남김없이 나누는 수를 약수라고 해요. 두 수를 곱해 전체가 되도록 빠진 짝을 찾아요.|Un divisor divide sin resto. Encuentra su pareja.|因数能整除原数，找出配对的因数。"], ["Multiples|배수 찾기|Múltiplos|倍数", "The first positive multiple is the number itself. Count equal jumps from zero.|0에서 같은 수만큼 뛰어요. 처음 도착한 수가 첫 번째 양의 배수예요.|Salta desde cero siempre la misma cantidad.|从零起每次跳相同的距离。"], ["Greatest common factor|최대공약수|Máximo común divisor|最大公因数", "Find the largest group size that splits both piles with nothing left.|두 무더기를 같은 크기의 묶음으로 나눠요. 양쪽 모두 남는 것이 없게 하는 가장 큰 묶음 수를 찾아요.|Busca el mayor tamaño que divide ambas cantidades sin resto.|找能同时整除两数的最大数。"], ["Least common multiple|최소공배수|Mínimo común múltiplo|最小公倍数", "Two bells repeat at different intervals. Find when they first ring together again.|두 종이 서로 다른 간격으로 울려요. 각 간격의 배수를 적고 처음 다시 만나는 수를 찾아요.|Busca el primer instante positivo en que ambas campanas vuelven a sonar.|分别列出倍数，找第一个相同的正数。"], ["Simplifying fractions|약분|Simplificar fracciones|约分", "Divide top and bottom by their greatest common factor. Write the reduced numerator.|분자와 분모를 최대공약수로 나눠요. 크기는 그대로예요. 더 줄일 수 없을 때의 분자만 써요.|Divide por el máximo común divisor y escribe el numerador reducido.|用最大公因数约分，填最简分数的分子。"], ["Common denominators|통분과 덧셈|Denominador común|通分相加", "Change halves to quarters. Add the numerators and keep the displayed denominator.|반 조각은 4분의 1 조각 두 개예요. 조각 크기를 맞춘 뒤 분자끼리 더해요. 제시된 분모는 그대로 둬요.|Convierte medios en cuartos y suma los numeradores.|把二分之一换成两个四分之一再相加。"], ["Fraction of a group|어떤 수의 분수만큼|Fracción de un grupo|一个数的几分之几", "Share equally by the bottom number. Take as many shares as the top number.|분모만큼 똑같이 나눈 다음 분자에 적힌 수만큼의 묶음을 가져와요.|Divide por el denominador y toma tantas partes como indica el numerador.|按分母平均分，再取分子表示的份数。"], ["Decimal addition|소수의 덧셈|Suma decimal|小数加法", "Convert both amounts to tenths. Write how many tenths make the total.|두 소수를 각각 0.1이 몇 개인지로 읽어요. 합이 0.1 몇 개인지 빈칸에 써요.|Suma las décimas. Escribe cuántas hay en total.|把两个小数换成十分之一的个数再相加。"], ["Decimal multiplication|소수의 곱셈|Multiplicación decimal|小数乘法", "A tenth times ten is one. Pair tenths with groups of ten.|0.1이 열 개면 1이에요. 10의 묶음마다 소수점을 한 칸 오른쪽으로 옮긴 값을 더해요.|Diez décimas hacen una unidad. Agrupa de diez en diez.|十个十分之一是一个整体，按十个一组计算。"], ["Triangle area|삼각형의 넓이|Área del triángulo|三角形面积", "A diagonal cuts a rectangle into two equal triangles. Halve the product of base and height.|직사각형을 대각선으로 자르면 똑같은 삼각형 두 개가 생겨요. 밑변과 높이를 곱한 값의 절반이 한 개의 넓이예요.|Una diagonal divide un rectángulo en dos triángulos iguales. Toma la mitad.|矩形沿对角线分成两个相同三角形，取面积的一半。"], ["Box volume|직육면체의 부피|Volumen de prismas|长方体体积", "Multiply the cubes in one layer by the number of layers.|한 층에 쌓인 작은 정육면체 수를 구해요. 같은 층을 몇 번 쌓았는지 곱해요.|Multiplica los cubos de una capa por el número de capas.|每层方块数乘层数。"], ["Coordinate grid|좌표 읽기|Coordenadas|坐标", "The first coordinate counts steps right and the second counts steps up. Add them for the grid walk.|첫 수만큼 오른쪽으로, 다음 수만큼 위로 걸어요. 대각선으로 가지 않을 때 전체 걸음 수를 구해요.|Camina a la derecha y luego hacia arriba. Suma los pasos.|先向右再向上，把步数相加。"], ["Ratios|비와 비율|Razones|比", "A recipe uses the same number of cups in each batch. Multiply both quantities by the batch count.|주스 한 병을 만드는 데 물과 과일이 필요해요. 병 수가 늘면 두 재료를 같은 배수로 늘려요.|Para repetir la receta multiplica ambos ingredientes por el mismo número.|按同一倍数增加两种材料。"], ["Unit price|한 개의 가격|Precio unitario|单价", "Divide the total cost by the number of equal items.|같은 가격의 물건을 여러 개 샀어요. 모두 낸 금액을 개수로 나누면 한 개의 가격이에요.|Divide el costo total por la cantidad de artículos.|总价除以数量得到单价。"], ["Percent|백분율|Porcentaje|百分数", "A percent counts parts out of one hundred. Find one part first.|전체를 100칸으로 똑같이 나눈 한 칸이 1%예요. 한 칸의 값에 필요한 칸 수를 곱해요.|Halla una de cien partes y multiplica por el porcentaje.|先求百分之一，再乘所需份数。"], ["Discounts|할인 가격|Descuentos|折扣价", "Subtract the discount from the original price. Keep the part still owed.|할인 금액은 내지 않아도 되는 돈이에요. 원래 값에서 할인 금액을 빼야 실제 내는 돈이 돼요.|Resta el descuento al precio original.|原价减去减免金额得到实付价。"], ["Fraction division|분수의 나눗셈|División de fracciones|分数除法", "How many equal pieces fit into the whole? Each whole contains as many unit fractions as the denominator.|한 판을 똑같이 자르면 분모만큼 조각이 나와요. 여러 판에 작은 조각이 모두 몇 개 들어가는지 세어요.|Cada entero contiene tantas fracciones unitarias como el denominador.|每个整体含有分母个单位分数。"], ["Decimal division|소수의 나눗셈|División decimal|小数除法", "Multiply both numbers by ten to make the divisor a whole number. The quotient stays the same.|나누는 수와 나누어지는 수를 모두 열 배 해요. 두 수의 비가 같아서 몫은 변하지 않아요.|Multiplica ambos números por diez. El cociente no cambia.|被除数和除数同时乘十，商不变。"], ["Signed temperatures|영하와 영상|Temperaturas|正负温度", "A temperature below zero is negative. Add the rise to find the new reading.|영하인 기온은 0보다 작아 음수로 나타내요. 온도가 오른 만큼 수직선에서 오른쪽으로 이동해요.|Desde una temperatura negativa avanza hacia la derecha.|从零下温度开始向右移动。"], ["Simple equations|미지수 구하기|Ecuaciones sencillas|简易方程", "Undo the addition by subtracting the same amount from the total.|빈칸에 수를 더해 합이 나왔어요. 합에서 더한 수를 빼면 처음 값을 찾을 수 있어요.|Resta del total la cantidad que sumaste.|从和中减去已知加数。"], ["Circumference|원주와 지름|Circunferencia|圆周长", "The distance around a circle is π times its diameter. Write the number before π.|원의 가장자리를 한 바퀴 돈 길이가 원주예요. 지름에 원주율 π를 곱해요. π 앞의 수만 써요.|La circunferencia es π por diámetro. Escribe el coeficiente de π.|周长等于直径乘π。只填π前的数。"], ["Circle area|원의 넓이|Área del círculo|圆面积", "Square the radius and multiply by π. Write only the coefficient of π.|원의 중심에서 가장자리까지 길이가 반지름이에요. 반지름을 두 번 곱하고 π를 붙여요. π 앞의 수만 적어요.|Eleva el radio al cuadrado. Escribe el coeficiente de π.|半径平方乘π，填π前的数。"], ["Mean and sum|평균과 합|Media y suma|平均数与总和", "Distribute the total equally. Divide by the number of values, including repeated ones.|점수를 모두 모아 똑같이 나눠요. 같은 점수도 한 사람씩 따로 세어요.|Divide el total por la cantidad de valores contando las repeticiones.|总和除以数据个数，重复值也要计入。"], ["Chance|가능성과 확률|Probabilidad|概率", "Count all equally likely counters. Write the numerator for blue before reducing.|구슬마다 뽑힐 기회가 같아요. 전체를 분모로 놓고 ●가 뽑힐 확률의 분자를 약분 전에 써요.|Cuenta las fichas azules para el numerador antes de simplificar.|写出抽中蓝球的概率在约分前的分子。"]]
const kid=k=>k>=84
const four=s=>[s,s,s,s].join('|')
const kidPrompt='Write the missing number.|빈칸에 들어갈 수를 써요.|Escribe el número que falta.|填写空缺的数。'
const kidTip='Try drawing it on paper and counting again.|종이에 그림을 그려 한 번 더 확인해요.|Dibújalo en papel y comprueba.|在纸上画一画再检查。'
function gcd8(a,b){return b?gcd8(b,a%b):a}
const dots8=n=>Array.from({length:n},(_,i)=>(i&&i%5===0?' ':'')+'●').join('')
function tiny8(i,a,b){
 let x=Math.max(a,b),z=Math.min(a,b),u=a+b,p=a*b,ten=10*a+b,h=100*a+b,g=gcd8(a,b),unit=a%5+2
 const f=(q,v,work,verify)=>[q,v,work+' = '+v,verify||q.replace('□','('+v+')')]
 const plus=(m,n)=>f(m+' + '+n+' = □',m+n,m+' + '+n,(m+n)+' − '+n+' = '+m)
 const sub=(m,n)=>f(m+' − '+n+' = □',m-n,m+' − '+n,(m-n)+' + '+n+' = '+m)
 const mul=(m,n)=>f(m+' × '+n+' = □',m*n,m+' × '+n,(m*n)+' ÷ '+n+' = '+m)
 const bars=(m,n)=>'A '+dots8(m)+'<br>B '+dots8(n)
 switch(i){
 case 0:return f(dots8(a)+' = □',a,Array.from({length:a},(_,j)=>j+1).join(', ')+' → □',dots8(a)+' → '+a)
 case 1:return plus(a,1)
 case 2:return sub(a,1)
 case 3:return f(a+' , '+b+' → □',x,z+' ≤ '+x+'　→　□',x+' ≥ '+z)
 case 4:return plus(a,b)
 case 5:return sub(u,b)
 case 6:return f(a+' + □ = 10',10-a,'10 − '+a)
 case 7:return f(a+' + □ = '+u,b,u+' − '+a)
 case 8:return f(a+' × 10 + '+b+' = □',ten,(10*a)+' + '+b)
 case 9:return f('2 × '+a+' = □',2*a,a+' + '+a)
 case 10:return plus(a,a)
 case 11:return f(u+' cm − '+a+' cm = □ cm',b,u+' − '+a)
 case 12:return f(a+' × 100 + '+b+' = □',h,(a*100)+' + '+b)
 case 13:return plus(10+a,20+b)
 case 14:return sub(40+a,10+b)
 case 15:return f([a,u,u+b,'□'].join(', '),a+3*b,(u+b)+' + '+b)
 case 16:return mul(a,b)
 case 17:return f(ten+' ÷ 2 → □ '+ ' (R)',ten%2,ten+' − '+2*Math.floor(ten/2),ten+' = 2 × '+Math.floor(ten/2)+' + '+ten%2)
 case 18:return f(2*a+' ÷ 2 = □',a,2*a+' ÷ 2',a+' + '+a+' = '+2*a)
 case 19:return f(a+' × 10¢ + '+b+' × 1¢ = □¢',ten,a*10+' + '+b)
 case 20:return f(a+' h '+b+' min = □ min',a*60+b,a+' × 60 + '+b)
 case 21:return f(a+' m '+b+' cm = □ cm',h,a*100+' + '+b)
 case 22:return f(bars(u,a)+'<br>A − B = □',b,u+' − '+a)
 case 23:return f(a+' △, '+b+' ▢ → □',a*3+b*4,a*3+' + '+b*4,'3 × '+a+' + 4 × '+b+' = '+(a*3+b*4))
 case 24:return mul(a,b)
 case 25:return f(p+' ÷ '+b+' = □',a,p+' ÷ '+b,a+' × '+b+' = '+p)
 case 26:return f(a+' × □ = '+p,b,p+' ÷ '+a)
 case 27:return plus(100+ten,200+10*b+a)
 case 28:return sub(500+ten,100+10*b+a)
 case 29:return f('●'+'○'.repeat(a)+' → 1/□',a+1,'1 + '+a,'1/'+(a+1)+' × '+(a+1)+' = 1')
 case 30:return f(dots8(a)+' '+ '○'.repeat(b)+'<br>● → □/'+u,a,u+' − '+b)
 case 31:return f('▭ '+a+' × '+b+'　P = □',2*u,u+' × 2')
 case 32:return f('▭ '+a+' × '+b+'　A = □',p,a+' × '+b)
 case 33:return f('2:'+String(60-a).padStart(2,'0')+' → 3:'+String(b).padStart(2,'0')+'　□ min',u,a+' + '+b)
 case 34:return f(a+' kg '+b+' g = □ g',1000*a+b,1000*a+' + '+b)
 case 35:return f(a+' × '+b+' + 3 = □',p+3,p+' + 3')
 case 36:return f(a+' × 1000 + '+b+' = □',a*1000+b,a*1000+' + '+b)
 case 37:return f(ten+' ≈ □ (10)',Math.round(ten/10)*10,b+(b>=5?' ≥ 5':' < 5')+' → '+(a+(b>=5?1:0))+' × 10')
 case 38:return f((10+a)+' × '+b+' = □',(10+a)*b,(10*b)+' + '+p)
 case 39:return f(ten+' ÷ '+(b+1)+' → □ (R)',ten%(b+1),ten+' − '+Math.floor(ten/(b+1))+' × '+(b+1))
 case 40:return f(a+'/'+u+' = □/'+2*u,2*a,a+' × 2')
 case 41:return f(a+'/'+(u+1)+' + '+b+'/'+(u+1)+' = □/'+(u+1),u,a+' + '+b)
 case 42:return f(u+'/'+(u+1)+' − '+b+'/'+(u+1)+' = □/'+(u+1),a,u+' − '+b)
 case 43:return f((ten/10).toFixed(1)+' = □ × 0.1',ten,a*10+' + '+b)
 case 44:return f(a+' × 90° = □°',90*a,a+' × 90')
 case 45:return f(10*a+'° + □° = 180°',180-10*a,'180 − '+10*a)
 case 46:return f('← '+a+' cm ┃ '+a+' cm →　□ cm',2*a,a+' + '+a)
 case 47:return f([a,u,u+b,u+2*b,'□'].join(', '),a+4*b,a+' + 4 × '+b)
 case 48:return f('□ × '+a+' = '+p,b,p+' ÷ '+a)
 case 49:return mul(a,b)
 case 50:case 51:{
 let m=a*unit,n=b*unit,v=g*unit
 return i===50?f('GCD('+m+', '+n+') = □',v,Array.from({length:v},(_,t)=>t+1).filter(t=>m%t===0&&n%t===0).join(', ')+' → GCD',m+' ÷ '+v+' = '+a/g+'　'+n+' ÷ '+v+' = '+b/g):f('LCM('+m+', '+n+') = □',m*n/v,m+' × '+n+' ÷ '+v,m*n/v+' = '+m+' × '+b/g+' = '+n+' × '+a/g)}
 case 52:return f(2*a+'/'+(2*u)+' = □/'+u/g,a/g,2*a+' ÷ '+2*g)
 case 53:return f(a+'/2 + '+b+'/4 = □/4',2*a+b,2*a+' + '+b)
 case 54:return f(a+'/'+(a+1)+' × '+((a+1)*b)+' = □',p,b+' × '+a)
 case 55:return f((a/10).toFixed(1)+' + '+(b/10).toFixed(1)+' = □ × 0.1',u,a+' + '+b)
 case 56:return f((a/10).toFixed(1)+' × '+(10*b)+' = □',p,a+' × '+b)
 case 57:return f('△ ℓ = '+(2*a)+'　h = '+b+'　A = □',p,2*a+' × '+b+' ÷ 2')
 case 58:return f(a+' × '+b+' × 3 = □',3*p,p+' × 3')
 case 59:return f('(0, 0) → ('+a+', 0) → ('+a+', '+b+')　□',u,a+' + '+b)
 case 60:return f('1 : '+a+' = '+b+' : □',p,b+' × '+a)
 case 61:return f('$'+p+' ÷ '+a+' = $□',b,p+' ÷ '+a)
 case 62:return f(100*a+' × '+b+'% = □',p,a+' × '+b)
 case 63:return f('$'+100*a+' × (1 − '+b+'%) = $□',100*a-p,100*a+' − '+p)
 case 64:return f(a+' ÷ (1/'+(b+1)+') = □',a*(b+1),a+' × '+(b+1))
 case 65:return f((p/10).toFixed(1)+' ÷ '+(b/10).toFixed(1)+' = □',a,p+' ÷ '+b)
 case 66:return f('−'+a+'°C + '+b+'°C = □°C',b-a,b+' − '+a)
 case 67:return f('□ + '+b+' = '+u,a,u+' − '+b)
 case 68:return f('r = '+a+'　C = □π',2*a,2+' × '+a)
 case 69:return f('r = '+a+'　A = □π',a*a,a+' × '+a)
 case 70:return f('('+2*a+' + '+2*b+') ÷ 2 = □',u,2*u+' ÷ 2')
 case 71:return f(dots8(a)+' '+'○'.repeat(b)+'<br>P(●) = □/'+u,a,u+' − '+b)
 }}
function small8(i){
 const grade=Math.floor(i/12),c=grade===0?[4,5,7,9][d-1]:[5,7,9,12][d-1]
 let a=r(c),b=r(c)
 if(i===3&&a===b)b=a===1?2:a-1
 if([8,13,14,17,19,27,28,36,37,39,43].includes(i)){a=r(Math.min(c,9));b=r(10)-1}
 if(i===44)a=r(4)
 if(i===45)a=r(17)
 if(i===24||i===25||i===26){a=r([5,7,9,12][d-1]);b=r([5,7,9,12][d-1])}
 if(i===33){a=r(5*d);b=r(5*d)}
 if(i===62||i===63)b=r(10*d)
 if(i===68||i===69)a=r(5*d)
 if(i===12||i===21||i===34||i===36)b=r(d*20)
 return tiny8(i,a,b).slice(0,3)
}
const kidNames=['Count & play|수와 놀이|Contar y jugar|数与游戏','Groups & measures|묶음과 측정|Grupos y medidas|分组与测量','Sharing & shapes|나눔과 도형|Repartos y figuras|均分与图形','Patterns & fractions|규칙과 분수|Patrones y fracciones|规律与分数','Factors & area|약수와 넓이|Divisores y área|因数与面积','Ratios & data|비율과 자료|Razones y datos|比率与数据']
function setupKids(){
 tracks.push(...kidNames)
 kids8.forEach(([title,story],i)=>{
 let [q,y,sol,ck]=tiny8(i,3,4)
 const acts=['Look|살펴보기|Observa|观察','Find the numbers|수 찾기|Busca los números|找数字','Work it out|계산하기|Calcula|计算','Fill in|빈칸에 쓰기|Completa|填入','Check|확인하기|Comprueba|验算']
 const tips=['Read aloud. What are you looking for?|무엇을 찾는지 소리 내어 읽어요.|Lee en voz alta. ¿Qué buscas?|读一读，要找什么？',story,'Try one small step at a time.|한 번에 한 가지씩 계산해요.|Haz una operación a la vez.|一步一步算。','Say what the number means.|찾은 수가 무엇을 뜻하는지 말해 봐요.|Explica qué representa el número.|说说数字的意思。',kidTip]
 tips[2]=tips[2].split('|').map((s,l)=>l===1?koreanHints[i]:s).join('|')
 const examples=[[2,3],[3,5],[4,2]].map(([a,b],j)=>{let [p,v,w,c]=tiny8(i,a,b);return [four('①②③'[j]),p,[[acts[1],story,p],[acts[2],tips[2],w],[acts[3],tips[3],String(v)]],c]})
 const sym=({3:'>',17:'R',23:'△ ▢',31:'P',32:'A',39:'R',50:'GCD',51:'LCM',57:'ℓ, h, A',68:'C',69:'A',71:'P(●)'})[i]||'□'
 topics.push([title,story,q,sol]);notes.push(story)
 chapters.push({lead:story,vocab:title.split('|').map((word,l)=>sym+'　'+word+'<br>'+story.split('|')[l]).join('|'),hint:kidPrompt,steps:acts.map((v,j)=>[v,tips[j],[q,q,sol,String(y),ck][j]]),examples,tips:[[acts[4],kidTip,ck]]})
 })
}
function kidQuick(i,num){
 let a=1+num%4,b=2+(num*3)%5
 if(i===3&&a===b)b++
 const [q,y,s]=tiny8(i,a,b)
 return {problem:q,question:T(kids8[i][1]),options:[y,y+1,y<=1?y+2:y-1],feedback:[s,T(kids8[i][1]),T(kidTip)]}
}
function art8(i,a,b){
 const [q,y]=tiny8(i,a,b),u=a+b,t=10*a+b
 const map={8:55,9:52,10:52,11:83,15:11,16:52,19:55,22:46,24:44,25:52,26:52,30:82,31:16,32:58,41:53,46:10,48:52,49:52,53:54,54:52,56:52,57:17,58:21,60:8,61:52,62:9,63:63,65:52,66:48,68:19,69:20,70:59,71:82}
 if([9,10].includes(i))return graph7(52,2,a,y)

 if([68,69].includes(i))return graph7(map[i],a,0,y)
 if(i===22)return [u,a].map((v,n)=>'<rect x="'+(90+n*160)+'" y="'+(200-v*12)+'" width="80" height="'+v*12+'" fill="'+(n?'#007467':'#1d53ac')+'"/><text x="'+(130+n*160)+'" y="'+(190-v*12)+'">'+v+'</text><text x="'+(130+n*160)+'" y="225">'+'AB'[n]+'</text>').join('')
 if(i===46)return graph7(10,a,a,2*a)
 if([11,41,53,15,22,30,71,54].includes(i)){}else if(map[i])return graph7(map[i],a,b,y)
 const B='#1d53ac',G='#007467',R='#a54015'
 let g=''
 const text=(x,h,s,c=B)=>g+='<text x="'+x+'" y="'+h+'" fill="'+c+'">'+s+'</text>'
 const rect=(x,h,w,z,c)=>g+='<rect x="'+x+'" y="'+h+'" width="'+w+'" height="'+z+'" rx="3" stroke="#607993" fill="'+c+'"/>'
 const dot=(x,h,c)=>g+='<circle cx="'+x+'" cy="'+h+'" r="10" fill="'+c+'"/>'
 const line=(x,h,w,z,c)=>g+='<path d="M'+x+' '+h+'L'+w+' '+z+'" stroke="'+c+'" stroke-width="3"/>'
 const row=(n,h,c,off=0)=>{for(let r=0;r<n;r++)dot(210+(r-(n-1)/2)*27,h,r<n-off?c:G)}
 if(i===11){rect(43,60,320,30,'#b7dbff');rect(43,134,320*a/u,30,'#abe5d8');text(202,48,u+' cm');text(43+160*a/u,191,a+' cm',G);text(203+160*a/u,153,'?')}
 else if(i===30||i===71){row(u,105,B,b);for(let v=a;v<u;v++)dot(210+(v-(u-1)/2)*27,105,'white'),g+='<circle cx="'+(210+(v-(u-1)/2)*27)+'" cy="105" r="10" fill="white" stroke="#28425b" stroke-width="2"/>';text(210,172,a+' / '+u)}
 else if(i===54){for(let j=0;j<a+1;j++)rect(44+j*330/(a+1),87,326/(a+1),58,j<a?'#b7dbff':'white');text(210,62,((a+1)*b)+' ÷ '+(a+1)+' = '+b);text(210,182,b+' × '+a)}
 else if([0,1,2,3,4,5,6,7,18].includes(i)){
 if(i===3||i===18){row(a,90,B);row(i===18?a:b,151,G)}
 else if(i===6){for(let r=0;r<10;r++){let x=112+r%5*48,h=89+Math.floor(r/5)*48;rect(x-20,h-20,40,40,'white');if(r<a)dot(x,h,B)}}
 else{let count=i===0?a:i===1?a+1:i===2?a:u
 row(count,113,B,i===1?1:[4,7].includes(i)?b:0)
 if(i===2||i===5)for(let r=count-(i===2?1:b);r<count;r++){let x=210+(r-(count-1)/2)*27;line(x-12,126,x+12,100,R)}}
 }else if([29,40,41,42,52,53,64].includes(i)){
 const den=i===29?a+1:i===53?4:i===64?b+1:u+(i===41||i===42?1:0)
 const n=i===29?1:i===53?2*a+b:i===64?den*a:(i===41||i===42)?u:a
 const rows=i===40||i===52?2:Math.ceil(n/den)
 for(let j=0;j<rows;j++){
 let num=(i===40&&j===1||i===52&&j===0)?den*2:den
 for(let k=0;k<num;k++){
 let h=115+(j-(rows-1)/2)*Math.min(45,170/rows),w=340/num
 let fill=i===40||i===52?k<a*num/den:k+j*den<n
 rect(40+w*k,h-12,w-1,24,fill?((i===41&&k>=a||i===53&&k+j*den>=2*a)?'#abe5d8':'#74b5ee'):'white')
 if(i===42&&k>=a&&k<u)line(40+w*k,h+12,40+w*(k+1),h-12,R)
 }}
 }else if(i===23){
 for(let j=0;j<a;j++){let x=210+(j-(a-1)/2)*48;g+='<polygon points="'+(x-19)+',106 '+x+',71 '+(x+19)+',106" stroke="'+B+'" fill="#bcdaf8"/>'}
 for(let j=0;j<b;j++)rect(193+(j-(b-1)/2)*48,132,34,34,'#abe5d8')
 }else if(i===20||i===33){
 for(let j=0;j<2;j++){let x=113+j*191
 g+='<circle cx="'+x+'" cy="113" r="74" fill="white" stroke="'+B+'" stroke-width="2"/>'
 for(let n=0;n<12;n++)g+='<circle cx="'+(x+64*Math.sin(Math.PI*n/6))+'" cy="'+(113-64*Math.cos(Math.PI*n/6))+'" r="2.5" fill="'+B+'"/>'
 let min=i===20?(j?a*60+b:0):(j?180+b:180-a)
 for(let [d,r,c] of [[720,39,B],[60,58,R]])line(x,113,x+r*Math.sin(2*Math.PI*min/d),113-r*Math.cos(2*Math.PI*min/d),c)
 text(x,53,12)}
 }else if(i===44||i===45){
 let angle=i===44?90*a:a*10
 for(let j=0;j<=angle;j+=2){let t=j*Math.PI/180;line(210,125,210+87*Math.cos(t),125-87*Math.sin(t),'#bdd9ff')}
 line(210,125,323,125,B);if(i===45)line(97,125,210,125,G)
 line(210,125,210+108*Math.cos(angle*Math.PI/180),125-108*Math.sin(angle*Math.PI/180),R)
 }else if(i===59){
 for(let j=0;j<=7;j++){line(56+34*j,17,56+34*j,199,'#dce5ee');line(56,199-26*j,294,199-26*j,'#dce5ee')}
 line(56,199,56+a*34,199,B);line(56+a*34,199,56+a*34,199-b*26,G);text(56+17*a,218,a);text(79+34*a,199-13*b,b,G)
 }else if([17,39,50,51].includes(i)){
 let m=a%5+2
 if(i>=50){text(210,92,[1,2,3,4].map(j=>a*m*j).join('　'));text(210,151,[1,2,3,4].map(j=>b*m*j).join('　'),G)
 if(i===50){g='';text(210,91,a*m+' = '+y+' × '+a*m/y);text(210,151,b*m+' = '+y+' × '+b*m/y,G)}}
 else{let d=i===17?2:b+1;rect(40,86,340*(t-y)/t,50,'#b7dbff');if(y)rect(40+340*(t-y)/t,86,340*y/t,50,'#f3bd92');text(210,172,d+' × '+Math.floor(t/d)+' + '+y)}
 }else if(i===15||i===47){let n=i===15?4:5;for(let j=0;j<n;j++){let x=55+j*75;rect(x-24,195-135*(a+j*b)/y,48,135*(a+j*b)/y,'#b9e5da');text(x,181-135*(a+j*b)/y,a+j*b)}}
 else{
 const components=({12:[100*a,b],13:[10+a,20+b],14:[y,b+10],21:[100*a,b],27:[100+t,200+10*b+a],28:[y,100+10*b+a],34:[1000*a,b],35:[a*b,3],36:[1000*a,b],37:[10*a,10*a+10],38:[10*b,a*b],43:[10*a,b],55:[a,b]})[i]||[a,b]
 if(i===37){line(42,120,378,120,B);dot(42+33.6*b,120,R);text(42,162,10*a);text(378,162,10*a+10);text(42+33.6*b,92,t,R)}
 else{let [p,r]=components,w=328*p/(p+r);rect(46,92,w,55,'#b7dbff');rect(46+w,92,328-w,55,'#abe5d8');text(120, 70,p);text(303, 70,r,G);line(120,77,46+w/2,100,B);line(303,77,210+w/2,100,G)}
 }
 text(210,247,y,G);return g
}
function kidsExplore(){
 let i=k-84,st=states7[k]??={a:3,b:4}
 const single=[0,1,2,6,9,10,18,29,44,45,46,68,69].includes(i)
 const ctrl=idx=>'<label for="kid'+idx+'">'+T(idx==='a'?'First number|첫 번째 수|Primer número|第一个数':'Second number|두 번째 수|Segundo número|第二个数')+'　<output></output></label><input class="range7" id="kid'+idx+'" type="range" min="1" max="'+(i===44?4:6)+'" value="'+st[idx]+'">'
 renderLesson($('#explore'), '<h2>'+T(kids8[i][1])+'</h2><div class="spread6"><figure><svg role="img" viewBox="0 0 420 258"></svg>'+ctrl('a')+(single?'':ctrl('b'))+'<figcaption>'+T('Move a slider and try again.|막대를 움직여 숫자를 바꿔 보세요.|Mueve el control e inténtalo otra vez.|移动滑块再试。')+'</figcaption></figure><div class="note6"><h3>'+T(kidPrompt)+'</h3><div class="eq6"></div><details><summary>'+T('Show me how|어떻게 풀까요?|Ver cómo|看方法')+'</summary><p></p></details><p>'+T(kidTip)+'</p></div></div>', 'afterbegin')
 function show(){let {a,b}=st,[q,v,s,c]=tiny8(i,a,b)
 renderLesson($('#explore svg'), art8(i,a,b));$('#explore svg').setAttribute('aria-label',T(topics[k][0])+' '+s)
 renderLesson($('.eq6'), q);renderLesson($('.note6 details p'), (L===1?koreanHints[i]+'<br>':'')+s+'<br>✓ '+c)
 for(let name of ['a','b'])if($('#kid'+name))$('#kid'+name).previousElementSibling.querySelector('output').textContent=st[name]}
 for(let name of ['a','b'])if($('#kid'+name))$('#kid'+name).oninput=e=>{st[name]=+e.target.value;show()}
 show()
}
const schools8=['Elementary|초등 수학|Primaria|小学数学','Middle School|중등 수학|Secundaria|初中数学','High School|고등 수학|Bachillerato|高中数学']
const ids8=['elementary','middle','high'],years8=[[7,8,9,10,11,12],[4,5,6],[0,1,2,3]]
const school8=j=>j>=84?0:j>=48?1:2
const schoolName8=j=>T(schools8[school8(j)])+' '+(years8[school8(j)].indexOf(year(j))+1)
const standalone8=-1
let seed8=null,code8=0
function rand8(){if(seed8===null)return Math.random();seed8=(Math.imul(seed8,1664525)+1013904223)>>>0;return seed8/4294967296}
const fresh8=()=>1+Math.floor(Math.random()*999999)
function pack8(j,level,count,code){
 let old=[k,d,seed8];k=j;d=level;seed8=(code*7919+j*7919*13+level*51731)>>>0
 try{
 let list=[],seen=new Set()
 for(let m=0;list.length<count;m++){
 let row=gen();if(list.length&&m<12&&row[0]===list[list.length-1][0])continue
 if(seen.has(row[0])&&m< (kid(k)?25:1000))continue
 if(m>=25&&kid(k))seen.clear()
 seen.add(row[0]);list.push(row);m=0
 }
 return list
 }finally{[k,d,seed8]=old}
}
const paperKinds=['Teaching guide|부모용 설명서|Guía familiar|家长讲义','Worksheets|학생용 문제지|Ejercicios|练习册','Answer key|정답과 풀이|Soluciones|答案与解法','Hint book|힌트 모음|Libro de pistas|提示册']
function paper8(){
 const c=school8(k),sel=(id,arr,v=0)=>'<select id="'+id+'">'+arr.map(([x,t])=>'<option value="'+x+'" '+(x===v?'selected':'')+'>'+t+'</option>').join('')+'</select>'
 const item=(label,field)=>'<label>'+T(label)+field+'</label>'
 const opts=[['lesson',T(topics[k][0])],['grade',schoolName8(k)+' · 12'],['all',T(schools8[c])+' · '+years8[c].length*12]]
 if(set.length)opts.unshift(['current',T('Current worksheet|화면에서 풀던 학습지|Hoja actual|当前练习')])
 renderLesson(dlg, '<div class="row"><h2>PDF · '+T('Print at home|집에서 인쇄하기|Imprimir en casa|家庭打印')+'</h2><button id="math-close">×</button></div><div id="sheetOpts">'+item('Scope|출력 범위|Alcance|范围',sel('scope8',opts,opts[0][0]))+'<div class="row">'+item('Level|난이도|Nivel|难度',sel('level8',[1,2,3,4].map(v=>[v,v]),d))+item('Per lesson|단원당 문제|Por lección|每课题数',sel('count8',[10,15,20,30,50,100,150,200].map(v=>[v,v]),10))+item('Per page|쪽당 문제|Por página|每页题数',sel('per8',[[10,10],[15,15]],size))+'</div><div class="row">'+item('Set number|세트 번호|N.º de serie|题组编号','<input id="code8" type="number" min="1" max="999999" required value="'+(code8||fresh8())+'">')+'<button id="spin8">'+T('New numbers|새 숫자로|Cambiar números|换数字')+'</button></div><small id="summary8"></small><p>'+T('Use the same set number, level and scope for matching sheets and answers. The guide includes worked examples.|문제지와 정답지는 같은 범위·난이도·세트 번호로 받으세요. 설명서에는 예제와 풀이가 들어 있어요.|Conserva el alcance, nivel y número para emparejar hojas y claves. La guía incluye ejemplos.|练习和答案请使用相同范围、难度和编号。讲义含例题。')+'</p><div class="choices">'+paperKinds.map((s,i)=>'<button class="'+(i===1?'primary':'')+'" data-pdf="'+i+'">'+T(s)+'</button>').join('')+'</div></div><p role="status" id="paperStatus"></p><a id="again8" hidden></a>')
 showDialog()
 const update=()=>{
 let scope=$('#scope8').value,live=scope==='current',amount=live?set.length:+$('#count8').value
 for(let id of ['level8','count8','per8','code8','spin8'])$('#'+id).disabled=live
 if(live){$('#count8').value=n;$('#level8').value=d;$('#per8').value=size;$('#code8').value=code8||1}
 const mult=scope==='grade'?12:scope==='all'?12*years8[c].length:1
 $('#summary8').textContent=T('Worksheet pages|문제지 예상 쪽수|Páginas de ejercicios|练习页数')+' '+mult*Math.ceil(amount/Number($('#per8').value))+'　·　'+amount*mult+' '+T('problems|문제|ejercicios|题')+(live?'　'+T('As shown|현재 순서 그대로|Orden actual|按当前顺序'):'')
 $('#again8').hidden=true
 }
 $('#sheetOpts').oninput=e=>{if(e.target.id==='scope8')$('#count8').value=10;update()};$('#spin8').onclick=()=>{$('#code8').value=fresh8();update()};update()
 dlg.querySelectorAll('[data-pdf]').forEach(btn=>btn.onclick=async()=>{
 if(!$('#code8').reportValidity())return
 const scope=$('#scope8').value,kind=+btn.dataset.pdf,level=+$('#level8').value,per=+$('#per8').value,code=+$('#code8').value,count=+$('#count8').value
 let list=scope==='all'?years8[c].flatMap(t=>Array.from({length:12},(_,i)=>12*t+i)):scope==='grade'?Array.from({length:12},(_,i)=>year(k)*12+i):[k]
 list=list.filter(j=>lessonVisible("math","lesson-"+j))
 const status=$('#paperStatus'),panel=$('#sheetOpts'),link=$('#again8')
 panel.inert=true;link.hidden=true
 const file='Linkers-'+ids8[c]+'-'+scope+'-'+(years8[c].indexOf(year(k))+1)+'-'+ordinal(k)+'-'+['Guide','Practice','Answers','Hints'][kind]+'-'+langs[L]+'-L'+level+'-'+(scope==='current'&&!code8?'LIVE':code)+'.pdf'
 try{
 let pdf=pdfWriter8()
 for(let i=0;i<list.length;i++){
 let j=list[i]
 if(!dlg.open||!status.isConnected)return
 status.textContent=T('Preparing|만드는 중|Preparando|正在生成')+' '+(i+1)+' / '+list.length
 let rows=scope==='current'?set:kind?pack8(j,level,count,code):[]
 await renderPaper8(pdf,j,kind,rows,per,level,scope==='current'?'● '+(code8||'LIVE'):code)
 await new Promise(r=>setTimeout(r,0))
 }
 if(!dlg.open||!status.isConnected)return
 let blob=pdf.finish(),url=URL.createObjectURL(blob)
 link.href=url;link.download=file;link.textContent=T('Download again|다시 다운로드|Descargar de nuevo|重新下载')+' · '+pdf.pages.length+' p';link.hidden=false;link.click()
 status.textContent=T('Open the PDF and select Print.|받은 PDF를 열어 인쇄를 선택하세요.|Abre el PDF e imprime.|打开PDF选择打印。')
 dlg.addEventListener('close',()=>setTimeout(()=>URL.revokeObjectURL(url),30000),{once:true})
 }catch(e){console.error(e);status.textContent=T('Could not create PDF. Try one lesson.|PDF 생성에 실패했습니다. 한 단원씩 시도하세요.|Prueba una lección.|请按单课重试。')}finally{panel.inert=false}
 })
}
function pdfWriter8(){
 const pieces=[],offset=[0],pages=[],enc=new TextEncoder()
 let len=0
 function add(x){let buf=typeof x==='string'?enc.encode(x):x;pieces.push(buf);len+=buf.size??buf.length}
 function obj(id,body){offset[id]=len;add(id+' 0 obj\n'+body+'\nendobj\n')}
 add('%PDF-1.4\n%âãÏÓ\n')
 return {pages,async push(canvas){
 const jpg=await new Promise(r=>canvas.toBlob(r,'image/jpeg',.89))
 if(!jpg)throw Error('JPEG')
 let id=pages.length*3+3;pages.push(id)
 obj(id,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /XObject << /I '+(id+1)+' 0 R >> >> /Contents '+(id+2)+' 0 R >>')
 offset[id+1]=len
 add((id+1)+' 0 obj\n<< /Type /XObject /Subtype /Image /Width '+canvas.width+' /Height '+canvas.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpg.size+' >>\nstream\n');add(jpg);add('\nendstream\nendobj\n')
 const cmd='q 612 0 0 792 0 0 cm /I Do Q'
 obj(id+2,'<< /Length '+cmd.length+' >>\nstream\n'+cmd+'\nendstream')
 },finish(){
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map(p=>p+' 0 R').join(' ')+'] >>')
 let pos=len;add('xref\n0 '+offset.length+'\n0000000000 65535 f \n');for(let i=1;i<offset.length;i++)add(String(offset[i]).padStart(10,'0')+' 00000 n \n')
 add('trailer\n<< /Size '+offset.length+' /Root 1 0 R >>\nstartxref\n'+pos+'\n%%EOF')
 return new Blob(pieces,{type:'application/pdf'})
 }}
}
function worksheetPrompt(j, equation) {
 return j===7 ? T('Find the larger root|더 큰 근을 구하세요|Halla la raíz mayor|求较大的根')+' · '+equation : equation
}
function plain8(s){
 return String(s).replace(/<br\s*\/?>/gi,' · ').replace(/<sup>(\d+)<\/sup>/g,(_,n)=>pow(n)).replace(/<sup>□<\/sup>/g,'^(□)').replace(/<\/?(?:small|b|strong|div|span)>/gi,'').replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('　',' ').replace(/\s+/g,' ').trim()
}
async function renderPaper8(pdf,j,kind,rows,per,level,code){
 const canvas=document.createElement('canvas');canvas.width=1224;canvas.height=1584
 const ctx=canvas.getContext('2d');ctx.scale(2,2)
 const ink='#1b1b2d',navy='#4d3db8',gray='#5e6072'
 let top=0,page=0
 const font=(size,bold=false)=>ctx.font=(bold?'650 ':'400 ')+size+'px "Apple SD Gothic Neo","Noto Sans CJK KR","Arial",sans-serif'
 const txt=(s,x,y,size,bold=false,color=ink,max=536)=>{font(size,bold);ctx.fillStyle=color;ctx.fillText(plain8(s),x,y,max)}
 const line=(x,y,z,t)=>{ctx.strokeStyle='#b4c3cf';ctx.lineWidth=.75;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(z,t);ctx.stroke()}
 function wrap(s,width,size,bold=false){
 font(size,bold);let list=[],row=''
 for(let token of plain8(s).split(/(\s+|[\u3400-\u9fff])/u)){
 if(!token)continue
 if(ctx.measureText(row+token).width>width&&row.trim()){list.push(row.trim());row=''}
 if(ctx.measureText(token).width>width){for(let ch of token){if(ctx.measureText(row+ch).width>width){list.push(row);row=''}row+=ch}}else row+=token
 }
 if(row.trim())list.push(row.trim());return list
 }
 function begin(){
 ctx.fillStyle='#fff';ctx.fillRect(0,0,612,792)
 txt('FORMA ACADEMY   /   LINKERS PROJECT 3.0',38,40,10,true,navy)
 txt(T(paperKinds[kind]),397,40,11,true,navy,174)
 txt(schoolName8(j)+'   ·   '+ordinal(j)+'   '+T(topics[j][0]),38,70,19,true,ink,530)
 line(38,82,574,82);line(38,744,574,744)
 txt('Good Mind Society   ·   Forma Academy',38,763,9,false,gray)
 txt((kind?'L'+level+'   ·   #'+code+'   ·   ':'')+ordinal(j)+' / '+(++page)+'     ·     p. '+(pdf.pages.length+1),370,763,10,true,navy,203);top=105
 }
 const flush=()=>pdf.push(canvas)
 async function paragraph(s,size=13,bold=false,color=ink,space=9){
 let lines=wrap(s,533,size,bold),step=size*1.47
 if(top+lines.length*step+(bold?28:0)>737){await flush();begin()}
 for(let t of lines){txt(t,39,top,size,bold,color);top+=step}top+=space
 }
 const ch=j===0?linearContent():chapters[j]
 if(!kind){
 begin()
 await paragraph(T(ch.lead),15,true,navy)
 const old=k;let pic,story,caption
 try{
 k=j
 if(j<3){;({pic,story,caption}=basePic8(j))}
 else if(kid(j)){pic=art8(j-84,3,4);story=T(kids8[j-84][1]);caption=tiny8(j-84,3,4)[2]}
 else{let [a,b]=[12,13,14,15,70].includes(j)?[30,40]:[3,5],m=model7(j,a,b);pic=graph7(j,a,b,m.y);story=m.why;caption=m.formula+' → '+m.eq}
 }finally{k=old}
 if(pic){
 let image=new Image()
 image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="840" height="516" viewBox="0 0 420 258"><style>text{font:600 17px sans-serif;text-anchor:middle;paint-order:stroke;stroke:white;stroke-width:3px}</style>'+pic.replace(/<(?=\s|[0-9])/g,'&lt;')+'</svg>')
 await image.decode();ctx.drawImage(image,146,top-8,320,197);top+=206
 }
 await paragraph(caption,14,true,navy)
 if(story!==T(ch.lead))await paragraph(story)
 await paragraph(T('Ask your child to explain the picture, then cover the answer and try again.|아이에게 그림을 자기 말로 설명해 달라고 해 보세요. 답을 가리고 다시 풀어 보세요.|Pide que explique el dibujo y vuelva a intentarlo tapando la respuesta.|请孩子说说图意，再盖住答案重做。'),12,false,gray)
 await paragraph(T('Vocabulary|용어 설명|Vocabulario|术语'),15,true,navy)
 await paragraph(T(ch.vocab))
 if(j<8)await paragraph(T(notes[j])+'  '+topics[j][2]+' → '+topics[j][3])
 await paragraph(T(ch.hint||topics[j][1]),12)
 for(let [idx,[title,body,eq]] of ch.steps.entries()){
 await paragraph((idx+1)+'. '+T(title),14,true,navy,2)
 await paragraph(T(body)+'   '+(eq||''))}
 for(let [i,[title,q,work,check]] of ch.examples.entries()){
 if(top>595){await flush();begin()}
 await paragraph(T('Example|예제|Ejemplo|例题')+' '+(i+1)+'   '+T(title)+'   '+q,14,true,navy)
 for(let [t,s,f] of work){if(typeof t==='number'){f=s;s=ch.steps[t][1];t=ch.steps[t][0]}
 await paragraph(T(t)+'   '+(s?T(s):'')+'   '+(f||''),12,false,ink,4)}
 await paragraph('✓ '+check,13,true,gray)}
 for(let [t,s,f] of ch.tips)await paragraph(T(t)+'   '+T(s)+'   '+(f||''),13,false,ink)
 await flush()
 }else{
 if(kind===3){
 let first=true
 for(let idx=0;idx<rows.length;idx++){
 let cues=clues(j,rows[idx]),blocks=cues.map((v,i)=>wrap((i+1)+'   '+v,494,11)),h=blocks.reduce((m,b)=>m+15*b.length+4,0)+19
 if(first||top+h>735){
 if(!first)await flush()
 first=false;begin()
 txt(T('Cover the next clues. Uncover one line at a time.|아래 힌트를 가리고 하나씩 확인하세요.|Tapa las pistas y descubre una a la vez.|盖住后面的提示，每次只看一条。'),39,top,12,true,navy);top+=22
 }
 line(38,top,574,top);top+=16;txt((idx+1)+'.',38,top,11,true,navy,34)
 blocks.forEach((b,i)=>{for(let v of b){txt(v,78,top,11,false,i===3?navy:ink,494);top+=15}top+=4})
 }
 if(!first)await flush()
 canvas.width=1;return
 }
 const step=kind===1?per:20
 for(let start=0;start<rows.length;start+=step){if(typeof dlg!=='undefined'&&!dlg.open)return;
 begin()
 if(kind===1)txt(T('Name|이름|Nombre|姓名')+' ___________________________     '+T('Date|날짜|Fecha|日期')+' _______________',39,103,12)
 else txt(T('Keep this page separate.|문제지와 따로 보관하세요.|Guarda esta página aparte.|请单独保管。'),39,103,12)
 let instr=kid(j)?T(kids8[j-84][1]):j<8?T(['Solve for x|x 구하기|Halla x|求 x','Write x with the sign and boundary|부등호와 경계값을 포함해 x의 범위를 쓰세요|Escribe el signo y el límite|写出不等号和边界值','Slope m|기울기 m|Pendiente m|斜率 m','Function value|함숫값|Valor|函数值','Solve for x|x 구하기|Halla x|求 x','Exponent n|지수 n|Exponente n|指数 n','Coefficient of x|x의 계수|Coeficiente de x|一次项系数','Larger root|더 큰 근|Raíz mayor|较大的根'][j]):units[j-8].q+'   '+(valid7(j)?order:pos)
 let ins=wrap(instr,534,11)
 ins.forEach((t,i)=>txt(t,39,122+i*14,11,false,gray))
 top=135+ins.length*14
 let height=(734-top)/Math.ceil(step/2)
 for(let idx=start;idx<Math.min(rows.length,start+step);idx++){
 let [q,v,sol,op]=rows[idx],col=(idx-start)%2,x=39+col*271,y=top+Math.floor((idx-start)/2)*height
 let content=kind===1?worksheetPrompt(j,q):((op?'x '+op+' ':'')+v+'   ·   '+sol)
 let size=kind===1?(kid(j)&&j<108?17:14):11
 let lines=wrap(content,234,size)
 while(lines.length*size*1.23>height-(kind===1?26:8)&&size>8){size-=.5;lines=wrap(content,234,size)}
 line(x,y,x+259,y);txt(idx+1+'.',x,y+16,10,true,navy,25)
 lines.forEach((s,i)=>txt(s,x+26,y+size+4+i*size*1.23,size,false,ink,232))
 if(kind===1)line(x+110,y+height-10,x+248,y+height-10)
 }
 await flush()
 }
 }
 canvas.width=1
}

const prefix8=standalone8<0?'':'linkers-'+standalone8+'-'
setupKids()
function basePic8(j){
 let temp=document.createElement('div'),old=labState[j]
 temp.hidden=true;renderLesson(temp, '<section id="explore"></section>');document.body.prepend(temp)
 try{
 labState[j]={v:[0,-3,6][j],closed:false};explore6()
 let get=s=>temp.querySelector(s).textContent
 let pic=temp.querySelector('svg').innerHTML,caption=get('h2')+' '+get('p'),story=get('details summary')+' '+temp.querySelector('details').lastChild.textContent
 for(let v of [[0,1,2],[-3,-2],[6,0,-3]][j]){labState[j].v=v;paint6();story+='  '+temp.querySelector('.eq6').innerHTML+'  '+get('.note6 p')}
 return {pic,story,caption}
 }finally{labState[j]=old;temp.remove()}
}
function hub8(){
 document.body.classList.toggle('young',kid(k))
 $('#hub8').setAttribute('aria-label', T('Math courses|수학 과정|Cursos de matemáticas|数学课程'))
 renderLesson($('#hub8'), schools8.map((school,i)=>'<button data-k="'+(years8[i][0]*12)+'"'+(school8(k)===i?' class="on" aria-current="true"':'')+'>'+T(school)+'</button>').join(''))
 $('#paper8').textContent='PDF · '+T('Print|인쇄|Imprimir|打印')
}

function guide(){return '<b>'+T('Words in this example|예제로 배우는 용어 설명|Vocabulario del ejemplo|例题词解')+'</b><br>'+T(notes[k])}
let size=10,page=0,answers={},marks={},events=[],goals=[10,30,150,1500],user='',dlg=document.createElement('dialog')
document.body.append(dlg)
const dashboard=()=>T('Dashboard|내 대시보드|Mi panel|学习面板'),local=()=>T('Profiles and progress stay in this browser only.|프로필과 기록은 이 브라우저에만 저장됩니다.|Los perfiles y avances solo se guardan en este navegador.|资料和进度仅保存在此浏览器。')
function bar(){$('#dash').textContent=user?dashboard():T('Sign in|로그인|Entrar|登录')}
function save(){try{localStorage.setItem(prefix8+'forma2:'+user,JSON.stringify({code8,L,k,d,n,set,size,page,answers,marks,events,goals,sheets}))}catch{$('.progress-note').textContent=T('Progress could not be saved in this browser.|이 브라우저에 진도를 저장하지 못했습니다.|No se pudo guardar el progreso en este navegador.|无法在此浏览器中保存进度。')}}
function readProgress(key){
 try{return JSON.parse(localStorage.getItem(prefix8+key))}catch{return null}
}
function loadProfile(name, initialLesson=-1){end9();
last6=-1;view6=-1
user=name
let a=readProgress('forma2:'+user)||(!user&&readProgress('forma1'))||{}
;({code8=0,L=L,k=years8[Math.max(0,standalone8)][0]*12,d=1,n=k>=84?10:100,set=[],size=10,page=0,answers={},marks={},events=[],goals=[10,30,150,1500],sheets={}}=a)
if(a.i){let missed=(a.wrong||[]).map(q=>q[0]);for(let j=0;j<a.i;j++){let q=set[j];marks[j]=!missed.includes(q[0]);if(marks[j])answers[j]=[q[1],q[3]]}page=Math.floor(Math.min(a.i,set.length-1)/size)}
initialLesson=openMath(initialLesson>=0?initialLesson:k)
if(/^#lesson-\d+$/.test(location.hash))history.replaceState(null,'','#lesson-'+initialLesson)
if(initialLesson>=0&&initialLesson!==k)visit(initialLesson,false)
else render()}
function showDialog(){
 dlg.querySelector('h2').id='dialog-title'
 dlg.setAttribute('aria-labelledby','dialog-title')
 dlg.querySelector('#math-close').setAttribute('aria-label',T('Close|닫기|Cerrar|关闭'))
 if(!dlg.open)dlg.showModal()
}
function modal(html){renderLesson(dlg, '<button style="float:right" id="math-close">×</button>'+html+'<p><small>'+local()+'</small></p>');showDialog()}
function login(create=false){
let label=T('Sign in|로그인|Entrar|登录'),reg=T('Create profile|프로필 만들기|Crear perfil|创建资料')
modal('<h2>'+(create?reg:label)+'</h2><form><label>'+T('Nickname|별명|Apodo|昵称')+'<input required maxlength="24"  pattern="[A-Za-z0-9가-힣一-龥áéíóúñÁÉÍÓÚÑ_]+" placeholder="'+T('Nickname|별명 (공백 없이)|Apodo|昵称')+'"></label><label>PIN <input type=password required pattern="[0-9]{4,8}" inputmode=numeric placeholder="PIN (4~8)"></label><button class=primary>'+(create?reg:label)+'</button><button type=button id=switch>'+(create?label:reg)+'</button></form><p id=err></p>')
$('#switch').onclick=()=>login(!create)
$('dialog form').onsubmit=async e=>{e.preventDefault();let [a,b]=e.target.elements,name=a.value,key=prefix8+'pin:'+name
try{let prev=localStorage.getItem(key),enc=new TextEncoder(),base=await crypto.subtle.importKey('raw',enc.encode(b.value),'PBKDF2',false,['deriveBits']),hash=String(new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',iterations:150000,salt:enc.encode(name)},base,256)))
if(create?prev:prev!==hash)return $('#err').textContent=create?T('Name taken|이미 사용 중인 별명이에요|Nombre ocupado|昵称已使用'):T('Check nickname and PIN|별명과 PIN을 확인하세요|Comprueba el apodo y PIN|请检查昵称和PIN')
if(create)localStorage.setItem(key,hash);loadProfile(name);panel()}catch{$('#err').textContent=local()}}}
function panel(){
let day=new Date();day.setHours(0,0,0,0);let hour=new Date();hour.setMinutes(0,0,0)
let starts=[hour,day,new Date(day.getFullYear(),day.getMonth(),day.getDate()-(day.getDay()+6)%7),new Date(day.getFullYear(),3*Math.floor(day.getMonth()/3),1)]
modal('<b>'+user+'</b><h2>'+dashboard()+'</h2><small>'+T('Lessons attempted by year|학년별 풀어 본 단원|Lecciones intentadas por año|各年级已练章节')+'</small>'+overview()+T('Graded problems · edit targets|채점한 문제 수 · 목표 수정|Ejercicios corregidos · metas|已批改题数 · 修改目标')+'<form style="display:block">'+starts.map((s,j)=>{let count=events.filter(e=>e[0]>=s).length;return '<label class=row>'+T('This hour,Today,This week (Mon),This quarter|이번 한 시간,오늘,이번 주 (월요일부터),이번 분기|Esta hora,Hoy,Semana (lunes),Trimestre|本小时,今天,本周（周一起）,本季度').split(',')[j]+'<span>'+count+' / <input style="width:90px" type=number required min=1 max=99999 value="'+goals[j]+'"></span></label><progress value="'+count+'" max="'+goals[j]+'"></progress>'}).join('')+'<p>'+T('Correct overall|누적 정답|Aciertos totales|累计正确')+' '+events.filter(e=>e[1]).length+' / '+events.length+'</p><div class=row><button class=primary>'+T('Save goals|목표 저장|Guardar|保存目标')+'</button><button type=button id=resume>'+T('Study|학습하기|Estudiar|学习')+'</button><button type=button id=out>'+T('Sign out|로그아웃|Salir|退出')+'</button></div></form>')
$('dialog form').onsubmit=e=>{e.preventDefault();goals=Array.from(dlg.querySelectorAll('input'),a=>+a.value);save();dlg.close()}}
// Clues use only the public givens and the unfinished calculation.
const hintLabel=()=>T('Hint|힌트|Pista|提示')
const cueTitle=i=>T(['Notice|관찰|Observa|观察','Connect|연결|Relaciona|联系','Plan|방법|Planea|思路','Your turn|직접 계산|Ahora tú|动手算'][i])
function clues(j,row){
 const [raw,answer,sol]=row,q=plain8(raw),work=sol.slice(0,sol.lastIndexOf(' = ')),nums=(q.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number)
 const [a,b,c,e]=nums
 if(j>=8&&j<84){
  const u=units[j-8],m=['y','a','b'].indexOf(q.match(/([yab]) = \?$/)[1]),symbol=['y','a','b'][m],rule=[u.expr,u.ia,u.ib][m].toLowerCase()
  return [T(u.meaning),T(u.tip)+'  '+plain8(u.bridge),T(target[m])+'   '+symbol+' = '+rule,sol.split('　✓')[0].split(' = ').slice(0,-1).join(' = ')+' = ?']
 }
 if(j<8){
 const notes=[
 ['Keep both sides balanced.|양쪽의 균형을 유지해요.|Mantén el equilibrio.|保持两边平衡。','Subtract the same x term on both sides.|양변에서 같은 x항을 빼요.|Resta el mismo término con x en ambos lados.|两边减去相同的含 x 项。'],
 ['Find the boundary as if the sign were =.|등호로 바꾸어 경계값을 찾아요.|Halla el límite usando =.|先把不等号换成等号求边界。','Collect the x terms. Dividing by a negative reverses the sign.|x항을 모아요. 음수로 나누면 부등호가 뒤집혀요.|Agrupa las x. Al dividir por un negativo, invierte el signo.|合并含 x 项。除以负数时要反向。'],
 ['Slope tells how far up for one step right.|오른쪽 한 칸당 높이 변화예요.|La pendiente indica cuánto subes por cada paso a la derecha.|斜率表示向右一步的高度变化。','Use the same point order twice.|두 좌표를 같은 순서로 빼요.|Resta en el mismo orden.|两次相减的顺序要相同。'],
 ['The input replaces every x.|모든 x 자리에 입력값을 넣어요.|Sustituye cada x por la entrada.|每个 x 都代入输入值。','If there is a square, evaluate it before multiplying.|제곱이 있다면 계수를 곱하기 전에 입력값부터 제곱해요.|Si hay un cuadrado, calcula la potencia antes del producto.|有平方时先平方再乘系数。'],
 ['Remove one unknown by addition.|더해서 미지수 하나를 없애요.|Suma para eliminar una incógnita.|相加消去一个未知数。','Look at the coefficient of y in the second line.|둘째 식의 y 계수를 살펴요.|Mira el coeficiente de y en la segunda línea.|看第二式中 y 的系数。'],
 ['Equal bases let us combine exponents.|밑이 같으면 지수끼리 계산해요.|Combina exponentes de bases iguales.|同底数可合并指数。','Multiply nested exponents, add for products and subtract for division.|거듭제곱의 지수는 곱하고 곱셈이면 더하고 나눗셈이면 빼요.|Multiplica potencias anidadas, suma al multiplicar y resta al dividir.|幂的乘方乘指数，乘法加指数，除法减指数。'],
 ['Find only the coefficient of x.|x의 계수만 찾아요.|Busca solo el coeficiente de x.|只找一次项系数。','Pair each x term with the other constant.|각 x항과 다른 괄호의 상수항을 짝지어요.|Combina cada término en x con la otra constante.|把每个含 x 项与另一常数配对。'],
 ['A product is zero if either factor is zero.|곱이 0이면 적어도 한 인수가 0이에요.|Un factor debe valer cero.|乘积为零时至少一个因式为零。','Look for two roots with the required sum and product.|두 근의 합과 곱을 살펴요.|Busca dos raíces con esa suma y producto.|用和与积寻找两根。']
 ][j].map(T)
 let plan,last
 if(j<2){
 let eq=sol.split(' ⇒')[0],factor=eq.split('x')[0].replaceAll('−','-'),v=Number(factor==='-'?-1:factor||1),rhs=eq.split(/ [=<>] /)[1]
 plan=T('Move constants to the right.|상수항을 오른쪽으로 옮겨요.|Pasa las constantes a la derecha.|常数项移到右边。')+' '+eq
 last=(j?'x  ?  ':'x = ')+'('+rhs+') ÷ ('+v+')'+(j&&v<0?'   < ↔ >':'')
 }else if(j===2){plan='Δy = '+e+' − ('+b+'),  Δx = '+c+' − ('+a+')';last='m = '+work}
 else if(j===3){plan='x ← '+q.match(/f\(([^)]+)\) = \?/)[1];last=work+' = ?'}
 else if(j===4){const [terms,R]=sol.split(' = '),n=R.split('x')[0];plan=terms.split(' ×')[0]+' × ① + ②';last='x = ('+terms+') ÷ '+n}
 else if(j===5){plan='(xᵃ)ᵇ = xᵃᵇ    xᵃ · xᵇ = x⁽ᵃ⁺ᵇ⁾';last='n = '+work}
 else if(j===6){plan='(ax + b)(cx + d)  →  ad + bc';last=work+' = ?'}
 else{let [r,t]=sol.split('⇒')[1].split('<').map(Number);plan='r + s = '+(r+t)+'    r × s = '+r*t;last='x = ('+(r+t)+' ± √('+((t-r)**2)+')) ÷ 2   '+T('Choose the larger value.|큰 값을 골라요.|Elige el mayor.|选较大值。')}
 return [...notes,plan,last]
 }
 return childClue(j-84,q,work,nums)
}
function childClue(i,q,w,[a,b,c,d]){
 const story=T(kids8[i][1]),dots=n=>'●'.repeat(Math.max(0,n)),count=(q.split(' · ')[0].match(/●/g)||[]).length,white=(q.match(/○/g)||[]).length
 const rules=[
 '● → 1','+1 →','← −1','<  >','● + ○','● − ○','10 − ●','□ = '+b+' − '+a,'1 × 10 = 10','2 + 2 + …','2 × '+a,'↔  cm',
 '1 × 100 = 100','10 + 20','40 − 10','② − ①','× → + + …','2 × □ + R','□ + □','10¢ × '+a,'1 h = 60 min','1 m = 100 cm','A − B','△ → 3   ▢ → 4',
 '× → + + …','□ × '+b+' = '+a,'÷ '+a,'100 + 200','500 − 100','● + ○ + …','● / (● + ○)','P = ↔ + ↕ + ↔ + ↕','A = ↔ × ↕','60 − '+b,'1 kg = 1000 g','×  →  +',
 '1 × 1000 = 1000','0…4 ↓   5…9 ↑','('+10+' + '+(a-10)+') × '+b,'R < '+b,'× 2 / × 2','□ = '+a+' + '+c,'□ = '+a+' − '+c,'1 = 10 × 0.1','¼ ↻ = 90°','180° − ?','↔ + ↔','② − ①',
 '÷ '+a,'+ '+a+'  + '+a+' …',a+' ÷ □,  '+b+' ÷ □',a+', '+2*a+', …   '+b+', '+2*b+', …',b+' ÷ ? = '+c,'1/2 = 2/4',c+' ÷ '+b,'1 = 10 × 0.1',b+' = 10 × '+b/10,'A = ℓ × h ÷ 2','↔ × ↕','→ + ↑',
 '1 × '+c,'$ ÷ '+b,'1% = '+a+' ÷ 100','100% − '+c+'%','1 ÷ (1/'+c+')','×10 ÷ ×10','−'+a+' → 0','− '+a,'C = 2 × r × π','A = r × r × π','(A + B) ÷ 2','● / (● + ○)']
 let guide='Draw what you know. Which part is missing?|아는 만큼 그려요. 어느 부분이 비었나요?|Dibuja lo que sabes. ¿Qué falta?|画出已知部分，还缺什么？'
 if([1,2,4,5,6,7,11,13,14,22,27,28,46,66,67].includes(i))guide='Mark the start. Are you joining, taking away or finding the gap?|출발점을 표시해요. 합치나요, 덜어 내나요, 차이를 찾나요?|Marca el inicio. ¿Juntas, quitas o buscas la diferencia?|标出起点。是合并、拿走还是求差？'
 if([9,10,16,17,18,24,25,26,35,38,39,48,49,50,51,54,58,60,61,64].includes(i))guide='Draw equal groups. Do you need the total, a group size or the leftover?|같은 묶음을 그려요. 전체, 한 묶음의 크기, 나머지 중 무엇을 구하나요?|Dibuja grupos iguales. ¿Buscas el total, el tamaño de un grupo o lo que sobra?|画出等量的组。要求总数、每组数量还是余数？'
 if([8,12,19,20,21,33,34,36,43,55,56,62,63,65].includes(i))guide='Use the same unit for both numbers before calculating.|계산하기 전에 두 수의 단위를 맞춰요.|Usa la misma unidad antes de calcular.|先统一单位，再计算。'
 if([29,30,40,41,42,52,53,71].includes(i))guide='The bottom counts equal parts in one whole. The top counts the parts used.|분모는 하나를 나눈 조각 수, 분자는 그중 선택한 수예요.|Abajo van las partes iguales de un entero. Arriba, las que usas.|分母表示一份整体分成几等份，分子表示取了几份。'
 if([23,31,32,44,45,57,68,69].includes(i))guide='Sketch the shape and label each known measurement.|그림에 알고 있는 길이나 각도를 적어 봐요.|Dibuja la figura y anota las medidas conocidas.|画图并标出已知的量。'
 if([15,47].includes(i))guide='Draw an arrow between neighbors. Label each jump.|이웃한 수를 화살표로 잇고 뛰는 크기를 적어요.|Une los vecinos con flechas y marca los saltos.|用箭头连接相邻的数，标上步长。'
 let plan=rules[i],last=w+' = ?'
 if(i===0)plan=Array.from({length:count},(_,idx)=>idx===0?'①':'●').join('   ')
 if(i===1||i===2){plan=dots(a-(i===2?1:0))+(i===1?' + ○':' ⊗');last=(i===1?a+' → ?':'? ← '+a)+'  '+T(i===1?'Next number|다음 수|El siguiente|后一个数':'Previous number|바로 앞 수|El anterior|前一个数')}
 if(i===3){plan=dots(a)+'   /   '+dots(b);last='□ > '+Math.min(a,b)}
 if(i===4||i===10){plan=dots(a)+' + '+'○'.repeat(b);if(a+b>10&&a<=10)last='10 + ('+b+' − '+(10-a)+') = ?'}
 if(i===5)plan=dots(a-b)+'⊗'.repeat(b)
 if(i===6)plan=dots(a)+'○'.repeat(10-a)
 if([7,41,42].includes(i))plan=i===7?a+' → '+b:'1/'+b+'  '+T('per piece|씩 나눈 조각|por parte|每份')
 if([13,14,27,28].includes(i))plan=(a%10)+(i===13||i===27?' + ':' − ')+(b%10)+'  '+T('Start with the ones.|일의 자리부터 계산해요.|Empieza por las unidades.|从个位开始。')
 if([16,24,49].includes(i))last=Array(b).fill(a).join(' + ')+' = ?'
 if(i===22)plan=q.split(' · A −')[0]
 if(i===37)last=Math.floor(a/10)*10+'  ↔  '+(Math.floor(a/10)+1)*10+'   '+T('Choose the nearer endpoint. Round ties up.|가까운 끝을 골라요. 가운데면 올려요.|Elige el extremo más cercano. En empate, sube.|选较近的端点，中间则进一。')
 if(i===51)last='('+a+' × '+b+') ÷ GCD('+a+', '+b+') = ?'
 if(i===44)last=Array(a).fill('90°').join(' + ')+' = ?'
 if(i===46)last='2 × '+a+' cm = ?'
 if(i===65)plan='('+a+' × 10) ÷ ('+b+' × 10)'
 if(i===66)plan='−'+a+'   →   (+'+b+')   →   ?'
 if(i===69)plan='A = r² × π'
  if(i===0)last=T('Point to the last dot. What number did you say?|마지막 점을 짚을 때 무슨 수를 말했나요?|¿Qué número dijiste al tocar el último punto?|指到最后一个点时说的是几？')
 if(i===3)last=T('Which row still has dots after you match pairs?|하나씩 짝지으면 어느 줄에 점이 남나요?|¿En qué fila sobran puntos al emparejarlos?|一一配对后哪一排还有剩余的点？')
 if(i===4||i===10){
 let jump=Math.min(b,Math.max(1,10-a))
 if(b>jump)last='('+a+' + '+jump+') + '+(b-jump)+' = ?'
 else last=a+' → '+'○'.repeat(b)+' → ?  '+T('Count on one step per circle.|동그라미 하나마다 한 칸씩 더 세어요.|Avanza un paso por círculo.|每个圈往前数一步。')
 }
 if(i===5)last='□ + '+b+' = '+a
 if(i===11)plan=b+' cm + □ cm = '+a+' cm'
 if(i===13||i===27)last='('+(a-a%10)+' + '+(b-b%10)+') + ('+a%10+' + '+b%10+') = ?'
 if(i===14||i===28){
 let borrow=a%10<b%10?10:0
 plan=(a%10+borrow)+' − '+b%10+'   '+(borrow?T('Trade a ten for ten ones.|십 하나를 낱개 열 개로 풀어요.|Cambia una decena por diez unidades.|借一个十作十个一。'):T('Ones first.|일의 자리부터 계산해요.|Unidades primero.|先算个位。'))
 last='('+(a-a%10-borrow)+' − '+(b-b%10)+') + ('+(a%10+borrow)+' − '+b%10+') = ?'
 }
 if(i===15||i===47)plan=b+' − '+a+' = ?'
 if([16,24,49].includes(i)&&b===1)last=T('How many are in just one group?|한 묶음에는 몇 개가 있나요?|¿Cuántos hay en un solo grupo?|一组里有几个？')
 if(i===18)last='□ + □ = '+a
 if(i===25||i===61)last=b+' × □ = '+a
 if(i===29||i===30||i===71)plan=T('Include both colors in the total.|두 색을 합쳐 전체를 세어요.|Cuenta ambos colores para el total.|总数包括两种颜色。')+'  '+(i===29?'● + '+white+' ○':'□ ● + '+white+' ○ = '+(count+white))
 if(i===32&&b>1)last=Array(b).fill(a).join(' + ')+' = ?'
 if(i===37&&a%10===0)last=T('It already ends in zero. Does it need to move?|이미 0으로 끝나요. 옮길 필요가 있을까요?|Ya termina en cero. ¿Hace falta moverlo?|个位已经是零，还要移动吗？')
 if(i===40)plan=a+'/'+b+' = ('+a+' × 2) / ('+b+' × 2)'
 if(i===44&&a===1)last=T('How many degrees in one right angle?|직각 하나는 몇 도일까요?|¿Cuántos grados tiene un ángulo recto?|一个直角是多少度？')
 if(i===50)last=T('Test factors of the smaller number, largest first.|작은 수의 약수를 큰 것부터 시험해요.|Prueba los divisores del menor, de mayor a menor.|从大到小试较小数的因数。')+'  '+Math.min(a,b)+' ÷ □'
 if(i===52)plan=b+' ÷ □ = '+c
 if(i===59)plan='→ '+c+'    ↑ '+q.match(/\d+/g).at(-1)
 if(i===69)last='('+a+' × '+a+') × π = □π'
 if(i===64)plan=T('How many pieces in one whole?|한 판은 몇 조각인가요?|¿Cuántas piezas hay en un entero?|一个整体分成几份？')+'   1 ÷ (1/'+c+')'
 if(i===67)plan=T('Subtract on both sides.|양쪽에서 똑같이 빼요.|Resta en ambos lados.|两边同时减。')+'  −'+a

  const prompts=[
 'Where will you start so no dot is counted twice?|어느 점부터 세면 두 번 세지 않을까요?|¿Dónde empezarás para no contar dos veces?|从哪一点开始才不会重复数？',
 'Which number comes next?|바로 다음 수는 무엇일까요?|¿Qué número sigue?|下一个数是什么？',
 'Which number comes just before this one?|이 수 바로 앞은 얼마인가요?|¿Qué número va justo antes?|前一个数是什么？',
 'Which row stretches farther if both start together?|같은 곳에서 시작하면 어느 줄이 더 길까요?|Si empiezan juntas, ¿qué fila llega más lejos?|从同一处开始，哪排更长？',
 'When the groups join, will you have more or fewer?|두 묶음을 합치면 더 많아질까요, 줄어들까요?|Al juntar los grupos, ¿tendrás más o menos?|合在一起会变多还是变少？',
 'How many did you have before giving some away?|나누어 주기 전에는 몇 개였나요?|¿Cuántos tenías antes de regalar algunos?|送出去前有几个？',
 'Hold up the first number on your fingers. Which fingers are still down?|첫 수만큼 손가락을 펴요. 어느 손가락이 접혀 있나요?|Levanta tantos dedos como indica el primer número. ¿Cuáles quedan doblados?|伸出第一个数那么多的手指。哪些还弯着？',
 'Which number is the total?|어느 수가 전체인가요?|¿Qué número es el total?|哪个数是总数？',
 'Which number counts bundles of ten?|어느 수가 열 개짜리 묶음 수인가요?|¿Qué número indica las decenas?|哪个数表示有几个十？',
 'How many shoes make one pair?|신발 한 켤레는 몇 짝인가요?|¿Cuántos zapatos forman un par?|一双鞋有几只？',
 'Are the two groups the same size?|두 묶음의 개수가 같은가요?|¿Los grupos tienen la misma cantidad?|两组一样多吗？',
 'Which ribbon is longer?|어느 리본이 더 긴가요?|¿Cuál cinta es más larga?|哪条丝带更长？']
 const first=i<12?T(prompts[i]):null
 if(i===4)guide='Say the first number. Count on once for each dot in the second group.|첫 수를 말한 다음 두 번째 묶음의 점을 하나씩 짚으며 이어 세어요.|Di el primer número y sigue contando un paso por cada punto del segundo grupo.|先说第一个数，再逐个接着数第二组的点。'
 if(i===0)guide='Move left to right. Cover each dot after counting it.|왼쪽부터 오른쪽으로 세고 센 점을 가려요.|Ve de izquierda a derecha y tapa los puntos que ya contaste.|从左往右数，遮住数过的点。'
 return i<12?[first,T(guide),plan,last]:[T(guide),story,plan,last]

}
// Keep cue depth and active input time with the individual worksheet row.
let activeRow=null,startedAt=0
function record9(row){return row[4]??={depth:0,ms:0,tries:0}}
function end9(){
 if(!activeRow)return
 record9(activeRow).ms+=Math.min(90000,Math.round(performance.now()-startedAt))
 activeRow=null
}
function begin9(row){end9();if(!document.hidden){activeRow=row;startedAt=performance.now()}}
function addHelp(cell,j,input){
 const row=set[j],btn=document.createElement('button')
 btn.className='clue9';btn.type='button';btn.setAttribute('aria-expanded','false')
 btn.setAttribute('aria-label',hintLabel()+' '+(j+1));btn.title=hintLabel()
 btn.innerHTML='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9Z M9 20h6 M11 23h2"/></svg><span></span>'
 cell.insertBefore(btn,cell.querySelector(':scope > small'))
 let panel,depth=0
 const badge=()=>btn.lastChild.textContent=row[4]?.depth||hintLabel()
 badge()
 cell.onfocusin=()=>{if(!(j in marks))begin9(row)}
 cell.onfocusout=e=>{if(!cell.contains(e.relatedTarget)&&activeRow===row)end9()}
 function close(){panel?.remove();panel=null;btn.setAttribute('aria-expanded','false')}
 function open(n){
 depth=n
 const r=record9(row);r.depth=Math.max(n,r.depth);badge();save()
 if(!panel){panel=document.createElement('div');panel.className='help9';cell.append(panel)}
 btn.setAttribute('aria-expanded','true')
 panel.innerHTML='<div><button class="prior9">‹</button><strong></strong><button class="more9"></button></div><p aria-live="polite"></p>'
 const prev=panel.querySelector('.prior9'),next=panel.querySelector('.more9')
 next.setAttribute('aria-label',n===4?T('Try now|직접 풀기|Inténtalo|试一试'):T('Next hint|다음 힌트|Siguiente pista|下一提示')+' '+(n+1));prev.disabled=n===1;prev.setAttribute('aria-label',T('Previous hint|이전 힌트|Pista anterior|上一提示'))
 panel.querySelector('strong').textContent=n+'/4  ·  '+cueTitle(n-1)
 panel.querySelector('p').textContent=clues(k,row)[n-1]
 next.textContent=n===4?T('Try|풀기|Probar|试试'):hintLabel()+' '+(n+1)
 prev.onclick=()=>{open(n-1);panel.querySelector(n===2?'.more9':'.prior9').focus({preventScroll:true})}
 next.onclick=()=>{if(n<4){open(n+1);panel.querySelector('.more9').focus({preventScroll:true})}else{close();(input.disabled?btn:input).focus()}}
 }
 btn.onclick=()=>panel?close():open(depth||row[4]?.depth||1)
 cell.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel){close();btn.focus()}})
}
// One pass per tab. No frame loop, timers or external assets.
let motion9=[]
function stop9(){for(let a of motion9)a.cancel();motion9=[]}
function mathFlow(){
 let ch=k?chapters[k]:linearContent(),[title,q,work]=ch.examples[0]
 let parts=[q,...work.map(z=>z.at(-1))].map(plain8)
 if(k>=84){
 let [p,v,s]=tiny8(k-84,3,4)
 parts=[plain8(p),plain8(clues(k,[p,v,s])[2]),plain8(s)]
 }else if(k>=8){
 const u=units[k-8],t=values(u,3,5,0)
 parts=[plain8(concrete(u,3,5,t.answer,0)),'y = '+u.expr,'y = '+t.sub,'y = '+t.answer]
 }
 return [...new Set(parts)].filter(Boolean)
}
function show9(tab){
 stop9()
 if(tab>1)return
 const reduced=typeof Element.prototype.animate!=='function'||matchMedia('(prefers-reduced-motion: reduce)').matches
 function move(el,from,to,delay,duration=380){
 if(!reduced)motion9.push(el.animate([from,to],{delay,duration,easing:'ease-out',fill:'backwards'}))
 }
 if(tab===1){
 const lesson=$('.lesson .authored-lesson, .lesson .lead').parentElement,old=lesson.querySelector('.flow9')
 const flow=old||document.createElement('div')
 flow.className='flow9';flow.replaceChildren()
 if(!old)lesson.querySelector('.authored-lesson, .lead').after(flow)
 for(let [n,v] of mathFlow().entries()){
 const chip=document.createElement('span');chip.textContent=v;flow.append(chip)
 move(chip,{opacity:0,transform:'translateX(-9px)'},{opacity:1,transform:'none'},n*540,420)
 }
 return
 }
 const svg=$('#explore svg')
 if(!svg||reduced)return
 const all=[...svg.querySelectorAll('line,rect,circle,path,polygon,polyline,text')].filter(el=>!el.closest('defs'))
 const nodes=all.filter(el=>el.localName!=='text'),texts=all.filter(el=>el.localName==='text')
 const i=k-84,grid=[16,24,25,26,32,48,49,54,56,61,65].includes(i)||[31,44,52,58,77].includes(k)
 const slices=[29,40,41,42,52,53,64].includes(i)||[53,54,75,76].includes(k)
 let step=Math.max(1,Math.ceil(nodes.length/70))
 for(let [n,el] of nodes.entries()){
 const type=el.localName,delay=760*n/Math.max(1,nodes.length)
 if(step>1&&type==='line'&&n%step)continue
 if(type==='circle'||type==='rect'||type==='polygon'){
 el.style.transformBox='fill-box'
 el.style.transformOrigin=type==='rect'?(slices?'left center':'center bottom'):'center'
 let start=type==='rect'?(slices?'scaleX(.02)':'scaleY(.03)'):'scale(.15)'
 let at=delay
 if(grid)at=Math.min(800,Math.max(0,Number(el.getAttribute(type==='rect'?'y':'cy'))*3))
 if([4,7].includes(i)&&type==='circle'){let right=el.getAttribute('fill')==='#007467';start='translateX('+(right?22:-22)+'px)';at=right?480:70}
 if([2,5].includes(i)&&type==='circle')at=0
 if([0,1,3,6,9,10,18,23].includes(i))at=delay
 if([45,46,59].includes(k)&&type==='rect')at=0
 move(el,{opacity:.05,transform:start},{opacity:1,transform:'none'},at)
 }else if(el.hasAttribute('stroke-dasharray')&&el.getAttribute('stroke-dasharray')){
 move(el,{opacity:0},{opacity:1},delay)
 }else if(el.getAttribute('stroke')&&el.getAttribute('stroke')!=='none'){
 el.setAttribute('pathLength','1')
 move(el,{strokeDasharray:'1 1',strokeDashoffset:'1'},{strokeDasharray:'1 1',strokeDashoffset:'0'},type==='polyline'?390:delay,type==='polyline'?850:340)
 }
 }
 for(let t of texts)move(t,{opacity:0},{opacity:1},Number(t.getAttribute('y'))>230?980:640,290)
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){end9();stop9();save()}})
window.addEventListener('pagehide',()=>{end9();save()})

function draw(){
let el=$('#practice'),start=page*size,total=Math.ceil(set.length/size),count=Object.keys(marks).length,miss=set.filter((q,j)=>marks[j]===false)
renderLesson(el, '<div class=row><b>'+T('Page|페이지|Página|页')+' '+(page+1)+' / '+total+' · '+T('Graded|채점 완료|Corregidos|已批改')+' '+count+' / '+set.length+'</b><button id=reset>'+T('New set|새 세트|Nueva serie|新题组')+'</button></div><progress value="'+count+'" max="'+set.length+'"></progress><small>'+(k>=84?T(kids8[k-84][1]):k>=8?T(intro)+'　'+(valid7(k)?order:pos)+'<div class=math>'+units[k-8].q+'</div>':T(['Solve for x|x 구하기|Halla x|求 x','Choose the sign and enter the boundary|부등호 선택 후 경계값 입력|Elige signo e indica límite|选符号并填边界值','Slope m|기울기 m|Pendiente m|斜率 m','Function value|함숫값|Valor|函数值','Solve for x|x 구하기|Halla x|求 x','Exponent n|지수 n|Exponente n|指数 n','Coefficient of x|x의 계수|Coeficiente de x|一次项系数','Larger root|더 큰 근|Raíz mayor|较大的根'][k]))+'</small><div class=grid></div>')
set.slice(start,start+size).forEach(([q,x,s,v],idx)=>{let j=start+idx,a=answers[j]||[],cell=document.createElement('div'),done=j in marks
cell.className='cell';renderLesson(cell, '<i>'+String(j+1).padStart(2,'0')+'</i><div class=math>'+worksheetPrompt(k,q)+'</div>'+(v?'<select aria-label="x '+(j+1)+'"><option value="<">x &lt;</option><option value=">">x &gt;</option></select>':'')+'<input aria-label="'+(j+1)+'" maxlength=12 autocomplete=off>'+(done?marks[j]?'<b style="color:green">✓</b>':'<small style="color:#a33">✗ '+s+'</small>':''))
let input=cell.querySelector('input'),sel=cell.querySelector('select');const prompt=cell.querySelector('.math')
prompt.id='worksheet-question-'+j
input.setAttribute('aria-label',T('Answer|답|Respuesta|答案')+' '+(j+1))
input.setAttribute('aria-describedby',prompt.id)
if(sel)sel.setAttribute('aria-describedby',prompt.id)
input.value=a[0]??'';input.disabled=done;if(sel){sel.value=a[1]||'<';sel.disabled=done}
cell.oninput=()=>{answers[j]=[input.value,sel?.value];save()};cell.onkeydown=e=>{if(e.key=='Enter'&&e.target===input){e.preventDefault();let all=[...el.querySelectorAll('input')];all.slice(idx+1).find(t=>!t.disabled)?.focus()}}
addHelp(cell,j,input);$('.grid').append(cell)})
renderLesson(el, '<div class=row><button id=prev '+(!page?'disabled':'')+'>‹ '+T('Back|이전|Anterior|上一页')+'</button><button class=primary id=grade>'+T('Check page|이 쪽 채점|Corregir página|批改本页')+'</button><button id=next '+(page+1===total?'disabled':'')+'>'+T('Next|다음|Siguiente|下一页')+' ›</button></div><div class=choices>'+Array.from({length:total},(_,j)=>'<button data-page="'+j+'" class="'+(page==j?'on':'')+'">'+(j+1)+'</button>').join('')+'</div>'+(count===set.length?'<hr><h2>'+T('Correct|정답|Aciertos|正确')+' '+(count-miss.length)+' / '+count+'</h2><button id="'+(miss.length?'review':'start')+'">'+(miss.length?T('Retry mistakes|오답 다시 풀기|Revisar errores|重练错题'):T('Again|다시 풀기|Repetir|再练'))+'</button>':''), 'beforeend')}
$('#lang').onchange=e=>{L=e.target.selectedIndex;render()}
document.onclick=e=>{
let btn=e.target.closest('button');if(!btn)return
let z=btn.dataset,id=btn.id;if(id==='paper8')return paper8()
if(btn.closest('.menu6,#explore,#quiz6,.tail6'))return
if(id=='skip')return $('#practice').scrollIntoView();if(id=='dash')return user?panel():login()
if(id=='math-close'||id=='resume')return dlg.close()
if(id=='out'){dlg.close();return loadProfile('')}
if(z.k!=null){visit(+z.k);$('#lesson-content').focus({preventScroll:true});return}
if(id=='reset'){if(set.length&&Object.keys(marks).length<set.length&&!confirm(T('Discard this sheet?|이 학습지를 지울까요?|¿Descartar hoja?|放弃本组？')))return
set=[];answers={};marks={};code8=0;page=0}
else if(z.d)d=+z.d
else if(z.n)n=+z.n
else if(z.size)size=+z.size
else if(id=='start'||id=='review'){if(id=='review')code8=0,set=set.filter((q,j)=>marks[j]===false);else{code8=fresh8();set=pack8(k,d,n,code8)}answers={};marks={};page=0}
else if(id=='grade'){end9();let first
for(let j=page*size;j<Math.min(set.length,(page+1)*size);j++){if(j in marks)continue
let [val='',op]=answers[j]||[],v=val.trim().replace('−','-')
if(!/^[+-]?[0-9]+$/.test(v)){first??=j;continue}
marks[j]=+v===set[j][1]&&(!set[j][3]||op===set[j][3]);let r=record9(set[j]);r.tries++;r.review=!marks[j]||r.depth>0
events.push([Date.now(),marks[j],k,{hintLevel:r.depth,attempt:r.tries,activeMs:r.ms,independent:!!marks[j]&&!r.depth&&r.tries===1,review:r.review,level:d,series:code8,index:j}])}
render();if(first!=null){let inp=$('.grid').querySelectorAll('input')[first%size];inp.setCustomValidity(T('Enter an integer|정수를 입력하세요|Escribe un entero|请输入整数'));inp.reportValidity();inp.oninput=()=>inp.setCustomValidity('')}return}
else if(z.page!=null)page=+z.page
else if(id=='next')page++
else if(id=='prev')page--
else return
render();if(set.length)$('#practice').scrollIntoView()
}
window.addEventListener('hashchange',()=>{
 const lesson=linkedLesson()
 if(lesson>=0){
   visit(lesson,false)
   if(lesson!==k)history.replaceState(null,'','#lesson-'+k)
 }
})
loadProfile('',linkedLesson())
if(!location.hash)history.replaceState(null,'','#lesson-'+k)

$('#progress-export').onclick=()=>exportProgress('math',{
  unit:k+1, graded:set.filter((_,i)=>typeof marks[i]==='boolean').length,
  correct:set.filter((_,i)=>marks[i]===true).length
})
