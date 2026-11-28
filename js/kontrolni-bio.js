/**
 * BIOLOGIJA 6 — Kontrolni / Test Mode (Testovi 1-5 za sve teme + mesoviti zavrsni!)
 */
window.Kontrolni = (function () {
  var EXAM_CONFIGS = {
    ch1: {
      title: 'Тест 1 (Клет I): Јединство грађе и функције као основа живота',
      subtitle: 'Провера Теме I (Клет 1–13: 7 система органа, симетрија, микроорганизми и Волвокс, биљке/животиње/гљиве, алвеоле/зуби, микроскоп и ћелија).',
      tasks: [
        {
          num: 1,
          statement: 'Према уџбенику Клет (лекција 3), колико главних функционалних система органа покреће, храни, штити и управља људским телом (кожа, кости/мишићи, варење, дисање, крвоток, излучивање и нервни/чулни)?',
          step1Label: 'Корак 1: Који је правилан редослед нивоа организације у „малој фабрици“ тела?',
          step1Options: [
            { val: 'ok', text: 'Ћелија → Ткиво → Орган → Систем органа → Организам' },
            { val: 'bad1', text: 'Орган → Ткиво → Ћелија → Биотоп' },
            { val: 'bad2', text: 'Систем органа → Атом → Ћелија' }
          ],
          step2Label: 'Корак 2: Која два система сарађују са циркулацијом да донесу храну и кисеоник (O₂) до мишића?',
          step2Options: [
            { val: 'ok', text: 'Систем за варење (храна) + Систем за дисање (O₂)' },
            { val: 'bad1', text: 'Само нокти и кожа' },
            { val: 'bad2', text: 'Само кости без крви' }
          ],
          answerVal: 7,
          answerUnit: 'система',
          altAnswers: [],
          unitChoices: ['система', '×', 'зуба'],
          fullSolutionHtml: 'Људско тело има <strong>7 основних система органа</strong> који раде потпуно усклађено (кожни, скелетно-мишићни, за варење, дисање, крвоток, излучивање и нервни + полни органи).',
          trick: 'Клет 1–3: 7 система органа повезује се у јединствен организам!'
        },
        {
          num: 2,
          statement: 'У млакој води са шећером 1 бактерија се дели на сваких 20 минута. Колико ће укупно бактерија бити после 100 минута (5 деоба)?',
          step1Label: 'Корак 1: Колико деоба се догоди за 100 минута?',
          step1Options: [
            { val: 'ok', text: 'n = 100 / 20 = 5 деоба (број се дуплира 5 пута: 2⁵)' },
            { val: 'bad1', text: 'n = 100 × 20 = 2000 деоба' },
            { val: 'bad2', text: 'Само 2 бактерије без обзира на време' }
          ],
          step2Label: 'Корак 2: Чији је модел еволуције вишећелијских организама из кугласте колоније попут Волвокса?',
          step2Options: [
            { val: 'ok', text: 'Ернст Хекел (колонијална теорија · наспрам Јована Хаџија)' },
            { val: 'bad1', text: 'Роберт Хук (плута)' },
            { val: 'bad2', text: 'Александар Флеминг' }
          ],
          answerVal: 32,
          answerUnit: 'бактерија',
          altAnswers: [],
          unitChoices: ['бактерија', 'система', '×'],
          fullSolutionHtml: '1 → 2 (20 min) → 4 (40 min) → 8 (60 min) → 16 (80 min) → <strong>32 бактерије</strong> (100 min).',
          trick: 'На сваких 20 минута број бактерија се удвостручи!'
        },
        {
          num: 3,
          statement: 'Површина свих око 300 милиона плућних алвеола човека када би се расклопиле износи приближно колико квадратних метара?',
          step1Label: 'Корак 1: Шта код биљака има сличну улогу размене гасова као алвеоле код животиња?',
          step1Options: [
            { val: 'ok', text: 'Стоме на покожици листа (кроз њих улази CO₂ и излази O₂/пара)' },
            { val: 'bad1', text: 'Хифе и мицелијум' },
            { val: 'bad2', text: 'Мокраћовод' }
          ],
          step2Label: 'Корак 2: Која страна срца шаље крв богату CO₂ у плућа?',
          step2Options: [
            { val: 'ok', text: 'Десна страна (преко плућне артерије ОД срца)' },
            { val: 'bad1', text: 'Лева страна (пумпа аорту по телу)' },
            { val: 'bad2', text: 'Знојне жлезде' }
          ],
          answerVal: 70,
          answerUnit: 'm²',
          altAnswers: [],
          unitChoices: ['m²', 'система', '×'],
          fullSolutionHtml: '300 милиона сићушних плућних алвеола има укупну површину од чак <strong>70 m²</strong>!',
          trick: 'Лист = стоме · Плућа = алвеоле (70 m²) · Артерија = ОД срца!'
        },
        {
          num: 4,
          statement: 'Нађа посматра ћелију непознатог организма кроз светлосни микроскоп са окуларом 15× и објективом 40×. Види организовано једро и чврст хитински зид, али нема хлоропласте. Израчунај укупно увећање (без „×“)!',
          step1Label: 'Корак 1: Која формула израчунава укупно увећање микроскопа (Клет 10)?',
          step1Options: [
            { val: 'ok', text: 'У = окулар × објектив (производ увећања)' },
            { val: 'bad1', text: 'У = окулар + објектив (збир увећања)' },
            { val: 'bad2', text: 'У = објектив ÷ окулар' }
          ],
          step2Label: 'Корак 2: Којем царству припада та ћелија (једро + хитин, без хлоропласта)?',
          step2Options: [
            { val: 'ok', text: 'Гљива (има једро и зид од хитина, нема хлоропласте)' },
            { val: 'bad1', text: 'Бактерија (прокариот са једром)' },
            { val: 'bad2', text: 'Животиња (са целулозним зидом)' }
          ],
          answerVal: 600,
          answerUnit: '×',
          altAnswers: [],
          unitChoices: ['×', 'm²', 'бактерија'],
          fullSolutionHtml: '<code>У = 15 × 40 = <strong>600×</strong></code>.<br>Пошто има једро (еукариот), зид од <strong>хитина</strong> и нема хлоропласте — у питању је <strong>гљива</strong>!',
          trick: 'Запамти: Биљка = целулоза + хлоропласти; Гљива = хитин, без хлоропласта!'
        }
      ]
    },
    ch2: {
      title: 'Тест 2 (Клет II): Живот у екосистему',
      subtitle: 'Провера Теме II (Клет 14–21: популација, биотоп + биоценоза, спратовност шуме, еколошке нише, ланци исхране 10%, абиотички/биотички/антропогени фактори).',
      tasks: [
        {
          num: 1,
          statement: 'На ливади расте 3.500 kg зелене траве и детелине. Колико килограма биомасе биљоједа (потрошача I реда) може дугорочно да се прехрани по правилу 10%?',
          step1Label: 'Корак 1: Шта представљају зелене биљке у сваком ланцу исхране?',
          step1Options: [
            { val: 'ok', text: 'Произвођаче (аутотрофе — база трофичке пирамиде)' },
            { val: 'bad1', text: 'Потрошаче III реда' },
            { val: 'bad2', text: 'Неживи биотоп' }
          ],
          step2Label: 'Корак 2: Колики део енергије/биомасе прелази на следећи ниво?',
          step2Options: [
            { val: 'ok', text: 'Око 10% (делимо са 10), док се ~90% троши на живот' },
            { val: 'bad1', text: '100% без губитака' },
            { val: 'bad2', text: 'Само 0,01%' }
          ],
          answerVal: 350,
          answerUnit: 'kg',
          altAnswers: [],
          unitChoices: ['kg', 'm', '×'],
          fullSolutionHtml: '<code>10% од 3.500 kg = 3.500 ÷ 10 = <strong>350 kg</strong></code> биљоједа.',
          trick: 'Пирамида биомасе увек се сужава ка врху за фактор 10!'
        },
        {
          num: 2,
          statement: 'Колико спратова обично разликујемо у просторној структури букове или храстове шуме (приземни, зељасти, жбунови, ниже дрвеће, високо дрвеће)?',
          step1Label: 'Корак 1: Која два дела граде сваки екосистем?',
          step1Options: [
            { val: 'ok', text: 'Биотоп (неживо станиште) + Биоценоза (жива заједница)' },
            { val: 'bad1', text: 'Сунце + једно зрно песка' },
            { val: 'bad2', text: 'Само месоједи' }
          ],
          step2Label: 'Корак 2: Шта је еколошка ниша?',
          step2Options: [
            { val: 'ok', text: 'Начин живота и „улога“ врсте (где, кад и чиме се храни)' },
            { val: 'bad1', text: 'Врста отровне печурке' },
            { val: 'bad2', text: 'Боја стабла' }
          ],
          answerVal: 5,
          answerUnit: 'спратова',
          altAnswers: [],
          unitChoices: ['спратова', 'kg', 'дана'],
          fullSolutionHtml: 'Разликујемо <strong>5 спратова</strong> шуме: приземни, зељасти, жбунасти, ниже дрвеће и високе крошње!',
          trick: 'Од земље ка небу: 5 спратова живота у шуми!'
        },
        {
          num: 3,
          statement: 'У ланцу исхране: кукуруз (8.000 kg) → миш (I ред) → змија (II ред) → сова (III ред), колико килограма змија (II ред) може да се одржи по правилу 10%?',
          step1Label: 'Корак 1: Који је назив односа између две врсте које се такмиче за исти ресурс (нпр. амброзија и кукуруз)?',
          step1Options: [
            { val: 'ok', text: 'Компетиција (у оквиру биотичких коакција)' },
            { val: 'bad1', text: 'Гутација' },
            { val: 'bad2', text: 'Абиотичка акција' }
          ],
          step2Label: 'Корак 2: Како стижемо од произвођача до II реда (змија)?',
          step2Options: [
            { val: 'ok', text: 'Два скока по 10%: ÷ 10 (I ред), па још ÷ 10 (II ред)' },
            { val: 'bad1', text: 'Множимо са 10 два пута' },
            { val: 'bad2', text: 'Делимо са 2' }
          ],
          answerVal: 80,
          answerUnit: 'kg',
          altAnswers: [],
          unitChoices: ['kg', 'спратова', 'cm'],
          fullSolutionHtml: 'Мишеви (I ред): 8.000 ÷ 10 = 800 kg.<br>Змије (II ред): 800 ÷ 10 = <strong>80 kg</strong> (а сове само 8 kg!).',
          trick: 'Свака стрелица у ланцу смањује биомасу десет пута!'
        },
        {
          num: 4,
          statement: 'Ког датума у априлу се широм планете обележава Дан планете Земље (упиши само број дана у месецу)?',
          step1Label: 'Корак 1: Који дан у мају прати исти тај број дана за биодиверзитет?',
          step1Options: [
            { val: 'ok', text: '22. март (Воде), 22. април (Земља), 22. мај (Биодиверзитет)' },
            { val: 'bad1', text: '1. јануар' },
            { val: 'bad2', text: '31. фебруар' }
          ],
          step2Label: 'Корак 2: Која група организама затвара ланце исхране враћајући минерале у биотоп?',
          step2Options: [
            { val: 'ok', text: 'Разлагачи (сапротрофне бактерије и гљиве)' },
            { val: 'bad1', text: 'Орлови' },
            { val: 'bad2', text: 'Вируси' }
          ],
          answerVal: 22,
          answerUnit: 'април',
          altAnswers: [],
          unitChoices: ['април', 'kg', 'спратова'],
          fullSolutionHtml: 'Сва три велика пролећна еко-празника падају <strong>22.</strong> у месецу (22.03 Воде, <strong>22.04 Дан Земље</strong>, 22.05 Биодиверзитет)!',
          trick: 'Магични број еко-календара: 22!'
        }
      ]
    },
    ch3: {
      title: 'Тест 3 (Клет III): Наслеђивање и еволуција',
      subtitle: 'Провера Теме III (Клет 22–26: ДНК и хромозоми 2n vs n, наследне и стечене особине, варијабилност, Дарвинова селекција, дивљи купус и мимикрија).',
      tasks: [
        {
          num: 1,
          statement: 'Телесне ћелије човека имају 46 хромозома. Колико хромозома садржи људска полна ћелија (јајна ћелија или сперматозоид)?',
          step1Label: 'Корак 1: Зашто полне ћелије имају упола мање хромозома?',
          step1Options: [
            { val: 'ok', text: 'Да би при оплођењу (23 + 23) зигот поново имао тачно 46' },
            { val: 'bad1', text: 'Зато што су им испали при трчању' },
            { val: 'bad2', text: 'Да би биле стечене особине' }
          ],
          step2Label: 'Корак 2: Који молекул у једру носи упутство у виду гена?',
          step2Options: [
            { val: 'ok', text: 'ДНК (дезоксирибонуклеинска киселина)' },
            { val: 'bad1', text: 'Хитин' },
            { val: 'bad2', text: 'Пеницилин' }
          ],
          answerVal: 23,
          answerUnit: 'хромозома',
          altAnswers: [],
          unitChoices: ['хромозома', 'сорти', 'cm'],
          fullSolutionHtml: 'Полна ћелија има <strong>23 хромозома</strong> (половину од 46). Спајањем настаје зигот са 46!',
          trick: 'Полна ћелија = ½ телесне (46 ÷ 2 = 23).'
        },
        {
          num: 2,
          statement: 'Телесна ћелија мачке има 38 хромозома. Након спајања јајне ћелије и сперматозоида мачке, колико хромозома ће имати новонастали ЗИГОТ?',
          step1Label: 'Корак 1: Колико хромозома доноси јајна, а колико сперматозоид мачке?',
          step1Options: [
            { val: 'ok', text: 'Свака по 19 хромозома (19 + 19 = 38 у зиготу)' },
            { val: 'bad1', text: 'Свака по 38 па зигот има 76' },
            { val: 'bad2', text: 'По 100 хромозома' }
          ],
          step2Label: 'Корак 2: Која особина од понуђених се НЕ може наследити?',
          step2Options: [
            { val: 'ok', text: 'Научен страни језик и вештина свирања гитаре (стечена)' },
            { val: 'bad1', text: 'Крвна група' },
            { val: 'bad2', text: 'Боја очију' }
          ],
          answerVal: 38,
          answerUnit: 'хромозома',
          altAnswers: [],
          unitChoices: ['хромозома', 'сорти', 'cm'],
          fullSolutionHtml: 'Оплођени зигот увек поново успоставља пун број хромозома врсте: <code>19 + 19 = <strong>38</strong></code>!',
          trick: 'Пази да не преполовиш кад те питају за ЗИГОТ — зигот има пун број!'
        },
        {
          num: 3,
          statement: 'Од једне дивље биљке — дивљег купуса — човек је вештачком селекцијом створио купус, кељ, прокељ, карфиол, броколи и келерабу. Колико је то укупно набројаних гајених сорти?',
          step1Label: 'Корак 1: Која врста селекције је створила ових 6 сорти поврћа?',
          step1Options: [
            { val: 'ok', text: 'Вештачка селекција (човек је бирао особине које жели)' },
            { val: 'bad1', text: 'Природна селекција у чађавој шуми' },
            { val: 'bad2', text: 'Ендосимбиоза бактерија' }
          ],
          step2Label: 'Корак 2: Од ког дела дивљег купуса је настала келераба?',
          step2Options: [
            { val: 'ok', text: 'Од задебљалог стабла' },
            { val: 'bad1', text: 'Од цвета (као карфиол)' },
            { val: 'bad2', text: 'Од бочних пупољака (као прокељ)' }
          ],
          answerVal: 6,
          answerUnit: 'сорти',
          altAnswers: [],
          unitChoices: ['сорти', 'хромозома', 'cm'],
          fullSolutionHtml: 'Човек је вештачком селекцијом створио свих <strong>6 сорти</strong> (купус, кељ, прокељ, карфиол, броколи, келераба) од истог претка!',
          trick: 'Дивљи купус је најчувенији школски пример вештачке селекције.'
        },
        {
          num: 4,
          statement: 'Крупни тропски инсекти паличњаци, мајстори мимикрије који изгледају као гранчице, могу нарасти и до колико центиметара дужине?',
          step1Label: 'Корак 1: Како се зове појава да се нека женка паличњака размножи без мужјака?',
          step1Options: [
            { val: 'ok', text: 'Партеногенеза' },
            { val: 'bad1', text: 'Пастеризација' },
            { val: 'bad2', text: 'Контракција' }
          ],
          step2Label: 'Корак 2: Шта је узрок промене боје лептира брезовог грба на тамној кори?',
          step2Options: [
            { val: 'ok', text: 'Природна селекција (тамни лакше измичу птицама)' },
            { val: 'bad1', text: 'Вештачко фарбање' },
            { val: 'bad2', text: 'Антибиотици' }
          ],
          answerVal: 50,
          answerUnit: 'cm',
          altAnswers: [],
          unitChoices: ['cm', 'хромозома', 'сорти'],
          fullSolutionHtml: 'Велики тропски паличњаци достижу дужину и до <strong>50 cm</strong> — прави живи штапићи у крошњи!',
          trick: 'Мимикрија + партеногенеза = супермоћи паличњака!'
        }
      ]
    },
    ch4: {
      title: 'Тест 4 (Клет IV): Порекло и разноврсност живота',
      subtitle: 'Провера Теме IV (Клет 27–29: хронологија Земље, ендосимбиоза, LUCA, 3 домена, Карл Лине и 7 таксономских категорија класификације).',
      tasks: [
        {
          num: 1,
          statement: 'Пре колико милијарди година је према научним подацима настала планета Земља (упиши децимални број, нпр. 4,5)?',
          step1Label: 'Корак 1: Када је настао живи свет у праокеану?',
          step1Options: [
            { val: 'ok', text: 'Пре више од 4 милијарде година (Милер–Јури оглед 1953)' },
            { val: 'bad1', text: 'Пре 200 година' },
            { val: 'bad2', text: 'Пре Великог праска' }
          ],
          step2Label: 'Корак 2: Која група организама је пре 3,8 млрд год. направила O₂ и озон?',
          step2Options: [
            { val: 'ok', text: 'Цијанобактерије (строматолити) путем фотосинтезе' },
            { val: 'bad1', text: 'Пантљичаре' },
            { val: 'bad2', text: 'Сисари' }
          ],
          answerVal: 4.5,
          answerUnit: 'млрд год.',
          altAnswers: [],
          unitChoices: ['млрд год.', 'домена', 'категорија'],
          fullSolutionHtml: 'Велики прасак ~13,7 млрд → Сунце ~5 млрд → <strong>Земља 4,5 милијарди година</strong>!',
          trick: 'Земља 4,5 · Живот >4 · O₂ 3,8 · Еукариоти 2 млрд год.'
        },
        {
          num: 2,
          statement: 'Колико има домена живота који се гранају из заједничког корена LUCA на савременом „Дрвету живота“ (бактерије, архее, еукариоти)?',
          step1Label: 'Корак 1: Како се зове теорија по којој су митохондрије и хлоропласти некада били бактерије?',
          step1Options: [
            { val: 'ok', text: 'Теорија ендосимбиозе (~пре 2 милијарде година)' },
            { val: 'bad1', text: 'Теорија антибиограма' },
            { val: 'bad2', text: 'Теорија гутације' }
          ],
          step2Label: 'Корак 2: Зашто смо сигурни у ендосимбиозу?',
          step2Options: [
            { val: 'ok', text: 'Обе органеле имају сопствену кружну ДНК и две мембране' },
            { val: 'bad1', text: 'Обе производе антибиотике' },
            { val: 'bad2', text: 'Виде се са Месеца голим оком' }
          ],
          answerVal: 3,
          answerUnit: 'домена',
          altAnswers: [],
          unitChoices: ['домена', 'млрд год.', 'категорија'],
          fullSolutionHtml: 'Сва бића на Земљи припадају укупно <strong>3 домена</strong>: Бактерије, Архее и Еукариоти!',
          trick: 'Бактерије + Архее (оба прокариоти) + Еукариоти = 3 домена.'
        },
        {
          num: 3,
          statement: 'Колико основних таксономских категорија од Царства до Врсте чини класичну Линеову систематику (Царство → Тип → Класа → Ред → Породица → Род → Врста)?',
          step1Label: 'Корак 1: Који научник је увео двојну латинску номенклатуру (нпр. Canis lupus)?',
          step1Options: [
            { val: 'ok', text: 'Карл Лине (шведски природњак XVIII века)' },
            { val: 'bad1', text: 'Александар Флеминг' },
            { val: 'bad2', text: 'Игнац Семелвајс' }
          ],
          step2Label: 'Корак 2: Која категорија је најужа и обухвата јединке које се укрштају и дају плодно потомство?',
          step2Options: [
            { val: 'ok', text: 'Врста' },
            { val: 'bad1', text: 'Царство' },
            { val: 'bad2', text: 'Класа' }
          ],
          answerVal: 7,
          answerUnit: 'категорија',
          altAnswers: [],
          unitChoices: ['категорија', 'домена', 'млрд год.'],
          fullSolutionHtml: 'Класичну Линеову хијерархију чини <strong>7 категорија</strong>: Царство, Тип (раздео), Класа, Ред, Породица, Род и Врста!',
          trick: 'Од широког Царства до једне Врсте има 7 степеника!'
        },
        {
          num: 4,
          statement: 'У латинском називу сваке биолошке врсте (бинарна номенклатура, нпр. Canis lupus или Homo sapiens), од колико речи се састоји име врсте?',
          step1Label: 'Корак 1: Шта представља прва реч у имену „Canis lupus“?',
          step1Options: [
            { val: 'ok', text: 'Назив РОДА (пише се великим почетним словом)' },
            { val: 'bad1', text: 'Број хромозома' },
            { val: 'bad2', text: 'Назив државе у којој живи' }
          ],
          step2Label: 'Корак 2: Који је чувени прелазни фосил између гмизаваца (диносауруса) и птица?',
          step2Options: [
            { val: 'ok', text: 'Археоптерикс (перје и крила + зуби и дуг коштани реп)' },
            { val: 'bad1', text: 'Парамецијум' },
            { val: 'bad2', text: 'Салмонела' }
          ],
          answerVal: 2,
          answerUnit: 'речи',
          altAnswers: [],
          unitChoices: ['речи', 'домена', 'категорија'],
          fullSolutionHtml: 'Двојна (бинарна) номенклатура увек користи тачно <strong>2 речи</strong>: назив рода + назив врсте!',
          trick: 'Бинарна = две речи (Род + врста)!'
        }
      ]
    },
    ch5: {
      title: 'Тест 5 (Клет V): Човек и здравље',
      subtitle: 'Провера Теме V (Клет 30–33: салмонела >55 °C, Флеминг 1928, правила антибиотика, прва помоћ 194 и крпељ/сунчаница, климатске промене и алкохолизам).',
      tasks: [
        {
          num: 1,
          statement: 'Најнижа температура изнад које термичка обрада хране (око 30 минута) уништава бактерију САЛМОНЕЛУ износи колико °C (замрзивач је НЕ убија!)?',
          step1Label: 'Корак 1: Шта замрзавање на −18 °C уради салмонели?',
          step1Options: [
            { val: 'ok', text: 'Само је успори/успава — чим се одмрзне, поново је активна!' },
            { val: 'bad1', text: 'Потпуно је уништи за 5 секунди' },
            { val: 'bad2', text: 'Претвори је у витамин C' }
          ],
          step2Label: 'Корак 2: Која болест се преноси зараженим крпељем?',
          step2Options: [
            { val: 'ok', text: 'Борелиоза (Лајмска болест)' },
            { val: 'bad1', text: 'Салмонелоза' },
            { val: 'bad2', text: 'Прехлада' }
          ],
          answerVal: 55,
          answerUnit: '°C',
          altAnswers: [],
          unitChoices: ['°C', 'год.', 'број'],
          fullSolutionHtml: 'Салмонела угине тек при загревању изнад <strong>55 °C</strong> (сигурно кување и печење!). Замрзивач је НЕ убија!',
          trick: 'Увек добро скувај или испеци месо и јаја (> 55 °C / 70 °C)!'
        },
        {
          num: 2,
          statement: 'Које године је Александар Флеминг открио први антибиотик — пеницилин?',
          step1Label: 'Корак 1: Против чега антибиотици НИКАДА не делују?',
          step1Options: [
            { val: 'ok', text: 'Против вируса (грип, прехлада)' },
            { val: 'bad1', text: 'Против бактеријске упале грла' },
            { val: 'bad2', text: 'Против бацила туберкулозе' }
          ],
          step2Label: 'Корак 2: Зашто мора да се попије цела преписана терапија (5–7 дана)?',
          step2Options: [
            { val: 'ok', text: 'Да не преживе отпорне бактерије и створе резистенцију' },
            { val: 'bad1', text: 'Да би престала фотосинтеза' },
            { val: 'bad2', text: 'Само зато да лекара не разочарамо' }
          ],
          answerVal: 1928,
          answerUnit: 'год.',
          altAnswers: [],
          unitChoices: ['год.', '°C', 'број'],
          fullSolutionHtml: '<strong>1928. године</strong> Александар Флеминг је открио пеницилин из плесни <em>Penicillium</em> — променио је медицину заувек!',
          trick: 'Флеминг 1928 · Антибиотик 5–7 дана до краја · Никад на вирусе!'
        },
        {
          num: 3,
          statement: 'Који је телефонски број Хитне медицинске помоћи у Републици Србији који зовемо при тешкој повреди, гушењу, тровању или топлотном удару?',
          step1Label: 'Корак 1: Шта НИКАДА не смемо ставити на крпеља док је у кожи?',
          step1Options: [
            { val: 'ok', text: 'Уље, крему, алкохол или бензин (поврати узрочника лајмске болести!)' },
            { val: 'bad1', text: 'Стерилну пинцету у амбуланти' },
            { val: 'bad2', text: 'Преглед лекара' }
          ],
          step2Label: 'Корак 2: Како одмах помажемо особи са сунчаницом или топлотним ударом?',
          step2Options: [
            { val: 'ok', text: 'Одмах у хлад, ослобађање одеће, хладне облоге и вода (ако је при свести)' },
            { val: 'bad1', text: 'Покрити је дебелим јорганом на сунцу' },
            { val: 'bad2', text: 'Терати је да трчи' }
          ],
          answerVal: 194,
          answerUnit: 'број',
          altAnswers: [],
          unitChoices: ['број', '°C', 'год.'],
          fullSolutionHtml: 'Хитна помоћ је <strong>194</strong> (192 полиција, 193 ватрогасци). Увек смирено опиши шта се десило и тачну адресу!',
          trick: 'Крпељ БЕЗ уља · Сунчаница → хлад · Хитна = 194!'
        },
        {
          num: 4,
          statement: 'У климатском правилу заштите коже од појачаног УВ зрачења: од 11 часова преподне до колико сати поподне не треба боравити на директном јаком сунцу (упиши сат: 16)?',
          step1Label: 'Корак 1: Како климатске промене утичу на заразне болести и здравље (Клет 32)?',
          step1Options: [
            { val: 'ok', text: 'Топлотни таласи исцрпљују срце, а топлије зиме шире крпеље и тиграсте комарце' },
            { val: 'bad1', text: 'Претварају све бактерије у витамине' },
            { val: 'bad2', text: 'Заустављају дисање биљака' }
          ],
          step2Label: 'Корак 2: Који орган и систем алкохол (Клет 33) највише разара код човека?',
          step2Options: [
            { val: 'ok', text: 'Нервни систем (мозак и рефлексе) и јетру (цироза)' },
            { val: 'bad1', text: 'Хлоропласте и стоме' },
            { val: 'bad2', text: 'Кљун и перје' }
          ],
          answerVal: 16,
          answerUnit: 'сати',
          altAnswers: [],
          unitChoices: ['сати', '°C', 'број'],
          fullSolutionHtml: 'Најјаче УВ зрачење је између <strong>11 и 16 сати</strong>! Избегавај директно сунце, носи шешир и реци НЕ алкохолу.',
          trick: 'Од 11 до 16 h = хлад и заштита · Алкохол трује мозак и јетру!'
        }
      ]
    }
  };

  var _state = {};

  function renderKontrolniView(hostEl, opts) {
    var activeChKey = (opts && opts.chapterKey && EXAM_CONFIGS[opts.chapterKey]) ? opts.chapterKey : 'ch1';
    var onBackHome = (opts && opts.onBackHome) ? opts.onBackHome : function () {};
    var onGradeSaved = (opts && opts.onGradeSaved) ? opts.onGradeSaved : function () {};
    var cfg = EXAM_CONFIGS[activeChKey];

    if (!_state[activeChKey]) {
      _state[activeChKey] = cfg.tasks.map(function () { return { s1: null, s2: null, ans: '', unit: null, checked: false, ok: false }; });
    }
    var st = _state[activeChKey];

    var tabHtml = Object.keys(EXAM_CONFIGS).map(function (k) {
      var c = EXAM_CONFIGS[k];
      return '<button class="btn ' + (k === activeChKey ? 'btn-coral' : 'btn-soft') + ' btn-sm k-tab-btn" data-k="' + k + '">' + c.title.split(':')[0] + '</button>';
    }).join('');

    var tasksHtml = cfg.tasks.map(function (t, idx) {
      var ts = st[idx];
      var s1Html = t.step1Options.map(function (o) {
        return '<button class="opt-btn ' + (ts.s1 === o.val ? 'selected' : '') + '" data-step="1" data-idx="' + idx + '" data-val="' + o.val + '">' + o.text + '</button>';
      }).join('');
      var s2Html = t.step2Options.map(function (o) {
        return '<button class="opt-btn ' + (ts.s2 === o.val ? 'selected' : '') + '" data-step="2" data-idx="' + idx + '" data-val="' + o.val + '">' + o.text + '</button>';
      }).join('');
      var unitHtml = t.unitChoices.map(function (u) {
        var active = (ts.unit || t.unitChoices[0]) === u;
        return '<button class="opt-btn ' + (active ? 'selected' : '') + '" style="padding:8px 14px;display:inline-flex;width:auto;" data-step="u" data-idx="' + idx + '" data-val="' + u + '">' + u + '</button>';
      }).join('');

      return '<div class="quiz-card k-task-card" id="k-card-' + idx + '">' +
        '<div class="q-badge">Задатак ' + t.num + ' / ' + cfg.tasks.length + '</div>' +
        '<div class="q-text">' + t.statement + '</div>' +
        '<div style="margin:10px 0;"><strong style="font-size:0.9rem;color:var(--teal-dark);">' + t.step1Label + '</strong><div class="options-grid" style="margin-top:6px;">' + s1Html + '</div></div>' +
        '<div style="margin:10px 0;"><strong style="font-size:0.9rem;color:var(--teal-dark);">' + t.step2Label + '</strong><div class="options-grid" style="margin-top:6px;">' + s2Html + '</div></div>' +
        '<div class="num-input-row" style="margin-top:12px;">' +
          '<input type="text" class="k-ans-inp" data-idx="' + idx + '" value="' + (ts.ans || '') + '" placeholder="Упиши број..." />' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + unitHtml + '</div>' +
          '<button class="btn btn-primary btn-sm k-check-one" data-idx="' + idx + '">Провери</button>' +
        '</div>' +
        '<div class="feedback-box ' + (ts.checked ? (ts.ok ? 'show good' : 'show bad') : '') + '" id="k-fb-' + idx + '">' +
          (ts.checked ? (ts.ok ? '<strong>Браво Нађа! 🌟</strong> ' + t.fullSolutionHtml : '<strong>Погледај поступак:</strong> ' + t.fullSolutionHtml + '<br><em>Трик: ' + t.trick + '</em>') : '') +
        '</div>' +
      '</div>';
    }).join('');

    hostEl.innerHTML =
      '<div class="lesson-toolbar"><button class="btn btn-soft btn-sm" id="k-back-home">← Назад на све области</button>' +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + tabHtml + '</div></div>' +
      '<section class="lesson-hero" style="margin-bottom:20px;">' +
        '<span class="hero-tag">📝 Школски тест знања</span>' +
        '<h1>' + cfg.title + '</h1>' +
        '<p>' + cfg.subtitle + '</p>' +
        '<div class="hero-cta-row"><button class="btn btn-coral" id="k-grade-all">📊 Оцени цео тест (1–5)</button>' +
        '<button class="btn btn-soft" id="k-reset">🔄 Поново</button></div>' +
        '<div id="k-summary" style="margin-top:14px;"></div>' +
      '</section>' +
      '<div class="kontrolni-grid">' + tasksHtml + '</div>';

    hostEl.querySelector('#k-back-home').addEventListener('click', onBackHome);
    hostEl.querySelectorAll('.k-tab-btn').forEach(function (b) {
      b.addEventListener('click', function () { renderKontrolniView(hostEl, { chapterKey: b.dataset.k, onBackHome: onBackHome, onGradeSaved: onGradeSaved }); });
    });

    hostEl.querySelectorAll('.k-task-card .opt-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        var idx = Number(b.dataset.idx);
        var step = b.dataset.step;
        if (step === '1') st[idx].s1 = b.dataset.val;
        if (step === '2') st[idx].s2 = b.dataset.val;
        if (step === 'u') st[idx].unit = b.dataset.val;
        var parent = b.parentElement;
        parent.querySelectorAll('.opt-btn').forEach(function (x) { x.classList.remove('selected'); });
        b.classList.add('selected');
      });
    });

    hostEl.querySelectorAll('.k-ans-inp').forEach(function (inp) {
      inp.addEventListener('input', function () {
        st[Number(inp.dataset.idx)].ans = inp.value;
      });
    });

    function evalOne(idx, celebrate) {
      var t = cfg.tasks[idx];
      var ts = st[idx];
      var raw = String(ts.ans || '').trim().replace(',', '.').replace(/[^\d.\-]/g, '');
      var num = parseFloat(raw);
      var numOk = !isNaN(num) && Math.abs(num - t.answerVal) <= 0.15;
      var uSel = ts.unit || t.unitChoices[0];
      var stepsOk = (ts.s1 === 'ok') && (ts.s2 === 'ok');
      var allOk = numOk && stepsOk && (uSel === t.answerUnit);
      ts.checked = true;
      ts.ok = allOk;
      var fb = hostEl.querySelector('#k-fb-' + idx);
      fb.className = 'feedback-box show ' + (allOk ? 'good' : 'bad');
      fb.innerHTML = allOk
        ? '<strong>Браво Нађа! 🌟 Сва три дела су тачна!</strong><br>' + t.fullSolutionHtml
        : '<strong>Провери поступак, избор корака или јединицу:</strong><br>' + t.fullSolutionHtml + '<br><em>Савет: ' + t.trick + '</em>';
      if (celebrate && window.Celebrate) {
        if (allOk) window.Celebrate.celebrateAnswer('Тачан задатак ' + t.num + '! 🌟', '+20 звездица!', true);
        else window.Celebrate.playGentleHintTone();
      }
      return allOk;
    }

    hostEl.querySelectorAll('.k-check-one').forEach(function (b) {
      b.addEventListener('click', function () { evalOne(Number(b.dataset.idx), true); });
    });

    hostEl.querySelector('#k-grade-all').addEventListener('click', function () {
      var correct = 0;
      cfg.tasks.forEach(function (_, idx) { if (evalOne(idx, false)) correct++; });
      var grade = correct >= 4 ? 5 : correct === 3 ? 4 : correct === 2 ? 3 : correct === 1 ? 2 : 1;
      onGradeSaved(activeChKey, grade, correct, cfg.tasks.length);
      var sumEl = hostEl.querySelector('#k-summary');
      sumEl.innerHTML = '<div class="feedback-box show ' + (grade >= 4 ? 'good' : 'bad') + '" style="margin-top:10px;"><strong>Резултат теста: ' + correct + ' / ' + cfg.tasks.length + ' · Школска оцена: ' + grade + '</strong></div>';
      if (grade >= 4 && window.Celebrate) {
        window.Celebrate.showVictoryModal('БРАВО НАЂА! Оцена ' + grade + '! 🏆', 'Освојила си ' + correct + ' од ' + cfg.tasks.length + ' задатака на тесту из Биологије!', onBackHome);
      }
    });

    hostEl.querySelector('#k-reset').addEventListener('click', function () {
      delete _state[activeChKey];
      renderKontrolniView(hostEl, { chapterKey: activeChKey, onBackHome: onBackHome, onGradeSaved: onGradeSaved });
    });

    if (window.Translit) window.Translit.applyToNode(hostEl);
  }

  return { renderKontrolniView: renderKontrolniView, EXAM_CONFIGS: EXAM_CONFIGS };
})();
