// Korean, Spanish and Simplified Chinese classroom editions.
const economyTranslations = [
  {
    title: '희소성과 생존|Escasez y supervivencia|稀缺与生存',
    case: '메소포타미아의 곡물 장부|Registros de grano de Mesopotamia|美索不达米亚的谷物账册',
    question: '흉년에는 곡물을 누구에게 우선 배분해야 할까요?|¿Quién debería recibir el grano si la cosecha no alcanza?|歉收时，应优先把谷物分给谁？',
    reading: '기원전 약 3100~2900년 메소포타미아 점토판에는 보리와 에머밀을 나타내는 것으로 보이는 기호가 남아 있습니다. 메트로폴리탄 미술관은 곡물의 반입과 배분을 기록했을 가능성이 높다고 해석합니다. 초기 기록에는 동사가 없어 그 뜻을 단정하기 어렵고, 장부만으로 어느 가구에 식량이 충분했는지 알 수 없습니다.|Las marcas de una tablilla mesopotámica se interpretan como registros de entregas y reparto de cebada y trigo emmer. Las cantidades no revelan quién comió lo suficiente. Si se decide consumir, sembrar o almacenar grano, el costo de oportunidad es el valor de la mejor alternativa sacrificada.|美索不达米亚泥板上的记号被解释为大麦和二粒小麦的交付及分配记录。账上有数量，仍无法判断谁吃得够。谷物可以用来食用、播种或储备；一种选择的机会成本是所放弃的最佳替代用途的价值。',
    lab: '곡물 120자루 가운데 식량에 65자루, 종자에 25자루, 비축에 30자루를 배정합니다. 누수로 15자루를 잃었습니다. 식량과 종자 배정량을 유지하면 비축량은 얼마인가요? 식량에서 한 자루를 비축으로 옮기는 것이 유일한 대안이라면, 식량 배정량을 유지할 때 어떤 편익을 포기하나요?|Se reparten 120 sacos: 65 para alimento, 25 para semilla y 30 de reserva. Una filtración destruye 15. Si no cambia el reparto de alimento y semilla, ¿qué reserva queda? Indica un costo de oportunidad.|120 袋谷物分为口粮 65 袋、种子 25 袋和储备 30 袋。漏水损失 15 袋。口粮和种子不变时，储备还剩多少？说明一个机会成本。',
    solution: '비축량은 15자루입니다(120 − 15 − 65 − 25). 식량 배정량을 유지하면 곡물 한 자루를 더 비축해 미래의 식량 부족 위험을 줄일 기회를 포기합니다.|Quedan 15 sacos de reserva. Mantener el alimento y la semilla actuales sacrifica 15 sacos de protección frente a una escasez posterior.|储备剩 15 袋。保持现有口粮和种子，要放弃 15 袋用于应对未来短缺的谷物。',
    quiz: '곡물 한 자루를 더 비축할 때 기회비용은 무엇인가요?|¿Cuál es el costo de guardar otro saco?|再储备一袋粮食的机会成本是什么？',
    choices: ['이미 비축한 자루의 수|El número de sacos ya almacenados|已经储备的袋数','가능한 모든 용도의 합|La suma de todos los usos posibles|所有可能用途的总和','포기한 최선의 대안의 가치|El valor de la mejor alternativa sacrificada|放弃的最佳替代用途的价值'],
    write: '점토판만으로 곡물이 공평하게 배분됐다고 판단할 수 있나요? 기록의 한 가지 세부 사항과 추가로 찾을 자료를 적으세요.|¿Basta la tablilla para juzgar si el reparto fue justo? Cita un detalle y señala qué otro registro buscarías.|仅凭泥板能否判断分配是否公平？引述一个细节，再说明还需要查找哪种记录。',
    data: ['미국의 곡물용 옥수수 단수|Rendimiento del maíz para grano en EE. UU.|美国籽粒玉米单产','수확 면적 1에이커당 부셸|Bushels por acre cosechado|每收获英亩的蒲式耳数','2023년에서 2024년 사이의 수확 면적, 단위면적당 수확량(단수), 총생산량 변화율을 각각 계산하세요. 수확 면적과 단수 열을 근거로, 단수가 올랐는데도 총생산량이 줄어든 이유를 설명하세요.|Entre 2023 y 2024 el rendimiento pasó de 177,3 a 179,3 y la producción de 15.341 a 14.867 millones de bushels. Calcula ambos cambios y explica sus sentidos opuestos.|2023 至 2024 年，单产由 177.3 升至 179.3，总产量由 153.41 亿降至 148.67 亿蒲式耳。计算两个变化率并解释其方向为何不同。','각 변화량을 2023년 값으로 나누고 100을 곱합니다. 수확 면적은 −4.2%, 단수는 +1.1%, 총생산량은 −3.1%입니다. 예를 들어 수확 면적은 (82,896 − 86,506) ÷ 86,506 × 100 ≈ −4.2%입니다. 총생산량 ≈ 단수 × 수확 면적입니다. 수확 면적 감소의 영향이 단수 증가의 영향보다 컸습니다.|Rendimiento ≈ +1,1 % y producción ≈ −3,1 %. Cayó la superficie cosechada. La comparación moderna no estima las cosechas antiguas.|单产约 +1.1%，总产量约 −3.1%。收获面积减少抵消了单产上升。这组现代数据不能用来估计古代产量。'],
    korean: {
      sourceWorkshop: {
        intro: '출처 [1]의 메트로폴리탄 미술관 소장품 기록을 열고, 점토판 사진과 설명을 살펴보세요. 각 질문에 한 문장씩 답하세요.',
        prompts: [
          '관찰: 점토판 표면에서 직접 볼 수 있는 특징을 하나 적으세요.',
          '해석: 미술관은 무엇을 기록했을 가능성이 높다고 보나요? 왜 단정할 수 없나요?',
          '추가 증거: 어느 가구가 곡물을 충분히 받았는지 판단하려면 어떤 기록이 필요할까요? 그 기록에 어떤 정보가 있어야 하는지 설명하세요.'
        ],
        answer: '사진에는 기호와 둥글게 눌린 자국이 보입니다. 미술관은 곡물의 반입과 배분을 기록했을 가능성이 높다고 보지만, 초기 기록에는 동사가 없어 단정하기 어렵습니다. 가구별 배분 명부에 받은 양과 함께 가구원 수나 필요한 양을 판단할 정보가 있다면 충분했는지 살펴볼 수 있습니다.'
      },
      dataContext: '미국 농무부가 집계한 현대 미국의 곡물용 옥수수 자료입니다. 재배한 면적과 실제 수확한 면적은 다를 수 있습니다. 이 자료로 고대 농경지의 수확량을 추정할 수는 없습니다.',
      economics: '희소성이란 자원이 여러 용도의 필요를 모두 충족하기에 부족한 상태입니다. 기회비용은 선택 때문에 포기한 최선의 대안의 가치입니다. 한계비용은 한 단위를 더 선택할 때 추가로 드는 비용입니다. 전체 곡물과 종자 배정량이 일정하다면 곡물 한 자루를 더 비축할 때의 한계비용은 가구가 당장 먹을 수 있었던 곡물 한 자루의 가치입니다. 한계분석에서는 이 비용과 미래의 식량 부족 위험을 줄이는 편익을 비교합니다.',
      goals: [
        '희소성, 기회비용, 한계비용을 정의할 수 있다.',
        '행정 기록에 남은 정보와 가구의 관점에서 알 수 있는 정보를 구별할 수 있다.'
      ],
      marginalCheck: {
        prompt: '누수 이후 비축량을 15자루에서 16자루로 늘리려 합니다. 종자 배정량과 남은 곡물의 총량을 그대로 두면, 비축량을 한 자루 늘리는 데 드는 한계비용은 무엇인가요?',
        answer: '가구가 받는 식량이 65자루에서 64자루로 줄어듭니다. 한계비용은 가구가 지금 포기하는 식량 한 자루의 가치입니다.'
      },
      activity: '종이 토큰 40개를 곡물로 보고 식량에 20개, 종자에 10개, 비축에 10개를 배정합니다. 토큰 6개를 뺍니다. 한 모둠은 남은 34개를 자유롭게 배분합니다. 다른 모둠은 식량에 정확히 20개, 종자에 10개를 배정하고 나머지를 비축합니다. 두 배분 결과를 비교하고 어떤 용도에서 손실을 부담했는지 설명하세요.',
      activityKey: '식량과 종자 배정량을 고정하면 비축량은 4개입니다(40 − 6 − 20 − 10). 자유롭게 배분한 모둠은 예를 들어 식량 18개, 종자 10개, 비축 6개로 나눌 수 있습니다. 처음 계획과 비교하면 식량은 2개, 비축은 4개 줄어듭니다.'
    }
  },
  {
    title: '화폐, 신용과 신뢰|Dinero, crédito y confianza|货币、信用与信任',
    case: '고대 장부와 중국의 지폐|Registros antiguos y papel moneda en China|古代账册与中国纸币',
    question: '어떤 조건에서 사람들은 지급 약속을 받아들일까요?|¿Qué hace aceptable una promesa de pago?|什么使付款承诺能够被接受？',
    reading: '장부에는 당장 갚지 않은 채무를 적을 수 있고, 지폐는 타인에게 넘겨 교환하는 데 쓰일 수 있습니다. 송대의 지폐 증거와 후대 원나라의 기록은 시기가 다릅니다. 화폐는 교환 수단, 계산 단위, 가치 저장 수단이며 이 기능들이 언제나 똑같이 유지되지는 않습니다.|Un registro puede anotar una deuda pendiente y un billete puede pasar de mano en mano. La evidencia de los Song y los relatos posteriores de los Yuan corresponden a épocas distintas. El dinero sirve como medio de intercambio, unidad de cuenta y depósito de valor, funciones que pueden evolucionar de forma diferente.|账册可记录尚未偿还的债务，纸币可转手用于交换。宋代纸币的证据和后来的元代记述属于不同年代。货币是交换媒介、计价单位和价值储藏手段，这三种功能并非总是同步变化。',
    lab: '상인이 12단위의 빚 중 7을 지폐로 갚고 나머지는 신용으로 기록합니다. 지폐의 구매력이 평소의 80%라면 남은 빚과 받은 지폐의 구매력은 각각 얼마인가요?|Un comerciante debe 12 y paga 7 en billetes. Si esos billetes compran el 80 % de lo habitual, ¿cuánto queda por pagar y cuánto poder de compra recibió el acreedor?|商人欠 12 单位，用纸币支付 7 单位，余款记账。纸币的购买力只有通常水平的 80%。剩余债务和已收纸币的购买力分别是多少？',
    solution: '빚은 5단위입니다. 지폐의 구매력은 7 × 0.8 = 5.6단위입니다.|Quedan 5 unidades de deuda. Los billetes compran 7 × 0,8 = 5,6 unidades.|剩余债务是 5 单位。纸币购买力为 7 × 0.8 = 5.6 单位。',
    quiz: '판매자가 가격을 화폐 단위로 표시할 때 쓰는 기능은 무엇인가요?|¿Qué función se usa al expresar el precio en unidades monetarias?|商家用货币单位标价，体现了什么功能？',
    choices: ['가치 저장 수단|Depósito de valor|价值储藏','교환 수단|Medio de intercambio|交换媒介','계산 단위|Unidad de cuenta|计价单位'],
    write: '개인 장부의 채무와 지폐가 각각 어떤 종류의 신뢰에 의존하는지 비교하세요.|Compara qué tipo de confianza sostiene un apunte privado y un billete.|比较私人账册中的债务和纸币分别依赖哪种信任。',
    data: ['미국 유통 지폐의 권종별 액면 총액|Valor en circulación por denominación en EE. UU.|美国流通纸币按面额统计的总额','십억 미국 달러, 2024년 12월 31일|Miles de millones de dólares, 31 de diciembre de 2024|十亿美元，2024 年 12 月 31 日','전체 2,322.9 중 100달러권의 비중은 얼마인가요? 사용하는 횟수도 이 표에서 알 수 있나요?|Del total de 2.322,9, ¿qué porcentaje corresponde a billetes de 100 dólares? ¿Se puede saber cuántas veces se usan?|总额为 2,322.9，100 美元纸币占多少？这张表能告诉你它的使用频率吗？','1,915.5 ÷ 2,322.9 ≈ 82.5%. 한 시점의 잔액은 거래 빈도를 보여 주지 않습니다.|1.915,5 ÷ 2.322,9 ≈ 82,5 %. Un saldo en una fecha no mide la frecuencia de transacciones.|1,915.5 ÷ 2,322.9 ≈ 82.5%。某一时点的存量不能说明交易频率。'],
    rows: ['1달러권|Billetes de $1|1 美元纸币','20달러권|Billetes de $20|20 美元纸币','100달러권|Billetes de $100|100 美元纸币']
  },
  {
    title: '시장, 가격과 무역|Mercados, precios y comercio|市场、价格与贸易',
    case: '킬와와 인도양 무역|Kilwa y el comercio del Índico|基尔瓦与印度洋贸易',
    question: '시장에 물건을 가져가는 비용이 오르면 무엇이 달라질까요?|¿Qué cambia cuando se encarece el acceso a un mercado?|进入市场的成本上升会带来什么变化？',
    reading: '킬와는 인도양 교역망에 연결된 항구였습니다. 수입 유물은 교류의 증거가 되지만 당시 균형가격을 알려 주지는 않습니다. 운송비 상승은 같은 가격에서 공급할 수 있는 양을 줄입니다. 비교우위는 생산량 자체가 아니라 포기해야 하는 다른 상품의 양으로 판단합니다.|Kilwa fue un puerto del comercio del Índico. Los objetos importados evidencian intercambios; no revelan un precio de equilibrio. Un flete más caro reduce la cantidad ofrecida a un mismo precio. La ventaja comparativa depende de lo que se sacrifica al producir, no de la producción absoluta.|基尔瓦是印度洋贸易网络中的港口。进口文物可以证明交流，却不能确定当时的均衡价格。运费上涨会减少同一价格下的供给量。比较优势取决于生产时放弃的其他商品，而不取决于产量的绝对大小。',
    lab: '가격 2·4·6에서 수요량은 10·8·6, 원래 공급량은 4·8·10, 운임 상승 뒤 공급량은 2·4·6입니다. 두 균형을 찾으세요. 하루에 A는 곡물 8 또는 천 4, B는 곡물 6 또는 천 6을 만듭니다. 천의 비교우위는 누구에게 있나요?|A precios 2, 4 y 6, la demanda es 10, 8 y 6; la oferta pasa de 4, 8 y 10 a 2, 4 y 6. Halla ambos equilibrios. Al día A produce 8 de grano o 4 de tela y B produce 6 de grano o 6 de tela. ¿Quién tiene ventaja comparativa en tela?|价格为 2、4、6 时，需求量为 10、8、6；供给量原为 4、8、10，运费上涨后变为 2、4、6。求两个均衡。A 每天可产 8 单位谷物或 4 单位布，B 可产 6 单位谷物或 6 单位布。谁在布的生产上有比较优势？',
    solution: '균형은 (가격 4, 수량 8)에서 (가격 6, 수량 6)으로 바뀝니다. 천 한 단위당 A는 곡물 2, B는 1을 포기하므로 B가 비교우위를 가집니다.|El equilibrio pasa de (precio 4, cantidad 8) a (precio 6, cantidad 6). Por cada tela, A renuncia a 2 de grano y B a 1. La ventaja es de B.|均衡从（价格 4，数量 8）变为（价格 6，数量 6）。每生产一单位布，A 放弃 2 单位谷物，B 放弃 1 单位，因此 B 有比较优势。',
    quiz: '수요가 그대로일 때 운임 상승은 보통 어떤 변화를 먼저 일으키나요?|Con demanda constante, ¿qué cambio inicial suele producir un flete más caro?|需求不变时，运费上涨通常首先引起什么变化？',
    choices: ['공급곡선의 왼쪽 이동|Desplazamiento de la oferta a la izquierda|供给曲线左移','원래 공급곡선 위에서만 이동|Movimiento solo sobre la oferta original|仅沿原有供给曲线移动','수요곡선의 오른쪽 이동|Desplazamiento de la demanda a la derecha|需求曲线右移'],
    write: '킬와의 수입 유물과 교실의 시장 그래프가 각각 어떤 질문에 답하는지 설명하세요.|Explica qué pregunta responde un objeto importado de Kilwa y cuál responde el gráfico de equilibrio.|说明基尔瓦的进口文物和课堂均衡图各能回答什么问题。',
    data: ['로스앤젤레스항 컨테이너 처리량|Tráfico de contenedores del Puerto de Los Ángeles|洛杉矶港集装箱吞吐量','백만 TEU(20피트 환산 단위)|Millones de unidades equivalentes a 20 pies (TEU)|百万标准箱（TEU）','2004년에서 2024년까지 처리량의 변화율을 구하세요. 운임 하락과의 관련성을 보려면 무엇이 더 필요한가요?|Calcula el cambio porcentual de 2004 a 2024. ¿Qué información adicional permitiría estudiar su relación con fletes más bajos?|计算 2004 至 2024 年吞吐量的变化率。若要研究它和运费下降的关系，还需哪些资料？','약 +40.6%입니다. 비교 가능한 운임, 항로, 품목 구성, 운송 능력과 수요 자료가 더 필요합니다.|Aproximadamente +40,6 %. Se necesitan tarifas comparables y datos sobre rutas, mercancías, capacidad y demanda.|约 +40.6%。还需要可比运费以及航线、货物构成、运力和需求的数据。']
  },
  {
    title: '정부, 조세와 공공재|Gobierno, impuestos y bienes públicos|政府、税收与公共品',
    case: '로마·오스티아와 도시 예산|Roma, Ostia y un presupuesto urbano|罗马、奥斯提亚与城市预算',
    question: '정부가 서비스를 약속하면 누가 비용을 부담할까요?|¿Quién paga cuando el gobierno promete un servicio?|政府承诺提供服务时，谁来承担费用？',
    reading: '오스티아는 로마에 식량을 공급하는 항구였습니다. 정부가 마련한 곡물도 한 가구가 소비하면 다른 가구가 같은 곡물을 쓸 수 없습니다. 순수 공공재는 배제하기 어렵고 한 사람의 이용이 다른 사람의 이용을 줄이지 않습니다. 예산을 볼 때 수혜자와 비용 부담자를 나눠 생각하세요.|Ostia ayudaba a abastecer Roma. Un hogar que consume grano suministrado por el gobierno impide que otro consuma el mismo grano. Un bien público puro es no excluible y no rival. Al revisar un presupuesto, distingue beneficiarios y contribuyentes.|奥斯提亚是罗马的粮食供应港。政府提供的同一袋粮食被一户消费后，另一户便不能再消费。纯公共品具有非排他性和非竞争性。分析预算时，应区分受益者和成本承担者。',
    lab: '도시 수입은 120, 도로·식량·물 지출은 각각 45·50·20입니다. 수입이 12 줄면 부족액은 얼마인가요? 한 가지 조정 방법과 부담을 지는 집단을 제안하세요.|Los ingresos de la ciudad son 120 y los gastos en vías, alimentos y agua son 45, 50 y 20. Si los ingresos bajan 12, ¿cuánto falta? Propón un ajuste e identifica quién asumiría el costo.|城市收入为 120，道路、食物和供水支出分别为 45、50、20。收入减少 12 后，缺口是多少？提出一项调整并说明谁承担成本。',
    solution: '처음에는 120 − 115 = 5가 남습니다. 수입이 줄면 108밖에 없어 7이 부족합니다. 삭감이나 재원 조달로 누가 영향을 받는지 설명해야 합니다.|Al inicio sobran 120 − 115 = 5. Con ingresos de 108 faltan 7. Justifica quién se vería afectado por el recorte o la financiación.|最初有 120 − 115 = 5 的盈余。收入降至 108 后，缺口为 7。说明削减开支或筹资会影响谁。',
    quiz: '인근 가구에 순수 공공재에 가장 가까운 것은 무엇인가요?|¿Qué se acerca más a un bien público puro para los hogares vecinos?|对附近住户而言，哪项最接近纯公共品？',
    choices: ['한 가구에 배달한 곡물 한 자루|Un saco de grano entregado a una familia|发给一户的一袋粮食','임대한 사물함|Un casillero alquilado|租用的储物柜','가로등의 빛|La luz de una farola|路灯的照明'],
    write: '오스티아에서 누가 곡물을 구할 수 있었는지 판단하는 데 필요한 증거와 도시 예산을 맞추는 데 필요한 자료를 비교하세요.|Compara la evidencia necesaria para juzgar el acceso al grano en Ostia con la necesaria para equilibrar un presupuesto.|比较判断奥斯提亚居民取得粮食的机会与平衡城市预算时所需的证据。',
    data: ['미국 연방정부 세입·지출, 2024 회계연도|Ingresos y desembolsos federales de EE. UU., ejercicio 2024|美国联邦财政收入与支出，2024 财年','십억 미국 달러, 당해 가격|Miles de millones de dólares corrientes|十亿美元，按当期价格','적자를 계산하고 세입 대비 비중을 구하세요. 이 표로 최대 수혜 집단을 찾을 수 있나요?|Comprueba el déficit como porcentaje de ingresos. ¿Se puede identificar al grupo que más se benefició?|核算赤字及其占收入的比例。这张表能确定哪一群体受益最多吗？','적자는 1,832.4로 세입의 약 37.3%입니다. 실제 수혜자를 보려면 사업별 배분과 자격, 집행 자료가 필요합니다.|El déficit es 1.832,4, cerca del 37,3 % de los ingresos. Para identificar beneficiarios se requieren asignaciones por programa, requisitos y datos de ejecución.|赤字为 1,832.4，约占收入的 37.3%。识别受益者需要项目分配、资格条件和实际执行数据。'],
    rows: ['세입|Ingresos|收入','지출|Desembolsos|支出','적자 규모|Magnitud del déficit|赤字规模']
  },
  {
    title: '임금과 교섭력|Salarios y poder de negociación|工资与议价能力',
    case: '흑사병과 플린트 파업|La peste negra y la huelga de Flint|黑死病与弗林特罢工',
    question: '노동자가 일자리 제안을 거절할 수 있게 하는 조건은 무엇인가요?|¿Qué permite a un trabajador rechazar una oferta?|什么条件使劳动者能够拒绝工作邀约？',
    reading: '흑사병 뒤 노동력 부족은 임금 협상에 영향을 주었고, 임금 규제는 법의 의도를 보여 줍니다. 플린트 파업은 노동자들이 단체로 고용 조건에 영향을 주려 한 사례입니다. 교섭력은 다른 일자리, 파업기금, 법과 조직에 따라 달라집니다.|La escasez de mano de obra tras la peste influyó en la negociación salarial. Regular salarios revela una intención legal. La huelga de Flint muestra un intento colectivo de influir en las condiciones de trabajo. Las alternativas de empleo, los fondos, la ley y la organización afectan el poder negociador.|黑死病后的劳动力短缺影响了工资谈判，工资法规反映了立法意图。弗林特罢工是劳动者集体影响就业条件的案例。替代工作、罢工基金、法律和组织状况都会影响议价能力。',
    lab: '노동 수요가 그대로인데 구할 수 있는 노동자가 줄면 임금과 고용은 어떻게 되나요? 파업기금이 900이고 하루에 150을 지급하면 며칠을 버틸 수 있나요? 금액으로 설명하기 어려운 요인을 하나 쓰세요.|Si cae la oferta de trabajo y la demanda no cambia, ¿qué pasa con el salario y el empleo? Un fondo de 900 paga 150 por día. ¿Cuántos días completos cubre? Cita un factor no financiero.|劳动需求不变而可雇用的劳动力减少时，工资和就业如何变化？罢工基金有 900，每天支付 150，可支付几整天？举出一个非财务因素。',
    solution: '단순 경쟁 모형에서 임금은 오르고 고용은 줄어듭니다. 900 ÷ 150 = 6일입니다. 법, 대체 인력 또는 지역사회의 지원도 영향을 줍니다.|En el modelo competitivo sube el salario y baja el empleo. 900 ÷ 150 = 6 días. También influyen las leyes, la sustitución de personal y el apoyo comunitario.|在简单竞争模型中，工资上升，就业下降。基金可支付 900 ÷ 150 = 6 天。法律、替代工人或社区支持也会产生影响。',
    quiz: '노동자가 현재 제안을 거절할 현실적인 선택지를 직접 늘려 주는 것은 무엇인가요?|¿Qué mejora directamente la alternativa de un trabajador?|哪项能直接改善劳动者拒绝当前邀约后的备选方案？',
    choices: ['과거 임금 기록만 확보하기|Un registro del salario anterior|只有过去的工资记录','다른 고용주의 확실한 제안|Una oferta creíble de otro empleador|另一个雇主可信的工作邀约','대체 직장의 통근 시간이 모두 길어지기|Un viaje más largo a todos los empleos alternativos|所有替代工作的通勤时间变长'],
    write: '영국의 임금법과 플린트 파업 자료가 고용주와 노동자의 교섭력에 관해 각각 무엇을 알려 주나요?|Compara qué permiten establecer una ley salarial inglesa y una fuente de la huelga de Flint sobre el poder negociador.|比较英国工资法与弗林特罢工资料各能说明雇主和劳动者的哪些议价能力。',
    data: ['미국 임금·급여 노동자의 노조 가입률|Afiliación sindical entre asalariados de EE. UU.|美国受薪雇员的工会会员比例','임금·급여 노동자 중 %|Porcentaje de trabajadores asalariados|占受薪雇员的百分比','퍼센트포인트 변화와 1983년 대비 변화율을 구하고 차이를 설명하세요.|Halla el cambio en puntos porcentuales y el cambio relativo frente a 1983. Explica la diferencia.|求百分点变化和相对 1983 年的百分比变化，并解释两者区别。','20.1% → 9.9%로 10.2%p 감소했습니다. 1983년 비율을 기준으로 나누면 약 50.7% 감소입니다.|Del 20,1 % al 9,9 %: baja 10,2 puntos. Al dividir esa caída por el valor inicial, la reducción es de aproximadamente 50,7 %.|从 20.1% 降至 9.9%，下降 10.2 个百分点。除以 1983 年的初值，相对降幅约为 50.7%。']
  },
  {
    title: '은과 세계 교역|La plata y el comercio mundial|白银与全球贸易',
    case: '포토시와 마닐라–아카풀코 교역|Potosí y el comercio Manila–Acapulco|波托西与马尼拉—阿卡普尔科贸易',
    question: '한 시장의 수요가 먼 곳의 노동에 어떻게 영향을 줄까요?|¿Cómo afecta la demanda de un mercado al trabajo en otro lejano?|一个市场的需求如何影响远方的劳动？',
    reading: '포토시 광산과 마닐라–아카풀코 항로는 은을 매개로 연결된 세계 교역을 보여 줍니다. 알려진 항로만으로 특정 화물의 원산지를 확정할 수는 없습니다. 생산지와 선적을 연결하려면 광산 장부와 선적 명세서가 서로 맞아야 합니다.|Las minas de Potosí y la ruta Manila–Acapulco ilustran un comercio mundial articulado por la plata. Una ruta conocida no basta para identificar el origen de un cargamento concreto. Hacen falta registros mineros y manifiestos vinculados entre sí.|波托西银矿和马尼拉—阿卡普尔科航线展示了白银连接的全球贸易。已知航线不足以确定某批货物来自哪里。需要将矿山记录与货运清单相互对应。',
    lab: '은 90단위에서 관세 10, 운송비 12, 손실 3을 뺍니다. 얼마나 남나요? 중개인 몫 5를 더 빼면 거래할 수 있는 양은 얼마인가요?|De 90 unidades de plata se restan 10 de arancel, 12 de transporte y 3 de pérdidas. ¿Cuánto queda? ¿Y si el intermediario recibe otras 5 unidades?|90 单位白银扣除关税 10、运费 12 和损失 3 后剩多少？再扣除中间商的 5 单位，可交易量是多少？',
    solution: '관세·운송비·손실을 빼면 65단위, 중개인 몫까지 빼면 60단위입니다. 이 계산은 노동 조건을 보여 주지 않습니다.|Quedan 65 unidades, o 60 tras pagar al intermediario. La cuenta no revela las condiciones laborales.|扣除关税、运费与损失后剩 65 单位；再付中间商后剩 60 单位。计算无法说明劳动条件。',
    quiz: '특정 화물을 특정 광산과 직접 연결하는 데 가장 유용한 증거는 무엇인가요?|¿Qué evidencia vincula mejor un cargamento específico con una mina concreta?|什么证据最能将特定货物和特定矿山直接联系起来？',
    choices: ['세계 은 생산량 추정치|Una estimación de la producción mundial|世界白银产量估计','신뢰할 수 있는 선적 명세서와 연결된 생산 기록|Un manifiesto fiable y registros de producción vinculados|可靠的货运清单及其对应的生产记录','태평양 일반 지도|Un mapa general del Pacífico|普通的太平洋地图'],
    write: '두 자료를 바탕으로 개별 화물의 경로가 불확실해도 광산과 교역 항로가 같은 경제 체계에 속할 수 있는 이유를 설명하세요.|Usa las dos fuentes para explicar cómo mina y ruta pueden pertenecer al mismo sistema aun si una carga concreta no se puede rastrear.|用两个来源说明，即使无法确定一批货物的路线，矿山和贸易航线为何仍可能属于同一经济体系。',
    data: ['세계 은광 생산량 추정|Producción minera mundial estimada de plata|世界银矿产量估计','미터톤, 반올림|Toneladas métricas, redondeadas|公吨，取整','생산량 변화를 미터톤과 퍼센트로 나타내세요. 이 수치가 수출량 변화를 뜻하나요?|Expresa el cambio en toneladas y en porcentaje. ¿Implica el mismo cambio en las exportaciones?|用公吨和百分比表示产量变化。出口量是否一定同幅变化？','약 500미터톤, 약 2.0% 감소입니다. 국내 사용, 재고, 재활용과 거래 시점 때문에 생산량과 수출량은 달라질 수 있습니다.|La caída es de unas 500 toneladas, cerca del 2,0 %. Uso interno, inventarios, reciclaje y fechas pueden hacer que producción y exportación difieran.|约减少 500 公吨，即约 2.0%。国内使用、库存、回收和时间差都能使产量和出口量不同。']
  },
  {
    title: '기업의 이익과 성장 자금|Beneficios y financiación del crecimiento|企业利润与增长融资',
    case: '네덜란드 동인도회사와 동네 식당|La Compañía Neerlandesa de las Indias Orientales y un negocio local|荷兰东印度公司与社区小店',
    question: '이익을 내는 기업도 왜 현금이 부족할 수 있나요?|¿Cómo puede faltar efectivo en un negocio rentable?|为什么盈利的企业也可能缺乏现金？',
    reading: '이익은 번 매출에서 비용을 뺀 값입니다. 손님이 나중에 결제하면 매출을 기록해도 현금은 아직 들어오지 않습니다. 투자자에게 지분을 팔면 소유권을 나누고, 돈을 빌리면 상환할 의무를 집니다.|El beneficio resta los costos a los ingresos devengados. Una venta a crédito registra ingreso antes de cobrar efectivo. Emitir acciones comparte la propiedad; endeudarse crea una obligación de pago.|利润是应计收入减去成本。顾客赊账时，企业可以先确认收入，但尚未收到现金。发行股份会让出部分所有权；借款则产生偿还义务。',
    lab: '100끼를 12달러씩 팝니다. 끼니당 변동비는 7달러, 고정비는 250달러이며 비용은 즉시 지급합니다. 손님이 지금 600달러만 내면 이익, 당장 현금 변화, 손익분기 판매량은 각각 얼마인가요?|Se venden 100 comidas a $12, con $7 de costo variable por comida y $250 de costos fijos pagados ahora. Los clientes abonan solo $600 hoy. Calcula beneficio, cambio de caja y unidades de equilibrio.|100 份餐食每份售 12 美元，单位变动成本 7 美元，固定成本 250 美元，成本立即付清。顾客今天只付 600 美元。求利润、当期现金变化和盈亏平衡销量。',
    solution: '이익은 250달러, 현금은 600 − 950 = 350달러 감소합니다. 끼니당 공헌이익이 5달러여서 손익분기는 50끼입니다.|Beneficio: $250. Caja: 600 − 950 = −$350. El margen por comida es $5, por lo que el punto de equilibrio es 50 comidas.|利润为 250 美元，现金变化为 600 − 950 = −350 美元。每份边际贡献为 5 美元，盈亏平衡销量是 50 份。',
    quiz: '소유 지분을 직접 파는 거래는 무엇인가요?|¿Qué transacción vende directamente una participación en la propiedad?|哪项交易直接出售所有权份额？',
    choices: ['주식 발행|Emitir acciones|发行股票','채권 발행|Emitir bonos|发行债券','은행 대출|Pedir un préstamo bancario|向银行贷款'],
    write: '매출로 비용을 충당하는 소기업에도 왜 자금 조달이 필요할 수 있나요? 대출과 지분 판매를 비교하세요.|Explica por qué una pequeña empresa necesita financiación aunque sus ventas cubran sus gastos con el tiempo. Compara préstamo y venta de participación.|说明一家小企业在长期可用销售收入覆盖支出时为何仍需要融资。比较借款与出售股份。',
    data: ['애플의 순이익과 영업현금흐름, 2024 회계연도|Beneficio neto y flujo de efectivo operativo de Apple, ejercicio 2024|苹果公司净利润与经营现金流，2024 财年','백만 미국 달러|Millones de dólares|百万美元','영업현금흐름과 순이익의 차이를 구하고, 차이를 설명할 수 있는 항목을 하나 찾으세요.|Calcula la diferencia y señala una partida de conciliación que pueda explicarla.|计算经营现金流与净利润的差额，并找出一个可能导致差额的调节项目。','차이는 24,518백만 달러입니다. 감가상각, 상각 또는 운전자본의 변화가 차이에 영향을 줄 수 있습니다.|La diferencia es de 24.518 millones de dólares. Pueden influir depreciación, amortización o cambios en el capital circulante.|差额为 24,518 百万美元。折旧、摊销或营运资金变动都可能影响差额。'],
    rows: ['순이익|Beneficio neto|净利润','영업현금흐름|Flujo de efectivo operativo|经营现金流']
  },
  {
    title: '강제노동과 상품 가격|Trabajo forzoso y precios de mercancías|强迫劳动与商品价格',
    case: '대서양 노예제와 설탕|La esclavitud atlántica y el azúcar|大西洋奴隶制与蔗糖',
    question: '상품 가격은 그것을 생산한 사람들에 관해 무엇을 알려 줄까요?|¿Qué revela un precio sobre quienes produjeron la mercancía?|商品价格能告诉我们生产者的哪些情况？',
    reading: '대서양 노예무역의 항해 기록은 강제로 승선한 규모를 추정하게 해 줍니다. 올라우다 에퀴아노의 증언은 사람의 경험을 살피게 합니다. 설탕값이나 장부상 이익은 자유의 박탈과 가족의 이산을 측정하지 않습니다.|Los registros de viajes atlánticos permiten estimar cuántas personas fueron embarcadas por la fuerza. El testimonio de Olaudah Equiano ayuda a conocer la experiencia humana. El precio del azúcar y los beneficios contables no miden la pérdida de libertad ni la separación familiar.|大西洋航运记录可用于估计被迫登船的人数。奥劳达·埃奎亚诺的证词帮助我们理解人的经历。蔗糖价格和账面利润无法衡量自由被剥夺或家庭离散。',
    lab: '모형 공장이 80개를 개당 4에 팔고 기록된 비용은 240입니다. 회계상 이익을 구하세요. 이 결과로 알 수 없는 경험이나 비용을 두 가지 적으세요.|Una fábrica modelo vende 80 unidades a 4 cada una y registra costos de 240. Calcula el beneficio contable. Cita dos experiencias o costos que esa cifra no revela.|一家模型工厂以单价 4 售出 80 件，记录的成本为 240。计算账面利润，并列举两项这一数字无法反映的经历或成本。',
    solution: '매출은 320, 이익은 80입니다. 부상, 자유의 박탈, 가족 이산 등은 이 장부에서 측정되지 않습니다.|El ingreso es 320 y el beneficio es 80. Las lesiones, la privación de libertad y la separación familiar quedan fuera de esta contabilidad.|销售收入为 320，利润为 80。人身伤害、丧失自由和家庭离散等不在账册中体现。',
    quiz: '포로가 항해를 어떻게 경험했는지 알아보기에 가장 적합한 자료는 무엇인가요?|¿Qué fuente permite conocer mejor la experiencia de un cautivo durante el viaje?|哪种资料最能说明被俘者如何经历这段航程？',
    choices: ['다음 해 설탕 선적량|El total de azúcar enviado al año siguiente|次年的糖运输总量','항해를 겪은 사람의 직접 증언|Un testimonio directo sobre el viaje|亲历航程者的一手证词','도매가 목록|Una lista de precios mayoristas|批发价格表'],
    write: '항해 데이터베이스와 에퀴아노의 증언이 각각 무엇을 알려 주나요? 낮은 가격이 생산 과정에 피해가 없었다는 증거가 될 수 없는 이유를 설명하세요.|Explica qué aportan la base de viajes y el testimonio de Equiano. ¿Por qué un precio bajo no demuestra que la producción no causó daño?|说明航运数据库和埃奎亚诺的证词各可提供什么信息，以及低价为何不能证明生产未造成伤害。',
    data: ['대서양 강제 승선 인원과 항해 생존자 추정|Personas embarcadas por la fuerza y supervivientes de la travesía atlántica|大西洋航程中被迫登船者与幸存者估计','백만 명, 반올림 추정치|Millones de personas, estimaciones redondeadas|百万人，四舍五入的估计值','두 추정치의 차이와 강제 승선 인원 중 그 비율을 구하세요. 무엇이 이 수치에 빠져 있나요?|Calcula la diferencia y su proporción entre quienes fueron embarcados por la fuerza. ¿Qué deja fuera?|计算两项估计的差额以及占被迫登船人数的比例。这未计入哪些损失？','차이는 약 180만 명, 강제 승선 인원의 약 14.4%입니다. 승선 전이나 도착 뒤의 피해는 포함되지 않습니다.|La diferencia es de unos 1,8 millones, cerca del 14,4 %. No incluye daños antes del embarque ni después de la llegada.|差额约为 180 万人，约占被迫登船人数的 14.4%。该比较未计入登船前或抵达后发生的损失。'],
    rows: ['강제 승선|Embarcados por la fuerza|被迫登船者','대서양 항해 생존|Supervivientes de la travesía|大西洋航程幸存者']
  },
  {
    title: '기술, 생산성과 노동생활|Tecnología, productividad y vida laboral|技术、生产率与劳动生活',
    case: '영국의 방직공장과 1833년 공장법|Las fábricas textiles británicas y la Ley de Fábricas de 1833|英国纺织厂与 1833 年《工厂法》',
    question: '생산이 늘어난 것이 생활 개선으로 이어졌는지 어떻게 판단할까요?|¿Cómo saber si una mayor producción mejoró la vida?|如何判断产量增长是否改善了生活？',
    reading: '노동생산성은 노동시간당 산출량입니다. 1833년 영국 공장법은 일부 공장의 아동 노동을 규제했습니다. 법문은 규칙을 보여 주며 실제 집행 여부는 감독 기록 등으로 확인해야 합니다. 삶의 질을 비교하려면 임금, 물가, 시간, 안전도 살펴야 합니다.|La productividad laboral es la producción por hora de trabajo. La ley británica de 1833 reguló el trabajo infantil en determinadas fábricas. El texto establece reglas; los informes de inspección ayudan a evaluar su cumplimiento. Para juzgar el bienestar, considera salarios, precios, horas y seguridad.|劳动生产率是单位劳动时间的产出。英国 1833 年《工厂法》约束了部分工厂的童工劳动。法律规定了规则，实际执行要查阅检查记录等资料。比较生活水平还要考察工资、物价、工时和安全。',
    lab: 'A공장은 120시간에 480야드, B공장은 100시간에 600야드를 생산합니다. 두 생산성과 증가율을 구하세요. 생활수준을 평가할 자료를 두 가지 고르세요.|La fábrica A produce 480 yardas en 120 horas y B produce 600 en 100 horas. Calcula ambas productividades y el aumento porcentual. Indica dos medidas adicionales del nivel de vida.|A 厂 120 小时产 480 码，B 厂 100 小时产 600 码。求两者生产率和增幅，再列出两项评价生活水平所需的指标。',
    solution: '시간당 A는 4야드, B는 6야드로 50% 높습니다. 임금, 물가, 노동시간, 사고 자료 등이 더 필요합니다.|A produce 4 yardas por hora y B produce 6, un 50 % más. Harían falta medidas de salarios, precios, horas o lesiones.|A 厂每小时产 4 码，B 厂每小时产 6 码，高出 50%。还需工资、物价、工时或工伤数据。',
    quiz: '시간당 산출량이 늘었다면 직접 말할 수 있는 것은 무엇인가요?|Si sube la producción por hora, ¿qué se puede afirmar directamente?|每小时产出上升，能直接说明什么？',
    choices: ['모든 노동자의 임금이 올랐다|Todos los trabajadores ganaron más|所有劳动者收入增加','노동생산성이 높아졌다|Aumentó la productividad laboral|劳动生产率提高','모든 가구가 더 많이 소비했다|Todos los hogares compraron más|所有家庭购买量增加'],
    write: '1833년 공장법과 생산 기록은 산업화가 아동의 삶을 개선했는지에 관해 어떻게 다른 정보를 주나요?|¿Cómo aportan información distinta la ley de 1833 y un registro de producción sobre la vida de los niños?|1833 年的法律和产出记录如何为判断工业化是否改善了儿童生活提供不同信息？',
    data: ['미국 비농업 기업 부문 노동생산성|Productividad laboral del sector empresarial no agrícola de EE. UU.|美国非农商业部门劳动生产率','연간 변화율 %, 해당 발표 기준|Variación anual en porcentaje, según la publicación citada|年度变化率，%，按所引发布版本','2022년과 2024년 성장률 차이는 몇 %p인가요? 노동자의 생활수준을 판단하려면 어떤 자료가 더 필요한가요?|¿Cuántos puntos separan las tasas de 2022 y 2024? ¿Qué datos faltan para juzgar el nivel de vida?|2022 年与 2024 年的增速相差多少个百分点？还需哪些资料判断劳动者的生活水平？','3.8%p입니다. 생산성만으로는 누가 혜택을 받았는지 알 수 없어 임금, 물가, 노동시간, 안전 자료 등을 확인해야 합니다.|Son 3,8 puntos. La productividad total no identifica a los beneficiarios: examina salarios, precios, horas y seguridad.|相差 3.8 个百分点。总生产率不能说明谁获得了收益，还应检查工资、物价、工时与安全数据。']
  },
  {
    title: '경쟁과 시장지배력|Competencia y poder de mercado|竞争与市场势力',
    case: '스탠더드 오일과 디지털 시장|Standard Oil y un mercado digital|标准石油与数字市场',
    question: '규모가 커지면 언제 비용이 줄고 경쟁도 약해질까요?|¿Cuándo puede la escala reducir costos y debilitar la competencia?|规模扩大何时会同时降低成本和削弱竞争？',
    reading: '더 많이 생산하면 고정비를 여러 단위에 나눌 수 있습니다. 그러나 핵심 유통망을 배타적으로 장악하면 더 효율적인 경쟁 기업도 진입하기 어려울 수 있습니다. 점유율은 경쟁을 살필 자료 가운데 하나이며, 시장 범위와 대체재, 계약 조건도 중요합니다.|Producir más permite repartir los costos fijos entre más unidades. El control exclusivo de un canal esencial puede dificultar la entrada incluso a empresas eficientes. La cuota es una pieza de evidencia; también importan el mercado definido, los sustitutos y los acuerdos.|产量增加可以将固定成本分摊到更多单位。独占关键分销渠道时，即使效率较高的竞争者也可能难以进入。市场份额只是一项证据，还需了解市场范围、替代品和合同条款。',
    lab: '고정비가 800, 단위당 변동비가 2입니다. 100개와 400개 생산 시 평균비용을 구하세요. 기술적 이점과 유통 통제를 구별할 증거도 제안하세요.|El costo fijo es 800 y el variable es 2 por unidad. Calcula el costo medio de 100 y 400 unidades. Propón una evidencia para distinguir tecnología de control de la distribución.|固定成本为 800，单位变动成本为 2。计算生产 100 件与 400 件时的平均成本，并提出一项能区分技术优势和分销控制的证据。',
    solution: '100개는 총비용 1,000, 평균 10입니다. 400개는 총비용 1,600, 평균 4입니다. 독점 유통 계약이 있는지 살펴볼 수 있습니다.|Con 100 unidades, el costo total es 1.000 y el medio 10. Con 400, el total es 1.600 y el medio 4. Se pueden examinar contratos exclusivos de distribución.|100 件总成本为 1,000，平均为 10；400 件总成本为 1,600，平均为 4。可以调查有无独家分销合同。',
    quiz: '진입장벽을 직접 보여 주는 사례는 무엇인가요?|¿Cuál es un ejemplo directo de barrera de entrada?|哪项直接体现进入壁垒？',
    choices: ['고정비를 나누어 평균비용을 낮춘 기업|Una empresa reparte sus costos fijos entre más unidades|企业通过分摊固定成本降低平均成本','경쟁사가 필수 유통망에 접근할 수 없음|Los rivales no pueden acceder a un canal esencial|竞争者无法使用关键分销渠道','소비자가 여러 판매자의 가격을 비교함|Un comprador compara varios precios|买家比较多家卖家的价格'],
    write: '지배적 플랫폼이 판매자의 경쟁 서비스 이용을 허용하도록 하는 규칙을 어떻게 평가할지 설명하세요.|Explica cómo evaluarías una regla que obliga a una plataforma dominante a permitir servicios rivales a sus vendedores.|说明如何评价一项要求主导平台允许卖家使用竞争服务的规则。',
    data: ['미국 일반 검색 쿼리에서 구글의 비중|Cuota de Google en las búsquedas generales de EE. UU.|谷歌在美国通用搜索请求中的份额','검색량의 %, 당시 법원 기록|Porcentaje de consultas, según el fallo de 2024|占查询量的百分比，按当时法院记录','전체 기기 비중은 몇 %p 올랐나요? 2020년 모바일 비중을 전체 기기 비중과 더하면 안 되는 이유는 무엇인가요?|¿Cuántos puntos subió la cuota de todos los dispositivos? ¿Por qué no se suma a la cuota móvil de 2020?|所有设备份额上升了多少个百分点？为什么不能加上 2020 年移动设备份额？','9.2%p입니다. 모바일은 분모가 다른 하위 집단입니다. 시장지배력을 판단하려면 진입장벽과 대체 가능성도 검토합니다.|Subió 9,2 puntos. El móvil es un subconjunto con otro denominador. Para evaluar poder de mercado, examina también barreras y sustitutos.|上升 9.2 个百分点。移动设备是采用不同分母的子集。评估市场势力还需要考察进入壁垒和替代品。'],
    rows: ['2009년 전체 기기|2009, todos los dispositivos|2009 年，所有设备','2020년 전체 기기|2020, todos los dispositivos|2020 年，所有设备','2020년 모바일만|2020, solo móviles|2020 年，仅移动设备']
  },
  {
    title: '은행, 이자와 금융 공황|Banca, interés y pánico financiero|银行、利息与金融恐慌',
    case: '1930년대 은행 인출 사태와 2007–09년 위기|Las corridas bancarias de los años treinta y la crisis de 2007–09|20 世纪 30 年代的银行挤兑与 2007—09 年危机',
    question: '자산이 부채보다 많은 은행도 오늘 인출에 응하지 못할 수 있나요?|¿Puede un banco solvente no tener efectivo para los retiros de hoy?|资能抵债的银行是否仍可能无法应付今天的提款？',
    reading: '은행은 단기에 인출할 수 있는 예금으로 장기 대출을 운용할 수 있습니다. 현금 부족은 유동성 문제이고, 자산 가치가 부채보다 낮아지는 것은 지급불능입니다. 1930년대의 예금 인출과 2007–09년의 단기 자금 경색을 이 구분으로 비교할 수 있습니다.|Un banco puede financiar préstamos largos con depósitos retirables a corto plazo. La falta de efectivo es un problema de liquidez; la insolvencia ocurre si los activos valen menos que las obligaciones. La distinción permite comparar los retiros de los años treinta con el bloqueo de financiación de 2007–09.|银行可用短期可提取的存款为长期贷款融资。缺少现金是流动性问题；资产价值低于负债则是资不抵债。这一区分有助于比较 20 世纪 30 年代的挤兑与 2007—09 年的短期融资紧张。',
    lab: '현금 10, 대출자산 100, 예금 100인 은행에 18의 인출 요청이 들어옵니다. 초기 자기자본과 현금 부족분을 구하세요. 인출 전에 대출 가치가 85로 떨어지면 자기자본은 얼마인가요?|Un banco tiene 10 en efectivo, 100 en préstamos y 100 en depósitos. Le piden retirar 18. Calcula capital inicial y faltante de efectivo. ¿Cuál es el capital si los préstamos bajan a 85 antes de pagar?|银行持有现金 10、贷款 100 和存款负债 100，收到 18 的提款要求。计算初始权益和现金缺口。若付款前贷款价值跌至 85，权益是多少？',
    solution: '초기 자기자본은 10, 현금 부족분은 8입니다. 대출 가치가 85가 되면 자산 95 − 부채 100 = 자기자본 −5입니다.|El capital inicial es 10 y faltan 8 de efectivo. Si los préstamos valen 85, activos 95 menos pasivos 100 dan capital de −5.|初始权益为 10，现金缺口为 8。若贷款价值降至 85，资产 95 减去负债 100，权益为 −5。',
    quiz: '대차대조표에서 지급불능을 뜻하는 것은 무엇인가요?|¿Qué indica insolvencia en un balance?|资产负债表上，什么表示资不抵债？',
    choices: ['현금이 오늘의 인출 요청보다 적다|El efectivo no cubre el retiro de hoy|现金不足以应付今天的提款','대출 만기가 내년이다|Un préstamo vence el próximo año|一笔贷款明年到期','자산 가치가 부채보다 작다|Los activos valen menos que los pasivos|资产价值低于负债'],
    write: '1930년대 은행 인출 사태와 2007–09년 금융 경색의 한 경로를 비교하세요. 단기 자금은 각각 어떤 역할을 했나요?|Compara una corrida de los años treinta con un mecanismo de la crisis de 2007–09. ¿Qué papel tuvo la financiación de corto plazo?|比较 20 世纪 30 年代的银行挤兑和 2007—09 年危机中的一种压力机制。短期资金各起了什么作用？',
    data: ['금융위기 무렵 미국 은행·저축기관 파산 건수|Quiebras de bancos e instituciones de ahorro de EE. UU. durante la crisis|金融危机期间美国银行及储蓄机构倒闭数','기관 수|Número de instituciones|机构数量','2008–2010년의 합계를 구하세요. 2009년은 2008년의 몇 배인가요?|Calcula el total de 2008 a 2010. ¿Cuántas veces representa 2009 respecto de 2008?|求 2008—2010 年的总数。2009 年是 2008 年的多少倍？','총 322건이며, 2009년은 2008년의 5.6배입니다. 한 건의 가중치는 기관 규모와 관계없이 같습니다.|En total fueron 322. El recuento de 2009 fue 5,6 veces el de 2008. Cada institución pesa igual, sea grande o pequeña.|合计 322 家。2009 年是 2008 年的 5.6 倍。计数时不论机构大小，每家权重相同。']
  },
  {
    title: '경기침체, 일자리와 공공정책|Recesión, empleo y política pública|经济衰退、就业与公共政策',
    case: '대공황과 뉴딜|La Gran Depresión y el New Deal|大萧条与新政',
    question: '경기침체를 어떻게 측정하고 정책 효과를 어떻게 판단할까요?|¿Cómo medimos una recesión y evaluamos una respuesta?|如何衡量衰退并评价政策应对？',
    reading: '실질 GDP는 물가 변화의 영향을 조정한 산출 지표입니다. 실업률은 구직 중인 실업자가 노동력에서 차지하는 비율입니다. 루스벨트 연설은 정책의 의도를 읽는 자료이고, 정책 효과를 판단하려면 관측된 결과와 재현 가능한 비교가 필요합니다.|El PIB real mide producción ajustada por precios. La tasa de desempleo usa como denominador la fuerza laboral. Un discurso de Roosevelt muestra objetivos de política; para estimar su efecto hacen falta resultados y comparaciones defendibles.|实际 GDP 衡量剔除价格变化后的产出。失业率是正在求职的失业者占劳动力的比例。罗斯福的演说说明政策意图；评价效果需要观察结果和合理的比较。',
    lab: '실질 GDP가 500에서 480으로 떨어집니다. 첫해 취업자는 90명, 실업자는 10명이고 다음 해는 각각 92명과 12명입니다. GDP 성장률과 두 실업률을 구하세요.|El PIB real cae de 500 a 480. El primer año hay 90 ocupados y 10 desempleados; el segundo, 92 y 12. Calcula el crecimiento del PIB y ambas tasas de desempleo.|实际 GDP 从 500 降至 480。第一年就业者 90 人、失业者 10 人；第二年分别为 92 和 12 人。计算 GDP 增长率和两年的失业率。',
    solution: '실질 GDP는 4% 감소합니다. 실업률은 10 ÷ 100 = 10%에서 12 ÷ 104 ≈ 11.5%로 오릅니다. 취업자와 실업자가 모두 늘었습니다.|El PIB real cae un 4 %. El desempleo pasa de 10 ÷ 100 = 10 % a 12 ÷ 104 ≈ 11,5 %. Aumentan tanto ocupados como desempleados.|实际 GDP 下降 4%。失业率从 10 ÷ 100 = 10% 升至 12 ÷ 104 ≈ 11.5%。就业人数和失业人数均增加。',
    quiz: '실업률의 분모는 무엇인가요?|¿Cuál es el denominador de la tasa de desempleo?|失业率的分母是什么？',
    choices: ['현재 취업자만|Solo las personas ocupadas|只有就业者','노동력(경제활동인구)|La fuerza laboral|劳动力人口','전체 인구|Toda la población|全部人口'],
    write: '경기침체 대응책 하나를 고르고, 대상과 결과 지표, 결과 해석에 도움이 되는 비교 대상을 설명하세요.|Elige una respuesta a una recesión. Define a quién alcanza, qué resultado medirías y con qué lo compararías.|选一项衰退应对政策，说明覆盖对象、衡量结果的指标和有助于解释结果的比较对象。',
    data: ['대침체 무렵 미국 실업률|Desempleo en EE. UU. en torno a la Gran Recesión|大衰退前后美国失业率','민간 노동력의 %, 연평균|Porcentaje de la fuerza laboral civil, promedio anual|占民用劳动力的百分比，年均值','2010년은 2007년보다 몇 %p 높나요? 9.6%는 전체 인구의 9.6%가 실업 상태였다는 뜻인가요?|¿Cuántos puntos supera 2010 a 2007? ¿El 9,6 % equivale al 9,6 % de toda la población?|2010 年比 2007 年高多少个百分点？9.6% 是指全部人口的 9.6% 失业吗？','5.0%p 높았습니다. 분모는 전체 인구가 아니라 민간 노동력입니다.|La diferencia es de 5,0 puntos. El denominador es la fuerza laboral civil.|高 5.0 个百分点。分母是民用劳动力，而不是全部人口。']
  },
  {
    title: '주택, 신용과 자산|Vivienda, crédito y patrimonio|住房、信贷与财富',
    case: '지역 등급 지도와 주택담보대출|Mapas de clasificación de barrios y acceso hipotecario|街区分级地图与抵押贷款准入',
    question: '가구마다 같은 자산에 접근하는 조건이 어떻게 다를까요?|¿Por qué difiere el acceso al mismo activo entre hogares?|为什么不同家庭取得同类资产的条件不同？',
    reading: '지역 등급 지도는 기관이 동네를 어떻게 분류했는지 보여 줍니다. 개별 대출 결정의 근거를 확인하려면 대출 기록이 필요합니다. 주택 순자산은 주택 가치에서 남은 대출을 뺀 값입니다. 주택 보유 집단의 자산 중앙값 차이가 주택 구입의 인과 효과를 뜻하지는 않습니다.|Los mapas muestran cómo una entidad clasificó un barrio. Para estudiar decisiones concretas hacen falta expedientes de crédito. El patrimonio de una vivienda es su valor menos la deuda pendiente. Las diferencias entre medianas por tenencia no identifican el efecto causal de comprar.|街区地图显示机构如何对地区分级。要研究具体贷款决定，需要审阅信贷记录。住房净值等于房屋价值减去未偿债务。按住房持有情况分组的财富中位数之差不能识别购房的因果效应。',
    lab: '두 주택이 처음 각각 200,000이었고 지금은 220,000입니다. A의 부채는 160,000, B의 부채는 190,000입니다. 현재 주택 순자산과 가격이 30,000 떨어진 뒤의 순자산을 구하세요.|Dos viviendas costaron 200.000 y ahora valen 220.000. A debe 160.000 y B debe 190.000. Calcula el patrimonio actual y tras una caída de 30.000.|两套住房买价均为 200,000，现值均为 220,000。A 欠 160,000，B 欠 190,000。求现在与房价下跌 30,000 后的住房净值。',
    solution: '현재 A 60,000, B 30,000입니다. 가격이 190,000이면 A 30,000, B 0입니다.|Actualmente A tiene 60.000 y B tiene 30.000. Al caer el valor a 190.000, A queda con 30.000 y B con cero.|当前 A 为 60,000，B 为 30,000。价格跌至 190,000 后，A 为 30,000，B 为 0。',
    quiz: '지역 등급 지도에서 가장 직접적으로 알 수 있는 것은 무엇인가요?|¿Qué puede establecer más directamente un mapa de clasificación?|街区分级地图最直接说明什么？',
    choices: ['모든 기관의 개별 대출 결정|Cada decisión individual de cada prestamista|每家机构的全部贷款决定','기관이 동네를 분류한 방식|Cómo clasificó la entidad el barrio|该机构如何给街区分级','모든 가구의 소득|Los ingresos de todos los hogares|所有家庭的收入'],
    write: '과거의 대출 접근성이 이후 자산에 영향을 줄 수 있는 경로를 설명하고, 인과관계를 검토할 자료를 하나 제안하세요.|Explica cómo el acceso histórico al crédito podría afectar el patrimonio y sugiere una fuente para evaluar la causalidad.|解释历史上的信贷准入如何影响后来财富，并提出一项用于检验因果关系的资料。',
    data: ['주거 형태에 따른 미국 가구 순자산 중앙값|Mediana del patrimonio familiar de EE. UU. por tenencia de vivienda|按住房持有情况分组的美国家庭净财富中位数','2022년 달러, 집단별 중앙값|Dólares de 2022, mediana por grupo|按 2022 年美元计，各组中位数','두 중앙값의 차이를 구하고 주택 보유 이외에 자산 차이를 설명할 요인을 두 가지 적으세요.|Calcula la diferencia y señala dos factores distintos de la propiedad que puedan afectar el patrimonio.|计算两组中位数的差额，并举出两个住房所有权以外可能影响财富的因素。','385,800달러입니다. 연령, 소득 이력, 기존 자산, 지역 주택시장 등이 영향을 줄 수 있습니다.|La diferencia es de $385.800. Pueden influir edad, historial de ingresos, patrimonio previo o mercados locales.|相差 385,800 美元。年龄、收入历史、先前财富和当地住房市场等因素都可能产生影响。'],
    rows: ['주택 소유 가구|Propietarios|有自有住房的家庭','임차 가구 등 비소유 가구|Inquilinos y otros no propietarios|租户及其他无自有住房的家庭']
  },
  {
    title: '환율과 현대 무역|Tipos de cambio y comercio moderno|汇率与现代贸易',
    case: '브레턴우즈, 1971년과 북미 무역|Bretton Woods, 1971 y el comercio norteamericano|布雷顿森林体系、1971 年与北美贸易',
    question: '환율이 바뀌면 같은 화물의 비용이 어떻게 변할까요?|¿Cómo altera el tipo de cambio el costo de un mismo envío?|汇率变化如何改变同一批货物的成本？',
    reading: '환율이 달러당 페소로 표시되면 페소 가격을 그 환율로 나누어 달러 가격을 구합니다. 달러당 페소가 줄면 같은 페소 가격을 지불하는 데 달러가 더 필요합니다. 관세는 별도의 비용이며, 실제로 누가 부담하는지는 시장 반응에 따라 달라집니다.|Si el tipo se expresa en pesos por dólar, divide el precio en pesos por el tipo para obtener dólares. Con menos pesos por dólar, la misma factura cuesta más dólares. El arancel es otro costo y su incidencia depende de la respuesta del mercado.|汇率以每美元兑换多少比索报价时，用比索价格除以汇率得到美元价格。每美元可换的比索变少，同一比索账单需要更多美元。关税是另一项成本，实际由谁承担取决于市场反应。',
    lab: '18,000페소 청구서를 달러당 20페소와 18페소에서 각각 달러로 바꿔 보세요. 두 번째 값에 모형 관세 10%를 적용하면 운임 전 비용은 얼마인가요?|Convierte una factura de 18.000 pesos a dólares con tipos de 20 y de 18 pesos por dólar. Aplica un arancel hipotético del 10 % al segundo importe. ¿Cuánto resulta antes del flete?|将 18,000 比索的账单分别按每美元 20 比索和 18 比索换成美元。对第二个金额加征模型中的 10% 关税，运费前总成本是多少？',
    solution: '900달러에서 1,000달러로 오릅니다. 모형 관세 100달러를 더하면 운임 전 1,100달러입니다.|Pasa de $900 a $1.000. El arancel hipotético suma $100, para $1.100 antes del flete.|成本从 900 美元升至 1,000 美元。加上 100 美元的模型关税，运费前总额为 1,100 美元。',
    quiz: '환율이 달러당 20페소에서 18페소로 바뀌면 달러 한 단위의 구매력은 어떻게 되나요?|Al pasar de 20 a 18 pesos por dólar, ¿qué ocurre con un dólar?|报价从每美元 20 比索变为 18 比索时，一美元能换到多少比索？',
    choices: ['살 수 있는 페소가 줄어든다|Compra menos pesos|能换到更少的比索','살 수 있는 페소가 같다|Compra los mismos pesos|兑换量不变','살 수 있는 페소가 늘어난다|Compra más pesos|能换到更多的比索'],
    write: '환율과 관세가 서로 다른 경로로 수입 비용을 높이는 방식을 설명하세요. 인상분을 누가 나누어 부담할 수 있나요?|Explica cómo una variación cambiaria y un arancel encarecen una importación por vías distintas. ¿Quién podría absorber parte del aumento?|说明汇率变化与关税如何通过不同机制提高进口成本。谁可能承担部分涨幅？',
    data: ['미국 달러당 멕시코 페소 환율|Pesos mexicanos por dólar estadounidense|每美元兑换的墨西哥比索','달러당 멕시코 페소, 연평균|Pesos mexicanos por dólar, media anual|墨西哥比索／美元，年均值','18,000페소를 2022년과 2023년 평균 환율로 바꿔 보세요. 어느 해에 달러 비용이 더 큰가요?|Convierte 18.000 pesos a los promedios de 2022 y 2023. ¿En qué año cuesta más en dólares?|按 2022 年与 2023 年的平均汇率兑换 18,000 比索。哪一年的美元成本更高？','2022년 약 894.60달러, 2023년 약 1,015.03달러입니다. 앞의 수치는 연평균 환율을 사용했습니다.|Unos $894,60 en 2022 y $1.015,03 en 2023. Se usaron promedios anuales; el tipo efectivo puede ser distinto.|2022 年约 894.60 美元，2023 年约 1,015.03 美元。此处使用年均汇率，实际结算汇率可能不同。']
  },
  {
    title: '인플레이션, 가격 규제와 통화정책|Inflación, controles de precios y política monetaria|通货膨胀、价格管制与货币政策',
    case: '1973–74년 석유 충격과 1979년 정책 전환|El choque petrolero de 1973–74 y el giro de 1979|1973—74 年石油冲击与 1979 年政策转向',
    question: '월급이 올랐는데도 실제로 살 수 있는 것이 왜 줄어들까요?|¿Por qué un aumento nominal puede reducir el poder de compra?|名义工资上涨时，为什么购买力仍可能下降？',
    reading: '명목 임금은 받은 돈이며, 실질 임금은 그 돈으로 살 수 있는 양에 관한 지표입니다. 실제 구매력의 변화는 임금의 배율을 물가의 배율로 나누어 구합니다. 1973–74년의 임금과 물가 비교는 특정 시기의 관측값이므로 모든 노동자의 경험이나 석유만의 효과를 나타내지 않습니다.|El salario nominal es el dinero pagado; el real refleja lo que ese dinero compra. Para medir el cambio del poder adquisitivo, divide el factor salarial por el factor de precios. Las observaciones de 1973–74 no describen a todos los trabajadores ni aíslan el efecto del petróleo.|名义工资是实际发放的金额，实际工资反映其购买力。计算购买力变化，应将工资变动倍数除以物价变动倍数。1973—74 年的观察值既不代表每个劳动者，也不能单独识别石油的影响。',
    lab: '10월 CPI가 45.6→51.0, 제조업 생산·비관리직 시간당 임금이 4.05→4.48달러입니다. 명목 임금·물가·실질 임금 변화율을 구하세요. 100끼를 12달러에 팔 때 단위 변동비 8.40달러, 고정비 250달러라면 이익은 얼마인가요? 3주차 모형에서 가격상한이 균형보다 낮으면 공급량·수요량은 어떤 관계인가요?|En octubre el IPC pasa de 45,6 a 51,0 y el salario horario de producción y no supervisión industrial, de $4,05 a $4,48. Halla los tres cambios. Calcula el beneficio al vender 100 comidas a $12, con costo variable de $8,40 y fijo de $250. ¿Qué ocurre si el precio máximo queda por debajo del equilibrio de la semana 3?|10 月 CPI 由 45.6 升至 51.0，制造业生产和非管理人员时薪由 4.05 升至 4.48 美元。求三项变化率。售出 100 份单价 12 美元的餐食，单位变动成本 8.40、固定成本 250 美元，利润是多少？在第 3 周的模型里，若价格上限低于均衡价，供给量与需求量如何比较？',
    solution: '명목 임금 약 +10.62%, 물가 +11.84%, 실질 임금 −1.10%입니다. 이익은 1,200 − 840 − 250 = 110달러입니다. 구속력 있는 상한에서는 수요량이 공급량보다 큽니다.|Salario nominal ≈ +10,62 %, precios +11,84 % y salario real −1,10 %. El beneficio es 1.200 − 840 − 250 = $110. Un precio máximo vinculante deja la cantidad demandada por encima de la ofrecida.|名义工资约 +10.62%，物价 +11.84%，实际工资 −1.10%。利润为 1,200 − 840 − 250 = 110 美元。有效价格上限使需求量超过供给量。',
    quiz: '물가가 명목 임금보다 빠르게 오르면 이 지표에서 구매력은 어떻게 되나요?|Si los precios suben más rápido que el salario nominal, ¿qué pasa con el poder de compra?|物价涨得比名义工资快时，按该指标衡量的购买力如何变化？',
    choices: ['그대로다|Se mantiene|保持不变','떨어진다|Disminuye|下降','오른다|Sube|上升'],
    write: '미국의 메모와 닉슨의 연설을 비교해 석유 수출국과 미국 정책 담당자의 선택에 대해 각각 무엇을 알 수 있는지 쓰세요.|Compara el memorando estadounidense y el discurso de Nixon. ¿Qué revelan sobre las decisiones de los exportadores de petróleo y de las autoridades de EE. UU.?|比较美国备忘录和尼克松演说，说明两份史料分别如何揭示石油出口国与美国官员的选择。',
    data: ['석유 충격기의 미국 소비자물가와 제조업 임금|Precios y salarios manufactureros de EE. UU. durante el choque petrolero|石油冲击期美国消费价格与制造业工资','1973년 10월–1974년 10월 변화율, %|Variación porcentual de octubre de 1973 a octubre de 1974|1973 年 10 月至 1974 年 10 月变化率，%','CPI 45.6→51.0과 시간당 임금 4.05→4.48달러로 세 막대를 재현하세요. 이 결과에 적용되는 범위를 설명하세요.|Reproduce las tres barras con IPC 45,6→51,0 y salario $4,05→$4,48. Explica a quién y a qué periodo se refieren.|用 CPI 45.6→51.0 和时薪 4.05→4.48 美元复算三根柱，说明结论适用的范围。','51.0 ÷ 45.6 − 1 ≈ 11.84%, 4.48 ÷ 4.05 − 1 ≈ 10.62%. 두 배율을 나눈 뒤 1을 빼면 약 −1.10%입니다.|51,0 ÷ 45,6 − 1 ≈ 11,84 % y 4,48 ÷ 4,05 − 1 ≈ 10,62 %. Al dividir ambos factores y restar 1 se obtiene ≈ −1,10 %.|51.0 ÷ 45.6 − 1 ≈ 11.84%，4.48 ÷ 4.05 − 1 ≈ 10.62%。两个倍数相除再减 1，得到约 −1.10%。'],
    rows: ['소비자물가|Precios al consumidor|消费价格','명목 시간당 임금|Salario nominal por hora|名义时薪','실질 시간당 임금|Salario real por hora|实际时薪']
  },
  {
    title: '성장과 금융 취약성|Crecimiento y vulnerabilidad financiera|增长与金融脆弱性',
    case: '한국의 산업화와 1997년 외환위기|Industrialización de Corea del Sur y crisis de 1997|韩国工业化与 1997 年金融危机',
    question: '빠른 성장과 금융 취약성이 함께 나타나는 이유는 무엇일까요?|¿Cómo pueden coexistir el crecimiento rápido y la fragilidad financiera?|快速增长与金融脆弱性为何能够并存？',
    reading: '생산·수출의 성장은 기업이 갚아야 할 부채의 통화나 만기를 알려 주지 않습니다. 수입이 원화이고 달러 빚이 있다면 원화 약세 때 원화로 계산한 빚이 늘어납니다. 부채 잔액과 곧 갚아야 할 금액도 구분해야 합니다.|El crecimiento de producción y exportaciones no indica moneda ni vencimiento de las deudas. Si una empresa gana wones y debe dólares, la depreciación del won encarece la deuda en moneda local. Distingue saldo total de pagos próximos.|生产和出口增长并不说明企业债务的币种和到期日。若收入是韩元、债务是美元，韩元贬值会提高按韩元计的债务。还应区分债务存量与近期到期额。',
    lab: '달러 부채가 100,000이고 보유 현금은 원화입니다. 환율이 달러당 900원에서 1,500원으로 바뀌면 부채와 증가율은 얼마인가요? 수출기업은 이 위험을 어떻게 줄일 수 있을까요?|Una empresa debe $100.000 y tiene efectivo en wones. El tipo pasa de 900 a 1.500 wones por dólar. Calcula la deuda y su aumento porcentual. ¿Cómo podría reducir su exposición un exportador?|企业欠 100,000 美元，现金以韩元持有。汇率从每美元 900 韩元变为 1,500 韩元。计算债务与增幅。出口企业如何减轻风险？',
    solution: '9,000만원에서 1억 5,000만원으로 6,000만원, 약 66.7% 증가합니다. 달러 수출 수입의 시점과 금액이 상환액과 맞으면 위험을 줄일 수 있습니다.|Pasa de 90 a 150 millones de wones: aumenta 60 millones, cerca de 66,7 %. Los ingresos en dólares ayudan si coinciden con el monto y momento del pago.|债务由 9,000 万升至 1.5 亿韩元，增加 6,000 万，约 66.7%。若美元收入的金额与时间和还款匹配，可减轻风险。',
    quiz: '통화 불일치가 가장 뚜렷한 기업은 어디인가요?|¿Qué empresa presenta el mayor descalce de moneda?|哪家企业的货币错配最明显？',
    choices: ['원화를 벌고 달러를 갚는다|Cobra en wones y debe dólares|赚韩元、欠美元','달러를 벌고 같은 금액을 달러로 갚는다|Cobra y debe el mismo importe en dólares|以美元获得收入，并欠同额美元','원화를 벌고 원화를 갚는다|Cobra y debe en wones|赚韩元、欠韩元'],
    write: '산업 성장의 증거와 금융 취약성의 증거가 어떻게 다른지 쓰고 더 확인할 지표를 하나 고르세요.|Distingue evidencia de crecimiento industrial y de fragilidad financiera. Señala otra variable útil.|区分工业增长的证据与金融脆弱性的证据，并提出一项还需查证的指标。',
    data: ['위기 전후 한국의 실질 GDP 성장률|Crecimiento del PIB real surcoreano en torno a la crisis|危机前后韩国实际 GDP 增长率','실질 GDP 연간 변화율, %|Variación anual del PIB real, %|实际 GDP 年变化率，%','1997년 실질 GDP를 100으로 두고 1998년과 1999년 지수를 계산하세요. 왜 성장률을 단순 합산할 수 없나요?|Con base 100 en 1997, calcula los índices de 1998 y 1999. ¿Por qué no se suman las tasas?|设 1997 年实际 GDP 指数为 100，求 1998 年和 1999 年的指数。为什么不能把增长率直接相加？','1998년은 93.3, 1999년은 93.3 × 1.109 ≈ 103.47입니다. 매년 기준이 달라 복리로 계산합니다.|1998: 93,3. Para 1999, 93,3 × 1,109 ≈ 103,47. Cada tasa se aplica a una base distinta.|1998 年为 93.3；1999 年为 93.3 × 1.109 ≈ 103.47。每年的增长率作用于不同基数。']
  },
  {
    title: '글로벌 공급망의 교섭력|Poder en las cadenas globales de suministro|全球供应链中的议价能力',
    case: '라나 플라자와 의류 생산|Rana Plaza y la producción de prendas|拉纳广场与服装生产',
    question: '누가 안전 조건을 바꿀 수 있고 누가 다른 선택을 할 수 있을까요?|¿Quién puede cambiar las condiciones de seguridad y quién puede retirarse?|谁能改变安全条件，谁有退出的选择？',
    reading: '라나 플라자 붕괴는 의류 공급망의 안전과 책임 문제를 드러냈습니다. 구매자는 공장을 바꾸기 쉬울 수 있지만 노동자는 대체 일자리를 찾기 어려울 수 있습니다. 수리 비용을 정하는 문제와 기준 이행을 감시·집행하는 문제는 다릅니다.|El derrumbe de Rana Plaza puso de relieve la seguridad y la responsabilidad en las cadenas de confección. Una marca puede cambiar de fábrica con más facilidad que un trabajador de empleo. Repartir los costos de reparación y vigilar el cumplimiento son decisiones distintas.|拉纳广场倒塌暴露了服装供应链中的安全和责任问题。品牌换工厂可能比工人换工作容易。分担整改费用与监督和执行标准是不同的决策。',
    lab: '점검·수리 비용은 24,000, 생산량은 12,000벌입니다. 벌당 비용을 구하세요. 구매자와 공장이 절반씩 부담할 때 각각의 부담은 얼마인가요?|La inspección y reparación cuestan 24.000 y se producen 12.000 prendas. ¿Cuál es el costo por prenda? ¿Cuánto paga cada parte si comprador y fábrica comparten por igual?|检查和整改成本为 24,000，产量为 12,000 件。求每件成本。买方和工厂各承担一半时，每件各付多少？',
    solution: '벌당 총비용은 2이며, 절반씩 내면 각자 1입니다. 비용 분담만으로 이행을 누가 강제할 수 있는지는 알 수 없습니다.|El costo total es 2 por prenda y cada parte paga 1 si se divide por igual. Eso no determina quién puede hacer cumplir las medidas.|每件总成本为 2；均摊时各为 1。费用分担不能说明谁有权强制执行安全措施。',
    quiz: '브랜드는 공장을 쉽게 바꾸지만 노동자는 직장을 바꾸기 어렵다면 어떤 차이가 있나요?|Si la marca cambia de fábrica con facilidad y los trabajadores no pueden cambiar de empleo, ¿qué diferencia se aprecia?|品牌容易更换工厂，而工人难以换工作，这体现了什么差别？',
    choices: ['대안의 차이|Distintas alternativas disponibles|可用备选方案不同','교섭력이 같음|Igual poder negociador|议价能力相同','신용 접근성이 같음|Igual acceso al crédito|信贷准入相同'],
    write: '독립 점검과 구매자 부담 수리를 비교하세요. 누가 시행을 강제할 수 있고 무엇으로 효과를 판단할 수 있나요?|Compara inspecciones independientes y reparaciones financiadas por compradores. ¿Quién puede hacer cumplir cada medida y cómo evaluarías su eficacia?|比较独立检查与买方出资整改。谁能推动执行？用什么证据判断是否有效？',
    data: ['방글라데시 의류 안전 프로그램의 점검과 폐쇄|Inspecciones y cierres en el programa de seguridad textil de Bangladesh|孟加拉国服装安全项目检查与关闭数','해당 프로그램에 보고된 공장 수|Fábricas del programa citado|该项目所报告的工厂数量','점검받은 공장 가운데 즉각적인 위험으로 폐쇄됐다고 보고된 비중은 얼마인가요? 안전 개선을 평가하는 데 더 필요한 자료는 무엇인가요?|¿Qué proporción representa el cierre por peligro inmediato entre las fábricas inspeccionadas? ¿Qué datos permiten evaluar mejoras de seguridad?|据报因迫切危险关闭的工厂占受检工厂的比例是多少？要评价安全是否改善，还需哪些资料？','39 ÷ 1,549 ≈ 2.5%입니다. 해당 사업의 점검 범위, 개선 조치, 재점검, 비교 가능한 사고 자료를 살펴야 합니다.|39 ÷ 1.549 ≈ 2,5 %. Examina la cobertura, las correcciones, las reinspecciones y datos comparables de incidentes.|39 ÷ 1,549 ≈ 2.5%。需考察项目覆盖范围、整改、复检和可比较的事故数据。'],
    rows: ['점검받은 공장|Fábricas inspeccionadas|受检工厂','즉각적인 위험으로 폐쇄 보고|Cierres registrados por peligro inmediato|据报因迫切危险关闭']
  },
  {
    title: '종합 프로젝트: 두 시대를 잇는 질문|Proyecto final: una pregunta en dos épocas|综合项目：跨越两个时代的问题',
    case: '학생이 고르는 역사적 비교|Una comparación histórica elegida por el estudiante|由学生选题的历史比较',
    question: '어떤 비교가 결과를 설명하는 데 도움이 될까요?|¿Cuándo ayuda una comparación a explicar un resultado?|怎样的比较有助于解释结果？',
    reading: '두 사례에서 공통으로 작동하는 경제적 원리를 정하고, 중요한 차이도 자료로 확인하세요. 지표의 정의와 단위를 맞추거나 차이를 밝히면 수치를 더 정확하게 비교할 수 있습니다. 패턴을 서술하는 데 필요한 증거와 원인을 설명하는 데 필요한 증거는 다릅니다.|Identifica un mecanismo común a dos casos y documenta diferencias relevantes. Alinea definiciones y unidades, o explica sus diferencias. Describir un patrón y demostrar una causa requieren pruebas distintas.|选择两个案例中共同的经济机制，并用资料记录重要差异。统一指标定义和单位，或说明其差异，才能更准确地比较数字。描述趋势和论证因果需要不同的证据。',
    lab: '각 사례에 자료 하나씩, 비교를 검증하거나 보완할 자료 하나를 골라 증거 표를 만드세요. 그래프 또는 직접 계산, 반론 한 가지와 비교의 한계를 포함하세요.|Elabora una tabla con tres fuentes: una para cada caso y otra que ponga a prueba o matice la comparación. Agrega un gráfico o cálculo propio, un contraargumento y una limitación.|用三项来源制作证据表：每个案例各一项，再用第三项检验或补充比较。加入自制图表或计算、一项反驳和一项局限。',
    solution: '두 사례가 명확하고, 자료 세 개 이상을 출처와 함께 사용하며, 그래프나 계산이 검증되고, 합리적 반론에 답하며, 비교가 유효한 범위를 밝히면 완성입니다.|Una entrega completa define ambos casos, cita al menos tres fuentes, verifica el gráfico o cálculo, responde a una objeción razonable y delimita la comparación.|完整的项目应界定两个案例，注明至少三个来源，核查图表或计算，回应合理异议，并说明比较的有效边界。',
    quiz: '비교의 근거로 가장 탄탄한 것은 무엇인가요?|¿Qué ofrece la base más sólida para comparar?|哪项能为比较提供最扎实的依据？',
    choices: ['관계없는 지표로 비슷한 결론만 제시함|Conclusiones parecidas con indicadores inconexos|用无关指标得出相似结论','공통 원리와 기록된 차이, 비교 가능한 증거가 있음|Mecanismo común, diferencias documentadas y evidencia comparable|有共同机制、记录在案的差异及可比证据','같은 세기의 사건 두 개를 출처 없이 고름|Dos sucesos del mismo siglo sin fuentes|同一世纪的两个事件，没有资料来源'],
    write: '700–1,000단어 분량의 논증을 제출하거나, 서면 증거 표와 함께 5분간 발표하세요. 참고문헌을 포함하고 후속 질문에 답하세요.|Entrega un argumento de 700–1.000 palabras o defiéndelo en cinco minutos con una tabla escrita de evidencias. Incluye bibliografía y responde a una pregunta.|提交一篇 700—1,000 词的论证，或用书面证据表支持五分钟答辩。附上参考文献，并回答后续问题。',
    data: ['종합 프로젝트 예시: 같은 정의의 미국 실업률 비교|Ejemplo final: comparar el desempleo con la misma definición|综合项目示例：采用相同定义比较美国失业率','민간 노동력의 %, 연평균|Porcentaje de la fuerza laboral civil, promedio anual|占民用劳动力的百分比，年均值','2007→2010년과 2010→2013년의 변화를 구하세요. 서술적 주장 하나와, 인과관계 검토에 필요한 추가 자료를 적으세요.|Calcula los cambios de 2007 a 2010 y de 2010 a 2013. Escribe una afirmación descriptiva y cita una fuente adicional para investigar una causa.|计算 2007—2010 年和 2010—2013 年的变化，写一句描述性结论，并说明检验因果还需哪份资料。','5.0%p 오른 뒤 2.2%p 내렸습니다. 원인을 검토하려면 정책의 시행 시점, 비교 집단 또는 다른 설명을 검증할 자료가 필요합니다.|Sube 5,0 puntos y después baja 2,2. Para investigar causas, busca fechas de políticas, un grupo comparable o evidencia sobre explicaciones alternativas.|先升 5.0 个百分点，再降 2.2 个百分点。检验原因还需政策时间、可比组或关于其他解释的证据。']
  }
];

