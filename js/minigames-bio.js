/**
 * BIOLOGIJA 6 — Interaktivne mini-igre za svih 13 lekcija (1-1 .. 5-2)
 */
window.MiniGames = (function () {
  var _games = {};

  function mountMatchGame(container, cfg) {
    var score = 0;
    var items = cfg.items.slice();
    function render() {
      var cards = items.map(function (it, idx) {
        var btns = cfg.cats.map(function (cat) {
          var cls = it.done ? (it.pick === cat.id ? (cat.id === it.cat ? 'mg-ok' : 'mg-bad') : '') : '';
          return '<button class="btn btn-sm ' + (it.done && cat.id === it.cat ? 'btn-primary' : 'btn-soft') + ' ' + cls + '" data-idx="' + idx + '" data-cat="' + cat.id + '">' + cat.label + '</button>';
        }).join('');
        return '<div class="mg-row" style="background:#fff;border:1.5px solid var(--border);border-radius:14px;padding:12px 14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">' +
          '<div style="font-weight:800;flex:1 1 220px;">' + it.text + '</div>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + btns + '</div></div>';
      }).join('');
      container.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">' +
          '<strong>Погодака: ' + score + ' / ' + items.length + '</strong>' +
          '<button class="btn btn-soft btn-sm" id="mg-reset">🔄 Понови игру</button>' +
        '</div>' +
        '<div style="display:grid;gap:8px;">' + cards + '</div>';

      container.querySelector('#mg-reset').addEventListener('click', function () {
        score = 0; items.forEach(function (x) { x.done = false; x.pick = null; }); render();
      });
      container.querySelectorAll('button[data-cat]').forEach(function (b) {
        b.addEventListener('click', function () {
          var idx = Number(b.dataset.idx);
          var it = items[idx];
          if (it.done) return;
          it.done = true; it.pick = b.dataset.cat;
          if (b.dataset.cat === it.cat) {
            score++;
            if (window.Celebrate) window.Celebrate.celebrateAnswer('Тачно! ⭐', it.note || 'Одличан избор!', score === items.length);
          } else {
            if (window.Celebrate) window.Celebrate.playGentleHintTone();
          }
          render();
        });
      });
      if (window.Translit) window.Translit.applyToNode(container);
    }
    render();
    return function () {};
  }

  _games['game-1-1'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'opt', label: '🔍 Оптички део' }, { id: 'meh', label: '⚙️ Механички део' }],
      items: [
        { text: 'Окулар (5× – 20×)', cat: 'opt', note: 'Оптички део близу ока!' },
        { text: 'Објективи (10× / 40× / 100×)', cat: 'opt', note: 'Објективи су на револверу!' },
        { text: 'Сточић са држачима препарата', cat: 'meh', note: 'Држи стакалце на месту.' },
        { text: 'Велики и мали завртањ (макро/микро)', cat: 'meh', note: 'Изоштрава слику померањем!' },
        { text: 'Кондензор и огледало/сијалица', cat: 'opt', note: 'Усмерава сноп светлости!' }
      ]
    });
  };

  _games['game-1-2'] = function (el) {
    return mountMatchGame(el, {
      cats: [
        { id: 'b', label: '🌿 Биљка' },
        { id: 'g', label: '🍄 Гљива' },
        { id: 'p', label: '🦠 Бактерија' },
        { id: 'z', label: '🐾 Животиња' }
      ],
      items: [
        { text: 'Има целулозни зид, хлоропласте и велику вакуолу', cat: 'b' },
        { text: 'Има једро и зид од ХИТИНА, али нема хлоропласте', cat: 'g' },
        { text: 'Нема организовано једро (прокариот), ДНК плута у цитоплазми', cat: 'p' },
        { text: 'Нема ћелијски зид ни хлоропласте, има једро и митохондрије', cat: 'z' }
      ]
    });
  };

  _games['game-1-3'] = function (el) {
    return mountMatchGame(el, {
      cats: [
        { id: 'am', label: 'Амеба' },
        { id: 'eu', label: 'Еуглена' },
        { id: 'par', label: 'Парамецијум' },
        { id: 'kvas', label: 'Квасац' }
      ],
      items: [
        { text: 'Креће се лажним ножицама и има контрактилну вакуолу', cat: 'am' },
        { text: 'Има бич и хлоропласте (аутотроф дању, хетеротроф ноћу)', cat: 'eu' },
        { text: 'Плива хиљадама ситних трепљи (цилија)', cat: 'par' },
        { text: 'Размножава се пупљењем и пуни балон гасом CO₂', cat: 'kvas' }
      ]
    });
  };

  _games['game-1-4'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'ok', label: '🧺 Јестива (у корпу)' }, { id: 'no', label: '☠️ Отровна / Не дирај!' }],
      items: [
        { text: 'Зелена пупавка (смртоносна, уништава јетру)', cat: 'no' },
        { text: 'Вргањ (цењена шумска печурка)', cat: 'ok' },
        { text: 'Лудара (месо јој на пресеку поплави)', cat: 'no' },
        { text: 'Лисичарка (наранџасто-жута печурка)', cat: 'ok' },
        { text: 'Мухара (црвена са белим тачкицама)', cat: 'no' }
      ]
    });
  };

  _games['game-2-1'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'veg', label: '🌱 Вегетативни део' }, { id: 'rep', label: '🌸 Цвет / Плод' }, { id: 'rec', label: '🏆 Биљни рекордер' }],
      items: [
        { text: 'Кртола кромпира и главица лука (подземна стабла)', cat: 'veg' },
        { text: 'Прашници (полен) и тучак (семени заметак)', cat: 'rep' },
        { text: 'Наталијина рамонда — оживљава после дуге суше', cat: 'rec' },
        { text: 'Секвоја (до 120 m) и Рафлезија (цвет од 1,5 m)', cat: 'rec' },
        { text: 'Лист са стомама за размену гасова и гутацију', cat: 'veg' }
      ]
    });
  };

  _games['game-2-2'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'var', label: '🍎 Варење' }, { id: 'dis', label: '🫁 Дисање' }, { id: 'krv', label: '❤️ Крвоток' }],
      items: [
        { text: 'Усна дупља (32 зуба) → једњак → желудац → танко црево', cat: 'var' },
        { text: '300 милиона алвеола укупне површине 70 m²', cat: 'dis' },
        { text: 'Артерије (ОД срца), аорта, вене (КА срцу)', cat: 'krv' },
        { text: 'Јетра и панкреас луче сокове у дванаестопалачно црево', cat: 'var' },
        { text: 'Птице и сисари имају срце са 4 шупљине', cat: 'krv' }
      ]
    });
  };

  _games['game-2-3'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'izl', label: '💧 Излучивање' }, { id: 'raz', label: '🥚 Размножавање' }, { id: 'cud', label: '🦆 Чудо природе' }],
      items: [
        { text: 'Бубрези → мокраћоводи → бешика → мокраћна цев', cat: 'izl' },
        { text: 'Кљунар — сисар са кљуном који леже јаја', cat: 'cud' },
        { text: 'Морска звезда се обнавља регенерацијом, а хидра пупљењем', cat: 'raz' },
        { text: 'Стаклена жаба (провидан стомак) и риба скакачица (60 cm)', cat: 'cud' },
        { text: 'Кишна глиста и пуж су хермафродити', cat: 'raz' }
      ]
    });
  };

  _games['game-3-1'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'bt', label: '⛰️ Биотоп' }, { id: 'bc', label: '🦊 Биоценоза' }, { id: 'nis', label: '🐦 Ниша / Форма' }],
      items: [
        { text: 'Светлост, температура, земљиште и влага шуме', cat: 'bt' },
        { text: 'Све букве, вргањи, веверице, сове и зечеви заједно', cat: 'bc' },
        { text: 'Различите птице певачице на различитим гранама исте смреке', cat: 'nis' },
        { text: 'Кактус и алоја: меснато ткиво и трње против суше', cat: 'nis' }
      ]
    });
  };

  _games['game-3-2'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'pr', label: '🌿 Произвођач' }, { id: 'pot', label: '🦌 Потрошач' }, { id: 'raz', label: '🍄 Разлагач' }],
      items: [
        { text: 'Зелена трава и алге (почињу сваки ланац и носе 100%)', cat: 'pr' },
        { text: 'Скакавац (I ред — 10%) и рода (месојед — мање од 1%)', cat: 'pot' },
        { text: 'Сапротрофне бактерије и гљиве (враћају минерале у тло)', cat: 'raz' },
        { text: 'Цијанобактерије које праве храну сунчевом енергијом', cat: 'pr' }
      ]
    });
  };

  _games['game-4-1'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'nas', label: '🧬 Наследна особина' }, { id: 'sr', label: '☀️ Средина + гени' }, { id: 'ste', label: '🚴 Стечена (НЕ наслеђује се!)' }],
      items: [
        { text: 'Крвна група и природна боја очију', cat: 'nas' },
        { text: 'Ожиљак од пада са бицикла и знање енглеског језика', cat: 'ste' },
        { text: 'Телесна висина и мишићна маса спортисте', cat: 'sr' },
        { text: 'Свирање клавира и скраћена фризура', cat: 'ste' }
      ]
    });
  };

  _games['game-4-2'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'pri', label: '🦋 Природна селекција' }, { id: 'ves', label: '🥦 Вештачка селекција' }, { id: 'mim', label: '🌿 Мимикрија' }],
      items: [
        { text: 'Тамни лептири брезовог грба преживљавају на чађавом стаблу', cat: 'pri' },
        { text: 'Човек од дивљег купуса добија карфиол, броколи, прокељ и келерабу', cat: 'ves' },
        { text: 'Инсект паличњак (и до 50 cm) изгледа идентично као сува грана', cat: 'mim' },
        { text: 'Атласки мољац са шарама главе змије на крилима', cat: 'mim' }
      ]
    });
  };

  _games['game-5-1'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: '45', label: 'Пре ~4,5–3,8 млрд' }, { id: '20', label: 'Пре ~2 млрд (Ендосимбиоза)' }, { id: 'dr', label: 'Дрво живота' }],
      items: [
        { text: 'Земља (4,5 млрд), праокеан (>4 млрд) и строматолити праве O₂ (3,8 млрд)', cat: '45' },
        { text: 'Прогутане бактерије постају митохондрије и хлоропласти (са својом ДНК!)', cat: '20' },
        { text: 'LUCA (заједнички предак), 3 домена и хомологни удови кита и човека', cat: 'dr' },
        { text: 'Милер–Јури оглед (1953) са муњама и гасовима у стакленим балонима', cat: '45' }
      ]
    });
  };

  _games['game-5-2'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'ok', label: '✅ Тачно / Паметно' }, { id: 'mit', label: '🚫 Опасан мит!' }],
      items: [
        { text: 'Прехладу и грип (вирусе) лечимо антибиотиком да брже прође', cat: 'mit' },
        { text: 'Антибиотик пијемо свих преписаних 5–7 дана да се не створи резистенција', cat: 'ok' },
        { text: 'Стављање пилетине у замрзивач сигурно убија салмонелу', cat: 'mit' },
        { text: 'Салмонела угине тек добром термичком обрадом (> 55 °C, 30+ min)', cat: 'ok' },
        { text: 'Александар Флеминг је 1928. открио пеницилин; крпељ преноси борелиозу', cat: 'ok' }
      ]
    });
  };

  _games['game-1-0'] = function (el) {
    return mountMatchGame(el, {
      cats: [
        { id: 'rad', label: '🫀 Циркулација / Дисање / Варење' },
        { id: 'upr', label: '🧠 Нервни / Кожни / Скелетно-мишићни' }
      ],
      items: [
        { text: 'Алвеоле и душник уносе кисеоник (O₂)', cat: 'rad', note: 'Систем за дисање!' },
        { text: 'Кости и мишићи дају ослонац и покрет', cat: 'upr', note: 'Скелетно-мишићни систем!' },
        { text: 'Крв превози храну до сваке ћелије', cat: 'rad', note: 'Циркулаторни систем!' },
        { text: 'Кожа штити тело и хлади га знојењем', cat: 'upr', note: 'Покровни систем (кожа)!' },
        { text: 'Нерви и чула усклађују свих 7 система', cat: 'upr', note: 'Нервни и чулни систем!' }
      ]
    });
  };

  _games['game-4-3'] = function (el) {
    return mountMatchGame(el, {
      cats: [
        { id: 'pro', label: '🦠 Прокариоти (Бактерије / Архее)' },
        { id: 'euk', label: '🌿 Еукариоти (Биљке / Животиње / Гљиве)' }
      ],
      items: [
        { text: 'Живи без једарне опне и без митохондрија (нпр. коке, бацили)', cat: 'pro', note: 'Домен Бактерије (прокариоти)!' },
        { text: 'Canis lupus (сиви вук) — род Canis, класа сисара', cat: 'euk', note: 'Домен Еукариоти, царство животиња!' },
        { text: 'Отпорне архее у врелим изворима без једра', cat: 'pro', note: 'Домен Архее!' },
        { text: 'Храст (Quercus robur) и вргањ са правим једром', cat: 'euk', note: 'Еукариоти!' }
      ]
    });
  };

  _games['game-5-3'] = function (el) {
    return mountMatchGame(el, {
      cats: [
        { id: 'da', label: '✅ Исправна прва помоћ / навика' },
        { id: 'ne', label: '🚫 Опасна грешка!' }
      ],
      items: [
        { text: 'Намазати крпеља уљем или ацетоном да сам изађе', cat: 'ne', note: 'Опасно! Тада поврати бактерију борелију у рану!' },
        { text: 'Код сунчанице склонити другара у хлад, расхладити облогама и дати воду', cat: 'da', note: 'Скроз исправно (и по потреби звати 194)!' },
        { text: 'Боравити на јаком сунцу без шешира између 11 и 16 сати', cat: 'ne', note: 'Тада је УВ зрачење и ризик од сунчанице највећи!' },
        { text: 'Спорт, вода и одлучно НЕ алкохолу чувају мозак и јетру младих', cat: 'da', note: 'Апсолутно тачно!' }
      ]
    });
  };

  return {
    registerMiniGames: function (m) { Object.assign(_games, m); },
    mountMiniGame: function (el, id) {
      if (_games[id]) return _games[id](el);
      el.innerHTML = '<div style="padding:14px;">Мини-игра у припреми.</div>';
      return function () {};
    }
  };
})();
