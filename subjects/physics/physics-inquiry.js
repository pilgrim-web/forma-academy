// Each investigation links a worked case to a different situation.
// Values are idealized examples. Language order matches the classroom picker.
const physicsCases = {
speed:[
'Can two walkers finish together at different speeds?|같이 도착한 두 사람이 걷는 동안에도 똑같이 빨랐을까요?|¿Pueden llegar juntos caminando a distinta rapidez?|同时到达的人走路时一定一样快吗？',
'Watch a walker cover 12 m in 3 s, then wait 3 s. On a cumulative distance graph the line rises and then levels off. For the entire trip the clock keeps running during the stop.|한 학생이 3초에 12 m를 걷고 3초간 멈춥니다. 누적 거리 그래프에 (0, 0), (3, 12), (6, 12)를 찍어 이으세요. 처음에는 올라가고 다음에는 수평이죠. 전체 여정의 평균을 묻는다면 멈춘 동안에도 시계는 가요.|Una persona recorre 12 m en 3 s y espera 3 s. Une (0, 0), (3, 12) y (6, 12) en la gráfica de distancia acumulada. El reloj sigue durante la parada.|行人3秒走12米，再停3秒。在累计路程图上连接(0, 0)、(3, 12)、(6, 12)。停车时路程不增加，计时仍继续。',
'12 ÷ 3 = 4 m/s  →  12 ÷ (3 + 3) = 2 m/s',
'For the same trip, how long would a walker moving steadily at 2 m/s take? Give seconds.|다른 학생이 2 m/s로 쉬지 않고 12 m를 가면 몇 초가 걸릴까요?|¿Cuántos segundos tarda otra persona en recorrer 12 m a 2 m/s sin parar?|另一人以2米每秒匀速走完12米，需要几秒？',6,'s',
'12 ÷ 2 = 6 s. Both finish together. One graph bends and the other stays straight. Equal averages can hide very different journeys.|12 ÷ 2 = 6초라서 동시에 도착해요. 두 번째 학생의 그래프는 기울기가 일정한 직선이에요. 출발점과 도착점이 같아도 그 사이의 움직임은 다를 수 있어요.|12 ÷ 2 = 6 s. Llegan juntos. Una gráfica cambia de pendiente y la otra es recta. El mismo promedio admite recorridos distintos.|12 ÷ 2 = 6秒。两人同时到达。第二条线斜率不变，第一条却有转折。平均速率相同，过程可以不同。'],
measurement:[
'Can a very consistent ruler be wrong?|여러 번 재도 거의 같은 값이 나오면 믿어도 될까요?|¿Puede fallar una regla que siempre da lo mismo?|每次读数都很接近就一定准吗？',
'A 10 cm reference gives 11, 11, 11 cm on A and 9, 10, 11 cm on B. Compare spread first, then compare each mean to the reference. Repeating A cannot reveal its bias without a reference.|길이가 정확히 10 cm인 기준 막대를 재니 A는 11, 11, 11 cm, B는 9, 10, 11 cm예요. 먼저 최댓값과 최솟값의 차이를 구하고, 각 평균을 기준과 대조해요. A의 측정만 반복했다면 모든 값이 1 cm씩 큰 문제를 놓쳤겠죠.|Una barra de 10 cm da 11, 11, 11 con A y 9, 10, 11 con B. Compara los rangos y luego cada media con la referencia. Repetir A sin un patrón puede ocultar su sesgo.|测量10厘米标准棒，A读出11、11、11，B读出9、10、11。先算极差，再将均值与标准比较。只重复A而无参照可能发现不了偏差。',
'A: (11 + 11 + 11)/3 = 11 cm  ·  B: (9 + 10 + 11)/3 = 10 cm',
'If A always adds 1 cm, what length does its reading of 17 cm represent?|A가 길이에 관계없이 항상 1 cm 크게 읽는다면, 17 cm로 표시된 물체의 실제 길이는?|Si A siempre suma 1 cm, ¿qué longitud corresponde a 17 cm?|若A总是偏大1厘米，读数17厘米对应多长？',16,'cm',
'17 − 1 = 16 cm. Check another known length before assuming a constant offset. A stretched scale would need a different correction.|17 − 1 = 16 cm예요. 눈금 간격이 잘못됐으면 길수록 오차가 커질 수도 있어요. 다른 길이의 기준 막대로도 1 cm 차이가 나는지 확인해야 해요.|17 − 1 = 16 cm. Comprueba otra longitud conocida. Una escala estirada exigiría otra corrección.|17 − 1 = 16厘米。再测另一根标准棒确认偏差恒定。若刻度间距有误，校正方式就不同。'],
force:[
'How can we tell whether mass or the push caused a change?|무거워서일까요, 덜 세게 밀어서일까요?|¿Importa la masa o el empujón?|是质量改变了，还是推力变了？',
'Compare carts starting from rest for 2 s. A and B have the same mass. B and C have the same net force. Calculate velocity change per second in each run. Changing both variables at once would hide which made the difference.|정지한 수레를 각각 2초 동안 움직여요. A와 B에서는 질량을 고정하고, B와 C에서는 알짜힘을 고정해요. 아래 화살표 뒤는 2초 뒤의 속도예요. 각각을 2로 나누면 매초 속도 변화가 보여요. 두 조건을 한꺼번에 바꾸면 원인을 가려내기 어렵습니다.|Los carritos parten del reposo durante 2 s. A y B comparten masa, B y C fuerza neta. Divide la velocidad final entre dos para saber cuánto cambia por segundo. Si cambias todo a la vez no aíslas la causa.|小车从静止出发运动2秒。A与B质量相同，B与C合力相同。将末速度除以2求每秒速度变化。同时改变两个条件就难以判断原因。',
'A: 2 kg · 4 N → 4 m/s   B: 2 kg · 8 N → 8 m/s   C: 4 kg · 8 N → 4 m/s',
'C receives a 10 N push against 2 N friction. How fast is it after 3 s from rest?|C 수레를 10 N으로 밀고 마찰력 2 N이 반대로 작용해요. 정지 상태에서 3초 뒤 속력은?|C recibe 10 N contra 2 N de fricción. ¿Qué rapidez alcanza en 3 s desde el reposo?|C受10牛推力和2牛反向摩擦力。从静止开始3秒后速率多少？',6,'m/s',
'10 − 2 = 8 N, just like C. Each second adds 8/4 = 2 m/s. Three seconds add 6 m/s. Explain why using 10 N alone would overestimate the speed.|10 − 2 = 8 N이라 C와 같은 알짜힘이에요. 8 ÷ 4 = 2 m/s²이므로 매초 2 m/s씩, 3초 동안 6 m/s가 늘죠. 10 N만 쓰면 마찰이 속도 변화를 줄인다는 점을 놓쳐요.|10 − 2 = 8 N como en C. Cada segundo suma 8/4 = 2 m/s. En 3 s suma 6 m/s. Usar 10 N ignoraría la fricción.|10 − 2 = 8牛，和C相同。每秒增加8/4 = 2米每秒，3秒后为6米每秒。只用10牛会忽略摩擦。'],
collision:[
'Why does the smaller cart change speed more?|작은 수레가 더 크게 튕기면 더 센 힘을 받은 걸까요?|¿Por qué cambia más la velocidad del carrito ligero?|为什么轻车速度变化更大？',
'Draw a separate box for each cart. During contact, A pushes B with 12 N and B pushes A with 12 N in the opposite direction. Place each arrow on the cart receiving it. Neglect other horizontal forces.|수레 A와 B를 따로 그려요. 부딪히는 어느 순간 A가 B를 오른쪽으로 12 N 밀면 B도 A를 왼쪽으로 12 N 밀어요. 화살표는 힘을 받는 수레 위에만 그려요. 다른 수평 힘을 무시하면 두 수레에서 힘의 크기는 같지만 가속도는 달라져요.|Dibuja cada carrito aparte. A empuja a B con 12 N y B empuja a A en sentido contrario con 12 N. Cada flecha va sobre quien recibe la fuerza. Desprecia otras fuerzas horizontales.|分开画两车。接触时A向右推B 12牛，B向左推A 12牛。箭头画在受力的车上。忽略其他水平力，力的大小相同但加速度不同。',
'A: 12 N ÷ 2 kg = 6 m/s²   B: 12 N ÷ 6 kg = 2 m/s²',
'If B now has mass 8 kg and contacts A with 16 N, what is the magnitude of A’s acceleration? A is still 2 kg.|B가 8 kg으로 바뀌고 B가 A를 16 N으로 밀어요. 여전히 2 kg인 A의 가속도 크기는?|B ahora tiene 8 kg y empuja a A con 16 N. ¿Qué aceleración en magnitud tiene A de 2 kg?|B改为8千克，推A的力为16牛。A仍为2千克，加速度大小是多少？',8,'m/s²',
'Use the mass of the receiver A: 16/2 = 8 m/s². Dividing by 8 kg predicts the acceleration of B instead.|받는 쪽 A의 질량으로 나누므로 16 ÷ 2 = 8 m/s²예요. 8 kg으로 나누면 B의 가속도 크기를 구한 셈이에요.|Usa la masa de A: 16/2 = 8 m/s². Dividir por 8 kg daría la aceleración de B.|用受力车A的质量：16/2 = 8米每二次方秒。除以8千克算出的是B的加速度大小。'],
energy:[
'Why does a faster bicycle need more stopping room?|자전거가 두 배로 빨라지면 멈출 거리도 두 배일까요?|¿Por qué hace falta más distancia al frenar una bicicleta rápida?|自行车速度加倍，刹车距离也只加倍吗？',
'Compare the same 20 kg cart at 2 and 4 m/s. Motion energy depends on speed squared. Each meter of braking removes the same energy only if the opposing force is constant on level ground.|20 kg 수레의 속력을 2 m/s에서 4 m/s로 바꿔 비교해요. 운동 에너지 식 ½mv²에서 속력은 두 번 곱해져요. 평지에서 같은 크기의 제동력이 계속 작용하면 매 미터마다 같은 양의 에너지가 열 등으로 바뀌어요.|Compara un carro de 20 kg a 2 y 4 m/s. En ½mv² la rapidez aparece dos veces. En suelo horizontal, una fuerza de frenado constante retira la misma energía por metro.|比较20千克小车以2和4米每秒行驶。½mv²中速率相乘两次。水平路面上制动力恒定，每米减少相同的动能。',
'½ × 20 × 2² = 40 J   →   ½ × 20 × 4² = 160 J',
'Braking removes 20 J per meter. How many meters stop the faster cart?|1 m마다 운동 에너지가 20 J씩 줄어요. 더 빠른 수레가 멈출 때까지 필요한 거리는?|Se pierden 20 J por metro. ¿Cuántos metros necesita el carro rápido?|每米减少20焦动能。较快的小车需要多少米停下？',8,'m',
'160/20 = 8 m versus 40/20 = 2 m. Four times the distance under these conditions. Reaction time adds travel before braking starts.|160 ÷ 20 = 8 m, 느린 수레는 40 ÷ 20 = 2 m예요. 이 조건에서 제동 거리는 네 배예요. 실제 자전거는 사람이 반응하는 동안 브레이크를 잡기 전에도 더 이동하죠.|160/20 = 8 m frente a 40/20 = 2 m. Se cuadruplica la distancia de frenado. El tiempo de reacción añade recorrido.|160/20 = 8米，慢车40/20 = 2米。制动距离变为四倍。实际还要加上反应期间的路程。'],
thermal:[
'Which cup keeps a drink warm longer?|어느 컵이 음료를 더 오래 따뜻하게 할까요?|¿Qué taza conserva mejor el calor?|哪个杯子保温更好？',
'Use equal masses of water at 60 °C in identical cups in one room. Wrap only B. After 10 minutes A reads 48 °C and B reads 54 °C. A smaller drop supports slower cooling. It does not prove that heat stopped flowing.|같은 방에서 같은 컵에 60°C 물을 같은 양씩 담고 B만 천으로 감싼 모형 자료예요. 10분 뒤 A는 48°C, B는 54°C예요. 천 사이의 공기는 열이 빠져나가는 속도를 늦출 수 있어요. B도 온도가 내려갔으니 열전달이 멈춘 것은 아니죠.|Usa tazas y masas de agua iguales a 60 °C en el mismo lugar. Envuelve solo B. A los 10 minutos A marca 48 °C y B 54 °C. Una caída menor indica enfriamiento más lento, no ausencia de transferencia.|同一房间，两只相同杯子装等量60°C的水，只给B包布。10分钟后A为48°C，B为54°C。温降小表示降温慢，不表示没有热传递。',
'A: 60 − 48 = 12 °C   B: 60 − 54 = 6 °C',
'Cup C starts at 65 °C and ends at 56 °C. How many degrees did it lose?|C는 65°C에서 출발해 56°C가 됐어요. 몇 도 내려갔나요?|C pasa de 65 °C a 56 °C. ¿Cuántos grados perdió?|C从65°C降至56°C，降低几度？',9,'°C',
'65 − 56 = 9 °C. C ended warmer than B but started warmer too. Repeat from the same initial temperature before choosing the best design.|65 − 56 = 9°C예요. C는 마지막 온도가 높지만 시작 온도도 높아요. 어떤 설계가 더 좋은지 고르려면 시작 온도를 같게 하고 반복해야 해요.|65 − 56 = 9 °C. C terminó más caliente pero también empezó más caliente. Repite con igual temperatura inicial.|65 − 56 = 9°C。C最后更热，开始也更热。应从相同初温重复比较。'],
waves:[
'Does the rope travel with the crest?|줄의 표시점도 마루를 따라 끝까지 갈까요?|¿La cuerda viaja con la cresta?|绳上的点会跟着波峰走到尽头吗？',
'Mark one point on a stretched rope. In a transverse wave it moves up and down while crests travel along the rope. Four full cycles span 8 m. At three cycles per second, three wavelengths pass each second.|팽팽한 줄에 색 테이프를 붙인다고 생각해요. 가로로 진행하는 횡파에서 테이프는 위아래로 움직여요. 8 m에 네 파장이 들어가면 한 파장은 2 m예요. 1초에 세 번 진동하면 마루는 그동안 세 파장만큼 나아갑니다.|Marca un punto de una cuerda. En una onda transversal sube y baja mientras avanzan las crestas. Cuatro ciclos ocupan 8 m. A tres ciclos por segundo pasan tres longitudes de onda cada segundo.|在绷紧的绳上标一点。横波向前传播时，这点上下振动。8米容纳4个波长，每秒振动3次，波峰每秒前进3个波长。',
'λ = 8/4 = 2 m   →   v = fλ = 3 × 2 = 6 m/s',
'At the same wave speed, what is the wavelength at 6 Hz?|파동 속력이 그대로일 때 진동수를 6 Hz로 올리면 파장은?|Con la misma rapidez, ¿cuánto mide la onda a 6 Hz?|波速不变，频率升至6赫兹，波长是多少？',1,'m',
'6 m/s divided by 6 cycles/s gives 1 m per cycle. More crests fit in the same distance. The tape still moves locally.|6 m/s를 초당 6회로 나누면 한 번에 1 m예요. 같은 거리에 마루가 더 촘촘해져도 테이프는 제자리 부근에서 떨려요.|6 m/s entre 6 ciclos/s da 1 m por ciclo. Caben más crestas y la cinta sigue oscilando en su sitio.|6米每秒除以每秒6次得到1米。波峰更密，标记仍在原处附近振动。'],
fields:[
'What could move a compass without touching it?|나침반에 손을 대지 않고 바늘을 움직인 원인이 뭘까요?|¿Qué desvía la brújula sin tocarla?|什么能隔空改变指南针方向？',
'Read a simulated compass with a wire fixed above it. Switch the current off, on, then reverse it. Measure signed turns from the original direction. The needle responds to the combined fields of Earth and wire.|모형에서 나침반 위 도선의 위치를 고정하고 전류를 끈 상태를 기준으로 삼아요. 전류를 흘리고 방향만 뒤집은 뒤 바늘이 몇 도 돌아갔는지 부호까지 기록해요. 바늘은 지구와 도선이 만드는 자기장을 합친 방향을 가리켜요.|Fija un cable sobre una brújula simulada. Usa la posición sin corriente como cero. Enciende e invierte la corriente. La aguja responde a la suma de los campos terrestre y del cable.|固定模拟指南针上方的导线，以断电方向为零。通电再反向，记录带正负号的偏角。磁针指向地磁场与导线磁场的合成方向。',
'0 A → 0°    +1 A → +18°    −1 A → −18°',
'How far does the needle turn between the two powered readings?|전류 방향을 바꾼 두 측정 사이에서 바늘이 돌아간 각도의 크기는?|¿Cuántos grados gira entre ambas lecturas con corriente?|两次通电读数之间磁针转过多少度？',36,'°',
'From +18° back to zero is 18°, then another 18°. Reversing only the current reverses the deflection. These three readings alone cannot establish a linear law.|+18°에서 0°까지 18°, 다시 −18°까지 18°이므로 총 36°예요. 바늘의 변화가 전류 방향을 따른다는 근거예요. 이 자료만으로 전류를 두 배로 하면 각도도 두 배라고 결론 내릴 수는 없어요.|De +18° a cero hay 18° y otros 18° hasta −18°. El giro sigue a la corriente. Tres datos no demuestran proporcionalidad.|从+18°到零再到−18°共36°。偏转跟随电流方向，但不能由此断定偏角与电流成正比。'],
circuit:[
'Can one broken lamp leave another lit?|전구 하나가 끊어졌는데 다른 전구가 켜져 있을 수 있을까요?|¿Puede seguir encendida una lámpara si otra se rompe?|一个灯泡断了，另一个还能亮吗？',
'Trace every path from one battery terminal to the other. A single series path must cross both lamps. With parallel branches, a separate path runs through each lamp. Imagine removing A without changing the other wires.|전지 한쪽에서 다른 쪽까지 손가락으로 길을 따라가요. 직렬에서는 전구 A와 B를 모두 지나야 해요. 병렬에서는 두 갈래로 나뉘어 각각 한 전구만 지나도 돌아와요. A만 빼서 그 자리에 틈이 생겼다고 생각해요.|Traza caminos entre los polos. En serie se atraviesan A y B. En paralelo hay un camino por cada lámpara. Quita A y deja un hueco sin cambiar otros cables.|沿电池两端之间的路径描画。串联只有一条路经过A和B，并联每条支路只经过一个灯。取下A留下断口。',
'① (+) ─ A ─ B ─ (−)     ② (+) ─ A ─ (−)  /  (+) ─ B ─ (−)',
'Three lamps have separate parallel branches. Open just one branch. How many lamps stay lit?|정상인 전구 세 개가 각각 다른 병렬 가지에 있어요. 한 가지의 스위치만 열면 몇 개가 켜져 있을까요?|Tres lámparas en ramas paralelas. Abre una sola rama. ¿Cuántas siguen encendidas?|三个灯各在独立并联支路。只断开一条，还有几盏亮？',2,'',
'Two branches still connect both terminals. Opening a shared wire before the split would interrupt all three. Draw that second break.|두 갈래는 여전히 전지 양쪽과 이어져요. 갈라지기 전 공통 도선을 끊었다면 세 전구가 모두 꺼지겠죠. 그림에서 그 위치도 짚어 보세요.|Dos ramas aún unen los polos. Cortar antes de la bifurcación apagaría las tres. Señala ese punto.|仍有两条完整路径。若在分支前断开公共导线，三个灯都会灭。请标出该处。'],
kinematics:[
'When does a braking cart reverse direction?|속도가 줄던 수레가 언제 돌아서게 될까요?|¿Cuándo invierte el sentido un carro que frena?|减速的小车何时反向？',
'Take right as positive. A cart starts at +6 m/s with constant acceleration −2 m/s². Acceleration measures velocity change per second. Multiply by elapsed time to obtain the change, then add the initial velocity.|오른쪽을 양으로 두고 처음 속도가 +6 m/s인 수레에 −2 m/s²의 일정한 가속도가 작용해요. 가속도 a는 속도 변화량을 시간으로 나눈 값이에요. 양변에 시간을 곱하면 Δv = aΔt이고, 처음 속도를 더하면 나중 속도가 돼요. 속도–시간 그래프가 가로축을 지나는 때를 찾으세요.|Con derecha positiva, v inicial es +6 m/s y a constante es −2 m/s². Multiplica la aceleración por el tiempo para hallar el cambio y suma la velocidad inicial. Localiza el cruce por cero.|向右为正，初速度+6米每秒，恒加速度−2米每二次方秒。加速度乘时间得到速度变化，加上初速度就是末速度。找出速度图过零时刻。',
'v = 6 − 2t   →   v(2) = +2   →   v(3) = 0   →   v(4) = −2 m/s',
'The same acceleration continues. What is the signed velocity at 5 s?|같은 가속도가 계속되면 5초 때의 속도는? 방향을 부호로 나타내세요.|Si continúa la aceleración, ¿qué velocidad con signo tiene a los 5 s?|加速度保持不变，5秒时的带符号速度是多少？',-4,'m/s',
'6 − 2 × 5 = −4 m/s. After 3 s both velocity and acceleration are negative, so speed increases. A brake that releases at rest would not follow this model.|6 − 2 × 5 = −4 m/s예요. 3초 이후에는 속도와 가속도가 모두 음수라서 왼쪽으로 더 빨라져요. 정지하자마자 힘을 없애는 실제 제동 장치라면 이 식을 5초까지 쓸 수 없어요.|6 − 2 × 5 = −4 m/s. Tras 3 s velocidad y aceleración son negativas, así aumenta la rapidez. Si cesa la fuerza al parar, el modelo deja de valer.|6 − 2 × 5 = −4米每秒。3秒后速度和加速度同为负，速率增加。若停车时撤去力，模型就不再适用。'],
projectile:[
'Which ball lands first, one dropped or one launched sideways?|같은 높이에서 놓은 공과 옆으로 던진 공 중 무엇이 먼저 닿을까요?|¿Qué pelota llega antes, la que cae o la que sale horizontalmente?|同高处自由落下和平抛的小球谁先落地？',
'Both start with zero vertical speed above level ground. Ignore drag and take g = 10 m/s². After 2 s the downward speed is 20 m/s. With constant acceleration its average is 10 m/s, so both fall 20 m.|두 공 모두 처음 세로 속도는 0이에요. 공기 저항을 무시하고 g를 10 m/s²로 근사해요. 2초 뒤 아래쪽 속력 성분은 20 m/s예요. 일정하게 증가하므로 세로 평균 속력은 처음과 끝의 평균인 10 m/s예요. 두 공 모두 2초에 20 m 내려옵니다.|Ambas parten sin velocidad vertical. Sin aire y con g ≈ 10 m/s², a los 2 s bajan a 20 m/s. La media vertical es 10 m/s por ser constante la aceleración. Ambas bajan 20 m.|两球初始竖直速度均为零。忽略空气阻力，取g约10米每二次方秒。2秒后向下速度20米每秒，匀加速使平均竖直速率为10米每秒，均下降20米。',
'Δy↓ = (0 + gt)t/2 = gt²/2   ·   Δx = vₓt',
'From 20 m above level ground, launch horizontally at 7 m/s. How far sideways before landing?|평평한 땅 위 20 m 높이에서 수평으로 7 m/s로 던져요. 착지할 때까지 가로로 몇 m 이동할까요?|Desde 20 m de altura sale a 7 m/s horizontalmente. ¿Qué distancia horizontal recorre?|从20米高处以7米每秒水平抛出，落地前水平移动多远？',14,'m',
'The fall takes 2 s. Horizontal travel is 7 × 2 = 14 m. A downward launch would change the initial vertical velocity, so the time would change too.|낙하에 걸리는 시간은 2초예요. 가로 이동은 7 × 2 = 14 m입니다. 처음부터 비스듬히 아래로 던졌다면 처음 세로 속도가 달라져서 시간도 달라져요.|Cae en 2 s. Recorre 7 × 2 = 14 m. Un lanzamiento inclinado hacia abajo cambiaría el tiempo.|下落2秒，水平距离7 × 2 = 14米。若斜向下抛出，初始竖直速度改变，时间也会改变。'],
dynamics:[
'Why do two tests need different controls?|힘과 질량의 영향을 어떻게 따로 확인할까요?|¿Cómo se separan los efectos de fuerza y masa?|怎样分辨力和质量各自的影响？',
'Use the cart table above. A and C have equal mass. Doubling the net force doubles the slope of velocity versus time. Compare A and B at 6 N: increasing mass from 2 to 3 kg cuts acceleration from 3 to 2 m/s². In both cases ma is 6 N. This pattern supports the constant-mass model in an inertial frame.|앞의 수레 표에서 A와 C는 질량이 같아요. 알짜힘을 두 배로 하면 속도–시간 그래프의 기울기인 가속도도 두 배예요. A와 B는 알짜힘이 6 N으로 같아요. 질량이 2 kg에서 3 kg으로 늘면 가속도는 3에서 2 m/s²로 줄어요. 두 경우 모두 질량과 가속도의 곱은 6 N이죠. 질량이 일정한 물체를 관성계에서 볼 때 이 관계를 각 방향에 따로 적용해요.|En la tabla A y C tienen igual masa. Duplicar la fuerza neta duplica la pendiente velocidad-tiempo. A y B reciben 6 N. Al pasar de 2 a 3 kg, a baja de 3 a 2 m/s². En ambos ma vale 6 N. Usa cada eje en un marco inercial con masa constante.|上表A和C质量相同，合力加倍，速度时间图斜率也加倍。A和B合力均为6牛，质量从2增到3千克，加速度从3降至2米每二次方秒，乘积都为6牛。对惯性系中的恒质量物体分轴应用。',
'ΣFᵧ = N − mg = 0   ·   ΣFₓ = 50 − 20 = 30 N   →   aₓ = 30/10 = 3 m/s²',
'Keep friction fixed. Reduce the horizontal push from 50 to 15 N. Find acceleration, right positive.|마찰력은 그대로예요. 오른쪽 미는 힘을 50 N에서 15 N으로 줄인 직후의 가속도는? 오른쪽을 양으로 두세요.|Una caja de 10 kg se desliza a la derecha en suelo horizontal. Fricción de 20 N a la izquierda. Baja el empuje de 50 a 15 N. ¿Qué aceleración tiene al instante? Derecha positiva.|10千克箱子在水平面向右滑动，摩擦力向左20牛。向右推力从50减至15牛，刚改变时加速度是多少？向右为正。',-0.5,'m/s²',
'Draw only forces on the box. Vertical forces balance. (15 − 20)/10 = −0.5 m/s². The box slows while still moving right. Reassess friction when it stops.|상자에 작용하는 힘만 그리면 위아래 두 힘은 상쇄되고 가로로 15 − 20 = −5 N이 남아요. −5 ÷ 10 = −0.5 m/s²예요. 아직 오른쪽으로 가지만 느려져요. 멈춘 뒤에는 운동 마찰력 20 N을 계속 적용할 수 없어요.|Aísla la caja. Las fuerzas verticales se equilibran. (15 − 20)/10 = −0,5 m/s². Sigue a la derecha pero frena. Revisa la fricción al parar.|只画箱子受力。竖直平衡，(15 − 20)/10 = −0.5米每二次方秒。仍向右运动但减速，停止后需重新判断摩擦。'],
circular:[
'What keeps a bicycle turning on a flat road?|평평한 도로에서 자전거를 휘어 돌게 하는 힘은 무엇일까요?|¿Qué permite girar en una carretera plana?|平路上什么力让自行车转弯？',
'Velocity is tangent to the circle. The difference between two nearby velocity arrows points inward in the short-time limit. Tire friction provides this inward force on a flat turn. Do not draw a second force called centripetal force.|속도는 원의 접선 방향이에요. 아주 가까운 두 점에서 그린 속도 화살표의 시작점을 맞추고 첫 화살표 끝에서 둘째 끝으로 그으면 변화 방향이 중심 쪽에 가까워져요. 평지에서 타이어가 미끄러지지 않을 때 정지 마찰력이 이 역할을 해요. 구심력이라는 별도 힘을 하나 더 그리면 중복입니다.|La velocidad es tangente. Al restar dos velocidades muy cercanas, el cambio apunta hacia dentro en el límite. El rozamiento estático proporciona la fuerza centrípeta. No sumes otra fuerza con ese nombre.|速度沿切线。相邻两点速度矢量之差在时间趋零时指向圆心。平路上静摩擦力提供向心力，不能再额外加一个向心力。',
'Fᵣ = mv²/r   ·   m = 60 kg, v = 4 m/s, r = 8 m   →   Fᵣ = 120 N',
'Keep mass and radius fixed. How many newtons are needed at 8 m/s?|질량과 반지름을 유지하고 8 m/s로 돌려면 중심 방향으로 몇 N이 필요할까요?|Con la misma masa y radio, ¿cuántos newtons hacen falta a 8 m/s?|质量和半径不变，速率8米每秒时需要多大向心力？',480,'N',
'60 × 8²/8 = 480 N. Doubling speed quadruples the required force. If friction cannot supply it, the original circular path is impossible.|60 × 8² ÷ 8 = 480 N이에요. 속력이 두 배가 되면 필요한 힘은 네 배입니다. 마찰력이 이만큼 작용할 수 없다면 같은 반지름의 원을 유지할 수 없어요.|60 × 8²/8 = 480 N. Duplicar rapidez exige cuatro veces la fuerza. Si no basta la fricción, cambia la trayectoria.|60 × 8²/8 = 480牛。速率加倍需要四倍力，摩擦力不足时无法维持原来的圆周。'],
work:[
'Can you pull hard and do no work on a box?|힘껏 당기는데도 상자에 한 일이 0일 수 있을까요?|¿Puedes tirar fuerte sin hacer trabajo sobre una caja?|用力拉箱子却可能对它不做功吗？',
'For a constant force, only the component along displacement transfers energy as work. If the box stays still the displacement is zero. Now pull horizontally with 40 N for 5 m against 10 N of friction. Count the work of each force separately.|일정한 힘이라면 이동 방향으로 나란한 성분에 이동 거리를 곱해요. 움직이지 않으면 힘을 줘도 상자에 한 역학적 일은 0이에요. 수평으로 40 N을 주며 5 m 끌고 마찰력이 반대로 10 N 작용할 때, 내가 한 일과 모든 힘이 한 일을 구별해요.|Solo la componente paralela al desplazamiento realiza trabajo. Sin desplazamiento vale cero. Tira con 40 N horizontales durante 5 m contra 10 N de fricción y separa el trabajo de cada fuerza.|恒力沿位移方向的分量才做功。位移为零时功为零。水平拉力40牛，摩擦力反向10牛，移动5米，分别计算各力的功。',
'W = Fd cos θ   →   W₁ = 200 J   ·   W₂ = −50 J   →   ΔK = 150 J',
'The trip takes 5 s. What is the average power of the pulling force alone?|5초가 걸렸다면 당기는 힘만의 평균 일률은 얼마인가요?|El trayecto dura 5 s. ¿Qué potencia media entrega solo la fuerza de tracción?|用时5秒，单独拉力的平均功率是多少？',40,'W',
'200/5 = 40 W. Using 150/5 gives the rate of increase of kinetic energy. The difference is 10 W of mechanical energy lost to friction.|당기는 힘은 200 J의 일을 했으므로 200 ÷ 5 = 40 W예요. 150 ÷ 5 = 30 W는 운동 에너지가 늘어나는 평균 비율이에요. 차이 10 W는 마찰로 전환되는 몫이에요.|200/5 = 40 W. 150/5 mide la tasa de aumento de energía cinética. La diferencia de 10 W se disipa por fricción.|200/5 = 40瓦。150/5是动能增加的平均速率，差值10瓦由摩擦耗散。'],
momentum:[
'Why does a rebound change momentum more than a stop?|공을 멈출 때보다 튕겨 돌려보낼 때 운동량이 더 많이 변하는 이유는?|¿Por qué rebotar cambia más el momento que parar?|为什么反弹比停下的动量变化更大？',
'A 0.5 kg ball arrives at +8 m/s and returns at −4 m/s. Point the axis toward the wall. The impulse on the ball is final momentum minus initial momentum. A stop would remove 4 kg·m/s. Reversing adds another 2 in the same negative direction.|벽 쪽을 양으로 정해요. 0.5 kg 공이 +8 m/s로 다가왔다가 −4 m/s로 돌아옵니다. 공이 받은 충격량은 나중 운동량에서 처음 운동량을 뺀 값이에요. 멈추는 데 −4 kg·m/s가 필요하고, 반대로 보내는 데 −2 kg·m/s가 더 필요해요.|Hacia la pared es positivo. Una pelota de 0,5 kg llega a +8 m/s y vuelve a −4 m/s. Resta momento inicial del final. Pararla requiere −4 kg·m/s y devolverla añade −2.|取朝墙为正。0.5千克球以+8米每秒入射，以−4米每秒返回。末动量减初动量，停下需−4千克米每秒，再反向需−2。',
'J = Δp = 0.5 × (−4 − 8) = −6 N·s   →   F̄ = J/Δt',
'Contact lasts 0.03 s. Find the signed average horizontal force on the ball.|접촉 시간이 0.03초라면 공이 받은 수평 평균 힘을 부호까지 구하세요.|El contacto dura 0,03 s. Halla la fuerza media horizontal con signo sobre la pelota.|接触0.03秒，球受到的水平平均力是多少？保留符号。',-200,'N',
'−6/0.03 = −200 N points away from the wall. Momentum of the ball alone changes because the wall is external. Include the wall and Earth to discuss conservation.|−6 ÷ 0.03 = −200 N으로 벽에서 멀어지는 방향이에요. 공만 보면 벽이 외부에서 힘을 줘요. 운동량 보존을 따질 때는 벽과 지구까지 계에 포함하고 외부 충격량을 확인하세요.|−6/0,03 = −200 N hacia fuera. La pared es externa a la pelota. Incluye pared y Tierra al estudiar conservación.|−6/0.03 = −200牛，方向远离墙。墙对球是外力来源。讨论动量守恒时可把墙和地球纳入系统。'],
optics:[
'How can light slow down without changing color frequency?|빛이 느려져도 진동수가 유지될 수 있을까요?|¿Cómo puede disminuir la rapidez sin cambiar la frecuencia?|光变慢时频率为何能不变？',
'One cycle lasts T = 1/f. A crest travels one wavelength in that time, giving v = λ/T. Suppose a beam enters stationary glass at two thirds of its vacuum speed. The same number of cycles cross the boundary every second.|한 번 진동하는 시간은 T = 1/f예요. 그동안 마루가 한 파장만큼 이동하므로 속력은 λ/T가 됩니다. 정지한 유리에서 빛의 속력이 진공에서의 ⅔라고 해요. 경계에 매초 들어오는 진동 횟수는 바뀌지 않으므로 줄어드는 것은 마루 사이 거리예요.|Un ciclo dura T = 1/f. La cresta avanza una longitud de onda, por eso v = λ/T. En vidrio inmóvil la rapidez baja a dos tercios sin cambiar los ciclos por segundo.|周期T = 1/f，波峰在一个周期内前进一个波长，所以v = λ/T。静止玻璃中速度降至真空的三分之二，每秒振动次数不变。',
'v = fλ   →   λ₂/λ₁ = v₂/v₁ = 2/3',
'A vacuum wavelength is 600 nm. Find its wavelength in this glass in nm.|진공에서 파장이 600 nm인 빛은 이 유리 안에서 파장이 몇 nm일까요?|La longitud de onda en el vacío es 600 nm. ¿Cuánto mide en este vidrio en nm?|真空波长600纳米，在这种玻璃中波长多少纳米？',400,'nm',
'600 × 2/3 = 400 nm. On leaving for vacuum it returns to 600 nm. A wavelength in glass alone cannot be read from a vacuum color chart.|600 × ⅔ = 400 nm예요. 다시 진공으로 나오면 600 nm가 돼요. 유리 속 파장만 보고 진공의 색상표에서 400 nm에 해당하는 색으로 변했다고 판단하면 안 돼요.|600 × 2/3 = 400 nm. Al volver al vacío recupera 600 nm. No uses la longitud en vidrio en una tabla de colores del vacío.|600 × 2/3 = 400纳米。回到真空又是600纳米，不能用玻璃内波长直接查真空颜色表。'],
reflection:[
'Why does a tiny mirror turn move a light spot so far?|거울을 조금 돌려도 반사광이 크게 움직이는 까닭은?|¿Por qué un giro pequeño del espejo mueve tanto el reflejo?|镜子稍转，反射光为什么转得更多？',
'Keep the incoming ray fixed. Draw a normal bisecting the angle between the ray back toward the source and the outgoing ray. Rotate the mirror 5° toward the source. The normal turns 5° and the angle on its other side shrinks another 5°.|들어오는 빛의 방향을 고정해요. 입사점에서 광원 쪽으로 그은 선과 반사광 사이를 법선이 똑같이 나눠요. 입사각 30°에서 법선을 광원 쪽으로 5° 돌리면 새 입사각은 25°예요. 반대쪽 반사각도 25°가 되어 두 선 사이 각이 60°에서 50°로 줄어요.|Fija el rayo incidente. La normal biseca el ángulo entre la dirección hacia la fuente y el reflejado. Si pasa de 30° a 25° de incidencia, el ángulo entre rayos baja de 60° a 50°.|固定入射方向。法线平分指向光源的射线和反射线的夹角。入射角从30°变到25°，两线夹角从60°变到50°。',
'2 × 30° − 2 × 25° = 10°',
'With the incoming ray fixed, by how many degrees does the reflected ray turn for a 7° mirror turn in this plane?|입사 방향이 같을 때 같은 평면 안에서 거울을 7° 돌리면 반사광은 몇 도 돌아갈까요?|Si giras el espejo 7° en ese plano con el rayo incidente fijo, ¿cuántos grados gira el reflejado?|固定入射方向，在该平面内转镜子7°，反射光转多少度？',14,'°',
'2 × 7° = 14°. Equal angles still hold at both positions. They are measured from two different normals.|2 × 7° = 14°예요. 입사각과 반사각이 같다는 법칙은 두 위치에서 모두 성립해요. 비교하는 두 법선 자체가 다르다는 점이 핵심이에요.|2 × 7° = 14°. Los ángulos siguen siendo iguales en cada posición, pero cambia la normal.|2 × 7° = 14°。两个位置都满足入射角等于反射角，只是法线方向变了。'],
refraction:[
'When does a refracted ray disappear?|굴절광이 사라지는 경우도 있을까요?|¿Cuándo desaparece el rayo refractado?|何时会没有传播的折射光？',
'Reverse the usual path: glass of index 1.5 to air of index 1.0. Use angles from the normal. Solving Snell’s law for the outgoing sine gives 1.5 times the incoming sine. A real angle cannot have a sine above one.|이번에는 빛을 굴절률 1.5인 유리에서 1.0인 공기 쪽으로 보내요. 각은 법선에서 재요. 스넬 법칙을 굴절각의 사인에 대해 풀면 입사각 사인의 1.5배예요. 사인값은 1을 넘지 못하므로 굴절광이 경계면을 따라가는 한계가 생겨요.|Del vidrio de índice 1,5 al aire de índice 1, mide desde la normal. La ley de Snell da un seno transmitido de 1,5 veces el incidente. Ningún ángulo real tiene seno mayor que uno.|光从折射率1.5的玻璃射向折射率1的空气。以法线量角，折射角正弦为入射角正弦的1.5倍。实角正弦不能大于1。',
'sin θ₂ = 1.5 sin θ₁   ·   sin θ₁ = 0.50  →  sin θ₂ = 0.75',
'If sin θ₁ = 0.80, what value does the formula demand for sin θ₂ before checking feasibility?|입사각의 사인이 0.80이면 식에 대입한 결과는 얼마인가요? 실제 굴절각이 가능한지도 생각해 보세요.|Si el seno incidente es 0,80, ¿qué valor exige la fórmula antes de comprobar si es posible?|若入射角正弦为0.80，公式要求的折射角正弦是多少？再判断是否可能。',1.2,'',
'1.5 × 0.80 = 1.20. No real angle fits. This is total internal reflection, possible here because light goes toward a lower index.|1.5 × 0.80 = 1.20이에요. 계산은 맞지만 그런 각은 없어요. 굴절률이 작은 쪽으로 가려는 빛이 임계각을 넘어서 전반사가 일어납니다. 반대 방향에서는 같은 일이 생기지 않아요.|1,5 × 0,80 = 1,20. No hay ángulo real. Hay reflexión interna total al pasar hacia el medio de menor índice por encima del ángulo crítico.|1.5 × 0.80 = 1.20。没有对应实角。从高折射率介质射向低折射率介质且超过临界角时发生全反射。'],
ohm:[
'Why does adding a resistor sometimes increase battery current?|저항을 하나 더 연결했는데 전체 전류가 늘 수도 있을까요?|¿Cómo puede aumentar la corriente al añadir una resistencia?|增加电阻器后总电流为何可能增大？',
'Connect a 6 Ω resistor to an ideal 12 V supply. Now connect a second identical resistor across the same terminals. In parallel each branch receives the full voltage. At the junction charge cannot keep accumulating, so branch currents add.|이상적인 12 V 전원 양쪽에 6 Ω 저항 하나를 연결해요. 같은 저항 하나를 같은 두 단자에 병렬로 연결하면 각 가지에 12 V가 그대로 걸려요. 정상 상태에서 갈림점에 전하가 계속 쌓일 수 없으므로 들어오는 전류는 나가는 두 전류의 합과 같아요.|Conecta 6 Ω a una fuente ideal de 12 V. Añade otra resistencia igual en paralelo. Cada rama recibe 12 V. En régimen estable no se acumula carga en el nodo, por eso se suman las corrientes.|把6欧电阻接在理想12伏电源上，再并联一个相同电阻。各支路电压均为12伏。稳态时节点不积累电荷，所以总电流等于各支路电流之和。',
'I₁ = I₂ = 12/6 = 2 A   →   I = 4 A   →   R = 12/4 = 3 Ω',
'Reconnect those two resistors in series to 12 V. Find the current.|이번에는 두 저항을 직렬로 바꾸고 12 V에 연결해요. 전류는 얼마일까요?|Ahora conecta ambas en serie a 12 V. ¿Qué corriente circula?|将这两个电阻改为串联接12伏，电流是多少？',1,'A',
'In series the same current crosses both. The voltage drops add: 12 = 6I + 6I, so I = 1 A. The connection decides whether current splits or voltage divides.|직렬에서는 같은 전류가 두 저항을 지나고 두 전압 강하를 더하면 12 V예요. 12 = 6I + 6I이므로 I = 1 A예요. 병렬에서는 전류가 갈라지고 직렬에서는 전압이 나뉘어요.|En serie circula la misma corriente. Las caídas suman 12 = 6I + 6I, por tanto I = 1 A. En paralelo se divide la corriente.|串联电流相同，电压降相加，12 = 6I + 6I，故I = 1安。并联分流，串联分压。'],
induction:[
'Can you induce voltage by turning a coil without moving the magnet?|자석은 그대로 두고 코일만 돌려도 전압이 생길까요?|¿Se induce voltaje al girar la bobina sin mover el imán?|磁铁不动，只转线圈能产生电动势吗？',
'For a flat coil in a uniform field, flux per turn measures the field through its face. The angle is measured from the normal. Rotating the normal from parallel to perpendicular reduces flux from BA to zero. The minus sign gives the direction opposing the change.|균일한 자기장 속 평평한 코일을 생각해요. 선속은 면을 통과하는 자기장의 정도이고 각도는 면에 수직인 방향과 자기장 사이에서 재요. 그 방향을 자기장과 나란한 상태에서 직각으로 돌리면 한 바퀴당 선속은 BA에서 0이 돼요. 음의 부호는 유도 전류가 흐른다면 그 효과가 선속의 변화를 방해하는 방향임을 뜻해요.|En campo uniforme el flujo por vuelta depende del ángulo entre campo y normal. Al girar la normal de paralela a perpendicular, el flujo pasa de BA a cero. El signo negativo expresa oposición al cambio.|匀强磁场中平面线圈每匝磁通量取决于磁场与法线夹角。法线从平行转到垂直，磁通量从BA变为零。负号表示感应电流的效果阻碍磁通量变化。',
'Φ = BA cos θ   ·   ε̄ = −NΔΦ/Δt   →   −50 × (0 − 0.02)/0.5 = 2 V',
'Repeat the same change in 0.25 s with 50 turns. Find the average emf magnitude.|50회 감은 코일에서 같은 선속 변화를 0.25초 만에 만들면 평균 유도 기전력의 크기는?|Repite el cambio en 0,25 s con 50 vueltas. ¿Qué magnitud tiene la fem media?|50匝线圈在0.25秒内发生同样的变化。平均感应电动势大小是多少？',4,'V',
'50 × 0.02/0.25 = 4 V. Halving the time doubles the average. If rotation stops, flux becomes constant and the induced emf falls to zero.|50 × 0.02 ÷ 0.25 = 4 V예요. 시간이 절반이라 평균 크기가 두 배예요. 회전을 멈추고 자기장도 그대로 두면 선속 변화가 없어 기전력은 0이 돼요.|50 × 0,02/0,25 = 4 V. La mitad de tiempo duplica la media. Sin giro ni cambio de campo la fem vuelve a cero.|50 × 0.02/0.25 = 4伏。时间减半，平均值加倍。停止转动且磁场不变时，电动势归零。'],
modern:[
'What does doubling mean for a photon and for a collection of nuclei?|광자 한 개와 원자핵 집단에서 두 배라는 말은 어떻게 다를까요?|¿Qué significa duplicar una frecuencia o un tiempo de desintegración?|频率加倍和衰变时间加倍有什么不同？',
'First study one photon: E = hf. Doubling frequency doubles its energy. Now change models. For a large collection of identical unstable nuclei, every half-life leaves half the previous expected count. The time step is fixed, but the number lost per step shrinks.|먼저 빛 한 알인 광자를 봐요. h는 플랑크 상수이고 E = hf이므로 진동수가 두 배면 광자 한 개의 에너지도 두 배예요. 이제 대상과 법칙을 바꿔요. 같은 종류의 불안정한 핵 집단에서는 반감기마다 직전 기대 개수의 절반이 남아요. 시간 간격은 같아도 줄어드는 개수는 점점 작아져요.|Para un fotón E = hf. Duplicar la frecuencia duplica su energía. Cambia de modelo: en un conjunto de núcleos inestables iguales cada semivida deja la mitad de la cantidad esperada anterior. Se pierden menos núcleos en cada intervalo.|单个光子满足E = hf，频率加倍，能量加倍。再换模型：大量同种不稳定原子核每过一个半衰期，期望剩余量减半。相同时间内减少的数量越来越小。',
'E(2f) = 2hf   ·   N = N₀(½)ⁿ   →   160 → 80 → 40 → 20',
'With a half-life of 5 h, how many of 160 nuclei are expected to remain after 20 h?|반감기가 5시간이라면 160개에서 시작해 20시간 뒤 남을 것으로 기대되는 핵은 몇 개일까요?|Con semivida de 5 h, ¿cuántos de 160 núcleos se esperan tras 20 h?|半衰期5小时，初始160个核，20小时后预计剩多少个？',10,'',
'20/5 = 4 intervals. Halve 20 once more to get 10. A real count can differ. No photon frequency appears in this decay calculation.|20 ÷ 5 = 4번이에요. 위 예시의 20개에서 한 번 더 절반을 취하면 10개예요. 실제 개수는 다를 수 있어요. 이 계산에 광자의 진동수는 쓰이지 않아요.|20/5 = 4 intervalos. La mitad de 20 es 10. La cuenta real puede variar. Aquí no se usa la frecuencia del fotón.|20/5 = 4个半衰期。20再减半得10。实际个数可能不同。此处不需要光子频率。']
};

