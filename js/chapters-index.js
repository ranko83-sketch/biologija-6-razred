/**
 * BIOLOGIJA 6 — Kompletan kurikulum (dz Milena Cvetkovic, ArhiKnjiga / Fondacija Alek Kavcic, 2024)
 * 5 tema · 13 interaktivnih lekcija · 5 kontrolnih testova
 */
window.SUBJECT_CONFIG = {
  key: 'nadja_biologija6_v1',
  subjectName: 'Биологија',
  gradeLabel: '6. разред',
  badge: '🧬 БИОЛОГИЈА ЗА 6. РАЗРЕД · ЦЕЛА КЊИГА',
  heroTitle: 'Научи Биологију за 6. разред кроз игру!',
  heroDesc: 'Од светлосног микроскопа и тајни ћелије, преко фотосинтезе и срца, до екосистема, еволуције и здравља — све са живим 60fps симулацијама, мини-играма, генератором задатака и Тестовима 1–5.',
  heroImage: 'media/bio-hero.jpg',
  heroVideo: 'media/hero-video.mp4',
  heroCaption: 'БИОЛОШКА ЛАБОРАТОРИЈА СА НАЂОМ 🔬',
  formulaDrawerTitle: '🔬 Брзи биолошки подсетник',
  lessonUnitSingular: 'лекција',
  lessonUnitFew: 'лекције',
  lessonUnitMany: 'лекција'
};

window.BookIndex = (function () {
  var LESSONS = [];

  var CHAPTERS = [
    {
      id: 'ch1',
      num: 1,
      icon: '🔬',
      color: '#059669',
      accentClass: 'ch-emerald',
      hotBadge: 'Микроскоп + Ћелија',
      shortTitle: 'Ћелија, микроскоп и гљиве',
      title: 'Тема 1: Ћелија, микроскоп, микроорганизми и гљиве',
      subtitle: 'Нивои организације живота, светлосни микроскоп (У = окулар × објектив), прокариоти vs еукариоти, амеба, квасци, Волвокс и царство гљива.',
      image: 'media/bio-cell.jpg',
      hasKontrolni: true,
      kontrolniKey: 'ch1',
      sidebarFormulas: [
        ['У = окулар × објектив', 'Ћелија → Ткиво → Орган → Систем → Организам'],
        ['Прокариоти: без једра', 'Биљка: целулозни зид + хлоропласти + вакуола'],
        ['Гљиве: хитински зид', 'Деоба бактерија: N = N₀ · 2ⁿ (сваких 20 min)']
      ]
    },
    {
      id: 'ch2',
      num: 2,
      icon: '🫀',
      color: '#e11d48',
      accentClass: 'ch-rose',
      hotBadge: 'Биљке + Животиње',
      shortTitle: 'Органи, фотосинтеза и крвоток',
      title: 'Тема 2: Грађа и процеси биљака и животиња',
      subtitle: 'Корен, стабло, лист (стоме и гутација), цвет, фотосинтеза и дисање, варење, алвеоле, 4 шупљине срца, бубрези, клоака и чудесне животиње.',
      image: 'media/bio-animals.jpg',
      hasKontrolni: true,
      kontrolniKey: 'ch2',
      sidebarFormulas: [
        ['CO₂ + H₂O + ☀️ → шећер + O₂', 'Дисање (увек): шећер + O₂ → CO₂ + H₂O + E'],
        ['32 стална зуба / 20 млечних', 'Алвеоле: 300 мил. (70 m²)'],
        ['Срце: Лева O₂ | Десна CO₂', 'Рибе 2 → Водоземци 3 → Сисари/птице 4']
      ]
    },
    {
      id: 'ch3',
      num: 3,
      icon: '🌲',
      color: '#16a34a',
      accentClass: 'ch-forest',
      shortTitle: 'Живот у екосистему',
      title: 'Тема 3: Живот у екосистему и односи исхране',
      subtitle: 'Биотоп + биоценоза = екосистем, спратовност шуме, еколошке нише, ланци и мреже исхране, пирамида биомасе (10%), еколошки фактори и календар.',
      image: 'media/bio-ecosystem.jpg',
      hasKontrolni: true,
      kontrolniKey: 'ch3',
      sidebarFormulas: [
        ['Екосистем = Биотоп + Биоценоза', 'Пирамида биомасе: ~10% по нивоу'],
        ['Произвођачи → Потрошачи → Разлагачи', 'Акције (абиотички) | Коакције (биотички)']
      ]
    },
    {
      id: 'ch4',
      num: 4,
      icon: '🧬',
      color: '#7c3aed',
      accentClass: 'ch-violet',
      hotBadge: 'ДНК + Селекција',
      shortTitle: 'Наслеђивање и еволуција',
      title: 'Тема 4: Наслеђивање особина и еволуција',
      subtitle: 'ДНК и гени, телесне (2n) и полне (n) ћелије, наследне vs стечене особине, варијабилност, Дарвинова природна селекција, вештачка селекција и мимикрија.',
      image: 'media/bio-4-2-selection.jpg',
      hasKontrolni: true,
      kontrolniKey: 'ch4',
      sidebarFormulas: [
        ['Полне ћелије: ½ ДНК (n)', 'Телесна ћелија & Зигот: пуна ДНК (2n)'],
        ['Природна vs Вештачка селекција', 'Дивљи купус → 6 гајених сорти!']
      ]
    },
    {
      id: 'ch5',
      num: 5,
      icon: '🩺',
      color: '#0284c7',
      accentClass: 'ch-sky',
      hotBadge: 'Земља + Здравље',
      shortTitle: 'Порекло живота и здравље',
      title: 'Тема 5: Порекло живота, Дрво живота и Човек и здравље',
      subtitle: 'Праокеан и строматолити, ендосимбиоза митохондрија и хлоропласта, Дрво живота (LUCA), заразне болести (салмонела, борелија, куга) и правила за антибиотике.',
      image: 'media/bio-4-2-selection.jpg',
      hasKontrolni: true,
      kontrolniKey: 'ch5',
      sidebarFormulas: [
        ['Земља: 4,5 млрд · Живот: >4 млрд', 'Строматолити 3,8 млрд → O₂ + Озон'],
        ['Ендосимбиоза (~2 млрд год.)', 'Антибиотици: НИКАД на вирусе · 5–7 дана']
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
