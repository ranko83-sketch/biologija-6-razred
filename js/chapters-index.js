/**
 * BIOLOGIJA 6 — Kompletan kurikulum po udzbeniku Klett (Biologija 6, Sesto izmenjeno izdanje, 2023)
 * Autori: dr Goran Koricanac, dr Marina Djurisic, dr Danijela Radivojevic, Dragana Jesic
 * 5 tema · 33 lekcije (16 interaktivnih modula) · 5 kontrolnih testova (Sistematizacije I–V)
 */
window.SUBJECT_CONFIG = {
  key: 'nadja_biologija6_v1',
  subjectName: 'Биологија',
  gradeLabel: '6. разред',
  badge: '🧬 БИОЛОГИЈА ЗА 6. РАЗРЕД · УЏБЕНИК КЛЕТ (33 ЛЕКЦИЈЕ)',
  heroTitle: 'Научи Биологију 6 по уџбенику Клет — кроз игру!',
  heroDesc: 'Комплетан распоред по <strong>Биологији 6 (Клет)</strong>: свих <strong>5 тема и 33 лекције</strong> (од грађе тела, 7 система органа и Волвокса до ћелије, екосистема, еволуције, Дрвета живота, прве помоћи и здравља) — уз 60fps симулације, скице лекција, мини-игре, генератор задатака и Тестове 1–5.',
  heroImage: 'media/bio-hero.jpg',
  heroVideo: 'media/hero-video.mp4',
  heroCaption: 'БИОЛОШКА ЛАБОРАТОРИЈА СА НАЂОМ · КЛЕТ 6 🔬',
  formulaDrawerTitle: '🔬 Брзи биолошки подсетник (Клет 6)',
  lessonUnitSingular: 'модул',
  lessonUnitFew: 'модула',
  lessonUnitMany: 'модула'
};