// Free writing stays in this page session. Only the student compares its meaning.
const inquiryDrafts=new Map();
function inquiryBlock(id,t){
 const [goal,reason,steps,task,answer,unit,model]=physicsCases[id];
 const root=document.createElement('section');
 root.className='physics-inquiry';
 const key=id+'-'+document.documentElement.lang;
 if(!inquiryDrafts.has(key))inquiryDrafts.set(key,{attempts:0});
 const draft=inquiryDrafts.get(key);
 function add(parent,tag,text=''){
  const el=document.createElement(tag);el.textContent=t(text);parent.append(el);return el;
 }
 add(root,'h3',goal);
 add(root,'p',reason);
 if(id==='dynamics'){
  add(root,'p','Now isolate a 10 kg box sliding right. Draw weight and support vertically, a 50 N push right and friction of 20 N left. Only the horizontal pair changes its velocity.|이제 수평 바닥에서 오른쪽으로 미끄러지는 10 kg 상자만 따로 그려 보세요. 아래로 무게, 위로 수직항력 N, 오른쪽으로 미는 힘 50 N, 왼쪽으로 마찰력 20 N을 표시하세요. 위아래로는 가속하지 않으므로 두 세로 힘의 합은 0이에요.|Aísla una caja de 10 kg que se desliza a la derecha. Dibuja peso y normal verticales, 50 N a la derecha y 20 N de fricción a la izquierda. Las fuerzas verticales se compensan.|单独画出向右滑动的10千克箱子。标出向下的重力、向上的支持力、向右50牛的推力与向左20牛的摩擦力。竖直方向两力平衡。');
 }
 const path=add(root,'div',steps.replaceAll('   →   ','\n→ ').replaceAll('   ·   ','\n'));
 path.className='eq6';
 add(root,'h4','Change one condition|조건을 바꿔 생각해요|Cambia una condición|改变条件再想想');
 const form=add(root,'form');
 const label=add(form,'label',task);
 const input=add(label,'input');
 input.inputMode='text';input.required=true;input.maxLength=24;
 input.value=draft.value||'';
 input.oninput=()=>{draft.value=input.value;draft.message='';feedback.textContent=''};
 if(unit)label.append(' '+unit);
 add(form,'button','Check value|계산 확인|Comprobar valor|核对数值');
 const feedback=add(root,'p',draft.message||'');
 feedback.setAttribute('role','status');
 const writing=add(root,'label','Explain your result. What fact did you use? When would your conclusion change?|어떤 사실을 근거로 결론을 내렸나요? 어떤 조건에서 결론이 달라질지 자기 말로 설명해 보세요.|Justifica tu resultado. ¿Qué dato usaste? ¿Cuándo cambiaría tu conclusión?|请用自己的话说明依据。改变什么条件会使结论不同？');
 const note=add(writing,'textarea');note.rows=3;note.maxLength=1800;note.value=draft.note||'';
 add(root,'small','Private draft until reload. You assess your explanation.|설명은 직접 평가해요. 작성한 글은 이 페이지를 새로고침하면 지워져요.|Autoevaluación privada. El texto se borra al recargar.|自己评估说明。刷新后草稿会清除。');
 const details=add(root,'details');
 add(details,'summary','Compare your reasoning|설명과 비교하고 고쳐 보기|Comparar y revisar|对照并修改');
 add(details,'p',model);
 const checks=[
 'I used a specific observation or number.|관찰한 사실이나 수치를 인용했어요.|Usé una observación o cifra.|我引用了观察或数据。',
 'I explained how the principle leads to my result.|원리가 결과로 이어지는 이유를 설명했어요.|Relacioné el principio con el resultado.|我解释了原理与结果的联系。',
 'I identified a condition that matters.|결과에 영향을 주는 조건을 짚었어요.|Identifiqué una condición relevante.|我指出了影响结果的条件。'
 ];
 const boxes=checks.map((text,i)=>{
  const line=add(details,'label',text);
  const cb=document.createElement('input');cb.type='checkbox';cb.checked=!!draft.ticks?.[i];
  line.prepend(cb);cb.onchange=review;return cb;
 });
 const advice=add(details,'p');advice.setAttribute('role','status');
 function review(){
  draft.ticks=boxes.map(cb=>cb.checked);
  advice.textContent=t(!note.value.trim()?'Write your own reasoning before comparing.|먼저 내 생각을 적고 비교해 보세요.|Escribe tu razonamiento antes de comparar.|先写下自己的推理。':
    !draft.ticks[0]?'Point to one measurement.|근거가 되는 수치 하나를 찾아보세요.|Señala una medida.|找一个测量值。':
    !draft.ticks[1]?'Connect the evidence to your claim using “because”.|근거와 결론을 “왜냐하면”으로 이어 보세요.|Une evidencia y conclusión con «porque».|用“因为”连接证据和结论。':
    !draft.ticks[2]?'Change one assumption. Would your answer still hold?|가정 하나를 바꿔도 같은 결론일까요?|Cambia un supuesto. ¿Sigue siendo válido?|改变一个前提，结论还成立吗？':
    'Self-review complete. Invent a counterexample and defend your reasoning.|자기 점검을 마쳤어요. 이제 반례를 하나 만들어 내 설명을 검토해 봐요.|Autoevaluación completa. Prueba un contraejemplo.|自查完成。试着构造一个反例。');
 }
 note.oninput=()=>{draft.note=note.value;review()};
 details.ontoggle=()=>{if(details.open){draft.seen=true;review()}};
 review();
 form.onsubmit=event=>{
  event.preventDefault();
  const value=input.value.trim().replaceAll('−','-').replace(',','.');
  if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(value)){
   feedback.textContent=t('Enter a number only.|숫자만 입력하세요.|Escribe solo un número.|只填数字。');return;
  }
  const ok=Math.abs(Number(value)-answer)<1e-7;
  draft.attempts++;
  draft.message=t(ok?(draft.seen||details.open||draft.attempts>1?
    'Value correct after review. Explain the step you changed.|다시 확인한 값이 맞아요. 어떤 생각이 바뀌었나요?|Valor correcto tras repasar. Explica qué cambió.|复核后数值正确。说说你修改了哪一步。':
    'Value correct. Explain why your method works.|값이 맞아요. 그 방법을 쓸 수 있는 이유를 설명해 보세요.|Valor correcto. Explica por qué funciona.|数值正确。解释方法为何有效。'):
    draft.attempts===1?'Check what changed and what stayed fixed. Revisit the worked steps.|달라진 조건과 그대로인 값을 구분한 뒤 위 풀이를 다시 보세요.|Distingue qué cambió y repasa los pasos.|找出改变和不变的条件，再看上面的步骤。':model);
  feedback.textContent=draft.message;
 };
 return root;
}

