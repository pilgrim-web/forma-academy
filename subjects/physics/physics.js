'use strict';
const $=selector=>document.querySelector(selector);
const localized=value=>FormaI18n.text(value,language);
const allPhysics=[
 [["0","push","K","K-PS2-1","push"],"Pushes and pulls|밀기와 당기기|Empujar y tirar|推和拉","A push or pull can change how an object moves. Keep the starting spot and surface the same so you can compare the effects of two pushes.|밀거나 당기면 물체의 움직임이 바뀔 수 있어요. 시작 위치와 바닥을 같게 하고 두 번의 밀기를 비교하세요.|Un empujón o un tirón puede cambiar el movimiento. Usa el mismo punto de partida y la misma superficie para comparar dos empujones.|推或拉可以改变物体的运动。保持起点和表面相同，比较两次推动的效果。","Predict which push will move the model cart farther. Change the push and test your prediction. Try this with a toy car and mark where it stops.|어느 쪽이 모형 수레를 더 멀리 움직일지 예상하세요. 미는 세기를 바꿔 확인하세요. 장난감 자동차로도 해 보고 멈춘 곳을 표시하세요.|Predice con qué empujón avanzará más el carrito. Cambia el empujón y comprueba tu idea. Prueba con un coche de juguete y marca dónde se detiene.|预测哪一次推力会让模型小车走得更远。改变推力并验证。也可以用玩具车试一试，标出停车位置。","What should stay the same when you compare two pushes?|미는 세기를 비교할 때 무엇을 같게 해야 할까요?|¿Qué debe mantenerse igual al comparar dos empujones?|比较两次推力时，什么应保持相同？","The surface and starting spot|바닥과 시작 위치|La superficie y el punto de partida|表面和起点","The kind of surface should change every time|매번 다른 바닥|Cambiar la superficie en cada intento|每次都换表面"],
 [["0","shadow","1","1-PS4-3","shadow"],"Light and shadows|빛과 그림자|Luz y sombras|光与影子","Opaque objects block light and make shadows. Transparent materials let most of the light through. Notice where the shadow forms in relation to the light source.|불투명한 물체는 빛을 막아 그림자를 만들어요. 투명한 물질은 빛을 대부분 통과시켜요. 그림자가 광원에 비해 어디에 생기는지 보세요.|Los objetos opacos bloquean la luz y producen sombras. Los transparentes dejan pasar casi toda la luz. Observa dónde aparece la sombra con respecto a la fuente.|不透明物体挡住光线，形成影子。透明材料让大部分光通过。注意影子相对光源的位置。","Choose a material and predict whether a clear shadow will form. Try paper and a clear plastic sheet with a flashlight.|재료를 고르고 뚜렷한 그림자가 생길지 예상하세요. 손전등으로 종이와 투명한 플라스틱을 비교해 보세요.|Elige un material y predice si aparecerá una sombra clara. Usa una linterna para comparar papel y plástico transparente.|选择材料，预测是否会出现明显的影子。用手电筒比较纸和透明塑料片。","Which material is usually better at blocking light?|보통 어느 재료가 빛을 더 잘 막을까요?|¿Qué material suele bloquear mejor la luz?|哪种材料通常更能挡住光？","Opaque cardboard|불투명한 판지|Cartón opaco|不透明纸板","Clear plastic|투명한 플라스틱|Plástico transparente|透明塑料"],
 [["0","sound","1","1-PS4-1","wave"],"Sound and vibrations|소리와 진동|Sonido y vibración|声音与振动","A vibrating object can make a sound. Faster vibrations usually produce a higher pitch.|물체가 떨리면 소리가 날 수 있어요. 더 빠르게 떨리면 보통 더 높은 소리가 나요.|Un objeto que vibra puede producir sonido. Una vibración más rápida suele producir un tono más agudo.|振动的物体可以发声。振动越快，音调通常越高。","Compare slow and fast vibrations. Pluck a rubber band gently and describe what you see and hear.|느린 진동과 빠른 진동을 비교하세요. 고무줄을 가볍게 튕겨 보고 보이는 것과 들리는 것을 설명하세요.|Compara vibraciones lentas y rápidas. Pulsa suavemente una liga y describe lo que ves y oyes.|比较快慢两种振动。轻轻拨动橡皮筋，描述看到和听到的现象。","Which vibration usually makes the higher pitch?|보통 어느 진동이 더 높은 소리를 낼까요?|¿Qué vibración suele dar el tono más agudo?|哪种振动通常产生更高的音调？","Faster vibration|더 빠른 진동|La vibración más rápida|更快的振动","Slower vibration|더 느린 진동|La vibración más lenta|更慢的振动"],
 [["0","matter","2","2-PS1-4","heat"],"Solids, liquids and gases|고체·액체·기체|Sólidos, líquidos y gases|固体、液体和气体","Heating or cooling can change the state of matter. Ice becomes liquid water when it melts, and the water can turn into ice again as it freezes.|물질은 데우거나 식히면 상태가 바뀔 수 있어요. 얼음은 녹으면 물이 되고 물은 얼면 다시 얼음이 돼요.|Calentar o enfriar puede cambiar el estado de la materia. El hielo se derrite y se vuelve agua líquida, y el agua puede volver a congelarse.|加热或冷却可以改变物质的状态。冰融化后变成液态水，水冻结后又可以变成冰。","Predict what happens to an ice cube left on a plate. Use a drawing to record what changes and what stays the same.|접시에 둔 얼음이 어떻게 될지 예상하세요. 무엇이 바뀌고 무엇이 그대로인지 그림으로 기록하세요.|Predice qué pasará con un cubo de hielo en un plato. Dibuja lo que cambia y lo que se mantiene.|预测放在盘子里的冰块会发生什么。画出变化和保持不变的地方。","How can liquid water become ice again?|물은 어떻게 다시 얼음이 될까요?|¿Cómo puede el agua líquida volver a ser hielo?|液态水怎样重新变成冰？","Cool it until it freezes|얼 때까지 식혀요|Enfríala hasta que se congele|冷却到结冰","Warm it|데워요|Caliéntala|给它加热"],
 [["0","balance","3","3-PS2-1","balance"],"Balanced forces|균형을 이루는 힘|Fuerzas equilibradas|平衡力","Equal pushes in opposite directions balance each other. When an object starts at rest, balanced forces keep it at rest.|반대 방향으로 같은 세기로 밀면 힘이 균형을 이뤄요. 멈춰 있는 물체에 균형을 이룬 힘이 작용하면 계속 멈춰 있어요.|Dos empujes iguales y opuestos se equilibran. Si el objeto está quieto al inicio, sigue quieto.|大小相等、方向相反的两个推力可以平衡。如果物体原来静止，它会继续静止。","Match the left and right pushes. Then use a bigger push on one side and predict which way the cart will start moving.|양쪽에서 미는 힘을 같게 맞추세요. 다음에는 한쪽 힘을 더 크게 하고 수레가 어느 쪽으로 움직이기 시작할지 예상하세요.|Iguala los empujes de ambos lados. Luego aumenta uno y predice hacia dónde empezará a moverse el carrito.|把左右推力调成一样。然后增大一边的推力，预测小车会向哪边开始运动。","What happens to a cart starting at rest when both pushes balance?|멈춘 수레를 양쪽에서 같은 힘으로 밀면 어떻게 될까요?|¿Qué pasa con un carrito quieto si los empujes se equilibran?|两边推力平衡时，静止的小车会怎样？","It stays at rest|그대로 멈춰 있어요|Sigue quieto|保持静止","It speeds up|속력이 빨라져요|Aumenta su rapidez|速度增大"],
 [["0","friction","3–5","Enrichment","friction"],"Friction and surfaces|마찰과 표면|Fricción y superficies|摩擦与表面","Friction acts along surfaces in contact. A block sliding across a table slows because friction acts against its sliding. Different pairs of surfaces can produce different amounts of friction.|마찰력은 서로 닿은 표면을 따라 작용해요. 책상 위를 미끄러지는 블록은 마찰력이 미끄러지는 방향과 반대로 작용해 느려져요. 표면의 조합에 따라 마찰력의 크기가 달라질 수 있어요.|La fricción actúa a lo largo de las superficies en contacto. Un bloque que se desliza sobre una mesa se frena porque la fricción se opone al deslizamiento. La fuerza puede variar según el par de superficies.|摩擦力沿接触面作用。桌面上滑动的木块会减速，因为摩擦力反向作用于滑动。不同的接触面组合会产生不同大小的摩擦力。","Predict how stronger friction changes stopping distance. Test both model surfaces with the same starting speed.|마찰력이 커지면 멈출 때까지의 거리가 어떻게 바뀔지 예상하세요. 같은 처음 속력으로 모형의 두 표면을 비교하세요.|Predice cómo cambia la distancia de frenado con mayor fricción. Prueba las dos superficies con la misma rapidez inicial.|预测摩擦力增大时停止距离怎样变化。用相同初速度测试模型中的两个表面。","Two blocks start with the same sliding speed. Which stops in a shorter distance?|두 블록이 같은 속력으로 미끄러지기 시작해요. 어느 것이 더 짧은 거리에서 멈출까요?|Dos bloques empiezan a deslizarse a la misma rapidez. ¿Cuál se detiene en menos distancia?|两个木块以相同速率开始滑动。哪一个的停止距离较短？","The one with stronger sliding friction|미끄럼 마찰력이 더 큰 블록|El que tiene más fricción de deslizamiento|滑动摩擦力较大的木块","The one with weaker sliding friction|미끄럼 마찰력이 더 작은 블록|El que tiene menos fricción de deslizamiento|滑动摩擦力较小的木块"],
 [["0","machines","3–5","Enrichment","lever"],"Simple machines: levers and ramps|간단한 기계: 지레와 경사로|Máquinas simples: palancas y rampas|简单机械：杠杆和斜面","A lever turns around a pivot. When you push farther from the pivot, you can lift the same load with less force. A gentler ramp also lets you raise a load with less force by moving it farther along the ramp.|지레는 받침점을 중심으로 돌아요. 받침점에서 더 먼 곳을 누르면 같은 물체를 더 작은 힘으로 들 수 있어요. 완만한 경사로에서도 더 긴 거리를 움직이는 대신 작은 힘으로 물체를 올릴 수 있어요.|Una palanca gira sobre un punto de apoyo. Si empujas más lejos del apoyo, puedes levantar la misma carga con menos fuerza. Una rampa menos inclinada también permite elevar la carga con menos fuerza a lo largo de una distancia mayor.|杠杆绕支点转动。在离支点更远处用力，能用较小的力举起同样的重物。比较平缓的斜面也能省力，但需要走更长的路。","Move the push point along the lever. Predict which position needs the smallest push to balance the load.|지레에서 누르는 위치를 바꾸세요. 어느 위치에서 짐과 균형을 잡는 데 가장 작은 힘이 드는지 예상하세요.|Mueve el punto donde empujas. Predice qué posición requiere menos fuerza para equilibrar la carga.|改变杠杆上的施力点。预测在哪里用最小的力就能平衡重物。","Where should you push to lift the same load with the least force?|같은 짐을 가장 작은 힘으로 들려면 어디를 눌러야 할까요?|¿Dónde debes empujar para levantar la misma carga con la menor fuerza?|在哪里用力，才能最省力地举起同样的重物？","Farther from the pivot|받침점에서 더 먼 곳|Más lejos del punto de apoyo|离支点更远处","Closer to the pivot|받침점에서 더 가까운 곳|Más cerca del punto de apoyo|离支点更近处"],
 [["0","magnet","3","3-PS2-3","magnet"],"Magnets and poles|자석과 극|Imanes y polos|磁铁和磁极","Magnets can attract or repel without touching. Unlike poles attract and like poles repel.|자석은 서로 닿지 않아도 끌어당기거나 밀어낼 수 있어요. 서로 다른 극은 당기고 같은 극은 밀어요.|Los imanes pueden atraerse o repelerse a distancia. Los polos distintos se atraen y los iguales se repelen.|磁铁不用接触就能吸引或排斥。异极相吸，同极相斥。","Flip one magnet and predict how the interaction changes. Sketch arrows showing what happens in both cases.|자석 하나를 뒤집으면 어떻게 달라질지 예상하세요. 두 경우를 화살표로 그려 보세요.|Gira uno de los imanes y predice qué cambiará. Dibuja flechas para representar los dos casos.|翻转一块磁铁，预测作用怎样改变。画箭头表示两种情况。","What happens when two north poles face each other?|N극 두 개가 마주 보면 어떻게 될까요?|¿Qué pasa si dos polos norte quedan frente a frente?|两个北极相对时会怎样？","They repel|서로 밀어요|Se repelen|相互排斥","They attract|서로 당겨요|Se atraen|相互吸引"],
 [["0","transfer","4","4-PS3-2","heat"],"Energy moves from place to place|에너지는 이동해요|La energía se transfiere|能量可以转移","Energy can move from one place to another by light, sound, heat or electric current. Heat flows from a warmer object to a cooler object when they are in contact.|에너지는 빛, 소리, 열 또는 전류를 통해 이동할 수 있어요. 따뜻한 물체와 차가운 물체가 닿으면 열은 따뜻한 쪽에서 차가운 쪽으로 이동해요.|La energía puede transferirse por luz, sonido, calor o corriente eléctrica. Al tocarse dos objetos, el calor fluye del más caliente al más frío.|能量能通过光、声音、热或电流转移。温度不同的两个物体接触时，热从较热的物体传向较冷的物体。","Before adjusting the hotter side, predict which way the heat will flow. Give one everyday example of the same direction of transfer.|따뜻한 쪽의 설정을 바꾸기 전에 열이 이동할 방향을 예상하세요. 비슷한 일상 사례를 하나 들어 보세요.|Antes de cambiar el lado más caliente, predice hacia dónde irá el calor. Da un ejemplo cotidiano.|调整较热一侧之前，预测热流方向。举一个日常生活的类似例子。","A cool spoon goes into warm soup. Which way does heat flow at first?|차가운 숟가락을 따뜻한 수프에 넣으면 처음에 열은 어느 쪽으로 이동할까요?|Si metes una cuchara fría en sopa caliente, ¿hacia dónde fluye el calor al principio?|凉勺子放进热汤，热最初往哪边传？","From soup to spoon|수프에서 숟가락으로|De la sopa a la cuchara|从汤传到勺子","From spoon to soup|숟가락에서 수프로|De la cuchara a la sopa|从勺子传到汤"],
 [["0","gravity","5","5-PS2-1","gravity"],"Gravity points toward Earth|지구 중심을 향하는 중력|La gravedad apunta hacia la Tierra|重力指向地心","Earth pulls nearby objects toward its center. People standing on different sides of Earth each describe that direction as down.|지구는 가까운 물체를 지구 중심으로 당겨요. 지구의 서로 다른 곳에 있는 사람들도 자기 자리에서 지구 중심 방향을 아래라고 해요.|La Tierra atrae los objetos cercanos hacia su centro. Desde cualquier lado de la Tierra, las personas llaman abajo a esa dirección.|地球把附近的物体拉向地心。站在地球不同地方的人，都把朝向地心的方向叫作下方。","Move the person around the model Earth. Sketch two arrows showing the direction a dropped ball begins to move.|사람을 지구 모형 둘레로 움직여 보세요. 공을 놓으면 처음 어느 방향으로 움직이는지 두 곳에서 화살표로 표시하세요.|Mueve a la persona alrededor del modelo de la Tierra. Dibuja dos flechas para indicar hacia dónde empieza a caer una pelota.|让人物绕地球模型移动。画两个箭头，表示松手后小球开始运动的方向。","Which way does a ball begin to fall when released near Earth?|지구 가까이에서 공을 놓으면 어느 쪽으로 떨어질까요?|¿Hacia dónde empieza a caer una pelota que se suelta cerca de la Tierra?|在地球附近松开小球，它开始往哪边落？","Toward Earth's center|지구 중심 방향|Hacia el centro de la Tierra|朝向地心","Away from Earth's center|지구 중심의 반대 방향|Lejos del centro de la Tierra|远离地心"],
 [["1","speed","6–8","MS-PS2-2 connection","graph"],"Speed and motion graphs|속력과 운동 그래프|Rapidez y gráficas de movimiento|速率与运动图像","Average speed is total distance divided by elapsed time. On a distance–time graph, a steeper rising segment represents greater speed.|평균 속력은 이동한 전체 거리를 걸린 시간으로 나눈 값이에요. 거리–시간 그래프에서 가파르게 올라가는 구간의 속력이 더 커요.|La rapidez media es la distancia total dividida entre el tiempo transcurrido. Un tramo ascendente más inclinado en la gráfica distancia–tiempo indica mayor rapidez.|平均速率等于总路程除以总时间。在路程—时间图像中，更陡的上升线段代表更大的速率。","Set two different speeds. Record the distance after the same time and compare the slopes.|서로 다른 속력을 두 가지로 설정하세요. 같은 시간 뒤의 거리를 기록하고 기울기를 비교하세요.|Ajusta dos rapideces distintas. Registra la distancia para el mismo tiempo y compara las pendientes.|设置两种不同的速率。记录相同时间后的路程并比较斜率。","What does a flat distance–time segment mean?|거리–시간 그래프의 수평 구간은 무엇을 뜻할까요?|¿Qué significa un tramo horizontal en la gráfica distancia–tiempo?|路程—时间图像中的水平线段表示什么？","The object is stopped|물체가 멈춰 있어요|El objeto está detenido|物体静止","The object is speeding up|물체가 빨라지고 있어요|El objeto aumenta su rapidez|物体正在加速"],
 [["1","measurement","6–8","Enrichment","trials"],"Measurement, averages and evidence|측정·평균·근거|Medición, promedios y evidencia|测量、平均值与证据","Repeat measurements under the same conditions. Record each value with its unit. The mean summarizes the center of the readings, and the range shows the difference between the largest and smallest values.|같은 조건에서 여러 번 측정하세요. 각 값에 단위를 적으세요. 평균은 측정값의 중심을, 범위는 가장 큰 값과 가장 작은 값의 차이를 나타내요.|Repite las mediciones en las mismas condiciones y anota cada valor con su unidad. La media resume el centro de las lecturas y el rango es la diferencia entre el valor mayor y el menor.|在相同条件下重复测量，并记录每个值及单位。平均值表示读数的中心，极差等于最大值减去最小值。","Keep the center measurement fixed. Increase the spread between the three trials and describe what happens to the mean and the range.|가운데 측정값을 고정하세요. 세 측정값의 간격을 넓힌 뒤 평균과 범위가 어떻게 달라지는지 설명하세요.|Mantén fija la medición central. Aumenta la separación entre los tres ensayos y describe qué ocurre con la media y el rango.|保持中间读数不变。增大三次读数的间隔，描述平均值和极差怎样变化。","Two groups get the same mean. Which group has more tightly clustered readings?|두 모둠의 평균이 같아요. 어느 모둠의 측정값이 더 가까이 모여 있을까요?|Dos grupos obtienen la misma media. ¿Qué grupo tiene lecturas más agrupadas?|两组的平均值相同。哪组的读数更集中？","The group with the smaller range|범위가 더 작은 모둠|El grupo con el rango menor|极差较小的一组","The group with the larger range|범위가 더 큰 모둠|El grupo con el rango mayor|极差较大的一组"],
 [["1","force","6–8","MS-PS2-2","balance"],"Net force and acceleration|알짜힘과 가속도|Fuerza neta y aceleración|合力与加速度","Add forces with their directions to find the net force. With the same net force, greater mass gives less acceleration.|힘의 방향을 고려하여 더하면 알짜힘을 구할 수 있어요. 알짜힘이 같으면 질량이 클수록 가속도는 작아요.|Suma las fuerzas teniendo en cuenta sus direcciones. Con la misma fuerza neta, una masa mayor tiene menor aceleración.|按方向合成各个力可以得到合力。合力相同时，质量越大，加速度越小。","Treat right as positive. Adjust the rightward push while keeping the leftward push fixed, and find where the net force is zero.|오른쪽을 양의 방향으로 정하세요. 왼쪽으로 미는 힘을 고정하고 오른쪽으로 미는 힘을 바꾸어 알짜힘이 0이 되는 때를 찾으세요.|Toma la derecha como positiva. Cambia el empuje hacia la derecha con el izquierdo fijo hasta que la fuerza neta sea cero.|把向右设为正方向。固定向左的推力，调整向右的推力，找出合力为零的设置。","Which object accelerates less under the same net force?|알짜힘이 같을 때 어느 물체의 가속도가 더 작을까요?|¿Qué objeto acelera menos con la misma fuerza neta?|合力相同时，哪个物体的加速度更小？","The object with more mass|질량이 더 큰 물체|El objeto de mayor masa|质量更大的物体","The object with less mass|질량이 더 작은 물체|El objeto de menor masa|质量更小的物体"],
 [["1","collision","6–8","MS-PS2-1","balance"],"Collisions and force pairs|충돌과 힘의 쌍|Choques y pares de fuerzas|碰撞与相互作用力","During a collision, each object exerts a force on the other. The two forces are equal in magnitude and opposite in direction, and they act on different objects.|충돌할 때 각 물체는 상대 물체에 힘을 가해요. 두 힘은 크기가 같고 방향은 반대이며 서로 다른 물체에 작용해요.|Durante un choque, cada objeto ejerce una fuerza sobre el otro. Las fuerzas son de igual magnitud, tienen direcciones contrarias y actúan sobre objetos diferentes.|碰撞时，每个物体都对另一个物体施力。两个力大小相等、方向相反，并且作用在不同物体上。","Sketch the two forces during contact. Explain how adding padding could help protect a passenger by extending the stopping time.|접촉하는 동안 작용하는 두 힘을 그리세요. 완충재가 멈추는 시간을 늘려 승객을 보호하는 원리를 설명하세요.|Dibuja las dos fuerzas de contacto. Explica cómo un acolchado podría proteger a una persona al aumentar el tiempo de frenado.|画出接触时的两种力。解释软垫怎样通过延长停止时间保护乘客。","During a collision between a light cart and a heavy cart, which exerts the larger force on the other?|가벼운 수레와 무거운 수레가 충돌할 때 어느 수레가 상대에게 더 큰 힘을 가할까요?|Al chocar un carrito ligero y uno pesado, ¿cuál ejerce más fuerza sobre el otro?|轻车与重车相撞时，哪一辆对另一辆施加更大的力？","Both forces have equal magnitude|두 힘의 크기가 같아요|Las dos fuerzas tienen igual magnitud|两个力大小相等","The heavier cart|더 무거운 수레|El carrito más pesado|重车"],
 [["1","energy","6–8","MS-PS3-1/2 connection","energy"],"Kinetic and potential energy|운동 에너지와 위치 에너지|Energía cinética y potencial|动能与势能","A moving object has kinetic energy. Raising an object increases the gravitational potential energy of the Earth–object system. During a fall this energy can become kinetic energy.|움직이는 물체에는 운동 에너지가 있어요. 물체를 들어 올리면 지구와 물체로 이루어진 계의 중력 위치 에너지가 늘어요. 낙하할 때 이 에너지는 운동 에너지로 바뀔 수 있어요.|Un objeto en movimiento tiene energía cinética. Elevarlo aumenta la energía potencial gravitatoria del sistema Tierra–objeto. Al caer, esa energía puede convertirse en cinética.|运动的物体具有动能。抬高物体会增加地球与物体系统的重力势能。下落时，这些能量可以转化为动能。","Move the object from high to low. Describe how the two energy bars change in an ideal system with no energy lost to the surroundings.|물체를 높은 곳에서 낮은 곳으로 옮겨 보세요. 주위로 에너지가 전달되지 않는 모형에서 두 에너지 막대가 어떻게 바뀌는지 설명하세요.|Baja el objeto desde lo alto. Describe cómo cambian las barras de energía en un sistema ideal sin transferencia al entorno.|把物体从高处移到低处。描述在没有能量转移到环境的理想系统中，两条能量柱怎样变化。","Which energy increases as an object falls freely from rest?|정지 상태에서 자유 낙하하면 어느 에너지가 늘어날까요?|¿Qué energía aumenta al caer libremente desde el reposo?|物体从静止自由下落时，哪种能量增加？","Kinetic energy|운동 에너지|Energía cinética|动能","Gravitational potential energy|중력 위치 에너지|Energía potencial gravitatoria|重力势能"],
 [["1","thermal","6–8","MS-PS3-3/4 connection","heat"],"Thermal energy transfer|열에너지 전달|Transferencia de energía térmica|热能传递","Conduction transfers energy through contact. Convection carries energy with moving fluid. Radiation transfers energy by electromagnetic waves.|전도는 접촉을 통해 에너지를 전달해요. 대류는 유체의 움직임을 통해 에너지를 옮겨요. 복사는 전자기파를 통해 에너지를 전달해요.|La conducción transfiere energía por contacto. La convección transporta energía con el movimiento de un fluido. La radiación la transmite mediante ondas electromagnéticas.|热传导通过接触传递能量。对流利用流体运动带走能量。辐射通过电磁波传递能量。","Compare cooling in two identical cups, one insulated and one uninsulated. Sketch a table for temperature readings at equal time intervals.|같은 컵 두 개 중 하나만 단열하여 식는 모습을 비교하세요. 같은 시간 간격으로 온도를 적을 표를 그리세요.|Compara cómo se enfrían dos vasos idénticos, uno aislado y otro sin aislamiento. Dibuja una tabla para anotar la temperatura en intervalos iguales.|比较两个相同杯子冷却的情况，其中一个保温。画表格，记录每隔相同时间测到的温度。","What mechanism carries energy from sunlight through empty space?|햇빛 에너지는 빈 공간에서 어떻게 전달될까요?|¿Cómo se transfiere la energía de la luz solar por el espacio vacío?|阳光的能量通过真空是怎样传递的？","Radiation|복사|Radiación|辐射","Convection|대류|Convección|对流"],
 [["1","waves","6–8","MS-PS4-1/2 connection","wave"],"Wave patterns|파동의 규칙|Patrones de ondas|波的规律","Wavelength measures the distance between neighboring crests. Frequency counts cycles per second. Amplitude measures the maximum displacement from equilibrium.|파장은 이웃한 두 마루 사이의 거리예요. 진동수는 1초 동안 반복되는 횟수예요. 진폭은 평형 위치에서 가장 멀리 벗어난 거리예요.|La longitud de onda es la distancia entre crestas vecinas. La frecuencia cuenta ciclos por segundo. La amplitud mide el desplazamiento máximo respecto al equilibrio.|波长是相邻波峰的距离。频率表示每秒振动的次数。振幅是偏离平衡位置的最大距离。","Change the number of crests shown over the same width. Explain what happens to wavelength while amplitude stays fixed.|같은 너비에 보이는 마루의 개수를 바꾸세요. 진폭을 고정한 상태에서 파장이 어떻게 바뀌는지 설명하세요.|Cambia el número de crestas en el mismo ancho. Explica qué pasa con la longitud de onda si la amplitud se mantiene fija.|改变相同宽度内的波峰数量。振幅不变时，解释波长怎样变化。","Which measurement tells you how many cycles occur per second?|1초 동안 반복되는 횟수를 무엇이라고 할까요?|¿Qué medida indica cuántos ciclos ocurren en un segundo?|哪个量表示每秒振动多少次？","Frequency|진동수|Frecuencia|频率","Amplitude|진폭|Amplitud|振幅"],
 [["1","fields","6–8","MS-PS2-5 connection","magnet"],"Fields and electromagnets|장과 전자석|Campos y electroimanes|场与电磁铁","A field describes how an object can exert a force across space. An electric current produces a magnetic field around a wire.|장은 물체가 떨어진 곳에 어떻게 힘을 가하는지 설명해요. 전류가 흐르는 도선 주변에는 자기장이 생겨요.|Un campo describe cómo un objeto ejerce una fuerza a distancia. Una corriente eléctrica genera un campo magnético alrededor de un cable.|场描述物体怎样隔空施力。电流会在导线周围产生磁场。","Compare the model with the current off and on. Predict how a nearby compass needle might respond and explain what the observation would show.|전류가 꺼졌을 때와 켜졌을 때 모형을 비교하세요. 가까이 있는 나침반 바늘의 반응을 예상하고 그 결과가 무엇을 보여 주는지 설명하세요.|Compara el modelo con la corriente apagada y encendida. Predice cómo respondería una brújula cercana y explica qué mostraría esa observación.|比较有无电流的模型。预测附近指南针的反应，并解释观察结果能说明什么。","What does a current in a wire produce around the wire?|도선에 흐르는 전류는 도선 주변에 무엇을 만들까요?|¿Qué produce una corriente alrededor del cable por el que pasa?|导线中的电流会在导线周围产生什么？","A magnetic field|자기장|Un campo magnético|磁场","A gravitational field that reverses direction|방향이 바뀌는 중력장|Un campo gravitatorio que invierte su dirección|方向反转的引力场"],
 [["1","circuit","6–8","Enrichment","circuit"],"Open and closed circuits|열린 회로와 닫힌 회로|Circuitos abiertos y cerrados|断路与闭合电路","A simple circuit needs a closed conducting path through the source and the load. Opening the switch breaks that path.|간단한 회로에서 전류가 흐르려면 전원과 기기를 잇는 닫힌 전도 경로가 필요해요. 스위치를 열면 경로가 끊겨요.|Un circuito simple requiere un camino conductor cerrado por la fuente y la carga. Abrir el interruptor interrumpe ese camino.|简单电路需要经过电源和负载的闭合导电通路。开关断开时，通路被切断。","Predict the bulb state before toggling the switch. Trace the full conducting path when the switch is closed.|스위치를 바꾸기 전에 전구 상태를 예상하세요. 스위치가 닫혔을 때 전류가 흐르는 경로를 따라가 보세요.|Predice si se encenderá la lámpara antes de mover el interruptor. Traza todo el camino cuando esté cerrado.|拨动开关前，预测灯泡的状态。开关闭合时，指出完整的导电通路。","What makes the bulb go out in the simple circuit?|간단한 회로에서 무엇이 전구를 꺼지게 할까요?|¿Qué hace que se apague la lámpara en el circuito simple?|在简单电路中，什么会让灯泡熄灭？","Opening the switch|스위치를 여는 것|Abrir el interruptor|断开开关","Closing the switch|스위치를 닫는 것|Cerrar el interruptor|闭合开关"],
 [["2","kinematics","9–12","Foundation","graph"],"Kinematics in one dimension|일차원 운동학|Cinemática en una dimensión|一维运动学","Velocity is the slope of a position–time graph. Under constant acceleration, final velocity is initial velocity plus acceleration times elapsed time.|속도는 위치–시간 그래프의 기울기예요. 가속도가 일정하면 최종 속도는 처음 속도에 가속도와 경과 시간의 곱을 더한 값이에요.|La velocidad es la pendiente de la gráfica posición–tiempo. Con aceleración constante, la velocidad final es la inicial más aceleración por tiempo.|速度是位置—时间图像的斜率。加速度恒定时，末速度等于初速度加上加速度与经过时间的乘积。","Set acceleration to zero and read the final velocity. Then compare the slope and final velocity for positive and negative acceleration.|가속도를 0으로 두고 최종 속도를 읽으세요. 양의 가속도와 음의 가속도에서 그래프의 기울기와 최종 속도를 비교하세요.|Pon la aceleración en cero y lee la velocidad final. Compara la pendiente y la velocidad final con aceleraciones positivas y negativas.|将加速度设为零并读出末速度。比较正负加速度下的斜率与末速度。","What does a negative slope on a position–time graph show?|위치–시간 그래프의 음의 기울기는 무엇을 뜻할까요?|¿Qué indica una pendiente negativa en la gráfica posición–tiempo?|位置—时间图像的负斜率表示什么？","Negative velocity|음의 속도|Velocidad negativa|速度为负","Negative mass|음의 질량|Masa negativa|质量为负"],
 [["2","projectile","9–12","Foundation","projectile"],"Projectile motion|포물선 운동|Movimiento de proyectiles|抛体运动","Ignoring air resistance, horizontal velocity stays constant while vertical velocity changes under gravity. Solve each direction separately using the same time.|공기 저항을 무시하면 수평 속도는 일정하고 수직 속도는 중력에 의해 변해요. 같은 시간을 사용해 두 방향을 각각 계산하세요.|Sin resistencia del aire, la velocidad horizontal es constante y la vertical cambia por gravedad. Resuelve cada dirección con el mismo tiempo.|忽略空气阻力时，水平速度保持不变，竖直速度在重力作用下改变。用同一个时间分别求两个方向的运动。","Change the launch angle while holding the launch speed constant. Compare the curves before explaining why they differ.|발사 속력을 고정하고 발사 각도를 바꾸세요. 궤적을 비교하고 왜 다른지 설명하세요.|Cambia el ángulo sin cambiar la rapidez inicial. Compara las trayectorias y explica por qué cambian.|保持初速大小，改变发射角。比较两条轨迹并解释差异。","At the top, what is the vertical velocity, ignoring air resistance?|공기 저항을 무시할 때 최고점에서 수직 속도는 얼마일까요?|En la cima, ¿cuál es la velocidad vertical si se ignora el aire?|忽略空气阻力，最高点的竖直速度是多少？","Zero|0|Cero|零","Equal to the launch speed|발사 속력과 같아요|Igual a la rapidez inicial|等于发射速率"],
 [["2","dynamics","9–12","HS-PS2-1","balance"],"Newton’s second law|뉴턴의 제2법칙|Segunda ley de Newton|牛顿第二定律","Draw only the forces acting on the chosen object. The vector sum of those forces equals mass times acceleration. Resolve two-dimensional forces into components before adding.|선택한 물체에 작용하는 힘만 그리세요. 힘의 벡터합은 질량과 가속도의 곱이에요. 두 방향의 힘은 성분으로 나눈 뒤 더하세요.|Dibuja solo las fuerzas que actúan sobre el objeto. Su suma vectorial es masa por aceleración. Descompón las fuerzas en componentes antes de sumarlas.|只画所选物体受到的力。这些力的矢量和等于质量乘加速度。二维问题中先分解各力，再相加。","Move the slider across the balance point. Draw a free-body diagram for each side of that point and mark the acceleration direction.|균형점을 지나도록 슬라이더를 움직이세요. 양쪽 상황의 자유 물체도를 그린 뒤 가속도 방향을 표시하세요.|Mueve el control a ambos lados del punto de equilibrio. Dibuja los diagramas de cuerpo libre y marca la dirección de la aceleración.|把滑块移到平衡点两侧。分别画出受力图，标出加速度方向。","Where does acceleration point?|가속도는 어느 쪽을 향할까요?|¿Hacia dónde apunta la aceleración?|加速度指向哪里？","In the direction of the net force|알짜힘 방향|Hacia la fuerza neta|合力的方向","Always in the direction of velocity|항상 속도 방향|Siempre hacia la velocidad|总是速度的方向"],
 [["2","circular","9–12","Foundation","orbit"],"Uniform circular motion|등속 원운동|Movimiento circular uniforme|匀速圆周运动","At constant speed around a circle the velocity changes direction. The acceleration and net inward force point toward the center. The acceleration magnitude is v²/r.|원 위를 일정한 속력으로 돌아도 속도의 방향은 바뀌어요. 가속도와 알짜힘은 원의 중심을 향해요. 가속도의 크기는 v²/r이에요.|A rapidez constante en un círculo, la velocidad cambia de dirección. La aceleración y la fuerza neta apuntan al centro. La magnitud de la aceleración es v²/r.|沿圆周以恒定速率运动时，速度方向在改变。加速度和合力指向圆心。加速度大小为 v²/r。","Change the speed at fixed radius. Compare the tangent velocity arrow and the inward acceleration arrow. Predict what happens to acceleration when speed doubles.|반지름을 고정하고 속력을 바꾸세요. 접선 방향 속도 화살표와 안쪽 가속도 화살표를 비교하세요. 속력이 두 배일 때의 가속도를 예상하세요.|Cambia la rapidez con radio fijo. Compara la flecha tangente de velocidad con la flecha de aceleración hacia el centro. Predice qué ocurre si se duplica la rapidez.|保持半径不变，改变速率。比较切向速度箭头和向心加速度箭头。预测速率加倍时加速度怎样变化。","At fixed radius, how does acceleration change if the speed doubles?|반지름이 같을 때 속력이 두 배면 가속도는 어떻게 바뀔까요?|A radio fijo, ¿qué pasa con la aceleración si se duplica la rapidez?|半径固定时，速率加倍，加速度怎样变化？","It becomes four times as large|네 배가 돼요|Se cuadruplica|变为四倍","It becomes twice as large|두 배가 돼요|Se duplica|变为两倍"],
 [["2","work","9–12","HS-PS3-1 connection","energy"],"Work, power and energy|일·일률·에너지|Trabajo, potencia y energía|功、功率与能量","A constant force parallel to displacement does work equal to force times distance. Average power is work divided by elapsed time.|변위와 같은 방향의 일정한 힘이 한 일은 힘과 이동 거리의 곱이에요. 평균 일률은 일을 걸린 시간으로 나눈 값이에요.|Una fuerza constante paralela al desplazamiento realiza un trabajo igual a fuerza por distancia. La potencia media es el trabajo dividido entre el tiempo.|恒力与位移同向时，功等于力乘距离。平均功率是功除以所用时间。","Track the change between kinetic and gravitational energy bars. Explain how including friction could change the energy accounting.|운동 에너지와 중력 위치 에너지 막대의 변화를 관찰하세요. 마찰이 있다면 에너지 계산이 어떻게 달라지는지 설명하세요.|Observa las barras de energía cinética y gravitatoria. Explica cómo influiría la fricción en el balance energético.|观察动能和重力势能柱的变化。解释计入摩擦后应怎样核算能量。","With the same work done in half the time, what happens to average power?|같은 일을 절반의 시간에 하면 평균 일률은 어떻게 될까요?|Si se realiza el mismo trabajo en la mitad de tiempo, ¿qué pasa con la potencia media?|用一半时间做相同的功，平均功率怎样变化？","It doubles|두 배가 돼요|Se duplica|变为两倍","It halves|절반이 돼요|Se reduce a la mitad|减半"],
 [["2","momentum","9–12","HS-PS2-2/3 connection","balance"],"Momentum and impulse|운동량과 충격량|Cantidad de movimiento e impulso|动量与冲量","Momentum equals mass times velocity. Impulse equals the change in momentum. In a system with negligible external impulse, total momentum is conserved.|운동량은 질량과 속도의 곱이고, 충격량은 운동량의 변화량이에요. 외부 충격량을 무시할 수 있는 계에서는 전체 운동량이 보존돼요.|La cantidad de movimiento es masa por velocidad. El impulso equivale a su cambio. Si el impulso externo es despreciable, la cantidad de movimiento total se conserva.|动量等于质量乘速度。冲量等于动量变化。系统所受外冲量可忽略时，总动量守恒。","Compare two opposite net forces over the same 3 s. Use the signed area of each rectangle to find the change in momentum.|같은 3초 동안 반대 방향으로 작용하는 두 알짜힘을 비교하세요. 각 직사각형의 부호 있는 넓이로 운동량 변화를 구하세요.|Compara dos fuerzas netas opuestas durante los mismos 3 s. Usa el área con signo de cada rectángulo para hallar el cambio de momento.|比较相同 3 秒内方向相反的两个合力。用每个矩形的有符号面积求动量变化。","For the same momentum change, which stop has the greater average force magnitude?|운동량 변화가 같으면 어느 경우의 평균 힘의 크기가 더 클까요?|Con el mismo cambio de momento, ¿qué frenado tiene mayor fuerza media en magnitud?|动量变化相同时，哪次停止的平均力更大？","The shorter stop|더 짧은 시간에 멈추는 경우|El frenado más corto|停止用时更短的一次","The longer stop|더 긴 시간에 멈추는 경우|El frenado más largo|停止用时更长的一次"],
 [["2","optics","9–12","HS-PS4-1 connection","wave"],"Wave speed and optics|파동의 속력과 빛의 굴절|Rapidez de onda y óptica|波速与光学","Wave speed is frequency times wavelength. When light crosses a stationary boundary, frequency stays fixed and a change in propagation speed changes wavelength. Snell’s law relates the two angles measured from the normal.|파동의 속력은 진동수와 파장의 곱이에요. 빛이 움직이지 않는 경계를 통과할 때 진동수는 일정하고 속력이 바뀌면 파장이 달라져요. 스넬 법칙의 각도는 법선에서 재요.|La rapidez es frecuencia por longitud de onda. Cuando la luz cruza una frontera fija, la frecuencia se conserva. La ley de Snell usa ángulos respecto a la normal.|波速等于频率乘波长。光跨越静止界面时频率不变，传播速度变化会改变波长。斯涅尔定律中的角度从法线量起。","Draw a ray entering glass from air. Mark the normal and predict the change in wavelength if the speed decreases.|공기에서 유리로 들어가는 빛을 그리세요. 법선을 표시하고 빛의 속력이 느려질 때 파장의 변화를 예상하세요.|Dibuja un rayo del aire al vidrio. Marca la normal y predice qué pasa con la longitud de onda si baja la rapidez.|画出光从空气射入玻璃的光线并标出法线。预测波速减小时波长的变化。","What stays constant when light crosses an air–glass boundary?|빛이 공기에서 유리로 갈 때 어떤 값이 일정한가요?|¿Qué se mantiene al pasar la luz del aire al vidrio?|光从空气进入玻璃时，哪个量保持不变？","Frequency|진동수|Frecuencia|频率","Wavelength|파장|Longitud de onda|波长"],
 [["2","reflection","9–12","Foundation","mirror"],"Reflection and plane mirrors|반사와 평면거울|Reflexión y espejos planos|反射与平面镜","The incident ray and reflected ray make equal angles with the normal, a line perpendicular to the mirror. A plane mirror image appears as far behind the mirror as the object is in front.|입사광선과 반사광선은 거울에 수직인 법선과 같은 각을 이뤄요. 평면거울의 상은 물체가 거울 앞에 있는 거리만큼 뒤에 있는 것처럼 보여요.|El rayo incidente y el reflejado forman ángulos iguales con la normal, una recta perpendicular al espejo. La imagen aparece tan lejos detrás del espejo como el objeto está delante.|入射光线和反射光线与法线的夹角相等。法线垂直于镜面。平面镜的像看起来位于镜后，像距等于物距。","Change the incident angle and measure both angles from the normal. Predict the reflected angle before each change.|입사각을 바꿔 두 각을 법선부터 재세요. 바꾸기 전에 반사각을 예상하세요.|Cambia el ángulo de incidencia y mide ambos ángulos desde la normal. Predice el ángulo de reflexión antes de cada cambio.|改变入射角，从法线量两个角。每次改变前先预测反射角。","A ray makes 25° with the normal. What angle does the reflected ray make with the normal?|빛이 법선과 25°를 이루며 들어와요. 반사된 빛은 법선과 몇 도를 이룰까요?|Un rayo forma 25° con la normal. ¿Qué ángulo forma el rayo reflejado con la normal?|入射光线与法线成25°。反射光线与法线成多少度？","25°|25°|25°|25°","65°|65°|65°|65°"],
 [["2","refraction","9–12","Foundation","glass"],"Refraction and Snell’s law|굴절과 스넬 법칙|Refracción y ley de Snell|折射与斯涅尔定律","Light bends at an oblique interface when its speed changes. Snell’s law relates the two refractive indices and the two angles measured from the normal: n₁ sin θ₁ = n₂ sin θ₂.|빛이 경계면에 비스듬히 들어오고 속력이 바뀌면 굴절해요. 스넬 법칙은 각 매질의 굴절률과 법선에서 잰 두 각을 n₁ sin θ₁ = n₂ sin θ₂로 연결해요.|Un rayo oblicuo se desvía al cambiar de rapidez en una interfaz. La ley de Snell relaciona los índices y los ángulos medidos desde la normal: n₁ sen θ₁ = n₂ sen θ₂.|光斜射到界面时，若速度改变就会偏折。斯涅尔定律连接折射率及从法线量起的角：n₁ sin θ₁ = n₂ sin θ₂。","Send the model ray from air into glass at two angles. Compare the incoming and outgoing angles measured from the normal.|두 각도로 공기에서 유리로 광선을 보내세요. 두 경우 각각 법선에서 잰 입사각과 굴절각을 비교하세요.|Envía el rayo del aire al vidrio con dos ángulos. Compara en cada caso los ángulos con respecto a la normal.|让光线以两个角度从空气射入玻璃。分别比较从法线量起的入射角和折射角。","When light goes from air into ordinary glass at a slant, which way does it bend?|빛이 공기에서 일반 유리로 비스듬히 들어갈 때 어느 쪽으로 꺾일까요?|Al pasar oblicuamente del aire al vidrio común, ¿hacia dónde se desvía la luz?|光从空气斜射入普通玻璃时，向哪里偏折？","Toward the normal|법선 쪽|Hacia la normal|向法线偏折","Away from the normal|법선에서 멀어지는 쪽|Lejos de la normal|远离法线偏折"],
 [["2","ohm","9–12","Enrichment","circuit"],"Ohm’s law and circuits|옴의 법칙과 회로|Ley de Ohm y circuitos|欧姆定律与电路","For an ohmic resistor, voltage equals current times resistance. Series resistors share current. Parallel branches across the same nodes share voltage.|옴의 법칙을 따르는 저항의 전압은 전류와 저항의 곱이에요. 직렬에서는 전류가 같고, 같은 두 접점에 병렬로 연결된 가지의 전압은 같아요.|En una resistencia óhmica, voltaje es corriente por resistencia. En serie se comparte corriente. En ramas paralelas entre los mismos nodos se comparte voltaje.|对欧姆电阻，电压等于电流乘电阻。串联电阻的电流相同；连接在相同两节点的并联支路电压相同。","Compare the current at 4 V and 8 V. What does the slope of the current versus voltage graph tell you about the resistance?|4 V와 8 V에서 전류를 비교하세요. 전류–전압 그래프의 기울기와 저항은 어떤 관계가 있을까요?|Compara la corriente a 4 V y 8 V. ¿Qué indica la pendiente de la gráfica de corriente frente a voltaje sobre la resistencia?|比较 4 V 和 8 V 时的电流。电流—电压图的斜率与电阻有什么关系？","At fixed voltage, what happens when resistance increases?|전압이 일정할 때 저항이 커지면 어떻게 될까요?|A voltaje fijo, ¿qué ocurre si aumenta la resistencia?|电压固定时，增大电阻会怎样？","Current decreases|전류가 줄어요|La corriente disminuye|电流减小","Current increases|전류가 늘어요|La corriente aumenta|电流增大"],
 [["2","induction","9–12","HS-PS2-5","induction"],"Electromagnetic induction|전자기 유도|Inducción electromagnética|电磁感应","Changing magnetic flux through a coil induces an emf. If the circuit is closed, that emf can drive a current. Lenz’s law describes the direction: the induced magnetic effect opposes the change in flux.|코일을 지나는 자기 선속이 변하면 기전력이 유도돼요. 회로가 닫혀 있으면 그 기전력으로 전류가 흐를 수 있어요. 렌츠 법칙에 따르면 유도 자기 효과는 자기 선속의 변화를 방해하는 방향으로 생겨요.|Un cambio de flujo magnético a través de una bobina induce una fem. Si el circuito está cerrado, puede circular corriente. Según la ley de Lenz, el efecto magnético inducido se opone al cambio de flujo.|线圈中的磁通量变化会产生感应电动势。回路闭合时，感应电动势可驱动电流。根据楞次定律，感应磁效应与磁通量的变化相抗。","Reverse the sign of the change in flux. Predict how the meter reading changes, and compare with the case of steady flux.|자기 선속 변화의 부호를 뒤집으세요. 계기의 표시가 어떻게 달라질지 예상하고 선속이 일정할 때와 비교하세요.|Invierte el signo del cambio de flujo. Predice qué mostrará el medidor y compara con un flujo constante.|反转磁通量变化的符号。预测电表读数如何变化，并与磁通量恒定的情况比较。","A strong magnetic flux through a stationary coil remains constant. What emf is induced by the flux?|정지한 코일을 지나는 강한 자기 선속이 일정해요. 이 선속이 유도하는 기전력은 얼마일까요?|Un flujo magnético intenso permanece constante a través de una bobina fija. ¿Qué fem induce?|静止线圈中有很强但恒定的磁通量。它产生多大的感应电动势？","Zero|0|Cero|零","A large emf|큰 기전력|Una fem grande|很大的感应电动势"],
 [["2","modern","9–12","HS-PS4-3 connection","wave"],"Photons and nuclear decay|광자와 방사성 붕괴|Fotones y desintegración nuclear|光子与核衰变","Photon energy is proportional to frequency. Radioactive activity is a separate phenomenon, where unstable nuclei decay and the expected number of undecayed nuclei halves each half-life.|광자 에너지는 진동수에 비례해요. 별도의 현상인 방사성 붕괴에서는 불안정한 원자핵이 붕괴하고 반감기마다 남아 있는 핵의 기대 개수가 반으로 줄어요.|La energía del fotón es proporcional a la frecuencia. En la desintegración radiactiva, un proceso distinto, se reduce a la mitad el número esperado de núcleos restantes durante cada vida media.|光子能量与频率成正比。放射性衰变是另一种现象：每经过一个半衰期，未衰变原子核的期望数目减半。","Start with a drawing of 32 dots as nuclei. Draw how many are expected to remain after one, two and three half-lives.|원자핵을 점 32개로 그리세요. 반감기가 한 번, 두 번, 세 번 지난 뒤의 기대 개수를 각각 그리세요.|Dibuja 32 puntos como núcleos. Dibuja cuántos se espera que queden tras una, dos y tres vidas medias.|把32个原子核画成点。分别画出一、二、三个半衰期后预计剩下多少个。","After two half-lives, what fraction remains on average?|반감기가 두 번 지나면 평균적으로 얼마가 남을까요?|Tras dos vidas medias, ¿qué fracción queda en promedio?|两个半衰期后平均剩下原来的几分之几？","One quarter|4분의 1|Una cuarta parte|四分之一","One half|2분의 1|La mitad|二分之一"],
 [["3","rotation","AP 1","AP 1 · algebra","rotation"],"Torque and rotation|토크와 회전|Torque y rotación|力矩与转动","The torque magnitude of a perpendicular force is force times lever arm. Net torque equals moment of inertia times angular acceleration about a fixed axis when the moment of inertia is constant.|힘이 지레와 수직이면 토크의 크기는 힘과 회전축까지 거리의 곱이에요. 고정된 축에서 관성 모멘트가 일정하면 알짜 토크는 관성 모멘트와 각가속도의 곱이에요.|Con fuerza perpendicular, el torque es fuerza por brazo. Para un eje fijo y un momento de inercia constante, el torque neto es momento de inercia por aceleración angular.|力垂直于杆时，力矩大小等于力乘力臂。定轴转动且转动惯量不变时，合力矩等于转动惯量乘角加速度。","Move the force along the lever. Use a free-body sketch to explain why a door handle is usually far from the hinge.|힘이 작용하는 위치를 움직이세요. 문손잡이가 보통 경첩에서 멀리 있는 이유를 힘 그림으로 설명하세요.|Desplaza la fuerza por la palanca. Explica con un dibujo por qué la manija suele estar lejos de la bisagra.|沿杠杆移动施力点。画受力图解释门把手为什么通常离铰链较远。","If the perpendicular force stays fixed and the lever arm doubles, what happens to torque?|수직 힘을 고정하고 힘팔을 두 배로 하면 토크는 어떻게 될까요?|Si la fuerza perpendicular es fija y el brazo se duplica, ¿qué pasa con el torque?|垂直的力保持不变，力臂加倍时，力矩怎样变化？","It doubles|두 배가 돼요|Se duplica|加倍","It halves|절반이 돼요|Se reduce a la mitad|减半"],
 [["3","fluid","AP 1","AP 1 · algebra","fluid"],"Pressure and buoyancy|압력과 부력|Presión y empuje|压强与浮力","In a static fluid of uniform density, gauge pressure rises with depth as ρgh. Buoyant force equals the weight of the fluid displaced.|밀도가 일정하고 정지한 유체 속의 게이지 압력은 깊이에 따라 ρgh만큼 증가해요. 부력은 밀려난 유체의 무게와 같아요.|En un fluido estático de densidad uniforme, la presión manométrica aumenta con la profundidad como ρgh. El empuje equivale al peso del fluido desplazado.|均匀静止流体的表压随深度按 ρgh 增加。浮力等于物体排开流体的重量。","Move the sensor deeper. Compare two points at the same depth and explain why tank width is irrelevant to gauge pressure at those points.|센서를 더 깊게 옮기세요. 같은 깊이의 두 점을 비교하고 물통 너비가 그 점들의 게이지 압력과 무관한 이유를 설명하세요.|Baja el sensor. Compara dos puntos a la misma profundidad y explica por qué el ancho del tanque es irrelevante para su presión manométrica.|把传感器移到更深处。比较同一深度的两点，解释水箱宽度为何不影响两处表压。","In the same static liquid, where is gauge pressure greater?|같은 정지 액체의 어느 위치에서 게이지 압력이 더 클까요?|En el mismo líquido estático, ¿dónde es mayor la presión manométrica?|同一种静止液体中，哪里的表压更大？","At greater depth|더 깊은 곳|A mayor profundidad|更深处","At smaller depth|더 얕은 곳|A menor profundidad|更浅处"],
 [["3","thermo","AP 2","AP 2 · algebra","heat"],"The first law of thermodynamics|열역학 제1법칙|Primera ley de la termodinámica|热力学第一定律","Choose a system boundary and a sign convention. With Q positive into the system and W positive for work done by the system, ΔU = Q − W.|계의 경계와 부호 규칙을 정해요. 계가 받은 열량 Q와 계가 한 일 W를 양수로 두면 ΔU = Q − W예요.|Elige el límite del sistema y una convención de signos. Con Q positivo al entrar calor y W positivo cuando el sistema realiza trabajo, ΔU = Q − W.|先确定系统边界和符号约定。吸热 Q 为正、系统对外做功 W 为正时，ΔU = Q − W。","Find the heat input that leaves internal energy unchanged. Compare what happens when the heat input is smaller or larger.|내부 에너지가 변하지 않는 열량을 찾아보세요. 그보다 적거나 많은 열을 흡수할 때의 내부 에너지 변화를 비교하세요.|Encuentra el calor absorbido que deja constante la energía interna. Compara qué ocurre si entra menos o más calor.|找出使内能不变的吸热量。比较吸热较少和较多时的内能变化。","If Q = 0 and the gas does positive work, what happens to internal energy?|Q가 0이고 기체가 양의 일을 하면 내부 에너지는 어떻게 될까요?|Si Q = 0 y el gas realiza trabajo positivo, ¿qué pasa con su energía interna?|若 Q = 0，气体对外做正功，内能怎样变化？","It decreases|줄어요|Disminuye|减少","It increases|늘어요|Aumenta|增加"],
 [["3","photons","AP 2","AP 2 · algebra","wave"],"Photons and the photoelectric effect|광자와 광전 효과|Fotones y efecto fotoeléctrico|光子与光电效应","A photon has energy hf. In the ideal single-photon model, the largest emitted electron kinetic energy is hf − φ, provided hf reaches the work function φ.|광자 에너지는 hf예요. 단일 광자 모형에서 hf가 일함수 φ 이상일 때 방출된 전자의 최대 운동 에너지는 hf − φ예요.|Un fotón tiene energía hf. En el modelo ideal de un solo fotón, la energía cinética máxima de un electrón es hf − φ cuando hf alcanza la función de trabajo φ.|光子能量为 hf。在理想的单光子模型中，hf 达到逸出功 φ 时，电子的最大动能为 hf − φ。","Sketch emitted electron energy versus incoming frequency and label the threshold. Predict the effect of increasing intensity below that threshold in the single-photon model.|입사 빛의 진동수에 따른 방출 전자의 에너지 그래프를 그리고 문턱 진동수를 표시하세요. 단일 광자 모형에서 문턱 아래의 빛을 더 밝게 하면 어떻게 될지 예상하세요.|Dibuja la energía del electrón emitido frente a frecuencia y señala el umbral. Predice el efecto de aumentar la intensidad por debajo del umbral en el modelo de un fotón.|画出所发射电子的能量与入射频率的关系，标出阈值。预测单光子模型中阈值以下增强光强的结果。","In the single-photon model, increasing intensity below the threshold does what?|단일 광자 모형에서 문턱 진동수 아래의 빛을 더 밝게 하면 어떻게 될까요?|En el modelo de un fotón, ¿qué pasa al aumentar la intensidad por debajo del umbral?|在单光子模型中，阈值以下增大光强会怎样？","It still produces no photoelectrons|여전히 광전자가 나오지 않아요|Sigue sin emitir fotoelectrones|仍然没有光电子发射","It increases the maximum electron energy|전자의 최대 에너지가 커져요|Aumenta la energía máxima de los electrones|电子最大动能增加"],
 [["3","integral","AP C Mechanics","AP C · Mechanics","curve"],"Variable force and work|변하는 힘과 일|Fuerza variable y trabajo|变力与功","The work of a one-dimensional variable force equals the signed area under its force–position graph. Integrate F(x) with respect to x.|일차원에서 힘이 위치에 따라 변하면 일이 힘–위치 그래프의 부호 있는 넓이예요. F(x)를 x에 대해 적분하세요.|El trabajo de una fuerza variable unidimensional es el área con signo bajo la gráfica fuerza–posición. Integra F(x) respecto de x.|一维变力做的功等于力—位置图像下的有符号面积。对位置 x 积分 F(x)。","Increase the endpoint. Compare how the shaded work changes when the endpoint doubles for a force linear in position.|끝 위치를 늘리세요. 힘이 위치에 비례할 때 끝 위치를 두 배로 하면 색칠한 일이 어떻게 달라지는지 비교하세요.|Aumenta el punto final. Compara el área si duplicas ese punto con una fuerza lineal en posición.|提高终点坐标。力与位置成正比时，比较终点坐标加倍后阴影面积怎样变化。","If F(x) = kx for positive k, what happens to work from zero when the endpoint doubles?|양의 k에 대해 F(x) = kx일 때, 출발점을 0으로 하고 끝 위치를 두 배로 하면 일은 어떻게 될까요?|Si F(x) = kx con k positivo, ¿qué pasa con el trabajo desde cero al duplicar el punto final?|若正数 k 满足 F(x) = kx，从零点开始，把终点坐标加倍，功怎样变化？","It quadruples|네 배가 돼요|Se cuadruplica|变为四倍","It doubles|두 배가 돼요|Se duplica|变为两倍"],
 [["3","gauss","AP C E&M","AP C · E&M","flux"],"Electric flux and Gauss’s law|전기 선속과 가우스 법칙|Flujo eléctrico y ley de Gauss|电通量与高斯定律","Total electric flux through a closed surface equals enclosed charge divided by ε₀. For a point charge at the center of a sphere, the field magnitude is uniform over the sphere.|닫힌 표면을 통과하는 총 전기 선속은 내부 전하를 ε₀으로 나눈 값이에요. 구의 중심에 점전하가 있으면 구면 전체의 전기장 크기가 같아요.|El flujo eléctrico neto en una superficie cerrada es la carga encerrada dividida por ε₀. Una carga puntual en el centro de una esfera produce un campo de magnitud uniforme en su superficie.|穿过闭合曲面的总电通量等于所包围的电荷除以 ε₀。点电荷位于球心时，球面上电场大小相同。","Expand the Gaussian surface around the same charge. Compare the field strength and the total flux at two radii.|같은 전하를 감싸는 가우스 면을 넓히세요. 두 반지름에서 전기장 크기와 총 선속을 비교하세요.|Expande la superficie gaussiana alrededor de la misma carga. Compara la magnitud del campo y el flujo total a dos radios.|扩大包围同一电荷的高斯面。比较两个半径下的电场大小和总通量。","What happens to the total flux if the radius doubles around the same enclosed charge?|같은 전하를 감쌀 때 반지름을 두 배로 하면 총 선속은 어떻게 될까요?|¿Qué pasa con el flujo total si duplicas el radio y encierras la misma carga?|包围同一电荷，半径加倍时总电通量怎样变化？","It stays the same|일정해요|No cambia|保持不变","It falls to one quarter|4분의 1로 줄어요|Cae a una cuarta parte|变为四分之一"],
 [["3","rc","AP C E&M","AP C · E&M","rc"],"RC circuits|RC 회로|Circuitos RC|RC 电路","An initially uncharged capacitor charging through a resistor approaches the source voltage exponentially. The time constant τ = RC sets the timescale.|처음에 충전되지 않은 축전기를 저항을 통해 충전하면 전압이 지수적으로 전원 전압에 가까워져요. 시간 상수 τ = RC가 시간 척도를 정해요.|Un capacitor inicialmente descargado, al cargarse por una resistencia, se aproxima exponencialmente al voltaje de la fuente. La constante τ = RC fija la escala de tiempo.|初始未充电的电容通过电阻充电时，电压按指数规律趋近电源电压。时间常数 τ = RC 决定时间尺度。","Move along the charging curve and record the fraction of final voltage at one, two and three time constants.|충전 곡선 위를 움직이며 시간 상수의 한 배, 두 배, 세 배에서 최종 전압에 대한 비율을 기록하세요.|Recorre la curva y registra la fracción del voltaje final a una, dos y tres constantes de tiempo.|沿充电曲线移动，记录一、二、三个时间常数处电压与终值之比。","If resistance doubles and capacitance is fixed, what happens to the time constant?|전기 용량이 같고 저항을 두 배로 하면 시간 상수는 어떻게 될까요?|Si duplicas la resistencia con capacitancia fija, ¿qué pasa con la constante de tiempo?|电容固定而电阻加倍时，时间常数怎样变化？","It doubles|두 배가 돼요|Se duplica|加倍","It halves|절반이 돼요|Se reduce a la mitad|减半"]
];
const content=allPhysics.filter(item=>lessonVisible('physics','lesson-'+item[0][1]));
const reinforcement={"friction":["Compare equal starting speeds so the surface is the main change. Friction slows a sliding block by transferring some of its movement energy into warming the block and the surface.|처음 속력을 같게 해야 표면의 영향을 비교할 수 있어요. 마찰은 미끄러지는 블록의 운동 에너지 일부를 블록과 바닥을 데우는 데 전달해 속력을 줄여요.|Usa la misma rapidez inicial para que la superficie sea el cambio principal. La fricción frena el bloque al transferir parte de su energía de movimiento al calentamiento del bloque y la superficie.|保持初速相同，才能主要比较表面差异。摩擦使滑块减速，并使部分动能转化为滑块和表面的内能。","One block slides 5 squares on the first surface and 2 on the second. Both start equally fast. Draw both paths and circle the surface with stronger sliding friction.|블록은 첫 번째 바닥에서 5칸, 두 번째 바닥에서 2칸을 미끄러져요. 처음 속력은 같아요. 두 길이를 그리고 미끄럼 마찰이 더 큰 바닥에 동그라미 하세요.|El bloque recorre 5 cuadros en una superficie y 2 en la otra. Empieza igual de rápido. Dibuja ambos recorridos y marca la superficie con mayor fricción de deslizamiento.|木块在第一个表面滑过5格，在第二个表面滑过2格，初速相同。画出两段路程，圈出滑动摩擦更大的表面。","The second surface. At the same starting speed it brings the block to rest in fewer squares.|두 번째 바닥이에요. 같은 처음 속력에서 더 적은 칸을 움직인 뒤 멈춰요.|La segunda superficie: con la misma rapidez inicial, detiene el bloque en menos cuadros.|第二个表面。初速相同时，木块滑过较短距离就停下。"],"machines":["Picture a seesaw. A small push far from its pivot can balance a larger load near the pivot because the longer arm gives the push more turning effect.|시소를 떠올리세요. 받침점에서 먼 작은 힘은 지레를 돌리는 효과가 커서 받침점 가까이의 더 무거운 짐과 균형을 이룰 수 있어요.|Imagina un subibaja. Un empujón pequeño lejos del apoyo puede equilibrar una carga mayor cerca del apoyo, porque el brazo largo aumenta el efecto de giro.|想象跷跷板。远离支点的小力也可以平衡靠近支点的重物，因为较长的力臂增大了转动效果。","Draw a seesaw. Place the load one square left of the pivot. Mark two pushing points, one and three squares to the right. Circle the point that requires less downward force.|시소를 그리세요. 받침점 왼쪽 한 칸에 짐을 놓고 오른쪽 한 칸과 세 칸에 누르는 점을 표시하세요. 아래로 누르는 힘이 더 적게 필요한 점에 동그라미 하세요.|Dibuja un subibaja. Coloca la carga un cuadro a la izquierda del apoyo y marca dos puntos a uno y tres cuadros a la derecha. Rodea el que requiere menos fuerza hacia abajo.|画一块跷跷板。把重物放在支点左边一格处，标出右边一格和三格的施力点。圈出所需向下的力较小的位置。","Push three squares away. Its longer arm gives the same turning effect with less force.|세 칸 떨어진 곳이에요. 힘팔이 길어 같은 회전 효과를 더 작은 힘으로 만들 수 있어요.|A tres cuadros del apoyo. El brazo más largo produce el mismo efecto de giro con menos fuerza.|离支点三格的位置。较长的力臂用较小的力产生相同转动效果。"],"measurement":["Range describes the spread of repeated readings. Small spread means the readings agree closely, but a miscalibrated ruler can still shift all of them away from the true length.|범위는 반복 측정값이 얼마나 퍼져 있는지 보여 줘요. 범위가 작으면 값들이 비슷하지만, 눈금이 잘못된 자를 쓰면 값이 모두 실제 길이에서 벗어날 수 있어요.|El rango describe la dispersión de las lecturas. Una dispersión pequeña indica que coinciden entre sí, aunque una regla mal calibrada puede alejarlas todas del valor real.|极差描述重复读数的分散程度。极差小表示读数相近，但刻度不准的尺仍可能使所有读数偏离真实长度。","Trial sets in centimeters: A = 8, 10, 12 and B = 9, 10, 11. Find both means and ranges. Which set is more consistent?|단위는 cm예요. A는 8, 10, 12이고 B는 9, 10, 11이에요. 각각 평균과 범위를 구하고 어느 쪽 값이 더 가까이 모이는지 쓰세요.|Series en centímetros: A = 8, 10, 12 y B = 9, 10, 11. Calcula ambas medias y rangos. ¿Qué serie es más consistente?|读数单位为厘米：A组为8、10、12，B组为9、10、11。求两组的平均值和极差。哪组读数更集中？","Both means are 10 cm. A has range 4 cm and B has range 2 cm. B’s readings are more tightly clustered.|평균은 두 모둠 모두 10 cm예요. 범위는 A가 4 cm, B가 2 cm이므로 B의 값이 더 가까이 모여 있어요.|Ambas medias son 10 cm. El rango de A es 4 cm y el de B es 2 cm. Las lecturas de B están más agrupadas.|两组平均值都为10厘米。A组极差为4厘米，B组为2厘米，所以B组读数更集中。"],"circular":["At one instant the velocity is tangent to the circle. A moment later it points along a new tangent. The change in the velocity vector points inward in the instantaneous limit.|어느 순간 속도는 원의 접선 방향이에요. 잠시 뒤에는 다른 접선 방향을 향해요. 시간 간격을 아주 작게 줄이면 속도 벡터의 변화 방향이 중심을 향해요.|En un instante la velocidad es tangente al círculo. Un instante después sigue otra tangente. Al tomar un intervalo muy pequeño, el cambio del vector velocidad apunta al centro.|某一瞬间速度沿圆的切线方向。稍后速度沿新的切线方向。把时间间隔趋于零，速度矢量的变化指向圆心。","A cart at the top of a circular track moves clockwise at 6 m/s. The radius is 3 m. Draw its velocity and acceleration and calculate the acceleration magnitude.|원형 트랙 위쪽에서 수레가 시계 방향으로 6 m/s로 움직여요. 반지름은 3 m예요. 속도와 가속도를 그리고 가속도 크기를 구하세요.|Un carrito está arriba en una pista circular y se mueve en sentido horario a 6 m/s. El radio es 3 m. Dibuja su velocidad y aceleración y calcula la magnitud de la aceleración.|小车位于圆形轨道顶端，以6 m/s顺时针运动，半径为3 m。画出速度和加速度，求加速度大小。","Velocity is tangent to the right. Acceleration points down toward the center. Its magnitude is 6² ÷ 3 = 12 m/s².|속도는 오른쪽 접선 방향이고 가속도는 아래쪽 중심을 향해요. 가속도 크기는 6² ÷ 3 = 12 m/s²예요.|La velocidad es tangente a la derecha. La aceleración apunta hacia abajo al centro y su magnitud es 6² ÷ 3 = 12 m/s².|速度沿切线向右，加速度向下指向圆心。加速度大小为6² ÷ 3 = 12 m/s²。"],"reflection":["If a ray makes 20° with the mirror, it makes 70° with the normal. Measure both the incoming and reflected angles from the normal to apply the law consistently.|빛이 거울과 20°를 이루면 법선과는 70°를 이뤄요. 반사 법칙을 적용할 때 입사각과 반사각을 모두 법선에서 재세요.|Si el rayo forma 20° con el espejo, forma 70° con la normal. Mide los dos ángulos desde la normal al aplicar la ley.|若光线与镜面成20°，它与法线成70°。使用反射定律时，入射角和反射角都从法线量起。","Draw a horizontal mirror and an incoming ray making 30° with its surface. Draw the normal and the reflected ray. Label both angles from the normal.|수평 거울과 거울 면에 30°로 들어오는 광선을 그리세요. 법선과 반사광선을 추가하고 법선에서 잰 두 각을 표시하세요.|Dibuja un espejo horizontal y un rayo que haga 30° con su superficie. Traza la normal y el rayo reflejado. Marca ambos ángulos desde la normal.|画一面水平镜子和一条与镜面成30°的入射光线。画法线和反射光线，标出两条光线与法线的夹角。","Both angles are 60° from the normal. The outgoing ray is on the opposite side of the normal from the incoming path.|두 각 모두 법선에서 60°예요. 반사광선은 들어오는 경로의 반대쪽에 있어요.|Ambos ángulos son de 60° desde la normal. El rayo reflejado sale por el lado opuesto de la normal respecto a la trayectoria entrante.|与法线的两个夹角都为60°。反射光线和入射路径分居法线两侧。"],"refraction":["When n₂ is greater than n₁, Snell’s law gives sin θ₂ smaller than sin θ₁ for oblique entry. In the range from 0° to 90°, this means θ₂ is smaller.|비스듬히 들어갈 때 n₂가 n₁보다 크면 스넬 법칙에서 sin θ₂가 sin θ₁보다 작아요. 0°에서 90° 사이에서는 θ₂도 더 작아요.|Si n₂ es mayor que n₁, al entrar oblicuamente la ley de Snell da un seno de θ₂ menor que el de θ₁. Entre 0° y 90°, eso significa que θ₂ es menor.|斜入射时若 n₂ 大于 n₁，斯涅尔定律给出 sin θ₂ 小于 sin θ₁。在0°到90°范围内，这表示 θ₂ 更小。","Light goes from air (n = 1.00) into glass (n = 1.50) at 30°. Sketch the normal and calculate the angle in the glass with a calculator in degree mode.|빛이 공기(n = 1.00)에서 유리(n = 1.50)로 30°의 입사각으로 들어가요. 법선을 그리고 도 단위로 설정한 계산기로 굴절각을 구하세요.|Un rayo pasa del aire (n = 1.00) al vidrio (n = 1.50) con incidencia de 30°. Dibuja la normal y calcula el ángulo en el vidrio en modo grados.|光以30°入射角从空气(n = 1.00)进入玻璃(n = 1.50)。画法线，用角度模式计算玻璃中的折射角。","sin θ₂ = 1.00 × sin 30° ÷ 1.50 = 1/3. Thus θ₂ ≈ 19.47°, closer to the normal.|sin θ₂ = 1.00 × sin 30° ÷ 1.50 = 1/3이에요. 따라서 θ₂는 약 19.47°로 법선에 가까워요.|sen θ₂ = 1.00 × sen 30° ÷ 1.50 = 1/3. Así θ₂ ≈ 19.47°, más cerca de la normal.|sin θ₂ = 1.00 × sin 30° ÷ 1.50 = 1/3，所以 θ₂ ≈ 19.47°，更靠近法线。"],"induction":["Flux depends on magnetic field strength, coil area and orientation. A steady field can induce an emf if the coil turns and changes the flux through it.|자기 선속은 자기장 세기, 코일 면적, 코일 방향에 따라 달라져요. 자기장이 일정해도 코일이 돌아 선속이 변하면 기전력이 유도돼요.|El flujo depende de la intensidad del campo, el área y la orientación de la bobina. Un campo constante puede inducir una fem si la bobina gira y cambia el flujo.|磁通量取决于磁场强度、线圈面积和方向。即使磁场恒定，线圈转动使磁通量变化也能产生感应电动势。","A coil is at rest. Sketch a meter reading for a magnet approaching the coil, then held still, then pulled away. Treat the first reading as positive.|코일은 멈춰 있어요. 자석이 다가올 때, 가만히 있을 때, 멀어질 때의 계기 표시를 그리세요. 처음 표시를 양수로 두세요.|Una bobina está fija. Dibuja la lectura del medidor cuando un imán se acerca, se queda quieto y se aleja. Toma la primera lectura como positiva.|线圈静止。画出磁铁靠近、停住、远离时的电表读数。约定第一次读数为正。","The readings are positive, zero and negative. The flux changes in opposite directions during approach and withdrawal.|표시는 양수, 0, 음수예요. 자석이 다가올 때와 멀어질 때 선속 변화 방향이 반대예요.|Las lecturas son positiva, cero y negativa. El flujo cambia en sentidos contrarios al acercar y alejar el imán.|读数依次是正、零、负。磁铁靠近和远离时磁通量变化的方向相反。"],"speed":["Pick two points on the same straight segment. Subtract their distances and subtract their times separately. For example, from 2 s and 3 m to 6 s and 11 m, slope = (11 − 3) ÷ (6 − 2) = 2 m/s. At a flat segment, the distance difference is zero.|같은 직선 구간의 두 점을 고르세요. 거리의 차와 시간의 차를 각각 구해요. 예를 들어 (2초, 3 m)와 (6초, 11 m)의 기울기는 (11 − 3) ÷ (6 − 2) = 2 m/s예요. 수평 구간에서는 거리 변화가 0이에요.|Elige dos puntos del mismo tramo recto y resta por separado las distancias y los tiempos. De (2 s, 3 m) a (6 s, 11 m), la pendiente es (11 − 3) ÷ (6 − 2) = 2 m/s. En un tramo horizontal la distancia no cambia.|在同一直线段取两点，分别计算路程差和时间差。从(2秒, 3米)到(6秒, 11米)，斜率为(11 − 3) ÷ (6 − 2) = 2 m/s。水平段的路程差为零。","-","-"],"force":["Choose one positive direction before adding. With 4 N to the right and 7 N to the left, the signed sum is +4 − 7 = −3 N. The minus sign means the net force points left.|더하기 전에 양의 방향을 하나 정해요. 오른쪽 4 N, 왼쪽 7 N이면 +4 − 7 = −3 N이에요. 음수는 알짜힘이 왼쪽임을 뜻해요.|Elige un sentido positivo antes de sumar. Con 4 N a la derecha y 7 N a la izquierda, la suma con signo es +4 − 7 = −3 N. El signo menos indica que la fuerza neta apunta a la izquierda.|相加前先规定正方向。若向右4 N、向左7 N，则带符号之和为 +4 − 7 = −3 N。负号表示合力向左。","-","-"],"energy":["Choose where height is zero. Raising the object increases gravitational potential energy relative to that level. During a fall in the model the kinetic energy grows by exactly the amount the potential energy decreases.|높이가 0인 기준을 정해요. 물체를 올리면 그 기준에 대한 중력 위치 에너지가 증가해요. 모형에서 낙하하는 동안 위치 에너지가 줄어든 만큼 운동 에너지가 늘어요.|Elige una altura cero. Elevar el objeto aumenta su energía potencial gravitatoria respecto a ese nivel. Al caer en el modelo, el aumento de energía cinética iguala la disminución de energía potencial.|先选定零高度。抬高物体会增加相对于该基准的重力势能。在模型下落过程中，动能增加量正好等于势能减少量。","-","-"],"kinematics":["Choose the graph or equation that matches the question. On a position–time graph, slope gives velocity. In v = v₀ + at, the term at is the change in velocity since (m/s²) × s = m/s.|문제에 맞는 그래프나 식을 고르세요. 위치–시간 그래프의 기울기는 속도예요. v = v₀ + at에서 at는 속도 변화량이에요. (m/s²) × s = m/s이기 때문이에요.|Elige la gráfica o ecuación que se ajuste a la pregunta. En la gráfica posición–tiempo la pendiente es la velocidad. En v = v₀ + at, at es el cambio de velocidad porque (m/s²) × s = m/s.|选用与问题匹配的图像或方程。位置—时间图像的斜率是速度。在 v = v₀ + at 中，at 是速度变化量，因为 (m/s²) × s = m/s。","-","-"],"dynamics":["Draw gravity and the support force on a box moving on a level table. If the box has no vertical acceleration, those forces balance. Use the horizontal net force to find the horizontal acceleration.|평평한 책상 위 상자에 작용하는 중력과 받침 힘을 그리세요. 수직 가속도가 0이면 두 힘은 균형을 이뤄요. 수평 가속도는 수평 알짜힘으로 구해요.|Dibuja el peso y la fuerza de apoyo de una caja en una mesa horizontal. Si no hay aceleración vertical, esas fuerzas se equilibran. Usa la fuerza neta horizontal para hallar la aceleración horizontal.|画出水平桌面上箱子的重力和支持力。竖直加速度为零时，两力平衡。用水平方向合力求水平加速度。","-","-"],"ohm":["When you solve I = V ÷ R, the unit check is V/Ω = A. At fixed voltage, doubling the resistance halves the current in an ohmic resistor.|I = V ÷ R를 계산할 때 V/Ω = A로 단위를 확인해요. 전압이 일정하면 옴의 법칙을 따르는 저항의 크기를 두 배로 할 때 전류는 절반이 돼요.|Al usar I = V ÷ R, comprueba que V/Ω = A. A voltaje fijo, duplicar la resistencia reduce a la mitad la corriente en una resistencia óhmica.|用 I = V ÷ R 时检查单位 V/Ω = A。电压固定时，欧姆电阻的阻值加倍，电流减半。","-","-"],"integral":["On the force–position graph, each narrow strip has units N × m = J. Adding signed strip areas gives work. For F(x) = kx and x from 0 to b, the triangle has height kb and base b, giving ½kb².|힘–위치 그래프에서 각 가는 띠의 단위는 N × m = J예요. 부호를 고려해 띠의 넓이를 더하면 일이 돼요. F(x) = kx에서 0부터 b까지 삼각형의 높이는 kb, 밑변은 b라서 넓이가 ½kb²예요.|Cada franja de la gráfica fuerza–posición tiene unidades N × m = J. La suma de áreas con signo da el trabajo. Con F(x) = kx entre 0 y b, el triángulo tiene altura kb y base b, así que el área es ½kb².|力—位置图像中，每个窄条的单位为 N × m = J。将各条有符号面积相加得到功。当 F(x) = kx，x 从0到 b 时，三角形高 kb、底 b，面积为 ½kb²。","-","-"]};
const locale=FormaI18n.codes;
const levels=[
 'Elementary · K–5|초등 물리 · K–5|Primaria · K–5|小学 · K–5',
 'Middle School · 6–8|중등 물리 · 6–8|Secundaria básica · 6–8|初中 · 6–8',
 'High School · 9–12|고등 물리 · 9–12|Preparatoria · 9–12|高中 · 9–12',
 'Advanced · 11–12|고등 심화 · 11–12|Avanzado · 11–12|高中进阶 · 11–12'
];
const tabs=['Explore|그림으로 이해|Explorar|探索','Steps|개념과 풀이|Pasos|步骤','Examples|예제|Ejemplos|例题','Try it|이해 확인|Comprueba|自测','Practice|학습지|Práctica|练习'];
const u={
 band:'Choose a level|학습 수준 선택|Elige un nivel|选择学段',lessons:'Lessons|단원|Lecciones|课程',
 download:'Download offline|오프라인 다운로드|Descargar sin conexión|下载离线版', print:'Print / PDF|인쇄 / PDF|Imprimir / PDF|打印 / PDF',pack:'Print packets|전체 자료 인쇄|Imprimir cuadernos|打印学习册',
 predict:'Predict and test|예상하고 확인하기|Predice y comprueba|预测与验证', explore:'Change the model|모형 바꾸기|Cambia el modelo|调整模型',
 check:'Check answer|정답 확인|Revisar respuesta|检查答案', next:'Next problem|다음 문제|Siguiente ejercicio|下一题', generate:'New set|새 학습지|Nueva serie|新题组',show:'Show solution|풀이 보기|Ver solución|查看解答',
 correct:'Correct.|맞았어요.|Correcto.|正确。', retry:'Try again or open the solution.|다시 풀거나 풀이를 보세요.|Intenta de nuevo o consulta la solución.|再试一次，或查看解答。',
 solved:'Completed lessons|완료한 단원|Lecciones completadas|已完成课程', answer:'Answer|답|Respuesta|答案', exercise:'Exercise|문제|Ejercicio|练习',
 numbers:'Use the unit shown. Round decimal answers to two places if needed.|표시된 단위를 사용하세요. 필요하면 소수점 둘째 자리까지 반올림하세요.|Usa la unidad indicada. Redondea a dos decimales si hace falta.|使用所示单位。如有需要，保留两位小数。',
 sources:'Curriculum references|교육과정 출처|Referencias curriculares|课程参考', scope:'Sample lessons and practice across K–12. Standard codes indicate topic connections; AP lessons are previews.|K–12 단계별 시범 단원입니다. 기준 코드는 주제 연결을 나타내며 AP 단원은 맛보기입니다.|Lecciones de muestra de K–12. Los códigos indican conexiones temáticas y las lecciones AP son introductorias.|K–12各学段示范课程。标准编号表示主题关联，AP课程为预览。',
 model:'Model illustration|모형 그림|Ilustración del modelo|模型示意图', value:'Model setting|모형 설정|Ajuste del modelo|模型设置',
 standard:'Curriculum connection|교육과정 연결|Conexión curricular|课程关联', example:'Worked example|풀이 예제|Ejemplo resuelto|解题示例',
 write:'Record a prediction, evidence, and explanation.|예상, 관찰 근거, 설명을 적으세요.|Anota una predicción, evidencia y una explicación.|记录预测、证据和解释。',
 guides:'Lesson guides|단원 설명|Guías de lecciones|课程讲义', worksheets:'Worksheets|연습 문제|Hojas de práctica|练习册', keys:'Answer keys|정답과 풀이|Claves de respuestas|答案解析',
 scopePrint:'Choose lessons and pages to print or save as a PDF.|인쇄하거나 PDF로 저장할 단원과 자료를 고르세요.|Elige las lecciones y páginas para imprimir o guardar como PDF.|选择要打印或存为 PDF 的课程和页面。',
 current:'Current lesson|현재 단원|Lección actual|当前课程', currentBand:'Current level|현재 수준|Nivel actual|当前学段', all:'All levels|모든 수준|Todos los niveles|所有学段',
 dismiss:'Close|닫기|Cerrar|关闭', name:'Name|이름|Nombre|姓名', date:'Date|날짜|Fecha|日期', level:'Difficulty|난이도|Dificultad|难度',
 basic:'Build|기초|Inicial|基础', apply:'Apply|응용|Aplicación|应用', set:'Set|묶음|Serie|题组', ready:'Set completed.|학습지를 완료했어요.|Serie completada.|题组完成。',
 printHint:'In the print dialog, choose Save as PDF to keep a digital copy.|인쇄 창에서 PDF로 저장을 선택하면 파일로 보관할 수 있어요.|En el diálogo de impresión, elige Guardar como PDF para conservar una copia.|在打印窗口选择“另存为 PDF”即可保存电子版。'
};
const tr=key=>localized(u[key]);
let saved={};
try{saved=JSON.parse(localStorage.getItem('forma-physics-v1'))||{}}catch{}
let language=Number.isInteger(saved.language)&&locale[saved.language]?saved.language:1;
let band=[0,1,2,3].includes(saved.band)?saved.band:0;
let lesson=content.find(item=>item[0][1]===saved.lesson&&+item[0][0]===band)||content.find(item=>+item[0][0]===band)||content[0];
let done=Array.isArray(saved.done)?saved.done:[];
let large=!!saved.large, tab=0, difficulty=0, modelValue=2, index=0, problems=[], passed=new Set();
function keep(){
 try{localStorage.setItem('forma-physics-v1',JSON.stringify({language,band,lesson:lesson[0][1],done,large}));}catch{}
}
const num=value=>String(Math.round(value*100)/100);
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const shuffle=items=>items.map(item=>[Math.random(),item]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const numeric={
 measurement:['mean = Σx ÷ n; range = max − min','Find the mean of these three readings.|세 측정값의 평균을 구하세요.|Calcula la media de las tres lecturas.|求三个读数的平均值。','cm',(a,b,c)=>[`x₁ = ${a} cm, x₂ = ${a+b} cm, x₃ = ${a+c} cm`,(3*a+b+c)/3,`(${a} + ${a+b} + ${a+c}) ÷ 3`,`x₁ = ${a} cm, x₂ = ${a+b} cm, x₃ = ${a+b+c} cm`,b+c,`${a+b+c} − ${a}`,'cm']],
 circular:['a = v² ÷ r','Find the inward acceleration magnitude.|안쪽을 향하는 가속도의 크기를 구하세요.|Calcula la magnitud de la aceleración hacia el centro.|求向心加速度大小。','m/s²',(a,b,c)=>[`v = ${a*b} m/s; r = ${a} m`,a*b*b,`${a*b}² ÷ ${a}`,`a = ${a*b*b} m/s²; v = ${a*b} m/s`,a,`${a*b}² ÷ ${a*b*b}`,'m']],
 reflection:['θᵢ = θᵣ; θ to surface = 90° − θ to normal','Find the reflected angle measured from the normal.|법선에서 잰 반사각을 구하세요.|Calcula el ángulo reflejado medido desde la normal.|求从法线量起的反射角。','°',(a,b,c)=>[`θᵢ = ${a*5}°`,a*5,`${a*5}`,`θᵣ = ${a*5}°`,90-a*5,`90 − ${a*5}`,'°']],
 refraction:['n₁ sin θ₁ = n₂ sin θ₂','Find θ₂. Use degree mode on your calculator.|θ₂를 구하세요. 계산기의 각도 모드를 도로 설정하세요.|Halla θ₂ con la calculadora en modo grados.|用计算器的角度模式求 θ₂。','°',(a,b,c)=>{
  const angle=a*5, n=1+b/10, sin=value=>Math.sin(value*Math.PI/180), degreeAsin=value=>Math.asin(value)*180/Math.PI;
  return [`n₁ = 1; n₂ = ${n}; θ₁ = ${angle}°`,degreeAsin(sin(angle)/n),`sin⁻¹(sin ${angle}° ÷ ${n})`,`n₁ = 1; n₂ = ${n}; θ₂ = ${a*2}°`,degreeAsin(n*sin(a*2)),`sin⁻¹(${n} × sin ${a*2}°)`,'°'];
 }],
 induction:['∣ε∣ = N × ∣ΔΦ∣ ÷ Δt','Find the average emf magnitude. Flux is measured per turn.|평균 유도 기전력의 크기를 구하세요. 선속은 코일 한 바퀴 기준이에요.|Halla la magnitud media de la fem. El flujo corresponde a una espira.|求平均感应电动势的大小。磁通量按单匝计算。','V',(a,b,c)=>[`N = ${a}; ∣ΔΦ∣ = ${b*c} Wb; Δt = ${c} s`,a*b,`${a} × ${b*c} ÷ ${c}`,`N = ${a}; ∣ε∣ = ${a*b} V; ∣ΔΦ∣ = ${b*c} Wb`,c,`${a} × ${b*c} ÷ ${a*b}`,'s']],
 speed:['v = d ÷ t','What is the average speed?|평균 속력은 얼마인가요?|¿Cuál es la rapidez media?|平均速率是多少？','m/s',(a,b,c)=>[`d = ${a*b} m; t = ${b} s`,a,`${a*b} ÷ ${b}`,`d = ${a*b} m; v = ${a} m/s`,b,`${a*b} ÷ ${a}`,'s']],
 force:['F_net = F_right − F_left','Find the signed net force. Right is positive.|오른쪽을 양으로 두고 알짜힘을 구하세요.|Halla la fuerza neta con signo positivo hacia la derecha.|求带符号的合力，向右为正。','N',(a,b,c)=>[`F_right = ${a} N; F_left = ${b} N`,a-b,`${a} − ${b}`,`F_net = ${a-b} N; F_left = ${b} N`,a,`(${a-b}) + ${b}`,'N']],
 waves:['λ = L ÷ n','Find the wavelength of n complete cycles spanning L.|길이 L에 완전한 파동 n개가 있을 때 파장을 구하세요.|Halla la longitud de onda de n ciclos completos en L.|在长度 L 内有 n 个完整周期，求波长。','m',(a,b,c)=>[`L = ${a*b} m; n = ${b}`,a,`${a*b} ÷ ${b}`,`λ = ${a} m; L = ${a*b} m`,b,`${a*b} ÷ ${a}`,'']],
 kinematics:['v = v₀ + at','Find final velocity for constant acceleration.|가속도가 일정할 때 최종 속도를 구하세요.|Halla la velocidad final con aceleración constante.|求匀加速运动的末速度。','m/s',(a,b,c)=>[`v₀ = ${a} m/s; a = ${b} m/s²; t = ${c} s`,a+b*c,`${a} + ${b} × ${c}`,`v = ${a+b*c} m/s; v₀ = ${a} m/s; t = ${c} s`,b,`(${a+b*c} − ${a}) ÷ ${c}`,'m/s²']],
 projectile:['Δx = vₓt','Find horizontal displacement. Ignore air resistance.|공기 저항을 무시하고 수평 변위를 구하세요.|Halla el desplazamiento horizontal sin resistencia del aire.|忽略空气阻力，求水平位移。','m',(a,b,c)=>[`vₓ = ${a} m/s; t = ${b} s`,a*b,`${a} × ${b}`,`Δx = ${a*b} m; t = ${b} s`,a,`${a*b} ÷ ${b}`,'m/s']],
 dynamics:['F_net = ma','Find acceleration in the net force direction.|알짜힘 방향의 가속도를 구하세요.|Halla la aceleración en el sentido de la fuerza neta.|求合力方向上的加速度。','m/s²',(a,b,c)=>[`F_net = ${a*b} N; m = ${a} kg`,b,`${a*b} ÷ ${a}`,`m = ${a} kg; a = ${b} m/s²`,a*b,`${a} × ${b}`,'N']],
 work:['W = Fd; P = W ÷ t','Find work for a constant force parallel to motion.|일정한 힘이 운동 방향과 같을 때 일을 구하세요.|Halla el trabajo de una fuerza constante paralela al movimiento.|求与运动方向相同的恒力做的功。','J',(a,b,c)=>[`F = ${a} N; d = ${b} m`,a*b,`${a} × ${b}`,`F = ${a} N; d = ${b*c} m; t = ${c} s`,a*b,`${a} × ${b*c} ÷ ${c}`,'W']],
 momentum:['p = mv; J = Δp','Find the signed momentum along one axis.|한 축에서 부호를 포함한 운동량을 구하세요.|Halla la cantidad de movimiento con signo en un eje.|求一条轴上的带符号动量。','kg·m/s',(a,b,c)=>[`m = ${a} kg; v = −${b} m/s`,-a*b,`${a} × (−${b})`,`p_initial = −${a*b} kg·m/s; p_final = ${c*b} kg·m/s`,(a+c)*b,`${c*b} − (−${a*b})`,'N·s']],
 optics:['v = fλ','Find the wave speed.|파동의 속력을 구하세요.|Halla la rapidez de la onda.|求波速。','m/s',(a,b,c)=>[`f = ${a} Hz; λ = ${b} m`,a*b,`${a} × ${b}`,`v = ${a*b} m/s; λ = ${b} m`,a,`${a*b} ÷ ${b}`,'Hz']],
 ohm:['V = IR','Find the current through the resistor.|저항에 흐르는 전류를 구하세요.|Halla la corriente por la resistencia.|求流过电阻的电流。','A',(a,b,c)=>[`V = ${a*b} V; R = ${b} Ω`,a,`${a*b} ÷ ${b}`,`V = ${a*b} V; I = ${a} A`,b,`${a*b} ÷ ${a}`,'Ω']],
 modern:['N = N₀(½)ⁿ','Find the expected remaining number of nuclei after n half-lives.|반감기가 n번 지난 뒤 남은 핵의 기대 개수를 구하세요.|Halla cuántos núcleos se espera que queden tras n vidas medias.|求 n 个半衰期后预计剩余的原子核数量。','',(a,b,c)=>[`N₀ = ${a*2**c}; n = ${c}`,a,`${a*2**c} ÷ 2^${c}`,`N = ${a}; n = ${c}`,a*2**c,`${a} × 2^${c}`,'']],
 rotation:['τ = rF (90°)','Find torque magnitude for a perpendicular force.|수직으로 작용하는 힘의 토크 크기를 구하세요.|Halla la magnitud del torque con fuerza perpendicular.|求垂直施力的力矩大小。','N·m',(a,b,c)=>[`r = ${a/10} m; F = ${b*10} N`,a*b,`${a/10} × ${b*10}`,`τ = ${a*b} N·m; F = ${b*10} N`,a/10,`${a*b} ÷ ${b*10}`,'m']],
 fluid:['p_g = ρgh','Find the gauge pressure. Use g = 10 m/s².|게이지 압력을 구하세요. g = 10 m/s²로 계산하세요.|Halla la presión manométrica. Usa g = 10 m/s².|求表压。取 g = 10 m/s²。','Pa',(a,b,c)=>[`ρ = ${a*100} kg/m³; h = ${b} m`,a*b*1000,`${a*100} × 10 × ${b}`,`p_g = ${a*b*1000} Pa; ρ = ${a*100} kg/m³; g = 10 m/s²`,b,`${a*b*1000} ÷ (${a*100} × 10)`,'m']],
 thermo:['ΔU = Q − W','Find the change in internal energy. Q enters the system; W is work done by the system.|내부 에너지 변화를 구하세요. Q는 유입된 열, W는 계가 한 일이에요.|Halla el cambio de energía interna. Q entra y W es el trabajo realizado por el sistema.|求内能变化。Q 为吸热，W 为系统对外所做的功。','J',(a,b,c)=>[`Q = ${a*10} J; W = ${b*10} J`,10*(a-b),`${a*10} − ${b*10}`,`ΔU = ${10*(a-b)} J; W = ${b*10} J`,a*10,`${10*(a-b)} + ${b*10}`,'J']],
 photons:['K_max = E_photon − φ','Find the maximum electron kinetic energy for a photon above threshold.|문턱을 넘는 광자에 대해 전자의 최대 운동 에너지를 구하세요.|Halla la máxima energía cinética del electrón para un fotón por encima del umbral.|光子能量高于阈值，求电子的最大动能。','eV',(a,b,c)=>[`E_photon = ${a+b} eV; φ = ${b} eV`,a,`${a+b} − ${b}`,`K_max = ${a} eV; φ = ${b} eV`,a+b,`${a} + ${b}`,'eV']],
 integral:['W = ∫ F(x) dx = ½kb²  (0 ≤ x ≤ b)','Find work from x = 0 to x = b for F(x) = kx.|F(x) = kx일 때 x = 0부터 x = b까지의 일을 구하세요.|Halla el trabajo de x = 0 a x = b con F(x) = kx.|当 F(x) = kx 时，求从 x = 0 到 x = b 的功。','J',(a,b,c)=>[`k = ${2*a} N/m; b = ${b} m`,a*b*b,`½ × ${2*a} × ${b}²`,`W = ${a*b*b} J; b = ${b} m`,2*a,`2 × ${a*b*b} ÷ ${b}²`,'N/m']],
 gauss:['Φ_E = Q_enc ÷ ε₀','Find the electric flux. Use ε₀ ≈ 8.85 pC/(V·m).|전기 선속을 구하세요. ε₀ ≈ 8.85 pC/(V·m)로 계산하세요.|Halla el flujo eléctrico. Usa ε₀ ≈ 8.85 pC/(V·m).|求电通量。取 ε₀ ≈ 8.85 pC/(V·m)。','N·m²/C',(a,b,c)=>[`Q_enc = ${num(a*b*8.85)} pC`,a*b,`${num(a*b*8.85)} ÷ 8.85`,`Φ_E = ${a*b} N·m²/C; ε₀ ≈ 8.85 pC/(V·m)`,Number(num(a*b*8.85)),`${a*b} × 8.85`,'pC']],
 rc:['τ = RC','Find the time constant. kΩ × µF gives milliseconds.|시간 상수를 구하세요. kΩ × µF의 단위는 ms예요.|Halla la constante de tiempo. kΩ × µF da milisegundos.|求时间常数。kΩ × µF 的单位为毫秒。','ms',(a,b,c)=>[`R = ${a} kΩ; C = ${b} µF`,a*b,`${a} × ${b}`,`τ = ${a*b} ms; R = ${a} kΩ`,b,`${a*b} ÷ ${a}`,'µF']]
};
const inverse={
 measurement:'Find the range of the three readings.|세 측정값의 범위를 구하세요.|Calcula el rango de las tres lecturas.|求三个读数的极差。',
 circular:'Find the radius of the circular path.|원운동 경로의 반지름을 구하세요.|Calcula el radio de la trayectoria circular.|求圆轨道的半径。',
 reflection:'Find the angle between the reflected ray and the mirror surface.|반사광선과 거울 면 사이의 각을 구하세요.|Calcula el ángulo entre el rayo reflejado y la superficie del espejo.|求反射光线与镜面之间的夹角。',
 refraction:'Find θ₁. Use degree mode.|θ₁을 구하세요. 도 단위 모드를 사용하세요.|Halla θ₁ en modo grados.|用角度模式求 θ₁。',
 induction:'Find how long the change in flux lasted. Flux is measured per turn.|선속이 변한 시간을 구하세요. 선속은 코일 한 바퀴 기준이에요.|Halla cuánto duró el cambio de flujo. El flujo corresponde a una espira.|求磁通量变化所用时间。磁通量按单匝计算。',
 speed:'Find elapsed time.|걸린 시간을 구하세요.|Halla el tiempo transcurrido.|求经历的时间。',
 force:'Find the rightward push.|오른쪽으로 미는 힘을 구하세요.|Halla el empuje hacia la derecha.|求向右的推力。',
 waves:'Find the number of cycles.|반복 횟수를 구하세요.|Halla el número de ciclos.|求完整周期的个数。',
 kinematics:'Find acceleration.|가속도를 구하세요.|Halla la aceleración.|求加速度。',
 projectile:'Find horizontal velocity.|수평 속도를 구하세요.|Halla la velocidad horizontal.|求水平速度。',
 dynamics:'Find the net force magnitude.|알짜힘의 크기를 구하세요.|Halla la magnitud de la fuerza neta.|求合力大小。',
 work:'Find the average power for a force parallel to displacement.|힘과 변위가 같은 방향일 때 평균 일률을 구하세요.|Halla la potencia media si la fuerza es paralela al desplazamiento.|力与位移同向时，求平均功率。',
 momentum:'Find the signed impulse.|부호를 포함한 충격량을 구하세요.|Halla el impulso con signo.|求带符号的冲量。',
 optics:'Find the frequency.|진동수를 구하세요.|Halla la frecuencia.|求频率。',
 ohm:'Find the resistance.|저항을 구하세요.|Halla la resistencia.|求电阻。',
 modern:'Find the initial number of nuclei.|처음 원자핵 개수를 구하세요.|Halla el número inicial de núcleos.|求初始原子核数量。',
 rotation:'Find the lever arm for a perpendicular force.|수직 힘의 힘팔을 구하세요.|Halla el brazo para una fuerza perpendicular.|求垂直施力时的力臂。',
 fluid:'Find the depth.|깊이를 구하세요.|Halla la profundidad.|求深度。',
 thermo:'Find the heat entering the system.|계에 들어온 열을 구하세요.|Halla el calor que entra al sistema.|求系统吸收的热量。',
 photons:'Find the energy of the incident photon.|입사 광자의 에너지를 구하세요.|Halla la energía del fotón incidente.|求入射光子能量。',
 integral:'Find k for F(x) = kx from zero to b.|0에서 b까지 한 일로 F(x) = kx의 k를 구하세요.|Halla k de F(x) = kx entre cero y b.|已知从零到 b 做的功，求 F(x) = kx 中的 k。',
 gauss:'Find the enclosed charge.|면 안의 전하를 구하세요.|Halla la carga encerrada.|求闭合曲面包围的电荷。',
 rc:'Find the capacitance. ms ÷ kΩ gives µF.|전기 용량을 구하세요. ms ÷ kΩ의 단위는 µF예요.|Halla la capacitancia. ms ÷ kΩ da µF.|求电容。毫秒除以千欧得到微法。'
};
const modelLabels={
 friction:'Surface comparison|표면 비교|Comparación de superficies|表面对比',
 lever:'Distance from pivot (m)|받침점까지 거리 (m)|Distancia al apoyo (m)|距支点距离（米）',
 trials:'Spread from 10 cm|10 cm에서의 간격|Separación desde 10 cm|相对10厘米的偏差',
 orbit:'Speed (m/s)|속력 (m/s)|Rapidez (m/s)|速率（米/秒）',
 mirror:'Angle from the normal (°)|법선에서 잰 각 (°)|Ángulo desde la normal (°)|从法线量起的角（°）',
 glass:'Angle in air (°)|공기에서의 입사각 (°)|Ángulo en el aire (°)|空气中的入射角（°）',
 induction:'Signed flux rate −ΔΦ/Δt (Wb/s)|부호를 포함한 선속 변화율 −ΔΦ/Δt (Wb/s)|Tasa de flujo con signo −ΔΦ/Δt (Wb/s)|有符号磁通量变化率 −ΔΦ/Δt（韦伯/秒）',
 push:'Push strength|미는 힘의 세기|Intensidad del empuje|推力大小',shadow:'Material|재료|Material|材料',wave:'Cycles across the drawing|그림에 보이는 파동 수|Ciclos en el dibujo|图中的周期数',
 heat:'Initial temperature difference (°C)|처음 온도 차이 (°C)|Diferencia inicial (°C)|初始温差（°C）', balance:'Rightward force|오른쪽을 향하는 힘|Fuerza hacia la derecha|向右的力',
 magnet:'Facing poles|마주 보는 극|Polos enfrentados|相对的磁极',gravity:'Position around Earth|지구 둘레의 위치|Posición alrededor de la Tierra|地球周围的位置',
 graph:'Speed (m/s)|속력 (m/s)|Rapidez (m/s)|速率（m/s）',kinematics:'Acceleration (m/s²)|가속도 (m/s²)|Aceleración (m/s²)|加速度（m/s²）',energy:'Height above reference (m)|기준점 위 높이 (m)|Altura sobre la referencia (m)|参考面以上高度（米）',
 circuit:'Switch|스위치|Interruptor|开关',projectile:'Launch angle (°)|발사 각도 (°)|Ángulo de lanzamiento (°)|发射角（°）',
 rotation:'Lever arm (m)|힘팔 (m)|Brazo de palanca (m)|力臂（米）',fluid:'Depth (m)|깊이 (m)|Profundidad (m)|深度（米）',
 curve:'Endpoint (m)|끝 위치 (m)|Punto final (m)|终点（米）',flux:'Sphere radius (relative units)|구 반지름 (상대 단위)|Radio de la esfera (unidades relativas)|球面半径（相对单位）',
 rc:'Time (units of τ)|시간 (τ 단위)|Tiempo (unidades de τ)|时间（以 τ 为单位）',
 matter:'Heating or cooling|가열 또는 냉각|Calentar o enfriar|加热或冷却',frequency:'Relative frequency|상대 진동수|Frecuencia relativa|相对频率',
 collision:'Contact force magnitude|접촉력의 크기|Magnitud de la fuerza de contacto|接触力的大小',decay:'Elapsed half-lives|지난 반감기 횟수|Vidas medias transcurridas|经过的半衰期个数',
 photo:'Photon energy (eV)|광자 에너지 (eV)|Energía del fotón (eV)|光子能量（eV）',coil:'Current|전류|Corriente|电流',
 ohm:'Voltage (V)|전압 (V)|Voltaje (V)|电压（V）',thermo:'Heat added Q (J)|유입된 열 Q (J)|Calor añadido Q (J)|吸收的热量 Q（J）',impulse:'Net force (N)|알짜힘 (N)|Fuerza neta (N)|合力（N）'
};
const special={matter:'matter',fields:'coil',collision:'collision',modern:'decay',photons:'photo',sound:'frequency',kinematics:'kinematics',ohm:'ohm',thermo:'thermo',momentum:'impulse'};
function modelType(item){return special[item[0][1]]||item[0][4];}
function defaultSetting(item){
 const mode=modelType(item),[min,max]=limits(mode);
 const start={friction:0,mirror:30,glass:30,induction:0,projectile:45,shadow:0,magnet:0,circuit:0,matter:0,coil:0,heat:2,ohm:6,thermo:40};
 return Math.min(max,Math.max(min,start[mode]??2));
}
function limits(mode){
 return ({friction:[0,1],lever:[1,4],trials:[0,5],orbit:[1,5],mirror:[0,55,5],glass:[0,55,5],induction:[-3,3],shadow:[0,1],magnet:[0,1],circuit:[0,1],matter:[0,1],coil:[0,1],gravity:[0,7],projectile:[15,75,5],fluid:[1,5],rc:[0,5,.5],decay:[0,5],heat:[-4,4],energy:[0,5],kinematics:[-2,4],ohm:[0,12,2],thermo:[0,60,10],impulse:[-4,4]})[mode]||[1,5];
}
const green='#4d3db8',orange='#a04424',blue='#276587',light='#ded8f7',dark='#24203e';
const esc=value=>String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch]);
function visual(item,v){
 const mode=modelType(item);
 const line=(x,y,a,b,color=dark,w=2)=>`<line x1="${x}" y1="${y}" x2="${a}" y2="${b}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
 const rect=(x,y,w,h,fill=light)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}"/>`;
 const disk=(x,y,r,fill=green)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
 const label=(x,y,str)=>`<text x="${x}" y="${y}" text-anchor="middle">${esc(str)}</text>`;
 const poly=(points,fill='none',stroke=green)=>`<polyline points="${points.map(p=>p.join(',')).join(' ')}" stroke="${stroke}" stroke-width="3" fill="${fill}" stroke-linejoin="round"/>`;
 const arrow=(x,y,a,b,color=orange)=>{
  const angle=Math.atan2(b-y,a-x), w=9;
  return line(x,y,a,b,color,3)+line(a,b,a-w*Math.cos(angle-.5),b-w*Math.sin(angle-.5),color,3)+line(a,b,a-w*Math.cos(angle+.5),b-w*Math.sin(angle+.5),color,3);
 };
 const curve=fn=>Array.from({length:101},(_,i)=>fn(i/100));
 const axes=(x,y)=>line(32,151,295,151)+line(32,151,32,18)+label(290,173,x)+label(17,20,y);
 function scaledPlot(xLabel,yLabel,xTicks,yTicks,xScale,yScale,zeroY){
  const x=value=>42+value*xScale;
  const y=value=>zeroY-value*yScale;
  let grid=line(x(0),18,x(0),151)+line(x(0),y(0),288,y(0));
  for(const tick of yTicks)grid+=line(x(0)-3,y(tick),x(0)+3,y(tick))+label(24,y(tick)+4,tick);
  for(const tick of xTicks)grid+=line(x(tick),y(0)-3,x(tick),y(0)+3)+label(x(tick),165,tick);
  grid+=label(23,12,yLabel)+label(297,165,xLabel);
  return {x,y,grid};
 }
 let g='', readout='';
 switch(mode){
 case 'friction': {
  const distance=v?2:5, stop=43+distance*40;
  g=line(42,111,275,111,dark,3)+rect(31,81,23,27,light)+rect(stop-12,81,23,27,green);
  for(let i=1;i<=5;i++)g+=line(43+i*40,116,43+i*40,125)+label(43+i*40,143,i);
  g+=arrow(54,68,stop,68);
  readout=localized(v?'Stronger friction · 2 squares|더 큰 마찰 · 2칸|Mayor fricción · 2 cuadros|较强摩擦 · 2格':'Weaker friction · 5 squares|더 작은 마찰 · 5칸|Menor fricción · 5 cuadros|较弱摩擦 · 5格');
  break;
 }
 case 'lever': {
  const x=137+v*29, force=12/v;
  g=line(45,96,285,96,green,6)+poly([[119,128],[137,97],[155,128],[119,128]],light,dark)+rect(83,69,22,23,blue)+arrow(x,85-force*3,x,87);
  readout=localized('Push to balance the load|짐과 균형을 이루는 힘|Empuje para equilibrar la carga|平衡重物所需的力')+' · '+num(force)+' N';
  break;
 }
 case 'trials': {
  const readings=[10-v,10,10+v];
  g=line(37,134,283,134);
  for(let i=0;i<3;i++)g+=rect(53+i*83,134-readings[i]*7,49,readings[i]*7,i===1?green:blue)+label(78+i*83,127-readings[i]*7,readings[i]+' cm')+label(78+i*83,155,i+1);
  readout=localized('Mean 10 cm|평균 10 cm|Media 10 cm|平均值 10 cm')+' · '+localized('Range|범위|Rango|极差')+' '+(2*v)+' cm';
  break;
 }
 case 'orbit': {
  g=disk(140,101,48,light)+disk(140,101,4,blue)+disk(140,53,6,green)+arrow(147,53,157+v*19,53,blue)+arrow(140,59,140,64+v*v*1.4,orange)+label(245,41,'v')+label(120,81,'a');
  readout=`r = 3 m · v = ${v} m/s · a = ${num(v*v/3)} m/s²`;break;
 }
 case 'mirror':case 'glass':{
  const mirror=mode==='mirror', radians=v*Math.PI/180, refracted=Math.asin(Math.sin(radians)/1.5), y=88;
  g=line(27,y,292,y,dark,3)+line(160,13,160,165,blue)+arrow(160-70*Math.tan(radians),18,160,y,orange);
  if(mirror)g+=arrow(160,y,160+70*Math.tan(radians),18,green);
  else g+=rect(27,90,265,72,'#d2e8eb')+line(160,y,160,162,blue)+arrow(160,y,160+66*Math.tan(refracted),154,green);
  readout=mirror?`θᵢ = ${v}° · θᵣ = ${v}°`:`θ₁ = ${v}° · θ₂ ≈ ${num(refracted*180/Math.PI)}°`;break;
 }
 case 'induction':{
  g=rect(27,54,55,48,blue)+label(54,83,'N');
  for(let i=0;i<5;i++)g+=`<ellipse cx="${114+i*11}" cy="78" rx="10" ry="40" fill="none" stroke="${green}" stroke-width="2"/>`;
  g+=line(120,122,120,145)+line(120,145,248,145)+line(248,145,248,120)+line(156,36,248,36)+line(248,36,248,54)+disk(248,87,34,light)+arrow(248,92,248+v*6,67,orange)+label(227,104,'−')+label(270,104,'+');
  readout=`−ΔΦ/Δt = ${v} Wb/s · ε = ${v*5} V`;break;
 }
 case 'push':{
  const x=38+v*38;
  g=line(18,124,304,124)+rect(x,89,46,25,green)+disk(x+9,119,6)+disk(x+36,119,6);
  for(let i=1;i<=5;i++)g+=line(61+i*38,127,61+i*38,135)+label(61+i*38,151,i);
  g+=arrow(20,72,31+v*16,72);readout=localized('Cart distance in model|모형 수레의 이동 거리|Distancia del carrito|模型小车路程')+' · '+v;
  break;}
 case 'shadow':{
  g=disk(35,85,19,'#edaf51')+(v?poly([[42,64],[120,39],[120,131],[42,106]],'#f6e9bd','none'):poly([[42,70],[296,27],[296,143],[42,101]],'#f6e9bd','none'))+rect(120,52,18,65,v?dark:'#a9d6d8')+line(267,24,267,146,dark,4);
  if(v)g+=line(267,50,267,120,'#536159',12);
  readout=localized(v?'Opaque · shadow|불투명 · 그림자|Opaco · sombra|不透明 · 有影子':'Transparent · light passes|투명 · 빛 통과|Transparente · pasa la luz|透明 · 光通过');break;}
 case 'wave':case 'frequency':{
  g=axes('x','y')+line(35,86,291,86,light)+poly(curve(t=>[35+255*t,86-34*Math.sin(t*2*Math.PI*v)]));
  readout=localized(mode==='wave'?modelLabels.wave:modelLabels.frequency)+' · '+v;break;}
 case 'heat':{
  g=rect(32,60,86,74,v<0?'#b7dce4':'#efbc9d')+rect(202,60,86,74,v>0?'#b7dce4':'#efbc9d');
  if(v)g+=v>0?arrow(125,97,195,97):arrow(195,97,125,97);
  readout=localized(v?'Heat flows from warmer to cooler|열은 따뜻한 쪽에서 차가운 쪽으로 이동|El calor va del lado caliente al frío|热从较热一侧流向较冷一侧':'No net heat flow|순 열 이동 없음|Sin flujo neto de calor|没有净热流')+' · '+Math.abs(v*5)+' °C';break;}
 case 'balance':case 'collision':{
  const paired=mode==='collision';
  g=rect(130,68,60,46,green)+line(35,126,285,126);
  if(paired){
   g+=rect(80,68,48,46,blue)+arrow(115,51,110-v*14,51,orange)+arrow(144,51,149+v*14,51,orange);
   readout='|F₁₂| = |F₂₁| = '+v+' N';
  }else{
   g+=arrow(127-v*13,91,127,91,blue)+arrow(232,91,193,91,orange);
   readout=+item[0][0]===0?localized(v===3?'Balanced|힘의 균형|Equilibrio|平衡':v>3?'Toward the right|오른쪽으로|Hacia la derecha|向右':'Toward the left|왼쪽으로|Hacia la izquierda|向左'):`F_net = ${v} − 3 = ${v-3} N`;
   if(item[0][1]==='dynamics')readout+=` · m = 2 kg · a = ${num((v-3)/2)} m/s²`;
  }break;}
 case 'magnet':{
  g=rect(27,67,58,38,blue)+rect(85,67,58,38,'#efac86')+rect(179,67,58,38,v?'#efac86':blue)+rect(237,67,58,38,v?blue:'#efac86');
  g+=label(56,91,'S')+label(114,91,'N')+label(208,91,v?'N':'S')+label(264,91,v?'S':'N');
  g+=v?arrow(142,51,102,51)+arrow(179,51,219,51):arrow(107,51,150,51)+arrow(214,51,172,51);
  readout=localized(v?'Repel|밀어냄|Repulsión|排斥':'Attract|끌어당김|Atracción|吸引');break;}
 case 'coil':{
  g=line(41,90,278,90,blue,4);
  for(let x=80;x<=240;x+=20)g+=`<ellipse cx="${x}" cy="90" rx="12" ry="34" fill="none" stroke="${orange}" stroke-width="3"/>`;
  if(v)g+=poly(curve(t=>[160+123*Math.cos(t*2*Math.PI),90+61*Math.sin(t*2*Math.PI)]))+arrow(119,32,146,29,green);
  readout=localized(v?'Current on · magnetic field|전류 켜짐 · 자기장|Corriente activa · campo magnético|电流接通 · 有磁场':'Current off|전류 꺼짐|Corriente apagada|电流断开');break;}
 case 'gravity':case 'flux':{
  const gravity=mode==='gravity',radius=gravity?44:21+v*10, angle=v*Math.PI/4;
  g=disk(160,90,radius,gravity?'#add6e8':'#d4e9d8');
  if(gravity){
   g+=disk(160+64*Math.cos(angle),90+64*Math.sin(angle),7,orange)+arrow(160+52*Math.cos(angle),90+52*Math.sin(angle),160+24*Math.cos(angle),90+24*Math.sin(angle));
   readout=localized('Toward Earth’s center|지구 중심 쪽|Hacia el centro de la Tierra|指向地心');
  }else{
   g+=disk(160,90,6,orange);
   for(let i=0;i<8;i++){const a=i*Math.PI/4;g+=arrow(160+10*Math.cos(a),90+10*Math.sin(a),160+(radius+8)*Math.cos(a),90+(radius+8)*Math.sin(a),blue);}
   readout=`E/E₁ ≈ ${num(1/v**2)} · Φ_E = Q/ε₀`;
  }break;}
 case 'graph':{
  const time=5,distance=v*time;
  const {x,y,grid}=scaledPlot('t (s)','d (m)',[0,1,2,3,4,5],[5,10,15,20,25],44,4.7,144);
  g=grid+line(x(0),y(0),x(time),y(distance),green,3)+disk(x(time),y(distance),5,orange);
  readout=`v = ${v} m/s · d(5 s) = ${distance} m`;break;}
 case 'kinematics':{
  const initial=2,time=5,velocity=initial+v*time;
  const {x,y,grid}=scaledPlot('t (s)','v (m/s)',[0,1,2,3,4,5],[-5,0,5,10,15,20],44,4.15,112);
  g=grid+line(x(0),y(initial),x(time),y(velocity),green,3)+disk(x(time),y(velocity),5,orange);
  readout=`a = ${v} m/s² · v(5 s) = ${velocity} m/s`;break;}
 case 'energy':{
  const y=143-v*22;
  g=line(17,145,123,145)+line(76,32,76,146,light)+disk(76,y,10,blue)+rect(156,145-v*20,44,v*20,blue)+rect(230,145-(5-v)*20,44,(5-v)*20,orange)+label(178,164,'GPE')+label(252,164,'KE');
  readout=`h = ${v} m · GPE = ${v*10} J · KE = ${(5-v)*10} J`;break;}
 case 'circuit':{
  g=line(48,113,48,45)+line(48,45,117,45)+disk(117,45,4)+disk(160,45,4)+line(117,45,160,v?45:24)+line(160,45,270,45)+line(270,45,270,127)+line(270,127,198,127)+line(162,127,48,127)+line(48,127,48,113)+line(162,111,162,143,blue,4)+line(198,118,198,136,blue,4)+disk(270,93,21,v?'#f5cc58':'#c5d4cd')+line(261,84,279,102)+line(261,102,279,84);
  readout=localized(v?'Closed · bulb on|닫힘 · 전구 켜짐|Cerrado · lámpara encendida|闭合 · 灯泡亮':'Open · bulb off|열림 · 전구 꺼짐|Abierto · lámpara apagada|断开 · 灯泡灭');break;}
 case 'projectile':{
  const angle=v*Math.PI/180,gravity=9.8,vx=14*Math.cos(angle),vy=14*Math.sin(angle),end=2*vy/gravity;
  const {x,y,grid}=scaledPlot('x (m)','y (m)',[0,5,10,15,20],[2,4,6,8,10],11,11,144);
  const range=vx*end,height=vy**2/(2*gravity);
  g=grid+poly(curve(fraction=>{const t=end*fraction;return [x(vx*t),y(vy*t-.5*gravity*t*t)];}))+disk(x(range/2),y(height),4,orange);
  readout=`θ = ${v}° · Δx ≈ ${num(range)} m · y_max ≈ ${num(height)} m`;break;}
 case 'rotation':{
  const x=66+v*43;
  g=line(66,99,287,99,green,6)+poly([[48,128],[66,99],[84,128],[48,128]],light,dark)+arrow(x,94,x,43)+label(x,30,'10 N');
  readout=`r = ${v} m · τ = ${v*10} N·m`;break;}
 case 'fluid':{
  const y=48+17*v;
  g=rect(35,44,247,104,'#b8dce8')+line(35,44,282,44,blue)+line(160,44,160,y,dark)+disk(160,y,8,orange)+arrow(171,y,181+v*12,y,blue);
  readout=`h = ${v} m · p_g = ${num(v*9.8)} kPa`;break;}
 case 'curve':{
  const x=32+v*47, y=151-v*22;
  g=axes('x (m)','F (N)')+poly([[32,151],[x,y],[x,151],[32,151]],'#bcdcca',green)+line(32,151,267,41,green,3)+disk(x,y,5,orange);
  readout=`F(x) = 2x · W = ${v*v} J`;break;}
 case 'rc':{
  g=axes('t/τ','V/V₀')+poly(curve(t=>[32+250*t,151-116*(1-Math.exp(-5*t))]))+disk(32+v*50,151-116*(1-Math.exp(-v)),6,orange);
  readout=`t = ${v}τ · V/V₀ ≈ ${num(1-Math.exp(-v))}`;break;}
 case 'matter':{
  g=rect(73,48,174,91,v?'#b8dce8':'#d1eaf2');
  for(let i=0;i<12;i++)g+=disk(v?90+i*13:105+(i%4)*30,v?111-(i%3)*12:70+Math.floor(i/4)*23,5,blue);
  readout=localized(v?'Liquid water|액체 상태의 물|Agua líquida|液态水':'Solid ice|고체 얼음|Hielo sólido|固态冰');break;}
 case 'decay':{
  const remaining=32/2**v;
  for(let i=0;i<32;i++)g+=disk(40+(i%8)*34,38+Math.floor(i/8)*34,8,i<remaining?green:'#dbe5dd');
  readout=`N₀ = 32 · E[N] = ${remaining}`;break;}
 case 'ohm':{
  const {x,y,grid}=scaledPlot('V (V)','I (A)',[0,2,4,6,8,10,12],[1,2,3,4,5,6],18,18,144);
  g=grid+line(x(0),y(0),x(12),y(6),green,3)+disk(x(v),y(v/2),5,orange);
  readout=`R = 2 Ω · V = ${v} V · I = ${v/2} A`;break;}
 case 'thermo':{
  const work=30;
  g=rect(104,55,112,70,light)+label(160,97,'ΔU = '+(v-work)+' J')+arrow(218,90,242+work,90,orange)+label(247,72,'W');
  if(v>0)g+=arrow(92-v,90,101,90,blue)+label(73,72,'Q');
  readout=`Q = ${v} J · W = ${work} J · ΔU = ${v-work} J`;break;}
 case 'impulse':{
  const duration=3;
  const {x,y,grid}=scaledPlot('t (s)','F (N)',[0,1,2,3],[-4,-2,0,2,4],70,14,87);
  g=rect(x(0),Math.min(y(v),y(0)),x(duration)-x(0),Math.abs(y(v)-y(0)))+grid+line(x(0),y(v),x(duration),y(v),green,3);
  readout=`Δt = ${duration} s · F = ${v} N · J = Δp = ${v*duration} N·s`;break;}
 case 'photo':{
  g=rect(45,95,220,22,blue)+arrow(65,30,139,90);
  if(v>=3)g+=arrow(150,88,206,44,green)+disk(207,39,6,green);
  readout=v>=3?`φ = 3 eV · K_max = ${v-3} eV`:localized('Below threshold · no emission|문턱 미만 · 방출 없음|Bajo el umbral · sin emisión|低于阈值 · 不发射')+' · φ = 3 eV';break;}
 }
 return {g,readout};
}
const followUps={
 friction:['What should you keep the same when comparing how far a block slides on two surfaces?|두 바닥에서 블록의 미끄러진 거리를 비교할 때 무엇을 같게 해야 할까요?|¿Qué mantienes igual al comparar cuánto se desliza un bloque en dos superficies?|比较木块在两个表面滑行多远时，应保持什么相同？','Its starting speed|블록의 처음 속력|La rapidez inicial del bloque|木块的初速','Its stopping distance|블록이 멈출 때까지의 거리|La distancia de frenado|木块的停止距离'],
 machines:['To raise the same box to the same height using a gentler ramp, what happens to the distance along the ramp?|같은 상자를 같은 높이까지 더 완만한 경사로로 올리면 경사로를 따라 이동하는 거리는 어떻게 될까요?|Si subes la misma caja a la misma altura por una rampa más suave, ¿qué pasa con la distancia por la rampa?|用较平缓的斜面把同一个箱子提升到同一高度，沿斜面移动的距离如何变化？','You move it farther|더 멀리 움직여요|La mueves más lejos|移动得更远','You move it a shorter distance|더 짧게 움직여요|La mueves menos|移动得更近'],
 push:['Two identical surfaces are used. Which push moves the model farther?|같은 바닥에서 어느 쪽이 모형 수레를 더 멀리 보낼까요?|Sobre la misma superficie, ¿qué empuje mueve más lejos el carrito?|在相同表面上，哪次推动使小车走得更远？','The stronger push|더 센 밀기|El empujón más fuerte|更用力的一推','The gentler push|더 약한 밀기|El empujón más suave|更轻的一推'],
 sound:['A rubber band is vibrating. What can this vibration produce?|고무줄이 떨릴 때 무엇이 생길 수 있나요?|Una liga está vibrando. ¿Qué puede producir?|橡皮筋正在振动。这种振动能产生什么？','Sound|소리|Sonido|声音','A shadow by itself|스스로 그림자|Una sombra por sí sola|自行形成影子'],
 shadow:['Where does the shadow form when a flashlight shines on cardboard?|손전등을 판지에 비추면 그림자는 어디에 생길까요?|¿Dónde se forma la sombra si iluminas el cartón con una linterna?|手电筒照在纸板上时，影子出现在哪里？','On the side away from the flashlight|손전등과 반대쪽|Del lado opuesto a la linterna|背向手电筒的一侧','On the same side as the flashlight|손전등이 있는 쪽|Del mismo lado que la linterna|手电筒所在的一侧'],
 matter:['An ice cube is melting. What is forming?|얼음이 녹고 있어요. 무엇이 생기나요?|Se derrite un cubo de hielo. ¿Qué se forma?|冰块正在融化。会形成什么？','Liquid water|액체 상태의 물|Agua líquida|液态水','More ice|더 많은 얼음|Más hielo|更多的冰'],
 balance:['The cart starts at rest. The rightward push is stronger. Where does it start moving?|수레가 정지해 있고 오른쪽으로 미는 힘이 더 커요. 어느 쪽으로 움직일까요?|El carrito está quieto y el empuje a la derecha es mayor. ¿Hacia dónde empieza a moverse?|小车开始时静止，向右的推力更大。小车向哪边开始运动？','To the right|오른쪽|A la derecha|向右','To the left|왼쪽|A la izquierda|向左'],
 magnet:['A north pole faces a south pole. What happens?|N극과 S극이 마주 보면 어떻게 될까요?|Un polo norte está frente a uno sur. ¿Qué pasa?|北极和南极相对时会怎样？','They attract|서로 당겨요|Se atraen|相互吸引','They repel|서로 밀어요|Se repelen|相互排斥'],
 transfer:['Two objects in contact have the same temperature. What happens to the net heat flow?|접촉한 두 물체의 온도가 같으면 순 열 이동은 어떻게 될까요?|Dos objetos en contacto tienen la misma temperatura. ¿Qué pasa con el flujo neto de calor?|接触的两个物体温度相同。净热流会怎样？','It is zero|0이에요|Es cero|为零','It moves from the larger object to the smaller|큰 물체에서 작은 물체로 이동해요|Va del objeto más grande al más pequeño|从大物体传到小物体'],
 gravity:['A person on the other side of Earth drops a ball. Where does it fall?|지구 반대편에 있는 사람이 공을 놓으면 어디를 향해 떨어질까요?|Una persona al otro lado de la Tierra suelta una pelota. ¿Hacia dónde cae?|地球另一侧的人松开小球。小球往哪边落？','Toward the center, just as it does here|여기와 마찬가지로 지구 중심 쪽|Hacia el centro, igual que aquí|和这里一样，朝向地心','Out into space|바깥 우주로|Hacia el espacio|落向外太空'],
 collision:['Do the two collision forces act on one object or on two different objects?|충돌할 때 두 힘은 한 물체에 작용하나요, 서로 다른 두 물체에 작용하나요?|¿Las fuerzas del choque actúan sobre un objeto o sobre dos objetos diferentes?|两个碰撞力作用在同一物体上，还是两个不同物体上？','On two different objects|서로 다른 두 물체|Sobre dos objetos diferentes|两个不同物体','On one object|한 물체|Sobre un solo objeto|同一个物体'],
 energy:['At the same location, a ball is raised higher. What increases?|같은 곳에서 공을 더 높이 들면 무엇이 커질까요?|Al elevar más una pelota en el mismo lugar, ¿qué aumenta?|在同一地点把球抬得更高，什么量增加？','Gravitational potential energy|중력 위치 에너지|Energía potencial gravitatoria|重力势能','Mass|질량|Masa|质量'],
 thermal:['Moving warm water carries energy around a pot. What is this process?|따뜻한 물이 움직이며 냄비 안의 에너지를 옮겨요. 이 과정은 무엇일까요?|El agua caliente en movimiento transporta energía en la olla. ¿Qué proceso es?|流动的热水在锅中传递能量。这是什么过程？','Convection|대류|Convección|对流','Radiation|복사|Radiación|辐射'],
 fields:['A compass reacts without touching a wire carrying current. What does this show?|나침반이 전류가 흐르는 도선에 닿지 않고도 반응해요. 무엇을 보여 줄까요?|Una brújula reacciona sin tocar un cable con corriente. ¿Qué indica?|指南针没有接触通电导线却发生偏转。这说明什么？','The wire’s magnetic effect extends into space|도선의 자기 효과가 주변 공간에 미쳐요|El efecto magnético del cable se extiende al espacio|导线的磁作用延伸到周围空间','Physical contact is required|서로 닿아야 해요|Se requiere contacto físico|必须接触'],
 circuit:['A lamp has an unbroken conducting path through its battery. Is the circuit open or closed?|전지를 포함한 전류 경로가 끊기지 않았어요. 열린 회로인가요, 닫힌 회로인가요?|La lámpara tiene un camino conductor continuo por su batería. ¿El circuito está abierto o cerrado?|灯泡和电池之间的导电通路没有断开。电路是断开还是闭合？','Closed|닫힘|Cerrado|闭合','Open|열림|Abierto|断开']
};
function concept(item,alternate=false){
 const [question,correct,distractor]=alternate&&followUps[item[0][1]]?followUps[item[0][1]]:item.slice(4);
 return {question,correct,choices:shuffle([correct,distractor]),reason:item[2]};
}
function calculation(item,hard,a,b,c){
 const spec=numeric[item[0][1]];
 const [givens,answer,work,other,otherAnswer,otherWork,otherUnit]=spec[3](a,b,c);
 return hard?{question:inverse[item[0][1]],givens:other,answer:otherAnswer,work:otherWork,unit:otherUnit,formula:spec[0]}:{question:spec[1],givens,answer,work,unit:spec[2],formula:spec[0]};
}
function newSet(item,hard){
 if(!numeric[item[0][1]])return shuffle([concept(item),concept(item,true)]);
 const pairs=shuffle(Array.from({length:84},(_,i)=>[2+i%12,2+Math.floor(i/12)]));
 const distinct=new Map();
 for(const [a,b] of pairs){
  const problem=calculation(item,hard,a,b,rnd(2,5));
  distinct.set(problem.givens,problem);
  if(distinct.size===6)break;
 }
 return [...distinct.values()];
}
function newPractice(){
 index=0;passed=new Set();problems=newSet(lesson,!!difficulty);
}
function pick(item, updateLocation=true){
 lesson=item;band=+item[0][0];tab=0;
 modelValue=defaultSetting(item);
 const hash='#lesson-'+item[0][1];
 if(updateLocation&&location.hash!==hash)history.pushState(null,'',hash);
 newPractice();keep();render();
}
function linkedLesson(){
 const match=/^#lesson-([a-z]+)$/.exec(location.hash);
 return match&&content.find(item=>item[0][1]===match[1]);
}
function headerTitle(item){
 const keys={'Foundation':'Foundation|기초 과정|Fundamentos|基础','Enrichment':'Extension|심화 활동|Ampliación|拓展','MS-PS2-2 connection':'MS-PS2-2','MS-PS3-1/2 connection':'MS-PS3-1/2','MS-PS3-3/4 connection':'MS-PS3-3/4','MS-PS4-1/2 connection':'MS-PS4-1/2','MS-PS2-5 connection':'MS-PS2-5','HS-PS3-1 connection':'HS-PS3-1','HS-PS2-2/3 connection':'HS-PS2-2/3','HS-PS4-1 connection':'HS-PS4-1','HS-PS4-3 connection':'HS-PS4-3','AP 1 · algebra':'AP 1 · Algebra|AP 1 · 대수|AP 1 · Álgebra|AP 1 · 代数','AP 2 · algebra':'AP 2 · Algebra|AP 2 · 대수|AP 2 · Álgebra|AP 2 · 代数','AP C · Mechanics':'AP C · Mechanics|AP C · 역학|AP C · Mecánica|AP C · 力学','AP C · E&M':'AP C · E&M|AP C · 전자기학|AP C · E&M|AP C · 电磁学'};
 return keys[item[0][3]]?localized(keys[item[0][3]]):item[0][3];
}
function result(q){
 if('choices' in q)return localized(q.correct)+' · '+localized(q.reason);
 return q.work+' = '+num(q.answer)+(q.unit?' '+q.unit:'');
}
function questionLine(q){
 return esc(localized(q.question))+(q.givens?`<p>${esc(q.givens)} ${q.unit?' → ['+esc(q.unit)+']':''}</p>`:'');
}
function examples(item){
 return numeric[item[0][1]]?[calculation(item,false,4,3,2),calculation(item,false,6,5,3),calculation(item,true,5,4,3)]:[concept(item),concept(item,true)];
}
function displayModel(item,value,controls=''){
 const {g,readout}=visual(item,value);
 return `<svg ${controls?'id="model"':'class="print-diagram"'} role="img" aria-label="${esc(tr('model'))}" viewBox="0 0 320 180">${g}</svg>`+
 (controls?`${controls}<figcaption id="model-output" aria-live="polite">${esc(readout)}</figcaption>`:`<p class="metric">${esc(readout)}</p>`);
}
function exerciseMarkup(q){
 return `<h3>${esc(localized(q.question))}</h3>
 ${q.choices?`<div class="choices">${q.choices.map((choice,i)=>`<button type="button" data-choice="${i}" aria-pressed="false">${esc(localized(choice))}</button>`).join('')}</div>`:
 `<p class="eq6">${esc(q.givens)}</p><form id="answer-form"><label for="response">${tr('answer')} ${q.unit?'('+esc(q.unit)+')':''}</label> <input id="response" class="answer" inputmode="decimal" autocomplete="off" required> <button class="primary" type="submit">${tr('check')}</button></form><p class="note">${tr('numbers')}</p>`}
 <p id="feedback" role="status"></p><details><summary>${tr('show')}</summary><p>${esc(result(q))}</p></details>`;
}
// A worksheet check mark records practice only. Evidence belongs to a separate attempt.
const evidenceLabels=[
 'Not checked|아직 확인 전|Sin comprobar|尚未检查',
 'Choose a reason|근거 확인 중|Elige el motivo|选择理由',
 'Try an application|적용 확인 중|Prueba la aplicación|尝试应用',
 'First try without help|첫 시도에 스스로 해결|Primer intento sin ayuda|首次独立完成',
 'Solved after review|다시 살펴본 뒤 해결|Resuelto tras repasar|复习后完成',
 'Review this idea|개념 다시 보기|Repasa esta idea|复习概念'
];
const evidenceKey='forma-physics-evidence-v1';
let evidence={};
try{
 const data=JSON.parse(localStorage.getItem(evidenceKey)||'{}');
 for(const [key,row] of Object.entries(data)){
  if(content.some(x=>x[0][1]===key)&&[0,1,2,3].includes(row.step)&&Number.isSafeInteger(row.errors)&&row.errors>=0&&typeof row.help==='boolean'&&
    Array.isArray(row.seed)&&row.seed.length===3&&row.seed.every(n=>Number.isInteger(n)&&n>=2&&n<=8)) evidence[key]=row;
 }
}catch{}
function freshEvidence(){return {step:0,errors:0,help:false,seed:[rnd(2,8),rnd(2,8),rnd(2,5)]}}
function evidenceStatus(row){
 if(!row)return 0;
 if(row.step===3)return row.errors||row.help?4:3;
 return row.retry?5:row.step;
}
function saveEvidence(){
 try{localStorage.setItem(evidenceKey,JSON.stringify(evidence))}catch{}
 sidebar();
}
function evidenceTask(item,row){
 const id=item[0][1];
 if(row.step===1){
  const [correct,other]=physicsReasons[id];
  return {question:'Which explanation fits your answer?|방금 고른 답을 뒷받침하는 설명은 무엇인가요?|¿Qué explicación justifica tu respuesta?|哪种解释支持你的答案？',correct,choices:shuffle([correct,other]),reason:physicsBridge[id]};
 }
 if(row.step===2){
  if(!numeric[id])return concept(item,true);
  return calculation(item,true,...row.seed);
 }
 return concept(item);
}
function addExplanation(){
 const box=document.createElement('section');
 box.className='physics-story';
 const label=document.createElement('h3');
 label.textContent=localized([
 'Picture it|장면을 떠올려요|Imagina la escena|想一想',
 'From observation to explanation|관찰에서 원리까지|De la observación al principio|从观察到原理',
 'Follow the reasoning|왜 그런지 따라가 볼까요?|Sigue el razonamiento|一步步推理',
 'Check the assumptions|조건과 한계 살펴보기|Revisa los supuestos|检查前提'
 ][band]);
 const text=document.createElement('p');
 text.textContent=localized(physicsBridge[lesson[0][1]]);
 box.append(label,text);
 $('#panel .lesson .authored-lesson, #panel .lesson .lead').after(box);
}
function evidencePanel(q){
 const id=lesson[0][1],row=evidence[id];
 const coach=$('#panel .physics-guide');
 const msg=coach.querySelector('[role=status]');
 const title=coach.querySelector('strong');
 const stage=document.createElement('p');
 stage.className='physics-stage';
 $('#panel-title').after(stage);
 const labels=['Predict|개념 판단|Predice|判断','Explain|근거 선택|Justifica|理由','Apply|다른 조건에 적용|Aplica|应用'];
 const next=coach.querySelector('[data-lesson]');
 function button(text,action){
  const b=document.createElement('button');b.type='button';b.textContent=text;
  b.className='primary';b.onclick=action;msg.after(b);return b;
 }
 function refresh(){panel();$('#panel').focus()}
 function summary(){
  if(!$('#next-tab')){
   const practice=document.createElement('button');
   practice.textContent=localized(tabs[4])+' →';
   practice.onclick=()=>changeTab(4);coach.append(practice);
  }
  stage.textContent=localized(evidenceLabels[evidenceStatus(row)]);
  title.textContent=localized('Prediction, reason and application checked|개념·근거·적용 세 가지를 확인했어요|Predicción, razón y aplicación comprobadas|判断、理由与应用已完成');
  msg.textContent=localized(row.errors||row.help?'Try again without opening the solution. Explain one observation aloud first.|관찰한 사실을 먼저 말하고, 이번에는 풀이 없이 다시 해 볼까요?|Explica una observación y vuelve a probar sin ayuda.|先说出观察结果，再独立试一次。':'Explain to a friend what would change if one condition changed.|조건 하나를 바꾸면 결과가 어떻게 달라질지 친구에게 설명해 보세요.|Explica a alguien qué pasaría al cambiar una condición.|向朋友说明改变一个条件会怎样。');
  const report=document.createElement('p');
  report.textContent=localized('Retries needed|틀린 횟수|Errores|错误次数')+' '+row.errors+' · '+localized(row.help?'Used help|도움 사용|Con ayuda|已用帮助':'No help opened|도움 열지 않음|Sin ayuda|未用帮助');
  stage.after(report);
  button(localized('Check again|다시 확인하기|Repetir|重新检查'),()=>{evidence[id]=freshEvidence();saveEvidence();refresh()});
  if(physicsCases[id]){
   const revisit=button(localized('Explain a new case|새 상황을 설명해 보기|Explica otro caso|解释新情境'),()=>{
    changeTab(1);
    $('.physics-inquiry').scrollIntoView({block:'start'});
   });
   revisit.classList.remove('primary');
  }
  if(next)next.hidden=false;
 }
 if(row.step===3){summary();return}
 if(next)next.hidden=true;
 stage.textContent=(row.step+1)+' / 3 · '+localized(labels[row.step]);
 const hint=$('#panel details');
 $('#next-tab')?.remove();
 const feedback=$('#feedback');
 const help=()=>{
  if(row.step===3||locked)return;
  row.help=true;saveEvidence();
 };
 hint.addEventListener('toggle',()=>{if(hint.open)help()});
 hint.querySelector('summary').addEventListener('click',()=>{if(!hint.open)help()});
 coach.querySelector('button:not([data-lesson])').addEventListener('click',help);
 if(row.step===1){
  const context=document.createElement('p');
  context.textContent=localized(lesson[4])+' → '+localized(lesson[5]);stage.after(context);
 }
 if(row.step===2)msg.textContent=localized(q.choices?'Look for what changed in this situation.|앞의 상황과 달라진 조건을 찾아봐요.|Busca qué cambió.|找出变化的条件。':'Identify the unknown and its units before calculating.|이번에는 구할 양과 단위를 먼저 정한 뒤 계산해 보세요.|Identifica la incógnita y su unidad.|先找未知量和单位。');
 const unsure=button(localized('I need a clue|아직 모르겠어요|Necesito una pista|需要提示'),()=>{
   help();msg.textContent=localized(row.step===2&&!q.choices?q.formula:physicsBridge[id]);
   msg.scrollIntoView({block:'nearest'});
 });
 let locked=false;
 return ok=>{
  if(locked)return;
  if(hint.open)help();
  row.retry=!ok;
  if(!ok){
   row.errors++;
   const detail=row.step===2
    ? (q.choices?localized(q.reason):localized('Compare the units and isolate the requested quantity.|단위를 대조하고 구할 양만 식의 한쪽에 남겨 보세요.|Compara las unidades y despeja la incógnita.|核对单位，解出所求量。')+' '+q.formula)
    :localized(physicsBridge[id]);
   feedback.textContent=localized(row.step===1?'Recheck your reasoning.|근거를 다시 살펴봐요.|Revisa el motivo.|再想一想理由。':'Try once more.|다시 한 번 생각해 봐요.|Inténtalo otra vez.|再试一次。');
   msg.textContent=detail;
   msg.scrollIntoView({block:'nearest'});
   if(row.errors>=2){title.textContent=localized('Pause and revisit the model|잠깐, 모형에서 다시 확인해 볼까요?|Vuelve al modelo|再看模型');}
   if(row.errors>=2&&!q.choices){row.help=true;msg.textContent+=' → '+q.work+' = '+num(q.answer)+' '+q.unit;}
   saveEvidence();return;
  }
  locked=true;row.step++;saveEvidence();
  $('#panel').querySelectorAll('[data-choice],#answer-form button,#response').forEach(el=>el.disabled=true);
  unsure.remove();hint.hidden=true;
  feedback.textContent=tr('correct');
  if(row.step===3){summary();return}
  title.textContent=localized(evidenceLabels[row.step]);
  msg.textContent=localized(row.step===1?'Which observation makes that answer convincing?|어떤 관찰이 답을 뒷받침하는지 골라 볼까요?|¿Qué observación apoya tu respuesta?|哪项观察支持答案？':'Now try a different question using the same idea.|이번에는 같은 원리를 다른 문제에 적용해 볼까요?|Aplica la idea a otro problema.|试着应用到另一题。');
  button(localized(labels[row.step])+' →',refresh).focus({preventScroll:true});
 };
}
function startExercise(q,assessed){
 const respond=assessed?null:evidencePanel(q);
 if(!assessed&&!respond)return;
 function mark(ok){
  if(respond)return respond(ok);
  $('#feedback').textContent=tr(ok?'correct':'retry');
  const coach=$('.physics-guide [role=status]');
  if(coach&&!ok)coach.textContent=q.choices?localized(physicsBridge[lesson[0][1]]):localized('Check the units, then use|단위를 확인하고 이 관계식을 써 보세요|Comprueba las unidades y utiliza|先检查单位，再使用')+' · '+q.formula;
 if(coach&&ok)coach.textContent=localized('What evidence supports your answer? If you can explain it, try the next idea.|어떤 관찰이 답을 뒷받침하나요? 설명할 수 있다면 다음 주제로 넘어가 볼까요?|¿Qué evidencia apoya tu respuesta? Si puedes explicarla, pasa al siguiente tema.|什么证据支持你的答案？能解释清楚就试试下一课。');
  if(ok&&assessed){
   passed.add(index);
   $('#worksheet-progress').textContent=worksheetProgress();
   if(passed.size===problems.length){
    if(!done.includes(lesson[0][1]))done.push(lesson[0][1]);
    keep();sidebar();
    $('#feedback').textContent=tr('ready');
   }
  }
 }
 for(const button of document.querySelectorAll('[data-choice]')){
  button.addEventListener('click',()=>{
   document.querySelectorAll('[data-choice]').forEach(el=>el.setAttribute('aria-pressed',el===button));
   mark(q.choices[+button.dataset.choice]===q.correct);
  });
 }
 $('#answer-form')?.addEventListener('submit',event=>{
  event.preventDefault();
  const input=$('#response').value.trim().replaceAll('−','-').replace(',','.');
  const valid=/^[+\-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(input);
  mark(valid&&Math.abs(Number(input)-q.answer)<=.00500001);
 });
}
function sidebar(){
 const list=content.filter(item=>+item[0][0]===band);
 $('#sidebar-caption').textContent=localized('Worksheets|학습지|Fichas|练习单')+' '+list.filter(item=>done.includes(item[0][1])).length+' / '+list.length+' · '+localized('First try|첫 시도 해결|Primer intento|首次答对')+' '+list.filter(item=>evidenceStatus(evidence[item[0][1]])===3).length;
 renderLesson($('#lessons'), list.map((item,i)=>`<button type="button" data-lesson="${item[0][1]}"${item===lesson?' class="on" aria-current="true"':''}><span>${String(i+1).padStart(2,'0')}</span>${esc(localized(item[1]))}${done.includes(item[0][1])?' ✓':''}</button>`).join(''));
}

function worksheetProgress(){return `${tr('exercise')} ${index+1} / ${problems.length} · ✓ ${passed.size}`;}
const whyHeading='Why does this happen?|왜 이런 일이 생길까요?|¿Por qué sucede esto?|为什么会这样？';
function whyNote(item, printing=false){
 const entry=reinforcement[item[0][1]];
 if(!entry)return '';
 const title=localized(whyHeading), body=esc(localized(entry[0]));
 return printing?`<h2>${title}</h2><p>${body}</p>`:`<details><summary>${title}</summary><p>${body}</p></details>`;
}
function teacherGuide(){
 const id=lesson[0][1];
 const [,target,reason]=physicsPaths.find(row=>row[0]===id);
 const next=content.find(item=>item[0][1]===target);
 const box=document.createElement('aside');
 box.className='physics-guide';
 const add=(tag,label)=>{
  const node=document.createElement(tag);
  node.textContent=localized(label);
  box.append(node);
  return node;
 };
 if(tab===0){
  add('strong','Today’s goal · Explain why|오늘의 목표 · 이유까지 설명해 봐요|Meta de hoy · Explica por qué|今天的目标 · 说出理由');
  add('p',physicsCases[id]?.[0]||lesson[4]);
  if(physicsCases[id]){
   const recall=add('details','');
   const summary=document.createElement('summary');
   summary.textContent=localized('Before you start|먼저 알아둘 것|Antes de empezar|课前回顾');
   const reminder=document.createElement('p');
   reminder.textContent=localized(physicsRecall[physicsPrerequisites[id]]);
   recall.append(summary,reminder);
   const explore=add('button','Work through the case|사례로 원리 알아보기|Analizar el caso|探究案例');
   explore.onclick=()=>{changeTab(1);$('.physics-story').scrollIntoView({block:'start'})};
  }
  const status=evidenceStatus(evidence[id]);
  if(status)add('small',localized('Understanding|이해 확인|Comprensión|理解')+' · '+localized(evidenceLabels[status]));
  if(status===5)add('p',physicsBridge[id]);
  if(next)add('small',localized('Where this leads|다음 배움과 연결하기|Para qué sirve|接下来')+' · '+localized(reason));
  $('#lesson-content h1').after(box);
 }else if(tab===3||tab===4){
  add('strong','Can you explain your answer with evidence?|답을 고른 이유를 관찰한 사실로 설명할 수 있나요?|¿Puedes justificar tu respuesta con pruebas?|能用观察到的证据解释答案吗？');
  const feedback=add('p','Try changing one thing in the model. What stayed the same?|모형에서 한 가지만 바꿔 보세요. 무엇은 그대로였나요?|Cambia una cosa en el modelo. ¿Qué quedó igual?|只改变模型中的一个条件。什么没有变？');
  feedback.setAttribute('role','status');
  add('button','Revisit the model|모형 다시 보기|Volver al modelo|再看模型').onclick=()=>changeTab(0);
  if(next){
   const link=add('button',localized('Ready? Try|이해했다면 이어서|¿Listo? Explora|准备好了？继续')+' · '+localized(next[1])+' →');
   link.dataset.lesson=target;
  }
  $('#panel').append(box);
 }
}
function bumperLab(){
 const box=document.createElement('section');
 box.className='physics-guide';
 const title=document.createElement('h3'),prompt=document.createElement('p'),label=document.createElement('label');
 title.textContent=localized('Design a bumper|완충 장치 설계하기|Diseña un parachoques|设计缓冲器');
 prompt.textContent=localized('A cart loses 12 kg·m/s of momentum. Aim for an average force of at most 30 N. Try two stopping times. Which is the shortest that works? Explain how a softer pad might help.|수레가 멈추며 운동량이 12 kg·m/s만큼 줄어요. 평균 힘의 크기를 30 N 이하로 낮춰 보세요. 정지 시간을 두 가지 이상 시험하면, 목표를 만족하는 가장 짧은 시간은 얼마인가요? 부드러운 패드가 어떻게 도움이 될지도 설명해 보세요.|El carro pierde 12 kg·m/s de momento. Busca una fuerza media de 30 N o menos. Prueba dos tiempos. ¿Cuál es el menor que sirve? ¿Cómo ayudaría una almohadilla blanda?|小车动量减少了 12 kg·m/s。让平均力不超过 30 N。试两种停止时间，找出达标的最短时间。软垫会怎样帮助你？');
 label.textContent=localized('Stopping time (s)|정지 시간(초)|Tiempo de frenado (s)|停止时间（秒）');
 const slider=document.createElement('input'),out=document.createElement('output');
 Object.assign(slider,{type:'range',min:'0.1',max:'0.8',step:'0.1',value:'0.2'});
 label.append(slider);
 const trials=new Map();
 slider.oninput=()=>{
  const time=Number(slider.value),force=12/time;
  trials.set(time,time.toFixed(1)+' s → '+force.toFixed(1)+' N '+(force<=30?localized('✓ Meets goal|✓ 목표 달성|✓ Cumple|✓ 达标'):localized('Above limit|기준 초과|Supera el límite|超标')));
  out.textContent='12 ÷ '+time.toFixed(1)+' = '+force.toFixed(1)+' N\n'+[...trials.values()].join(' · ');
 };
 slider.oninput();
 box.append(title,prompt,label,out);
 $('#panel .worked-reading').after(box);
}
function panel(){
 document.querySelector('.physics-guide')?.remove();
 const spec=numeric[lesson[0][1]];
 const mode=modelType(lesson), [min,max,step=1]=limits(mode);
 const row=tab===3?(evidence[lesson[0][1]]??=freshEvidence()):null;
 const q=row?evidenceTask(lesson,row):problems[index];
 const controls=`<label for="control"><span>${localized(modelLabels[mode])}</span><output id="setting" for="control">${modelValue}</output></label><input id="control" type="range" min="${min}" max="${max}" step="${step}" value="${modelValue}" aria-describedby="model-output">`;
 const sections=[
  ()=>`<div class="spread6"><figure>${displayModel(lesson,modelValue,controls)}</figure>
   <div class="note6"><h3>${tr('predict')}</h3><p>${esc(localized(lesson[3]))}</p><details><summary>${localized('Model assumptions|모형의 가정|Supuestos del modelo|模型假设')}</summary><p>${esc(modelAssumption(mode))}</p></details></div></div>`,
  ()=>`<div class="lesson"><p class="lead">${esc(localized(lesson[2]))}</p>${spec?`<p class="eq6">${esc(spec[0])}</p>`:''}
    <ol><li>${localized('Identify the object or system and what you can observe.|물체나 계를 정하고 관찰할 수 있는 것을 찾으세요.|Identifica el objeto o sistema y qué puedes observar.|确定物体或系统，以及可观察的量。')}</li>
    <li>${spec?localized('List the known quantities with units. Pick the relationship that connects them to the unknown.|아는 물리량과 단위를 적고, 그것을 미지수와 연결하는 관계식을 고르세요.|Anota las cantidades conocidas con sus unidades. Elige la relación que las conecta con lo que buscas.|列出已知量及单位，选择连接已知量和未知量的关系式。'):localized('Change one thing. Keep the other conditions the same so the comparison is fair.|한 번에 한 가지만 바꾸고 다른 조건은 같게 유지하세요.|Cambia una sola cosa y mantén las demás condiciones iguales.|一次只改变一个条件，其余条件保持相同。')}</li>
    <li>${spec?localized('Substitute, calculate and check the result against the model and expected units.|대입해서 계산하고 모형과 단위를 기준으로 결과를 확인하세요.|Sustituye, calcula y comprueba el resultado con el modelo y las unidades esperadas.|代入计算，再用模型和预期单位检验结果。'):localized('Compare the result with your prediction. Explain it using a drawing or observation.|결과와 예상을 비교하고 그림이나 관찰 내용으로 설명하세요.|Compara el resultado con tu predicción y explícalo con un dibujo o una observación.|比较结果与预测，并用图或观察证据解释。')}</li></ol>
    ${whyNote(lesson)}
    <p class="note">${tr('standard')} · ${esc(headerTitle(lesson))}</p></div>`,
  ()=>examples(lesson).map((example,i)=>`<section><h3>${tr('example')} ${i+1}</h3><div>${questionLine(example)}</div><p class="eq6">${esc(result(example))}</p></section>`).join(''),
  ()=>row.step===3?'':exerciseMarkup(q),
  ()=>`<div class="row"><p class="note" id="worksheet-progress">${worksheetProgress()}</p>
    ${spec?`<label for="difficulty">${tr('level')}</label> <select id="difficulty"><option value="0">${tr('basic')}</option><option value="1" ${difficulty?'selected':''}>${tr('apply')}</option></select>`:''}
    <button id="regenerate" type="button">${tr('generate')}</button><button id="print-current" type="button">${tr('print')}</button></div>
    ${exerciseMarkup(q)}<div class="tail6"><button id="advance" type="button">${tr('next')} →</button></div>`
 ];
 renderLesson($('#panel'), `<h2 id="panel-title" class="visually-hidden">${localized(tabs[tab])}</h2>`+sections[tab]()+ (tab<4?`<div class="tail6"><button class="primary" id="next-tab" type="button">${localized(tabs[tab+1])} →</button></div>`:''));
 if(tab===1){
  const lead=$('#panel .lesson .lead');
  lead.after(physicsReading(lesson[0][1],localized));
  if(document.documentElement.lang==='ko')lead.replaceWith(authoredLesson('physics',lesson[0][1]));
 }
 $('#next-tab')?.addEventListener('click',()=>changeTab(tab+1));
 $('#control')?.addEventListener('input',event=>{
  modelValue=Number(event.target.value);
  const {g,readout}=visual(lesson,modelValue);
  $('#setting').value=modelValue;
  renderLesson($('#model'), g);
  $('#model-output').textContent=readout;
 });
 if(tab===1){
  addExplanation();
  if(physicsCases[lesson[0][1]]){
   const block=inquiryBlock(lesson[0][1],localized);
   $('#panel .worked-reading').after(block);
   $('#panel .lesson > ol')?.remove();
  }
 }
 teacherGuide();
 if(tab===1&&lesson[0][1]==='momentum')bumperLab();
 if(tab>=3)startExercise(q,tab===4);
 $('#regenerate')?.addEventListener('click',()=>{newPractice();panel();$('#regenerate').focus();});
 $('#difficulty')?.addEventListener('change',event=>{difficulty=Number(event.target.value);newPractice();panel();$('#difficulty').focus();});
 $('#advance')?.addEventListener('click',()=>{index=(index+1)%problems.length;panel();($('#response')||$('#panel')).focus();});
 $('#print-current')?.addEventListener('click',()=>openPrint(true));
}
function modelAssumption(mode){
 const notes={
  shadow:'One source, two materials. A real screen may show a partial shadow.|광원 하나와 재료 두 종류만 비교해요. 실제 화면에는 반그림자도 생겨요.|Una fuente y dos materiales. Puede haber penumbra en una pantalla real.|只比较一个光源和两种材料，实际还可能有半影。',
  balance:'Only horizontal forces on one object are shown. Zero net force allows steady motion.|물체 하나에 작용하는 수평 힘만 그렸어요. 알짜힘이 0이어도 일정한 속도로 움직일 수 있어요.|Solo fuerzas horizontales sobre un cuerpo. Una fuerza neta nula permite velocidad constante.|只画同一物体的水平力。合力为零也可保持匀速直线运动。',
  collision:'These arrows act on different objects. Equal force need not mean equal acceleration.|화살표는 서로 다른 물체에 작용해요. 힘의 크기가 같아도 질량이 다르면 가속도 크기가 달라요.|Las fuerzas actúan en cuerpos distintos. Con masas distintas cambia la aceleración.|两力作用于不同物体，质量不同则加速度大小不同。',
  magnet:'Compare facing poles at a fixed gap. Arrows show direction only.|간격을 고정하고 마주 보는 극을 비교해요. 화살표는 방향만 알려 줘요.|Compara polos a distancia fija. Las flechas solo indican dirección.|间距固定，箭头只表示方向。',
  coil:'One fixed coil. Switching current shows the field change, not a calibrated strength.|같은 코일에서 전류를 켜고 꺼요. 자기장의 변화만 보이며 실제 세기를 재지는 않아요.|Una bobina fija. Se muestra el cambio del campo sin medir su intensidad.|线圈固定，只显示磁场变化，未测量强度。',
  gravity:'Treat Earth as a sphere. Compare directions at equal heights.|지구를 구로 보고 같은 높이에서 방향을 비교해요.|Supón una Tierra esférica y compara direcciones a igual altura.|把地球视为球体，在等高处比较方向。',
  flux:'A point charge stays at the center. Doubling radius quadruples area while field strength falls to a quarter.|중심의 점전하를 고정해요. 반지름이 두 배면 면적은 네 배, 전기장 세기는 4분의 1이에요.|Carga puntual central fija. Duplicar el radio cuadruplica el área y reduce el campo a la cuarta parte.|点电荷固定在球心，半径加倍，面积变为四倍，场强降至四分之一。',
  circuit:'Assume a working bulb and battery. What if a wire breaks with the switch closed?|전구와 전지가 정상이라고 가정해요. 스위치가 닫혀도 전선이 끊어지면 어떻게 될까요?|Supón que foco y pila funcionan. ¿Y si se corta un cable con el interruptor cerrado?|假设灯泡和电池正常。开关闭合但导线断开会怎样？',
  rotation:'A perpendicular 10 N force acts on a rigid arm. Tilting it changes the torque.|단단한 막대에 10 N의 힘이 수직으로 작용해요. 힘의 각도가 달라지면 돌림힘도 달라져요.|Fuerza perpendicular de 10 N sobre un brazo rígido. Inclinarla cambia el torque.|10 N 的力垂直作用在刚性杆上，改变角度会改变力矩。',
  curve:'Force along the path grows by 2 N per meter from zero. Work equals the triangular area.|힘은 0부터 1 m마다 진행 방향으로 2 N씩 증가해요. 삼각형 넓이가 일이에요.|La fuerza parte de cero y aumenta 2 N por metro. El área triangular da el trabajo.|沿位移方向的力从零开始每米增加2 N。三角形面积表示功。',
  rc:'Initially uncharged, constant source. One time constant gives about 63% of the final voltage.|처음 전하량이 0이고 전원 전압이 일정해요. 시간 상수 한 배 뒤에는 최종 전압의 약 63%예요.|Carga inicial nula y fuente constante. En una constante de tiempo se alcanza cerca del 63% del voltaje final.|初始电荷为零，电源电压恒定。经过一个时间常数达到最终电压的约63%。',
  graph:'The cart moves at constant speed for 5 s. The slope of distance versus time is its speed.|수레는 5초 동안 일정한 속력으로 움직여요. 거리–시간 그래프의 기울기가 속력이에요.|El carrito mantiene una rapidez constante durante 5 s. La pendiente de distancia frente a tiempo es la rapidez.|小车以恒定速率运动 5 秒。路程—时间图的斜率是速率。',
  kinematics:'The initial velocity is +2 m/s. Acceleration stays constant for 5 s and equals the slope of the velocity graph.|처음 속도는 +2 m/s예요. 5초 동안 가속도가 일정하고 속도–시간 그래프의 기울기와 같아요.|La velocidad inicial es +2 m/s. La aceleración es constante durante 5 s y coincide con la pendiente de la gráfica de velocidad.|初速度为 +2 m/s。加速度在 5 秒内不变，等于速度图的斜率。',
  ohm:'The resistor stays at 2 Ω. Change the voltage across it and read the current.|저항값은 2 Ω로 일정해요. 저항 양단의 전압을 바꾸고 흐르는 전류를 읽어 보세요.|La resistencia permanece en 2 Ω. Cambia la tensión en sus terminales y lee la corriente.|电阻保持 2 Ω。改变两端电压并读出电流。',
  thermo:'The system does 30 J of work on its surroundings. The slider sets the heat absorbed by the system.|계가 주변에 한 일은 30 J예요. 슬라이더는 계가 흡수한 열량을 조절해요.|El sistema realiza 30 J de trabajo sobre su entorno. El control fija el calor absorbido.|系统对外做功 30 J。滑块设定系统吸收的热量。',
  impulse:'The net force is constant for 3 s. The signed area between the line and the time axis is the impulse.|3초 동안 알짜힘이 일정해요. 그래프와 시간축 사이의 부호 있는 넓이가 충격량이에요.|La fuerza neta es constante durante 3 s. El área con signo entre la línea y el eje del tiempo es el impulso.|合力在 3 秒内不变。直线与时间轴之间的有符号面积是冲量。',
  decay:'The dots show the expected count from 32 starting nuclei. An actual sample can have a different count.|점은 처음 핵 32개에서 출발한 기대 개수를 보여 줘요. 실제로 남는 개수는 달라질 수 있어요.|Los puntos muestran el número esperado al partir de 32 núcleos. En una muestra real el número puede ser distinto.|圆点表示初始 32 个核的预期剩余数，实际样品可能不同。',
  friction:'Both blocks start at the same speed. The marked stop locations illustrate different sliding friction.|두 블록의 처음 속력은 같아요. 멈춘 위치는 미끄럼 마찰의 차이를 보여 줘요.|Los bloques empiezan con la misma rapidez. Los puntos de parada muestran la diferencia de fricción.|两个木块的初速相同。停止位置表示滑动摩擦力的差别。',
  lever:'The load exerts 12 N at a distance of 1 m from the pivot. The lever’s own weight is ignored.|짐은 받침점에서 1 m 떨어진 곳에 12 N의 힘을 가해요. 지레 자체의 무게는 무시해요.|La carga ejerce 12 N a 1 m del apoyo. Se omite el peso de la palanca.|重物在离支点1米处施加12牛的力。忽略杠杆自重。',
  trials:'These readings are simulated. Here the outer readings change by equal amounts on either side of 10 cm.|모의 측정값이에요. 양쪽 값은 10 cm를 기준으로 같은 크기만큼 달라져요.|Las lecturas son simuladas. Las de los extremos cambian por igual a ambos lados de 10 cm.|这些是模拟读数，两端读数在10厘米两侧等量变化。',
  orbit:'The radius stays at 3 m. The arrows show velocity tangent to the path and acceleration toward the center.|반지름을 3 m로 고정해요. 화살표는 접선 방향 속도와 중심을 향한 가속도를 보여 줘요.|El radio se mantiene en 3 m. Las flechas muestran la velocidad tangente y la aceleración hacia el centro.|半径固定为3米。箭头分别表示切向速度和向心加速度。',
  mirror:'The horizontal line is the mirror and the vertical line is its normal. The arrows show the incoming and outgoing directions.|수평선은 거울이고 수직선은 법선이에요. 화살표는 들어오는 방향과 나가는 방향을 보여 줘요.|La línea horizontal es el espejo y la vertical es la normal. Las flechas indican entrada y salida.|水平线表示镜面，竖线表示法线。箭头表示入射和反射方向。',
  glass:'The ray enters from air (n = 1.00) into glass (n = 1.50). The vertical line is the normal.|빛은 공기(n = 1.00)에서 유리(n = 1.50)로 들어가요. 수직선은 법선이에요.|El rayo pasa del aire (n = 1.00) al vidrio (n = 1.50). La línea vertical es la normal.|光从空气(n = 1.00)射入玻璃(n = 1.50)。竖线是法线。',
  induction:'This ideal voltmeter shows ε = −NΔΦ/Δt for five turns. The control sets the signed rate, including zero for steady flux.|이상적인 전압계는 다섯 번 감은 코일에 대해 ε = −NΔΦ/Δt를 표시해요. 조절기는 선속이 일정할 때의 0을 포함한 변화율을 설정해요.|El voltímetro ideal muestra ε = −NΔΦ/Δt para cinco espiras. El control fija la tasa con signo, incluido cero para flujo constante.|理想电压表显示五匝线圈的 ε = −NΔΦ/Δt。控件设置带符号的变化率，零表示恒定磁通量。',
  push:'Markers are relative distance units in a simplified model on one surface.|눈금은 같은 바닥을 가정한 상대 거리예요.|Las marcas son distancias relativas sobre una misma superficie.|刻度表示相同表面上简化模型的相对路程。',
  energy:'A 1 kg mass falls from 5 m with g = 10 m/s² and no energy transfer to air. GPE is gravitational potential energy and KE is kinetic energy.|1 kg 물체가 5 m에서 낙하하며 g = 10 m/s²이고 공기로의 에너지 전달은 없어요. GPE는 중력 위치 에너지, KE는 운동 에너지예요.|Una masa de 1 kg cae desde 5 m, con g = 10 m/s² y sin transferir energía al aire. GPE es energía potencial gravitatoria y KE es cinética.|1千克物体从5米下落，g = 10 m/s²，能量不传给空气。GPE表示重力势能，KE表示动能。',
  projectile:'Launch speed 14 m/s, g = 9.8 m/s², equal launch and landing heights, and no air resistance.|발사 속력 14 m/s, g = 9.8 m/s², 출발점과 도착점 높이가 같고 공기 저항은 없어요.|Rapidez inicial de 14 m/s, g = 9.8 m/s², misma altura de salida y llegada, sin resistencia del aire.|初速14 m/s，g = 9.8 m/s²，起落同高，忽略空气阻力。',
  fluid:'Static water at ρ = 1000 kg/m³ and g = 9.8 m/s².|정지한 물, ρ = 1000 kg/m³, g = 9.8 m/s²로 가정해요.|Agua estática con ρ = 1000 kg/m³ y g = 9.8 m/s².|静止的水，ρ = 1000 kg/m³，g = 9.8 m/s²。',
  wave:'A snapshot. The horizontal span and peak height stay fixed while the wavelength changes.|한 순간의 그림이에요. 너비와 진폭을 고정한 상태에서 파장이 바뀌어요.|Una instantánea. El ancho y la amplitud se conservan mientras cambia la longitud de onda.|这是一个瞬时图像。图宽与振幅固定，只改变波长。',
  frequency:'A trace over a fixed time interval. More cycles in that interval mean higher frequency.|같은 시간 간격 동안의 파형이에요. 그 사이 진동 횟수가 많을수록 진동수가 커요.|Es un registro durante el mismo intervalo. Más ciclos en ese tiempo significan más frecuencia.|这是固定时间间隔内的波形。周期越多，频率越高。',
  matter:'The diagram shows ice and liquid water as two end states.|그림은 변화 전후의 얼음과 액체 상태의 물을 보여 줘요.|El dibujo muestra hielo y agua líquida como estados finales.|图示展示冰与液态水这两种状态。',
  heat:'The left side is warmer for a positive temperature difference. Each step changes the difference by 5 °C.|온도 차가 양수일 때 왼쪽이 더 따뜻해요. 한 칸마다 온도 차가 5 °C씩 바뀌어요.|Con diferencia positiva, el lado izquierdo es el más caliente. Cada paso equivale a 5 °C.|温差为正时左边较热。每格相差 5 °C。',
  photo:'Work function 3 eV. The ideal model assumes absorption of one photon by an electron.|일함수는 3 eV이고, 전자 하나가 광자 하나를 흡수하는 이상 모형이에요.|Función de trabajo de 3 eV. El modelo ideal supone que un electrón absorbe un fotón.|逸出功为 3 eV，理想模型假设一个电子吸收一个光子。'
 };
 return localized(notes[mode]||'The diagram isolates one relationship. Compare the direction or value before and after a change.|그림은 한 가지 관계를 보여 줘요. 값을 바꾸기 전과 후의 방향 또는 크기를 비교하세요.|El dibujo aísla una relación. Compara el sentido o el valor antes y después de un cambio.|图示只展示一种关系。比较调整前后的方向或数值。');
}
function changeTab(next){
 const row=evidence[lesson[0][1]];
 if(tab===3&&next<3&&row&&row.step<3){row.help=true;saveEvidence()}
 tab=next;
 document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.tab===tab));
 panel();
 $('#panel').focus({preventScroll:true});
}
function render(){
 document.documentElement.lang=locale[language];
 document.title=localized(lesson[1])+' · Forma Academy';
 localizeStudy(localized);
 $('#language').value=language;
 $('#language').setAttribute('aria-label',localized('Language|언어|Idioma|语言'));
 $('#library-print').textContent='PDF · '+localized('Print|인쇄|Imprimir|打印');
 $('#outline').textContent=localized('Course outline|학습 목차|Temario|课程目录');
 $('#physics-levels').setAttribute('aria-label',localized('Physics courses|물리 과정|Cursos de física|物理课程'));
 renderLesson($('#physics-levels'), levels.map((name,i)=>!content.some(item=>+item[0][0]===i)?"":`<button type="button" data-lesson="${content.find(item=>+item[0][0]===i)[0][1]}"${i===band?' class="on" aria-current="true"':''}>${esc(localized(name).split(' · ')[0])}</button>`).join(''));
 sidebar();
 const article=$('#lesson-content');
 article.classList.toggle('big6',large);
 renderLesson(article, `<p class="lesson-path">${esc(localized(levels[band]))} / ${esc(headerTitle(lesson))}</p><h1>${esc(localized(lesson[1]))}</h1>
  <div class="menu6" role="group" aria-label="${tr('lessons')}">${tabs.map((name,i)=>`<button type="button" data-tab="${i}" aria-pressed="${i===tab}">${esc(localized(name))}</button>`).join('')}<button type="button" class="reader-size" id="large" aria-pressed="${large}" aria-label="${localized('Larger type|큰 글씨|Texto grande|大字')}">${large?'A−':'A+'}</button></div>
  <section class="pane6" id="panel" aria-labelledby="panel-title" tabindex="-1"></section>
  <details class="progress-note"><summary>${tr('sources')}</summary><p>${tr('scope')}</p>${sourceLinks()}</details>`);
 document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>changeTab(+b.dataset.tab));
 $('#large').onclick=event=>{large=!large;article.classList.toggle('big6',large);event.currentTarget.textContent=large?'A−':'A+';event.currentTarget.setAttribute('aria-pressed',large);keep();};
 panel();
 if(lesson[0][1]==='speed')addChallenge(article,localized,
 'Mia travels 12 m in 3 s. Leo travels 18 m in 6 s. Does traveling farther mean moving faster?|미아는 3초에 12m, 레오는 6초에 18m를 갔어요. 멀리 간 사람이 더 빠를까요?|Mía recorre 12 m en 3 s y Leo 18 m en 6 s. ¿Recorrer más distancia significa ir más rápido?|米娅3秒走了12米，里奥6秒走了18米。走得远就一定更快吗？',
 'Compare distance per second. Mia averages 4 m/s and Leo 3 m/s. How far would each go in 6 s at those rates?|1초당 거리로 맞추면 평균 속력은 미아가 4m/s, 레오가 3m/s예요. 이 속력으로 6초 동안 각자 얼마나 갈까요?|Compara metros por segundo. Mía promedia 4 m/s y Leo 3 m/s. ¿Cuánto recorrería cada uno en 6 s a ese ritmo?|比较每秒路程。米娅的平均速率为4米/秒，里奥为3米/秒。按这个速度，6秒各走多远？');
}
function sourceLinks(){
 const references={
  speed:'physics/pages/2-key-equations',
  kinematics:'university-physics-volume-1/pages/3-4-motion-with-constant-acceleration',
  projectile:'college-physics-2e/pages/3-4-projectile-motion',
  refraction:'college-physics/pages/25-3-the-law-of-refraction',
  momentum:'college-physics-2e/pages/8-2-impulse',
  ohm:'physics/pages/19-1-ohms-law',
  modern:'university-physics-volume-3/pages/10-3-radioactive-decay',
  thermo:'college-physics-ap-courses-2e/pages/15-1-the-first-law-of-thermodynamics'
 };
 const ap=lesson[0][3].split(' · ');
 const apCourses={'AP 1':'ap-physics-1','AP 2':'ap-physics-2','Mechanics':'ap-physics-c-mechanics','E&M':'ap-physics-c-electricity-and-magnetism'};
 const course=apCourses[ap[0]]||apCourses[ap[1]];
 const links=[['OpenStax','https://openstax.org/books/'+(references[lesson[0][1]]||'physics')]];
 if(course)links.push([lesson[0][2],'https://apcentral.collegeboard.org/courses/'+course]);
 else links.push(['NGSS','https://www.nextgenscience.org/search-standards']);
 return `<div class="source-links">${links.map(([name,url])=>`<a href="${url}">${esc(name)}</a>`).join('')}</div>`;
}
function buildPacket(items,kinds,useActive=false){
 function sheet(item,kind,body){
  return `<section class="sheet"><p>Forma Academy · ${esc(localized(levels[+item[0][0]]))} · ${tr(kind)}</p><p>Good Mind Society · Linkers Project</p><h1>${esc(localized(item[1]))}</h1>${body}</section>`;
 }
 const pages=items.map(item=>{
  const numericLesson=!!numeric[item[0][1]],mode=modelType(item);
  const sample=useActive&&item===lesson?problems:newSet(item,false);
  const list=!numericLesson||useActive?sample:[...sample.slice(0,4),...newSet(item,true).slice(0,2)];
  const numbering=(body)=>`<ol>${list.map(q=>`<li>${body(q)}</li>`).join('')}</ol>`;
  const workSheet=numbering(q=>questionLine(q)+(q.choices?`<p>${q.choices.map((choice,i)=>(i?'B. ':'A. ')+esc(localized(choice))).join('　 ')}</p>`:'')+'<div class="write"></div>');
  const answers=numbering(q=>`<p>${esc(result(q))}</p>`);
  const snapshot=displayModel(item,defaultSetting(item));
  const entry=reinforcement[item[0][1]];
  const paperTask=entry&&entry[1]!=='-'?entry[1]:item[3];
  const paperAnswer=entry&&entry[2]!=='-'?entry[2]:item[2];
  const guide=`<p>${esc(localized(item[2]))}</p><p>${tr('standard')} · ${esc(headerTitle(item))}</p>${snapshot}
   <h2>${tr('predict')}</h2><p>${esc(localized(paperTask))}</p><p>${esc(modelAssumption(mode))}</p>
   ${numericLesson?`<h2>${localized('Relationship|관계식|Relación|关系式')}</h2><p>${esc(numeric[item[0][1]][0])}</p>`:''}
   <h2>${tr('example')}</h2>${examples(item).slice(0,2).map(q=>`<div>${questionLine(q)}<p>${esc(result(q))}</p></div>`).join('')}${whyNote(item,true)}`;
  return {
   guides:sheet(item,'guides',guide),
   worksheets:sheet(item,'worksheets',`<p>${tr('name')} _____________________　 ${tr('date')} _____________</p>${workSheet}<h2>${tr('predict')}</h2><p>${esc(localized(paperTask))}</p><p>${tr('write')}</p><div class="write"></div><div class="write"></div>`),
   keys:sheet(item,'keys',answers+`<h2>${tr('predict')}</h2><p>${esc(localized(paperAnswer))}</p>`)
  };
 });
 renderLesson($('#print-area'), kinds.flatMap(kind=>pages.map(page=>page[kind])).join(''));
}
function openPrint(current=false){
 $('#print-dialog')?.remove();
 const dialog=document.createElement('dialog');
 dialog.id='print-dialog';dialog.setAttribute('aria-labelledby','print-title');
 renderLesson(dialog, `<h2 id="print-title">${tr('print')}</h2><p>${tr('scopePrint')}</p>
 <form><label for="print-scope">${tr('lessons')}</label> <select id="print-scope"><option value="lesson">${tr('current')}</option><option value="band" ${current?'':'selected'}>${tr('currentBand')}</option><option value="all">${tr('all')}</option></select>
 <p class="row">${['guides','worksheets','keys'].map(k=>`<label><input type="checkbox" name="kind" value="${k}" ${current&&k==='guides'?'':'checked'}> ${tr(k)}</label>`).join('')}</p><p class="note">${tr('printHint')}</p>
 <p class="row"><button type="button" id="close-print">${tr('dismiss')}</button><button type="submit" class="primary">${tr('print')}</button></p></form>`);
 document.body.append(dialog);
 dialog.querySelector('#close-print').onclick=()=>dialog.close();
 const boxes=Array.from(dialog.querySelectorAll('[name=kind]'));
 const submit=dialog.querySelector('[type=submit]');
 boxes.forEach(box=>box.onchange=()=>{submit.disabled=!boxes.some(item=>item.checked);});
 dialog.querySelector('form').onsubmit=event=>{
  event.preventDefault();
  const selected=dialog.querySelector('#print-scope').value;
  const kinds=boxes.filter(box=>box.checked).map(box=>box.value);
  if(!kinds.length)return;
  const items=selected==='all'?content:selected==='band'?content.filter(item=>+item[0][0]===band):[lesson];
  buildPacket(items,kinds,current&&selected==='lesson');
  dialog.close();
  window.print();
 };
 dialog.showModal();
}
$('#language').onchange=event=>{language=Number(event.target.value);keep();render();};
$('#library-print').onclick=()=>openPrint();
document.addEventListener('click',event=>{
 const button=event.target.closest('[data-lesson]');
 if(!button)return;
 const next=content.find(item=>item[0][1]===button.dataset.lesson);
 if(next!==lesson){pick(next);window.scrollTo(0,0);$('#lesson-content').focus({preventScroll:true});}
});
window.addEventListener('hashchange',()=>{
 const next=linkedLesson();
 if(!next&&/^#lesson-/.test(location.hash))history.replaceState(null,"","#lesson-"+lesson[0][1]);
 if(next&&next!==lesson){pick(next,false);window.scrollTo(0,0);}
});
pick(linkedLesson()||lesson,false);
if(!linkedLesson())history.replaceState(null,'','#lesson-'+lesson[0][1]);

$('#progress-export').onclick=()=>exportProgress('physics',{
  unit:allPhysics.indexOf(lesson)+1,
  completed:content.filter(item=>done.includes(item[0][1])).length,
  passed:passed.size, questions:problems.length
});