window.BookIndex = (function () {
  var LESSONS = [];

  var CHAPTERS = [
    {
      id: 'ch1',
      num: 1,
      icon: '🧬',
      color: '#059669',
      accentClass: 'ch-emerald',
      hotBadge: 'Клет 1–13 · 8 делова',
      shortTitle: 'Јединство грађе и функције',
      title: 'Тема I: Јединство грађе и функције као основа живота',
      subtitle: 'Спољашња/унутрашња грађа и 7 система органа (1–3) → једноћелијски и Волвокс (4–5) → биљке, животиње, гљиве и животни процеси (6–9) → откриће микроскопа, грађа и типови ћелије, фотосинтеза и дисање (10–13).',
      image: 'media/bio-cell.jpg',
      hasKontrolni: true,
      kontrolniKey: 'ch1',
      sidebarFormulas: [
        ['7 система органа човека', 'Ћелија → Ткиво → Орган → Систем → Организам'],
        ['У = окулар × објектив', 'Биљка = целулоза + хлоропласт | Гљива = хитин'],
        ['CO₂ + H₂O + ☀️ → шећер + O₂', 'Деоба бактерија: N = N₀ · 2ⁿ (на ~20 min)']
      ]
    },
    {
      id: 'ch2',
      num: 2,
      icon: '🌲',
      color: '#16a34a',
      accentClass: 'ch-forest',
      hotBadge: 'Клет 14–21 · 2 дела',
      shortTitle: 'Живот у екосистему',
      title: 'Тема II: Живот у екосистему',
      subtitle: 'Станиште и популација (14), екосистем и еколошке нише (15), адаптације и животне форме (16), ланци исхране и правило 10% (17), абиотички/биотички/антропогени фактори и заштита природе (18–21).',
      image: 'media/bio-ecosystem.jpg',
      hasKontrolni: true,
      kontrolniKey: 'ch2',
      sidebarFormulas: [
        ['Екосистем = Биотоп + Биоценоза', 'Пирамида биомасе: ~10% по нивоу'],
        ['Произвођачи → Потрошачи → Разлагачи', 'Акције (абиотички) | Коакције (биотички)']
      ]
    },
    {
      id: 'ch3',
      num: 3,
      icon: '🦋',
      color: '#7c3aed',
      accentClass: 'ch-violet',
      hotBadge: 'Клет 22–26 · 2 дела',
      shortTitle: 'Наслеђивање и еволуција',
      title: 'Тема III: Наслеђивање и еволуција',
      subtitle: 'Улога ДНК, гена и полних (n) vs телесних (2n) ћелија (22), утицај спољашње средине (23), индивидуална варијабилност (24), Дарвинова природна селекција и вештачка селекција (25–26).',
      image: 'media/bio-4-2-selection.jpg',
      hasKontrolni: true,
      kontrolniKey: 'ch3',
      sidebarFormulas: [
        ['Полне ћелије: ½ ДНК (n = 23)', 'Телесна ћелија & Зигот: пуна ДНК (2n = 46)'],
        ['Природна vs Вештачка селекција', 'Дивљи купус → 6 гајених сорти!']
      ]
    },
    {
      id: 'ch4',
      num: 4,
      icon: '🌍',
      color: '#e11d48',
      accentClass: 'ch-rose',
      hotBadge: 'Клет 27–29 · 2 дела',
      shortTitle: 'Порекло и разноврсност живота',
      title: 'Тема IV: Порекло и разноврсност живота',
      subtitle: 'Постанак живота на Земљи (праокеан, строматолити, ендосимбиоза — 27), Дарвиново „Дрво живота“ и LUCA (28), Линеова класификација у 7 категорија и 3 домена/5 царстава (29).',
      image: 'media/bio-evolution-health.jpg',
      hasKontrolni: true,
      kontrolniKey: 'ch4',
      sidebarFormulas: [
        ['Земља: 4,5 млрд · Живот: >4 млрд', 'Строматолити 3,8 млрд → O₂ + Озон'],
        ['Ендосимбиоза (~2 млрд год.)', 'Царство → Тип → Класа → Ред → Породица → Род → Врста']
      ]
    },
    {
      id: 'ch5',
      num: 5,
      icon: '🩺',
      color: '#0284c7',
      accentClass: 'ch-sky',
      hotBadge: 'Клет 30–33 · 2 дела',
      shortTitle: 'Човек и здравље',
      title: 'Тема V: Човек и здравље',
      subtitle: 'Бактерије и заразне болести / правила за антибиотике (30), Прва помоћ — повреде, убоди, тровања храном, сунчаница и топлотни удар (31), климатске промене и здравље (32), алкохолизам и зависности (33).',
      image: 'media/bio-5-2-health.jpg',
      hasKontrolni: true,
      kontrolniKey: 'ch5',
      sidebarFormulas: [
        ['Антибиотици: НИКАД на вирусе · 5–7 дана', 'Салмонела: >55 °C · замрзавање НЕ убија!'],
        ['Прва помоћ: 194 · Сунчаница/удар → хлад', 'Алкохол штети јетри, мозгу и рефлексима!']
      ]
    }
  ];

  function registerLessons(list) {
    list.forEach(function (item) {
      LESSONS.push(item);
      var ch = getChapter(item.chapterId);
      if (ch) {
        if (!ch.lessons) ch.lessons = [];
        ch.lessons.push(item);
      }
    });
  }

  function getChapter(id) {
    for (var i = 0; i < CHAPTERS.length; i++) {
      if (CHAPTERS[i].id === id) return CHAPTERS[i];
    }
    return null;
  }

  function getLesson(id) {
    for (var i = 0; i < LESSONS.length; i++) {
      if (LESSONS[i].id === id) return LESSONS[i];
    }
    return null;
  }

  function getChapterOfLesson(id) {
    var l = getLesson(id);
    return l ? getChapter(l.chapterId) : null;
  }

  function getNextLesson(id) {
    for (var i = 0; i < LESSONS.length - 1; i++) {
      if (LESSONS[i].id === id) return LESSONS[i + 1];
    }
    return null;
  }

  function getPrevLesson(id) {
    for (var i = 1; i < LESSONS.length; i++) {
      if (LESSONS[i].id === id) return LESSONS[i - 1];
    }
    return null;
  }

  function getNextInChapter(id) {
    var cur = getLesson(id);
    var ch = cur ? getChapter(cur.chapterId) : null;
    if (!ch || !ch.lessons) return null;
    for (var i = 0; i < ch.lessons.length - 1; i++) {
      if (ch.lessons[i].id === id) return ch.lessons[i + 1];
    }
    return null;
  }

  function getPrevInChapter(id) {
    var cur = getLesson(id);
    var ch = cur ? getChapter(cur.chapterId) : null;
    if (!ch || !ch.lessons) return null;
    for (var i = 1; i < ch.lessons.length; i++) {
      if (ch.lessons[i].id === id) return ch.lessons[i - 1];
    }
    return null;
  }

  return {
    CHAPTERS: CHAPTERS,
    ALL_LESSONS: LESSONS,
    registerLessons: registerLessons,
    getChapter: getChapter,
    getLesson: getLesson,
    getChapterOfLesson: getChapterOfLesson,
    getNextLesson: getNextLesson,
    getPrevLesson: getPrevLesson,
    getNextInChapter: getNextInChapter,
    getPrevInChapter: getPrevInChapter
  };
})();