// Short prerequisite checks are optional. No locked lessons or forced redirects.
const physicsPrerequisites={
 speed:'movement',measurement:'mean',force:'net',collision:'net',energy:'square',thermal:'difference',
 waves:'ratio',fields:'direction',circuit:'path',kinematics:'direction',projectile:'components',
 dynamics:'net',circular:'square',work:'components',momentum:'direction',optics:'ratio',
 reflection:'angle',refraction:'angle',ohm:'path',induction:'difference',modern:'ratio'
};
const physicsRecall={
 movement:'The distance counter goes from 5 to 9 m. You traveled 9 − 5 = 4 m during that interval.|거리계가 5 m에서 9 m로 바뀌면 이 구간에서 간 거리는 9 − 5 = 4 m예요.|Si el contador pasa de 5 a 9 m, recorriste 9 − 5 = 4 m.|路程计从5米到9米，这段走了9 − 5 = 4米。',
 mean:'Mean: share the sum equally. Range: subtract the smallest value from the largest.|평균은 합을 개수만큼 똑같이 나눈 값이에요. 범위는 가장 큰 값에서 가장 작은 값을 뺀 값이에요.|Media: reparte la suma por igual. Rango: máximo menos mínimo.|均值是总和除以个数。极差是最大值减最小值。',
 net:'Choose one object. With right positive, combine +7 N and −3 N to get +4 N. Do not include a force on a different object.|먼저 물체 하나를 정해요. 오른쪽이 양이면 +7 N과 −3 N의 합은 +4 N이에요. 다른 물체가 받은 힘은 더하지 않아요.|Elige un cuerpo. Derecha positiva: +7 N y −3 N suman +4 N. No incluyas fuerzas sobre otro cuerpo.|只选一个物体。向右为正，+7牛加−3牛得+4牛。别把其他物体受到的力加进来。',
 square:'Squaring means multiplying a number by itself. Going from 3² to 6² takes you from 9 to 36.|제곱은 같은 수를 두 번 곱하는 거예요. 3²은 9이고 6²은 36이에요. 원래 수는 두 배, 제곱한 값은 네 배죠.|Elevar al cuadrado es multiplicar por sí mismo. De 3² a 6² pasas de 9 a 36.|平方是一个数乘自身。从3²到6²，结果从9变成36。',
 difference:'Change = final − initial. A fall from 8 to 5 gives a change of −3 and a drop of 3.|변화량은 나중 값에서 처음 값을 빼요. 8에서 5가 되면 변화량은 −3이고 줄어든 크기는 3이에요.|Cambio = final menos inicial. De 8 a 5, el cambio es −3 y la caída es 3.|变化量等于末值减初值。从8到5变化量是−3，减少了3。',
 ratio:'A rate compares two quantities. Six events in two seconds means 6/2 = 3 events per second.|비율을 읽을 때는 무엇으로 나눴는지 보세요. 2초에 6회라면 6 ÷ 2 = 초당 3회예요.|Una tasa compara cantidades. Seis eventos en dos segundos son tres por segundo.|比率比较两个量。2秒6次，即每秒3次。',
 direction:'Set a positive direction before subtracting. From +2 to −3 the change is −3 − (+2) = −5.|방향 하나를 양으로 정하세요. +2에서 −3으로 바뀌면 변화량은 −3 − (+2) = −5예요.|Elige el sentido positivo. De +2 a −3 el cambio es −3 − (+2) = −5.|先选正方向。从+2到−3的变化量为−3 − (+2) = −5。',
 path:'Trace a continuous conducting path through the device from one terminal to the other. Look for junctions where the path splits.|전지 한쪽 단자에서 기기를 거쳐 다른 단자까지 끊김 없이 따라가 보세요. 길이 나뉘는 갈림점을 찾으세요.|Sigue el conductor desde un polo hasta el otro pasando por el aparato. Localiza bifurcaciones.|从一个电极沿导体经过用电器到另一极，找出分支点。',
 components:'Split a diagonal arrow into horizontal and vertical parts. For an angle measured from horizontal, the horizontal part is its length times cos θ.|비스듬한 화살표를 가로와 세로로 나눠요. 가로축에서 잰 각이 θ라면 가로 성분은 화살표 길이에 cos θ를 곱한 값이에요.|Separa la flecha en componentes. Si θ se mide desde la horizontal, la parte horizontal es longitud por cos θ.|把箭头分为水平和竖直分量。从水平轴量角θ，水平分量为长度乘cos θ。',
 angle:'A normal is perpendicular to a surface. A ray 30° from the surface makes 60° with the normal.|법선은 표면에 수직인 선이에요. 표면과 30°를 이루는 빛은 법선과 90° − 30° = 60°를 이뤄요.|La normal es perpendicular a la superficie. Un rayo a 30° de la superficie forma 60° con la normal.|法线垂直于表面。光线与表面成30°，与法线就成60°。'
};