// Week 1 uses the same observed quantities and classroom constraint in all editions.
economyTranslations[0].spanish = {
  goals:['Define escasez, costo de oportunidad y costo marginal.', 'Distingue la perspectiva de un registro administrativo de la de las familias.'],
  economics:'Los recursos son escasos cuando no alcanzan para todos sus usos. El costo de oportunidad es el valor de la mejor alternativa descartada. El costo marginal mide lo que se sacrifica por una unidad adicional.',
  marginalCheck:{
    prompt:'Tras la pérdida, se propone pasar de 15 a 16 sacos de reserva sin cambiar la semilla ni el total disponible. ¿Cuál es el costo marginal?',
    answer:'Las familias recibirían 64 sacos en vez de 65. El costo marginal es el valor que tiene para ellas ese saco de alimento al que renuncian hoy.'
  },
  sourceWorkshop:{
    intro:'Examina la foto y la ficha del museo en la fuente [1]. Responde con una oración por pregunta.',
    prompts:['¿Qué marca puedes observar directamente en la tablilla?','¿Qué cree el museo que se registró? ¿Por qué hay dudas?','¿Qué datos permitirían juzgar si cada familia recibió suficiente grano?'],
    answer:'Se ven signos y marcas redondas. Probablemente se registraron entregas y distribuciones de grano, pero faltan verbos. Compara lo recibido por cada familia con su tamaño y sus necesidades.'
  },
  dataContext:'Datos modernos de EE. UU. No permiten estimar la cosecha antigua. Las comas en la tabla separan millares y el punto indica decimales.',
  analysis:['Calcula los cambios porcentuales de superficie cosechada, rendimiento y producción entre 2023 y 2024. ¿Por qué bajó la producción si aumentó el rendimiento?', 'Divide cada cambio entre el valor de 2023 y multiplica por 100. Superficie (82896 − 86506) ÷ 86506 × 100 ≈ −4,2 %. Rendimiento +1,1 % y producción −3,1 %. En el producto superficie × rendimiento, la caída de la superficie pesa más.']
};
economyTranslations[0].chinese = {
  goals:['解释稀缺性、机会成本和边际成本。','区分行政记录与家庭的视角。'],
  economics:'当资源不能满足所有用途时，就存在稀缺性。机会成本是放弃的最佳替代方案的价值。边际成本指增加一个单位所付出的额外代价。',
  marginalCheck:{
    prompt:'粮食损失后，计划把储备从15袋提高到16袋。种粮和剩余总量不变，增加这一袋的边际成本是什么？',
    answer:'家庭口粮从65袋降为64袋。边际成本是家庭今天放弃的这一袋口粮对他们的价值。'
  },
  sourceWorkshop:{
    intro:'查看来源[1]的博物馆照片和说明，每题用一句话回答。',
    prompts:['你能直接看到泥板上有什么痕迹？','博物馆推测记录了什么？为什么无法确定？','要判断每户分到的粮食是否足够，还需要哪些资料？'],
    answer:'可以看到符号和圆形压痕。泥板可能记录粮食的收支和分配，但缺少动词，无法确定。可对照各户所得、家庭人数和实际需求。'
  },
  dataContext:'这是现代美国的数据，不能用来估算古代收成。',
  analysis:['计算2023年至2024年收获面积、单产和总产量的变化率。为什么单产上升，总产量却下降？','将各项变化量除以2023年的数值再乘100。面积变化为 (82,896 − 86,506) ÷ 86,506 × 100 ≈ −4.2%，单产约 +1.1%，总产量约 −3.1%。总产量约等于面积乘单产，面积下降的影响更大。']
};
