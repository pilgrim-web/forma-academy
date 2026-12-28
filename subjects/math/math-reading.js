// Each row is a worked chain, a new prompt, and an independent check.
const mathReading = (() => {
const cases = `4x + 3 = 23 → 4x = 20 → x = 5;4x + 7 = 23;4 × 4 + 7 = 23 → x = 4
−3x < 12 → x > −4;−3x ≤ 12;x ≥ −4 → −3(−4) = 12 ✓
(0,5) → (3,11) → Δy/Δx = 6/3 = 2;(3,11) → (5,15) → y = ?;4/2 = 2 → y = 2x + 5 → 2(5) + 5 = 15
f(x) = 2x² − 1 → f(−2) = 2(4) − 1 = 7;f(2);2² = (−2)² → 7
x + y = 8, x − y = 2 → 2x = 10 → (5,3);x + y = 8, x − y = 4;(6,2) → 6 + 2 = 8, 6 − 2 = 4
x² · x³ → (xx)(xxx) → x⁵;(x²)³;x² · x² · x² = x⁶
(x + 2)(x + 3) → x² + 3x + 2x + 6 → x² + 5x + 6;(x + 2)(x − 3);x² − x − 6 → x = 0 → −6
x² − 5x + 6 = 0 → (x − 2)(x − 3) = 0 → x ∈ {2,3};x² + 5x + 6 = 0;(x + 2)(x + 3) = 0 → {−2,−3}
3/5 = x/20 → 5 × 4 = 20 → x = 12;3/5 = x/35;3 × 7 = 21 → 21/35 = 3/5
25% × 80 → 80/4 → 20;25% × 120;120/4 = 30 → 30/120 = 0.25
|−3 − 5| → |−8| → 8;|5 − (−3)|;|8| = 8
3, 7, 11, … → aₙ = 3 + 4(n − 1);a₆;3 + 4 × 5 = 23 → 3,7,11,15,19,23
32° + x = 90° → x = 58°;41° + x = 90°;49° → 41° + 49° = 90°
112° + x = 180° → x = 68°;98° + x = 180°;82° → 98° + 82° = 180°
40° + 65° + x = 180° → x = 75°;55° + 65° + x = 180°;60° → 120° + 60° = 180°
α = 35°, β = 70° → γ = 75° → 180° − γ = 105°;α = 45°, β = 70°, 180° − γ = ?;45° + 70° = 115° → γ = 65°
▭ 6 × 4 → 6 + 4 + 6 + 4 → 20;▭ 7 × 3 → P = ?;2(7 + 3) = 20
△ b = 8, h = 3 → 8 × 3 ÷ 2 → 12;△ b = 4, h = 6 → A = ?;4 × 6 ÷ 2 = 12
3² + 4² = 25 → c = √25 = 5;6² + 8² = c²;c = 10 → 36 + 64 = 100
r = 3 → d = 6 → C = 6π;r = 6 → C = ?;2π × 6 = 12π
r = 3 → A = π × 3² = 9π;r = 6 → A = ?;36π → 36π / (9π) = 4
3 × 4 × 2 → 12 + 12 → 24;3 × 4 × 5;12 × 5 = 60
△ ~ △ → 3 ↔ 9, 4 ↔ x → x = 4 × 3 = 12;3 ↔ 6, 4 ↔ x;4 × 2 = 8 → 6/3 = 8/4
[−2, 8] → (−2 + 8)/2 = 3;[−6, 8];1 → 1 − (−6) = 8 − 1 = 7
3,6,12,… → aₙ = 3 × 2ⁿ⁻¹;a₅;3 × 16 = 48 → 24 × 2 = 48
2 + 4 + 6 + 8 → (2 + 8) + (4 + 6) → 20;2 + 4 + 6 + 8 + 10;12 + 12 + 6 = 30
y = x² − 4x → x = 1 → y = −3;x = 3;9 − 12 = −3
y = x² − 6x + 11 → (x − 3)² + 2 → min (3,2);y = (x + 3)² + 2 → min ?;(−3,2) → (−3 + 3)² = 0
(x − 2)(x − 5) → x² − 7x + 10 → 2 + 5 = 7;x² + 7x + 10 = 0 → x₁ + x₂ = ?;−7 → (x + 2)(x + 5) = 0
x² − 4x + 4 = 0 → D = 16 − 16 = 0 → x = 2;x² − 4x + 5 = 0 → D = ?;−4 → (x − 2)² = −1 → x ∉ ℝ
√(x + 2) = x → x ≥ 0 → (x − 2)(x + 1) = 0 → x = 2;x = −1 ?;√1 = 1 ≠ −1
6/(x − 1) = 3 → x ≠ 1 → 6 = 3(x − 1) → x = 3;6/(x − 1) = 2;x = 4 → 6/3 = 2
50 × 1.2 → 60 → 60 × 1.2 = 72;50 × 1.2³;72 × 1.2 = 86.4
log₂ 32 → 2⁵ = 32 → 5;log₂ (1/8);−3 → 2⁻³ = 1/8
f(x) = x + 1, g(x) = x² → f(g(3)) = 9 + 1 = 10;g(f(3));(3 + 1)² = 16
y = 3x + 2 → x = (y − 2)/3 → f⁻¹(14) = 4;f⁻¹(20);6 → 3 × 6 + 2 = 20
h/10 = sin 30° → h = 10 × ½ = 5;h/16 = sin 30°;8 → 8/16 = ½
x/12 = cos 60° → x = 6;x/18 = cos 60°;9 → 9/18 = ½
h/5 = tan 45° → h = 5;h/9 = tan 45°;9 → 9/9 = 1
(2,3) · (3,−2) → 6 − 6 = 0;(2,3) · (3,2);6 + 6 = 12
(x² − 1)/(x − 1) → x + 1 (x ≠ 1) → x → 1 ⇒ 2;x = 1 → 0/0 ?;1 − 1 = 0 → x = 1 ✗
f(x) = x², [1,3] → (9 − 1)/(3 − 1) = 4;[3,5];(25 − 9)/2 = 8
y = x² → Δy/Δx = 2x + Δx → Δx → 0 ⇒ 2x;x = 4 → y′ = ?;2 × 4 = 8
∫₀² x dx → 2 × 2 ÷ 2 = 2;∫₀⁴ x dx;4 × 4 ÷ 2 = 8
{A,B} × {1,2,3} → A1 A2 A3 B1 B2 B3 → 6;{A,B,C} × {1,2,3};3 × 3 = 9
0.25 × 8 + 0.75 × 0 → 2;0.5 × 8 + 0.5 × 0;4 → (8 + 0)/2 = 4
80 × ¼ + 100 × ¾ → 20 + 75 = 95;80 × ¾ + 100 × ¼;60 + 25 = 85
{2,4,6} → μ = 4 → σ² = (4 + 0 + 4)/3 = 8/3;{3,5,7} → σ² = ?;μ = 5 → (4 + 0 + 4)/3 = 8/3
−3 + 5 → −3 + 3 + 2 = 2;−5 + 3;−2 → −2 − 3 = −5
4 − (−2) → 4 + 2 = 6;−4 − (−2);−2 → −2 + (−2) = −4
−2 × 1 = −2 → −2 × 0 = 0 → −2 × (−1) = 2;−2 × (−2);2 + 2 = 4
3 + 4 × 2 → 3 + 8 = 11;(3 + 4) × 2;7 × 2 = 14
4 + 4 + 4 → 3 × 4 = 12;4 × 4;12 + 4 = 16
1/5 + 2/5 → ■■■□□ → 3/5;3/5 + 1/5;■■■■□ = 4/5
1/2 + 1/3 → 3/6 + 2/6 = 5/6;1/2 − 1/3;3/6 − 2/6 = 1/6
0.47 → 4/10 + 7/100;0.74;7/10 + 4/100
x + x + 3 → 2x + 3 → x = 4 ⇒ 11;x = 5;5 + 5 + 3 = 13
y + 3 = 12 → y = 12 − 3 = 9;y + 5 = 11;6 → 6 + 5 = 11
▭ 4 × 3 → 4 + 4 + 4 = 12;▭ 4 × 6;2 × 12 = 24
(2 + 4 + 9)/3 → 15/3 = 5;(2 + 4 + 9 + 5)/4;20/4 = 5
90 km / 3 h → 30 km/h;120 km / 3 h;40 km/h → 40 × 3 = 120
2:3 → 4:6 → 6:9;8:12 = 2:3 ?;8 ÷ 4 : 12 ÷ 4 = 2:3
80 + 25% × 80 → 80 + 20 = 100;100 − 25% × 100;100 − 25 = 75 ≠ 80
60 − 20% × 60 → 60 − 12 = 48;60 − 30% × 60;60 × 0.7 = 42
4(10 + 2) → 40 + 8 = 48;4(10 − 2);40 − 8 = 32
3x + 2 + 4x → (3 + 4)x + 2 = 7x + 2;3x + 2 + 4;3x + 6
2x + 6 = 14 → 2x = 8 → x = 4;2x − 6 = 14;x = 10 → 20 − 6 = 14
x + 2 < 5 → x < 3 → 3 ○;x + 2 ≤ 5;x ≤ 3 → 3 ●
y = 4x → (0,0), (2,8) → 8/2 = 4;x = 5;20 → 20/5 = 4
y = 2x + 3 → (0,3) → (1,5) → (2,7);(3,9) ∈ y = 2x + 3 ?;2 × 3 + 3 = 9 ✓
72° + β = 180°, β + γ = 180° → γ = 72°;β = 100° → γ = ?;80° → 100° + 80° = 180°
▱ b = 7, h = 4 → 7 × 4 = 28;▱ b = 7, h = 2;7 × 2 = 14
√49 → 7 × 7 = 49 → 7;x² = 49;x = ±7 → (−7)² = 49
√3 × √12 → √36 = 6;√2 × √18;√36 = 6
3.2 × 10² → 3.2 × 100 = 320;3.2 × 10⁻²;3.2/100 = 0.032
(3 + 2)² → 9 + 12 + 4 = 25;(3 − 2)²;9 − 12 + 4 = 1
11² − 9² → (11 − 9)(11 + 9) = 40;21² − 19²;2 × 40 = 80
6x + 9 → 3(2x + 3);6x + 12;6(x + 2) → 6x + 12
(x − 4)(x + 1) = 0 → x = 4, −1;(x − 4)(x − 1) = 0;x = 4, 1
y = (x − 2)² → x = 1,3 ⇒ y = 1;x = 0,4;(−2)² = 2² = 4
(1,2) → (4,6) → √(3² + 4²) = 5;(4,6) → (1,2);√((−3)² + (−4)²) = 5
2:3 → 2²:3² = 4:9;3:5;3²:5² = 9:25
●●○○○ → P(●) = 2/5;P(○);3/5 → 2/5 + 3/5 = 1
{3,5,9} → 9 − 3 = 6;{3,5,9,15};15 − 3 = 12
● ● ● → 1, 2, 3;● ● ● ●;1, 2, 3, 4
●● + ● → 3;●●● + ●;●●●● = 4
●●● − ● → ●●;●● − ●;● = 1
●●● > ●● → 3 > 2;●● □ ●●●●;2 < 4
●● + ●●● → ●●●●●;●●● + ●●;3 + 2 = 5
●●●●● − ●● → ●●●;5 − 3;●● = 2
■■■■■ ■■■□□ → 8 + 2 = 10;7 + □ = 10;■■■■■ ■■□□□ → 3
3 + □ = 8 → 8 − 3 = 5;□ + 4 = 8;4 + 4 = 8
10 + 10 + 3 → 20 + 3 = 23;10 + 10 + 10 + 2;30 + 2 = 32
●● ●● ●● → 2, 4, 6;●● ●● ●● ●●;6 + 2 = 8
3 + 3 → ●●● ●●● = 6;4 + 4;●●●● ●●●● = 8
■■■■■ − ■■■ → 5 − 3 = 2;7 cm − 4 cm;3 cm → 4 + 3 = 7
10 × 10 → 100 → 100 + 20 + 1 = 121;200 + 30 + 4;234
28 + 15 → 28 + 2 + 13 = 43;38 + 15;40 + 13 = 53
42 − 15 → 42 − 2 − 13 = 27;52 − 15;37 → 37 + 15 = 52
5 → 10 → 15 → 20;20 → □ → 30;20 + 5 = 25
●●● ●●● → 2 × 3 = 6;●●● ●●● ●●●;3 × 3 = 9
●● ●● ● → 5 = 2 + 2 + 1;6;●● ●● ●● → 3 × 2
8 ÷ 2 → ●●●● / ●●●● → 4;10 ÷ 2;5 + 5 = 10
25¢ + 10¢ + 5¢ → 40¢;25¢ + 25¢ + 10¢;50¢ + 10¢ = 60¢
1 h 20 min → 60 + 20 = 80 min;2 h 5 min;120 + 5 = 125 min
1 m 35 cm → 100 + 35 = 135 cm;2 m 5 cm;200 + 5 = 205 cm
A ■■■■ B ■■ → 4 − 2 = 2;A ■■■■■ B ■■ → A − B;5 − 2 = 3
△ → 3 → □ → 4;⬠;5
4 × 3 → 3 + 3 + 3 + 3 = 12;5 × 3;12 + 3 = 15
12 ÷ 3 → 4 + 4 + 4 = 12;12 ÷ 4;3 → 4 × 3 = 12
6 × □ = 42 → 42 ÷ 6 = 7;6 × □ = 48;8 → 6 × 8 = 48
248 + 175 → 248 + 52 + 123 = 423;249 + 175;423 + 1 = 424
502 − 198 → 502 − 200 + 2 = 304;502 − 199;303 → 199 + 303 = 502
■□□□ → 1/4;■□□□□;1/5
■■■□□ → 3/5;■■■■□□;4/6 = 2/3
▭ 5 × 3 → 5 + 3 + 5 + 3 = 16;▭ 6 × 2 → P;6 + 2 + 6 + 2 = 16
▭ 5 × 3 → 5 + 5 + 5 = 15;▭ 6 × 2 → A;6 + 6 = 12
8:45 → 9:00 → 9:20 → 15 + 20 = 35 min;8:45 → 9:30;15 + 30 = 45 min
1 kg 250 g → 1000 + 250 = 1250 g;2 kg 50 g;2000 + 50 = 2050 g
3 × 5 − 4 → 15 − 4 = 11;4 × 5 − 4;20 − 4 = 16
43 281 → 40 000 + 3 000 + 200 + 80 + 1;34 281 → 4 × ?;4 × 1000 = 4000
42 → 40, 48 → 50;45 → ?;45 → 50
7 × 12 → 7 × 10 + 7 × 2 = 84;7 × 13;84 + 7 = 91
17 = 5 × 3 + 2 → 2 < 5;18 ÷ 5;18 = 5 × 3 + 3
■□ → ■■□□ → 1/2 = 2/4;3/6 = 1/2 ?;3 ÷ 3 = 1, 6 ÷ 3 = 2 ✓
2/7 + 3/7 → 5/7;2/7 + 4/7;6/7
5/8 − 2/8 → 3/8;5/8 − 3/8;2/8 = 1/4
0.3 → ■■■□□□□□□□ → 3/10;0.7;7/10
↑ ↻ 90° ⇒ ➡ ↻ 90° ⇒ ↓;↑ ↻ 270°;3 × 90° ⇒ ←
125° + 55° = 180°;115° + □ = 180°;180° − 115° = 65°
−3 ↔ 0 ↔ 3 → 3 + 3 = 6;−5 ↔ 0 ↔ 5;5 + 5 = 10
4,7,10 → 10 + 3 = 13;13,16,□;16 + 3 = 19
12 = 1 × 12 = 2 × 6 = 3 × 4;18 = ?;1 × 18 = 2 × 9 = 3 × 6
4,8,12 → 4 × 4 = 16;4 × 6;16 + 4 + 4 = 24
12 = 2² × 3, 18 = 2 × 3² → 2 × 3 = 6;16,24 → GCD;16 = 2⁴, 24 = 2³ × 3 → 8
4,8,12,… / 6,12,… → 12;6,9 → LCM;6,12,18 / 9,18 → 18
8/12 → (8 ÷ 4)/(12 ÷ 4) = 2/3;12/18;(12 ÷ 6)/(18 ÷ 6) = 2/3
1/3 + 1/4 → 4/12 + 3/12 = 7/12;1/3 + 1/6;2/6 + 1/6 = 3/6 = 1/2
¾ × 20 → 20 ÷ 4 × 3 = 15;¾ × 24;24 ÷ 4 × 3 = 18
0.4 + 0.08 → 0.40 + 0.08 = 0.48;0.04 + 0.8;0.04 + 0.80 = 0.84
0.2 × 0.3 → 2/10 × 3/10 = 0.06;0.2 × 3;6/10 = 0.6
△ b = 6, h = 4 → 6 × 4 ÷ 2 = 12;△ b = 3, h = 4;3 × 4 ÷ 2 = 6
2 × 3 × 4 → 6 × 4 = 24;2 × 3 × 8;6 × 8 = 48
(2,3) → x = 2, y = 3;(3,2);x = 3, y = 2
2:5 → 4:10 → 6:15;8:□;8:20 → 8/20 = 2/5
$12 ÷ 3 → $4;$20 ÷ 5;$4 → 5 × $4 = $20
15% × 60 → 10% × 60 + 5% × 60 = 9;15% × 80;8 + 4 = 12
$50 × (1 − 0.2) → $40;$50 × (1 − 0.3);$50 × 0.7 = $35
½ ÷ ¼ → 2;¾ ÷ ¼;3 → 3 × ¼ = ¾
1.2 ÷ 0.3 → 12 ÷ 3 = 4;1.2 ÷ 0.03;120 ÷ 3 = 40
−4 °C → 0 °C → 3 °C ⇒ +7 °C;−4 °C → 5 °C;4 + 5 = 9 °C
3x + 2 = 17 → 3x = 15 → x = 5;3x + 2 = 20;6 → 3 × 6 + 2 = 20
d = 8 → C = 8π;d = 12;C = 12π
d = 8 → r = 4 → A = 16π;d = 12;r = 6 → A = 36π
μ = 6, n = 4 → 6 × 4 = 24;μ = 6, n = 7;6 × 7 = 42
●○○○ → P(●) = 1/4;●●○○ → P(●);2/4 = 1/2`.split('\n').map(line=>line.split(';'));
const reasons=[
[[84,85,86,87,88,89,90,93,94,95,100,101,102,106,108,109],'Cover the numbers. Touch each dot or block once. Move counted pieces to one side so none are counted twice. With groups, count one group first and then count the groups.|숫자를 가리고 점이나 블록을 하나씩 짚어요. 센 것은 한쪽으로 옮기면 두 번 세지 않아요. 묶음은 한 묶음에 몇 개인지 먼저 보고 묶음 수를 세어 보세요.|Tapa los números. Toca cada punto o bloque una vez y sepáralo para no repetirlo. Cuenta primero las piezas de un grupo y luego los grupos.|遮住数字。每个点或方块只点一次，数过的移到一边。分组时先数每组有几个，再数组数。'],
[[97,98,111,112],'Look for a friendly number nearby. If you add two to simplify a sum, take two back at the end.|계산하기 쉬운 가까운 수를 찾아보세요. 더하기에서 2를 더 보탰다면 마지막에 2를 빼요.|Busca un número cómodo. Si añades dos para facilitar una suma, quita dos al final.|找一个方便计算的近似数。加法中多加了2，最后要减2。'],
[[16,17,21,58,71,115,116,141,142],'Trace one edge with a finger. A length uses one direction, a surface needs rows and columns, and a solid adds layers. Decide whether your unit is cm, cm² or cm³.|손가락으로 한 변을 따라가 보세요. 길이는 한 방향으로, 넓이는 가로와 세로로 셉니다. 부피는 층수도 세야 해요. 단위가 cm, cm², cm³ 중 무엇일지 골라요.|Recorre un lado con el dedo. La longitud sigue una dirección, la superficie tiene filas y columnas, y el volumen añade capas. Elige cm, cm² o cm³.|用手指沿一条边移动。长度看一个方向，面积要数行和列，体积还要数层。选择厘米、平方厘米或立方厘米。'],
[[9,62,63,146,147],'Name the amount that represents 100% before calculating. A discount is part of the old price. Subtract that part if the question asks what you pay.|계산하기 전에 어느 양이 100%인지 찾으세요. 할인액은 원래 가격의 일부입니다. 내야 할 돈을 물으면 원래 가격에서 그만큼 빼요.|Identifica primero el 100 %. El descuento es parte del precio original. Resta esa parte si buscas el precio final.|先找出代表100%的量。优惠金额是原价的一部分，求实付金额时要从原价中减去它。'],
[[104,105,117,118],'Write the unit beside each number. Before adding or comparing, convert to the same unit. An hour has 60 minutes, while a meter has 100 centimeters.|수 옆에 단위를 쓰세요. 더하거나 비교하기 전에 같은 단위로 맞춰요. 1시간은 60분이고 1미터는 100센티미터입니다.|Anota la unidad de cada número. Convierte a la misma unidad antes de sumar o comparar. Una hora tiene 60 minutos y un metro, 100 centímetros.|在每个数旁写单位。相加或比较前先统一单位。一小时有60分钟，一米有100厘米。'],
[[55,127,139,140],'Write a leading zero before a decimal point. Read digits after the point as tenths, hundredths and thousandths. Ten hundredths fill one tenth.|소수점 아래 첫째 자리는 10분의 1, 둘째 자리는 100분의 1을 뜻해요. 100분의 1 열 개를 모으면 10분의 1이 됩니다.|Lee las cifras decimales como décimas, centésimas y milésimas. Diez centésimas forman una décima.|小数点后依次是十分位、百分位和千分位。十个百分之一合成一个十分之一。'],
[[0,4,57,66,91,110,151],'An equation records a balance. Undo one operation on both sides, then put your answer back into the original equation. The two values should match.|등식은 양쪽의 값이 같다는 약속입니다. 양쪽에서 같은 연산을 한 번씩 되돌려 보세요. 구한 수를 처음 식에 넣었을 때 양쪽이 같아야 합니다.|Una igualdad expresa equilibrio. Deshaz una operación en ambos lados y sustituye el resultado en la igualdad inicial. Los valores deben coincidir.|等式表示两边相等。两边同时做逆运算，再把结果代回原式，两边的值应相同。'],
[[1,67],'Test the boundary first. A strict inequality excludes equality. Try a number on either side to find which direction works.|먼저 경계값을 넣어 보세요. 등호가 없는 부등식에서는 경계값을 제외합니다. 경계 양쪽에서 수를 하나씩 골라 어느 쪽이 맞는지 확인하세요.|Prueba el límite. Una desigualdad estricta excluye la igualdad. Prueba un valor a cada lado para saber qué dirección sirve.|先代入边界值。严格不等式不包含等号。再从两边各选一个数检验方向。'],
[[2,69],'A ride costs a starting fee plus a price per mile. At zero miles you still pay the fee. Subtract two fares to cancel that fee, then divide by the extra miles to find the slope in dollars per mile.|택시 요금은 기본요금과 거리 요금의 합입니다. 0마일일 때도 기본요금은 남습니다. 두 요금의 차를 구하면 기본요금이 사라지므로 이를 거리 차로 나누면 1마일당 요금인 기울기를 얻습니다.|La tarifa incluye un cargo fijo y un precio por milla. A cero millas queda el cargo fijo. Resta dos tarifas para eliminarlo y divide por las millas adicionales. La pendiente se mide en dólares por milla.|车费包括起步费和每英里的费用。零英里时仍有起步费。两次车费相减可消去起步费，再除以里程差，斜率就是每英里的费用。'],
[[19,20,81,152,153],'Trace the edge with string, then cover the inside with tiles. A scale factor of two doubles the string length. Each tile becomes two rows of two tiles, so the area quadruples.|실로 테두리를 따라간 뒤 안쪽을 타일로 채운다고 생각하세요. 길이를 두 배로 키우면 실은 두 배 필요합니다. 타일 한 칸은 가로 두 칸, 세로 두 칸이 되므로 넓이는 네 배입니다.|Recorre el borde con hilo y cubre el interior con baldosas. Al duplicar la escala, el hilo mide el doble. Cada baldosa pasa a dos filas de dos, así que el área se cuadruplica.|用线围住边，再用方砖铺满内部。长度加倍，线长加倍。每块砖变为两行两列共四块，所以面积变为四倍。'],
[[53,54,113,114,124,125,126,136,137],'The bottom number names the size of each piece. Count only pieces of the same size together. Splitting every piece equally changes the count but keeps the amount.|분모는 한 조각의 크기를 알려 줍니다. 크기가 같은 조각끼리 세어야 해요. 각 조각을 똑같이 더 잘게 나누면 조각 수는 달라져도 전체 양은 그대로예요.|El denominador indica el tamaño de cada parte. Cuenta juntas partes iguales. Dividir cada parte por igual cambia la cantidad de piezas, pero conserva el total.|分母表示每一份的大小。只有大小相同的份才能一起数。把每份等分，份数变了，总量不变。'],
[[30,31,40],'Check where the original expression is defined before simplifying. A zero denominator has no value. A real square root requires a nonnegative input and gives a nonnegative result.|식을 바꾸기 전에 원래 식에서 허용되는 값을 찾으세요. 분모는 0일 수 없습니다. 실수 범위에서 제곱근 기호 안의 값과 그 계산 결과는 모두 0 이상입니다.|Revisa el dominio antes de simplificar. El denominador no puede ser cero. La raíz cuadrada real requiere una entrada no negativa y da un resultado no negativo.|先检查原式的定义域。分母不能为零。实数范围内，平方根号内的数和算术平方根都不能为负。']
];
return (id,t,tip)=>{
  const [chain,task,key]=cases[id];
  const why=reasons.find(([ids])=>ids.includes(id));
  const box=readingBox(t,t('Follow the reasoning|한 단계씩 따라가기|Sigue el razonamiento|跟着步骤推理'),
    why?t(why[1]):t(tip).replace(/<br\s*\/?>/gi,' '),chain.split(' → '),
    t('Now try|조건을 바꿔 풀기|Ahora intenta|换个条件试试')+' · '+task,key);
  if(id===57)addChallenge(box,t,
    'Extension · Can you move 5 places left from 2 on a number line? Solve y + 5 = 2.|심화 · 수직선에서 2부터 왼쪽으로 5칸 갈 수 있나요? y + 5 = 2를 풀어 보세요.|Ampliación · ¿Puedes mover 5 lugares a la izquierda desde 2? Resuelve y + 5 = 2.|拓展 · 在数轴上从2向左移动5格。解 y + 5 = 2。',
    'Two steps reach zero. Three more reach −3. Check −3 + 5 = 2. If crossing zero is new, revisit integer subtraction first.|두 칸을 가면 0입니다. 세 칸 더 가면 −3입니다. −3 + 5 = 2로 확인하세요. 0을 지나는 계산이 낯설면 정수의 뺄셈부터 복습하세요.|Dos pasos llegan a cero. Tres más llegan a −3. Comprueba −3 + 5 = 2. Si hace falta, repasa la resta de enteros.|两步到零，再走三步到−3。检验 −3 + 5 = 2。若不熟悉跨零计算，先复习整数减法。');
  if(id===2||id===69){
    const b=id===2?5:3;
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 280 168');
    svg.setAttribute('role','img');
    svg.setAttribute('aria-label','(0, '+b+'), (3, '+(6+b)+')');
    const y=145-8*b;
    renderLesson(svg,'<path d="M30 8V145H260" fill="none" stroke="#355254"/><path d="M30 '+y+'h120v-48" fill="none" stroke="#824bb1" stroke-dasharray="4 3"/><path d="M30 '+y+'l200 -80" stroke="#126658" stroke-width="3"/><g fill="#153e40" font-size="13"><text x="10" y="16">$</text><text x="227" y="161">mi</text><text x="10" y="'+(y+4)+'">'+b+'</text><text x="76" y="'+(y+16)+'">+3 mi</text><text x="156" y="'+(y-12)+'">+$6</text><text x="110" y="'+(y-56)+'">(3, '+(b+6)+')</text></g>');
    box.querySelector('ol').before(svg);
    if(id===69){
      const question=document.createElement('strong');
      question.textContent=t('Read the graph before opening the work. What do you pay at zero miles? What does each extra mile cost?|풀이를 열기 전에 그래프를 읽으세요. 0마일에서 얼마를 내나요? 1마일 더 가면 얼마를 더 내나요?|Lee la gráfica antes de ver la solución. ¿Cuánto cuesta a cero millas y cuánto por cada milla adicional?|先读图。零英里时付多少？每多一英里加多少钱？');
      const details=box.querySelector('details');
      details.querySelector('summary').after(box.querySelector('ol'));
      box.querySelector('strong').remove();
      details.before(question);
      details.querySelector('p').textContent='$3 · $6 ÷ 3 mi = $2/mi · y = 2x + 3';
    }
  }
  return box;
};
})();
