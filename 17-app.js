/* =========================================================
   تمريني — 1) طبقة البيانات
   كل حاجة بتتخزن في localStorage على تليفونك.
   مفيش سيرفر ومفيش حسابات. المفتاح: tamrini.v1
   ========================================================= */

const STORE_KEY = 'tamrini.v1';

/* معرّف عشوائي بسيط */
function uid(prefix){
  return (prefix || 'id') + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

/* مجموعات العضلات */
const MUSCLES = ['صدر', 'ظهر', 'كتف', 'بايسبس', 'ترايسبس', 'أرجل', 'بطن', 'كارديو'];

/* مكتبة التمارين الافتراضية (تقدر تضيف وتعدل من جوه الأبلكيشن) */
const SEED_EXERCISES = [
  { id: 'e_bench_flat',  name: 'بنش مستوي بالبار',       muscle: 'صدر' },
  { id: 'e_bench_in',    name: 'بنش دمبل مائل',          muscle: 'صدر' },
  { id: 'e_bench_db',    name: 'بنش دمبل مستوي',         muscle: 'صدر' },
  { id: 'e_fly_db',      name: 'تفتيح دمبل',             muscle: 'صدر' },
  { id: 'e_cable_cross', name: 'كابل كروس',              muscle: 'صدر' },
  { id: 'e_dips',        name: 'ديبس',                   muscle: 'صدر' },

  { id: 'e_pullup',      name: 'عقلة',                   muscle: 'ظهر' },
  { id: 'e_row_cable',   name: 'سحب أرضي بالكابل',       muscle: 'ظهر' },
  { id: 'e_latpull',     name: 'سحب علوي (لات بول داون)', muscle: 'ظهر' },
  { id: 'e_deadlift',    name: 'ديدليفت',                muscle: 'ظهر' },
  { id: 'e_row_bar',     name: 'تجديف بالبار',           muscle: 'ظهر' },

  { id: 'e_ohp_db',      name: 'ضغط كتف دمبل',           muscle: 'كتف' },
  { id: 'e_lat_cable',   name: 'رفرفة جانبية كابل',      muscle: 'كتف' },
  { id: 'e_lat_db',      name: 'رفرفة جانبية دمبل',      muscle: 'كتف' },
  { id: 'e_rear_fly',    name: 'رفرفة خلفي',             muscle: 'كتف' },

  { id: 'e_preacher',    name: 'بايسبس بريتشر',          muscle: 'بايسبس' },
  { id: 'e_curl_db',     name: 'بايسبس دمبل',            muscle: 'بايسبس' },
  { id: 'e_curl_bar',    name: 'بايسبس بار',             muscle: 'بايسبس' },

  { id: 'e_tri_cable',   name: 'ترايسبس كابل',           muscle: 'ترايسبس' },
  { id: 'e_tri_oh',      name: 'ترايسبس أوفر هيد',       muscle: 'ترايسبس' },
  { id: 'e_tri_kick',    name: 'ترايسبس كيك باك',        muscle: 'ترايسبس' },

  { id: 'e_squat',       name: 'سكوات',                  muscle: 'أرجل' },
  { id: 'e_legpress',    name: 'دفع أرجل (ليج برس)',     muscle: 'أرجل' },
  { id: 'e_legext',      name: 'تمديد أرجل',             muscle: 'أرجل' },
  { id: 'e_legcurl',     name: 'ثني هامسترنج',           muscle: 'أرجل' },
  { id: 'e_rdl',         name: 'رفعة رومانية',           muscle: 'أرجل' },
  { id: 'e_calf',        name: 'سمانة',                  muscle: 'أرجل' },

  { id: 'e_crunch',      name: 'بطن كرانش',              muscle: 'بطن' },
  { id: 'e_legraise',    name: 'رفع أرجل للبطن',         muscle: 'بطن' },
  { id: 'e_plank',       name: 'بلانك',                  muscle: 'بطن' },

  { id: 'e_cardio',      name: 'كارديو',                 muscle: 'كارديو' }
];

/* روتيناته هو: علوي / سفلي (من برنامجه) */
const SEED_ROUTINES = [
  {
    id: 'r_upper',
    name: 'علوي',
    items: [
      { exId: 'e_bench_in',   sets: 4, reps: 8 },
      { exId: 'e_bench_flat', sets: 3, reps: 8 },
      { exId: 'e_pullup',     sets: 3, reps: 8 },
      { exId: 'e_row_cable',  sets: 3, reps: 10 },
      { exId: 'e_lat_cable',  sets: 3, reps: 15 },
      { exId: 'e_tri_oh',     sets: 3, reps: 12 },
      { exId: 'e_preacher',   sets: 3, reps: 12 }
    ]
  },
  {
    id: 'r_lower',
    name: 'سفلي',
    items: [
      { exId: 'e_squat',    sets: 4, reps: 8 },
      { exId: 'e_legpress', sets: 3, reps: 10 },
      { exId: 'e_legcurl',  sets: 3, reps: 12 },
      { exId: 'e_legext',   sets: 3, reps: 12 },
      { exId: 'e_calf',     sets: 4, reps: 15 },
      { exId: 'e_crunch',   sets: 3, reps: 15 }
    ]
  }
];

/* الحالة الافتراضية */
function seedState(){
  return {
    version: 1,
    exercises: SEED_EXERCISES.map(function(e){ return Object.assign({}, e); }),
    routines: JSON.parse(JSON.stringify(SEED_ROUTINES)),
    workouts: [],
    active: null,
    settings: { rest: 90, unit: 'كجم' }
  };
}

/* بيانات تجريبية للعرض فقط (?demo=1) */
function demoState(){
  var s = seedState();
  var now = Date.now();
  var day = 86400000;
  function w(daysAgo, name, entries){
    var started = now - daysAgo * day - 20 * 3600000;
    return {
      id: uid('w'),
      name: name,
      startedAt: started,
      endedAt: started + 62 * 60000,
      entries: entries.map(function(e){
        return {
          exId: e[0],
          sets: e.slice(1).map(function(p){ return { w: p[0], r: p[1], done: true }; })
        };
      })
    };
  }
  s.workouts = [
    w(2, 'علوي', [['e_bench_in', [20, 8], [20, 8], [22.5, 6], [22.5, 6]],
                  ['e_pullup', [0, 8], [0, 7], [0, 6]],
                  ['e_row_cable', [45, 10], [45, 10], [50, 8]]]),
    w(4, 'سفلي', [['e_squat', [60, 8], [60, 8], [65, 6], [65, 6]],
                  ['e_legpress', [120, 10], [120, 10], [130, 8]],
                  ['e_calf', [40, 15], [40, 15], [40, 15]]]),
    w(6, 'علوي', [['e_bench_in', [17.5, 10], [17.5, 10], [20, 8]],
                  ['e_bench_flat', [50, 8], [50, 8], [50, 7]],
                  ['e_tri_oh', [25, 12], [25, 12], [25, 10]]]),
    w(8, 'سفلي', [['e_squat', [55, 10], [55, 10], [60, 8]],
                  ['e_legcurl', [35, 12], [35, 12], [35, 12]]]),
    w(11, 'علوي', [['e_bench_in', [15, 10], [17.5, 10], [17.5, 8]],
                  ['e_lat_cable', [40, 15], [40, 15], [45, 12]]])
  ];
  return s;
}

/* تحميل */
function loadState(){
  var raw = null;
  try { raw = localStorage.getItem(STORE_KEY); } catch(e){ raw = null; }
  if(raw){
    try {
      var d = JSON.parse(raw);
      var base = seedState();
      // دمج آمن لو الملف قديم أو ناقص
      d.exercises = d.exercises || base.exercises;
      d.routines  = d.routines  || base.routines;
      d.workouts  = d.workouts  || [];
      d.settings  = Object.assign(base.settings, d.settings || {});
      d.active    = d.active || null;
      return d;
    } catch(e){
      console.warn('ملف البيانات فيه مشكلة، هبدأ من جديد', e);
    }
  }
  if(/demo/.test(location.search)) return demoState();
  return seedState();
}

var DB = loadState();

/* حفظ */
function saveState(){
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(DB));
    return true;
  } catch(e){
    console.warn(e);
    toast('مش قادر أحفظ البيانات. المساحة على المتصفح ممكن تكون مليانة.');
    return false;
  }
}

/* ---------- أدوات مساعدة ---------- */

function getExercise(id){
  for(var i = 0; i < DB.exercises.length; i++){
    if(DB.exercises[i].id === id) return DB.exercises[i];
  }
  return { id: id, name: 'تمرين محذوف', muscle: '—' };
}

function getRoutine(id){
  for(var i = 0; i < DB.routines.length; i++){
    if(DB.routines[i].id === id) return DB.routines[i];
  }
  return null;
}

function getWorkout(id){
  for(var i = 0; i < DB.workouts.length; i++){
    if(DB.workouts[i].id === id) return DB.workouts[i];
  }
  return null;
}

/* إجمالي الحجم = مجموع (وزن × تكرار) لكل مجموعة مكتملة */
function workoutVolume(wk){
  var total = 0;
  (wk.entries || []).forEach(function(entry){
    (entry.sets || []).forEach(function(s){
      if(s.done && s.w && s.r) total += Number(s.w) * Number(s.r);
    });
  });
  return Math.round(total);
}

function workoutSets(wk){
  var n = 0;
  (wk.entries || []).forEach(function(e){
    (e.sets || []).forEach(function(s){ if(s.done) n++; });
  });
  return n;
}

function workoutDuration(wk){
  if(!wk.startedAt) return 0;
  var end = wk.endedAt || Date.now();
  return Math.max(0, Math.round((end - wk.startedAt) / 1000));
}

/* آخر مرة عملت فيها تمرين معيّن — بترجع مصفوفة مجموعات */
function lastSetsFor(exId){
  var sorted = DB.workouts.slice().sort(function(a, b){ return b.startedAt - a.startedAt; });
  for(var i = 0; i < sorted.length; i++){
    var entries = sorted[i].entries || [];
    for(var j = 0; j < entries.length; j++){
      if(entries[j].exId === exId){
        var done = (entries[j].sets || []).filter(function(s){ return s.done; });
        if(done.length) return { date: sorted[i].startedAt, sets: done };
      }
    }
  }
  return null;
}

/* أفضل مجموعة (أعلى وزن) + تقدير 1RM */
function bestFor(exId){
  var best = null;
  DB.workouts.forEach(function(wk){
    (wk.entries || []).forEach(function(en){
      if(en.exId !== exId) return;
      (en.sets || []).forEach(function(s){
        if(!s.done || !s.w) return;
        var w = Number(s.w), r = Number(s.r) || 1;
        var orm = w * (1 + r / 30);
        if(!best || orm > best.orm){
          best = { w: w, r: r, orm: Math.round(orm * 10) / 10, date: wk.startedAt };
        }
      });
    });
  });
  return best;
}

/* ---------- تنسيق ---------- */

function fmtNum(n){
  if(n === null || n === undefined || n === '') return '—';
  var v = Number(n);
  if(isNaN(v)) return '—';
  return (Math.round(v * 10) / 10).toLocaleString('en-US');
}

function fmtDuration(sec){
  sec = Math.max(0, Math.round(sec || 0));
  var h = Math.floor(sec / 3600);
  var m = Math.floor((sec % 3600) / 60);
  var s = sec % 60;
  if(h > 0) return h + ':' + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  return m + ':' + String(s).padStart(2, '0');
}

function fmtClock(sec){
  sec = Math.max(0, Math.round(sec || 0));
  var m = Math.floor(sec / 60);
  var s = sec % 60;
  return m + ':' + String(s).padStart(2, '0');
}

var AR_DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
var AR_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

function startOfDay(d){
  var x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x.getTime();
}

function fmtDateRel(ts){
  var today = startOfDay(Date.now());
  var day = startOfDay(ts);
  var diff = Math.round((today - day) / 86400000);
  if(diff === 0) return 'النهاردة';
  if(diff === 1) return 'امبارح';
  var d = new Date(ts);
  if(diff < 7) return AR_DAYS[d.getDay()];
  return d.getDate() + ' ' + AR_MONTHS[d.getMonth()];
}

function fmtDateFull(ts){
  var d = new Date(ts);
  return AR_DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + AR_MONTHS[d.getMonth()] + ' ' + d.getFullYear();
}

function fmtTime(ts){
  var d = new Date(ts);
  var h = d.getHours();
  var m = String(d.getMinutes()).padStart(2, '0');
  var ampm = h < 12 ? 'ص' : 'م';
  var h12 = h % 12; if(h12 === 0) h12 = 12;
  return h12 + ':' + m + ' ' + ampm;
}


/* =========================================================
   تمريني — 2) التمرين النشط
   بدء تمرين، تسجيل المجموعات، مؤقت الراحة، إنهاء التمرين.
   ========================================================= */

/* ---------- بدء تمرين ---------- */

function startWorkout(routineId){
  var routine = routineId ? getRoutine(routineId) : null;
  var now = Date.now();

  var active = {
    id: uid('w'),
    name: routine ? routine.name : 'تمرين حر',
    routineId: routineId || null,
    startedAt: now,
    entries: []
  };

  if(routine){
    routine.items.forEach(function(item){
      active.entries.push(makeEntry(item.exId, item.sets, item.reps));
    });
  }

  DB.active = active;
  saveState();
  go('#/workout');
}

/* تجهيز تمرين جوه التمرين النشط: عدد المجموعات + تكرار مستهدف + أوزان آخر مرة */
function makeEntry(exId, setsCount, targetReps){
  var last = lastSetsFor(exId);
  var sets = [];
  var count = setsCount || 3;
  for(var i = 0; i < count; i++){
    var prev = last && last.sets[i];
    sets.push({
      w: prev ? prev.w : '',
      r: prev ? prev.r : (targetReps || ''),
      done: false,
      touched: false   // اتعدلت بإيده؟ (عشان أرقام آخر مرة متتحسبش لوحدها)
    });
  }
  return { exId: exId, sets: sets };
}

function wkAddExercise(exId){
  if(!DB.active) return;
  DB.active.entries.push(makeEntry(exId, 3, ''));
  saveState();
  render();
  closeSheet();
  toast('اتضاف: ' + getExercise(exId).name);
}

function wkRemoveExercise(exIdx){
  if(!DB.active) return;
  DB.active.entries.splice(exIdx, 1);
  saveState();
  render();
}

function wkAddSet(exIdx){
  var entry = DB.active.entries[exIdx];
  var lastSet = entry.sets[entry.sets.length - 1];
  entry.sets.push({
    w: lastSet ? lastSet.w : '',
    r: lastSet ? lastSet.r : '',
    done: false,
    touched: false
  });
  saveState();
  render();
}

function wkRemoveSet(exIdx, setIdx){
  var entry = DB.active.entries[exIdx];
  if(entry.sets.length <= 1) return;
  entry.sets.splice(setIdx, 1);
  saveState();
  render();
}

function wkToggleSet(exIdx, setIdx){
  var entry = DB.active.entries[exIdx];
  var set = entry.sets[setIdx];
  set.done = !set.done;
  set.touched = true;

  if(set.done){
    // لو الوزن فاضي، خد وزن المجموعة اللي قبلها
    if((set.w === '' || set.w === null) && setIdx > 0){
      set.w = entry.sets[setIdx - 1].w;
    }
    if(set.r === '' || set.r === null){
      set.r = entry.sets[setIdx - 1] ? entry.sets[setIdx - 1].r : '';
    }
    startRest(DB.settings.rest || 90);
  }

  saveState();
  render();
}

/* ---------- مؤقت الراحة ---------- */

var restTick = null;

function startRest(seconds){
  if(!DB.active) return;
  DB.active.restEndAt = Date.now() + seconds * 1000;
  saveState();
  paintRest();
}

function stopRest(){
  if(DB.active) DB.active.restEndAt = null;
  saveState();
  paintRest();
}

function paintRest(){
  var bar = document.getElementById('restbar');
  var timeEl = document.getElementById('restTime');
  if(!bar || !timeEl) return;

  var endAt = DB.active && DB.active.restEndAt;
  var left = endAt ? Math.round((endAt - Date.now()) / 1000) : 0;

  document.body.classList.toggle('resting', left > 0);

  if(left > 0){
    bar.classList.remove('hidden');
    timeEl.textContent = fmtClock(left);
  } else {
    if(endAt && left <= 0 && DB.active.restEndAt){
      DB.active.restEndAt = null;
      saveState();
      restDone();
    }
    bar.classList.add('hidden');
  }
}

function restDone(){
  if(navigator.vibrate) { try { navigator.vibrate([120, 80, 120]); } catch(e){} }
  beep();
  toast('خلصت الراحة، كمّل.');
}

/* صوت بسيط بدون أي ملفات */
var audioCtx = null;
function beep(){
  try {
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if(!Ctx) return;
    if(!audioCtx) audioCtx = new Ctx();
    var o = audioCtx.createOscillator();
    var g = audioCtx.createGain();
    o.type = 'sine';
    o.frequency.value = 880;
    g.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.18, audioCtx.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.35);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime + 0.36);
  } catch(e){ /* الصوت مش أساسي */ }
}

/* ---------- شاشة التمرين ---------- */

function screenWorkout(){
  if(!DB.active){
    return emptyState(
      '<path d="M6.5 8v8M3.5 10v4M17.5 8v8M20.5 10v4M6.5 12h11"/>',
      'مفيش تمرين شغال',
      'دوس تحت وابدأ تمرينة جديدة'
    ) + '<div class="spacer"></div><button class="btn" data-act="start-empty">ابدأ تمرين</button>';
  }

  var wk = DB.active;
  var doneSets = 0, totalSets = 0;
  wk.entries.forEach(function(en){
    totalSets += en.sets.length;
    en.sets.forEach(function(s){ if(s.done) doneSets++; });
  });

  var html = '';

  html += '<div class="wk-top">' +
    '<div>' +
      '<div class="wk-name">' + esc(wk.name) + '</div>' +
      '<div class="small muted"><span class="wk-time"><span class="dot"></span>' +
        '<span id="wkClock">' + fmtDuration(workoutDuration(wk)) + '</span></span>' +
        ' · ' + doneSets + '/' + totalSets + ' مجموعة</div>' +
    '</div>' +
    '<button class="ghost-btn accent" data-act="finish-workout">إنهاء</button>' +
  '</div>';

  if(!wk.entries.length){
    html += emptyState(
      '<path d="M12 5v14M5 12h14"/>',
      'ضيف أول تمرين في التمرينة',
      'اختار من المكتبة أو ضيف تمرين جديد'
    );
  }

  wk.entries.forEach(function(entry, ei){
    var ex = getExercise(entry.exId);
    var last = lastSetsFor(entry.exId);

    html += '<div class="ex-card" data-ex="' + ei + '">';

    html += '<div class="ex-head">' +
      '<h3>' + esc(ex.name) + '</h3>' +
      '<span class="chip-muscle">' + esc(ex.muscle) + '</span>' +
      '<button class="ex-more" data-act="remove-exercise" data-ei="' + ei + '" aria-label="حذف التمرين">×</button>' +
    '</div>';

    if(last){
      var txt = last.sets.map(function(s){ return fmtNum(s.w) + '×' + fmtNum(s.r); }).join(' · ');
      html += '<div class="ex-hint">آخر مرة: <b>' + txt + '</b></div>';
    } else {
      html += '<div class="ex-hint">أول مرة تعمل التمرين دا</div>';
    }

    html += '<div class="set-head"><span>#</span><span>الوزن (كجم)</span><span>التكرار</span><span></span></div>';

    entry.sets.forEach(function(set, si){
      html += '<div class="set-row' + (set.done ? ' is-done' : '') + '">' +
        '<span class="set-num">' + (si + 1) + '</span>' +
        '<input type="number" inputmode="decimal" step="0.5" min="0" placeholder="—" ' +
          'data-f="w" data-ei="' + ei + '" data-si="' + si + '" value="' + (set.w === '' ? '' : set.w) + '">' +
        '<input type="number" inputmode="numeric" step="1" min="0" placeholder="—" ' +
          'data-f="r" data-ei="' + ei + '" data-si="' + si + '" value="' + (set.r === '' ? '' : set.r) + '">' +
        '<button class="chk' + (set.done ? ' done' : '') + '" data-act="toggle-set" data-ei="' + ei + '" data-si="' + si + '" aria-label="تمت">' +
          '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7"/></svg>' +
        '</button>' +
      '</div>';
    });

    html += '<button class="add-set" data-act="add-set" data-ei="' + ei + '">+ مجموعة</button>';
    html += '</div>';
  });

  html += '<div class="spacer"></div>';
  html += '<button class="btn secondary" data-act="add-exercise">+ ضيف تمرين</button>';
  html += '<div class="spacer"></div>';
  html += '<button class="btn" data-act="finish-workout">إنهاء التمرين وحفظه</button>';
  html += '<div class="spacer"></div>';
  html += '<button class="btn danger" data-act="cancel-workout">إلغاء التمرين</button>';

  return html;
}

/* ---------- إنهاء / إلغاء ---------- */

function finishWorkout(){
  var wk = DB.active;
  if(!wk) return;

  // أي مجموعة كتبت فيها أرقام بإيدك بتتحسب حتى لو مش معلّم عليها
  wk.entries.forEach(function(en){
    en.sets.forEach(function(s){
      if(!s.done && s.touched) s.done = true;
    });
  });

  var done = workoutSets(wk);
  if(done === 0){
    confirmSheet('مفيش ولا مجموعة متسجلة', 'عايز تلغي التمرين ولا ترجع تكمل؟', 'الغي التمرين', function(){
      DB.active = null; saveState(); render(); go('#/home');
    }, 'رجعني');
    return;
  }

  wk.endedAt = Date.now();
  var summary = {
    name: wk.name,
    duration: workoutDuration(wk),
    sets: done,
    volume: workoutVolume(wk)
  };

  DB.workouts.unshift({
    id: wk.id,
    name: wk.name,
    routineId: wk.routineId || null,
    startedAt: wk.startedAt,
    endedAt: wk.endedAt,
    entries: wk.entries.filter(function(en){
      return en.sets.some(function(s){ return s.done; });
    }).map(function(en){
      return { exId: en.exId, sets: en.sets.filter(function(s){ return s.done; }) };
    })
  });

  DB.active = null;
  saveState();
  go('#/home');
  render();

  openSheet(
    '<div style="text-align:center;padding:6px 0 4px">' +
      '<div class="ok-badge"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7"/></svg></div>' +
      '<h3 style="margin:10px 0 4px">تمام، التمرينة اتسجلت</h3>' +
      '<div class="muted small">' + esc(summary.name) + '</div>' +
    '</div>' +
    '<div class="tiles" style="margin:16px 0 4px">' +
      '<div class="tile"><div class="num">' + fmtDuration(summary.duration) + '</div><div class="lbl">الوقت</div></div>' +
      '<div class="tile"><div class="num">' + summary.sets + '</div><div class="lbl">مجموعة</div></div>' +
      '<div class="tile accent"><div class="num">' + fmtNum(summary.volume) + '</div><div class="lbl">حجم (كجم)</div></div>' +
      '<div class="tile"><div class="num">' + DB.workouts.length + '</div><div class="lbl">تمرينة في السجل</div></div>' +
    '</div>' +
    '<div class="spacer"></div>' +
    '<button class="btn" data-act="close-sheet">تمام</button>'
  );
}

function cancelWorkout(){
  confirmSheet('تسييب التمرين؟', 'التمرينة الحالية هتتمسح ومش هتتسجل في السجل.', 'امسحها', function(){
    DB.active = null;
    saveState();
    go('#/home');
    render();
  }, 'رجعني');
}

/* ---------- اختيار تمرين من المكتبة ---------- */

var pickerFilter = { q: '', muscle: 'الكل' };

function exercisePickerSheet(onPick){
  pickerFilter = { q: '', muscle: 'الكل' };

  var muscles = ['الكل'].concat(MUSCLES);
  var chips = muscles.map(function(m){
    return '<button class="chip' + (m === 'الكل' ? ' on' : '') + '" data-act="picker-muscle" data-m="' + m + '">' + m + '</button>';
  }).join('');

  openSheet(
    '<h3>اختار تمرين</h3>' +
    '<input class="search" id="pickerSearch" placeholder="دوّر على تمرين..." autocomplete="off">' +
    '<div class="chips" id="pickerChips">' + chips + '</div>' +
    '<div id="pickerList"></div>' +
    '<div class="spacer"></div>' +
    '<button class="btn secondary" data-act="new-exercise">+ تمرين مش موجود؟ ضيفه</button>'
  );

  window.__pickerPick = onPick;
  paintPickerList();

  var input = document.getElementById('pickerSearch');
  if(input){
    input.addEventListener('input', function(){
      pickerFilter.q = input.value.trim();
      paintPickerList();
    });
  }
}

function paintPickerList(){
  var list = document.getElementById('pickerList');
  if(!list) return;

  var q = pickerFilter.q.toLowerCase();
  var items = DB.exercises.filter(function(ex){
    var okM = pickerFilter.muscle === 'الكل' || ex.muscle === pickerFilter.muscle;
    var okQ = !q || ex.name.toLowerCase().indexOf(q) !== -1;
    return okM && okQ;
  });

  if(!items.length){
    list.innerHTML = '<div class="empty" style="padding:20px"><p>مفيش تمرين بالاسم دا</p></div>';
    return;
  }

  list.innerHTML = items.map(function(ex){
    return '<button class="list-row" style="width:100%;text-align:right" data-act="picker-pick" data-id="' + ex.id + '">' +
      '<div class="lr-main"><div class="lr-title">' + esc(ex.name) + '</div></div>' +
      '<span class="chip-muscle">' + esc(ex.muscle) + '</span>' +
    '</button>';
  }).join('');
}

/* ---------- تمرين جديد ---------- */

function newExerciseSheet(afterCreate){
  var opts = MUSCLES.map(function(m){ return '<option value="' + m + '">' + m + '</option>'; }).join('');
  openSheet(
    '<h3>تمرين جديد</h3>' +
    '<div class="field"><label>اسم التمرين</label>' +
      '<input class="input" id="newExName" placeholder="مثال: بنش مائل بالبار" autocomplete="off"></div>' +
    '<div class="field"><label>المجموعة</label>' +
      '<select class="input" id="newExMuscle">' + opts + '</select></div>' +
    '<button class="btn" data-act="save-new-exercise">ضيف</button>'
  );
  window.__afterNewExercise = afterCreate || null;
  var f = document.getElementById('newExName');
  if(f) f.focus();
}


/* =========================================================
   تمريني — 3) الشاشات والتنقل
   ========================================================= */

/* ---------- أدوات ---------- */

function esc(s){
  return String(s === null || s === undefined ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function emptyState(iconPath, title, sub){
  return '<div class="empty">' +
    '<div class="empty-ico"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" ' +
      'stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' +
      iconPath + '</svg></div>' +
    '<p>' + esc(title) + '</p>' +
    (sub ? '<p class="small">' + esc(sub) + '</p>' : '') +
  '</div>';
}

function go(hash){
  if(location.hash === hash) render();
  else location.hash = hash;
}

var toastTimer = null;
function toast(msg){
  var t = document.getElementById('toast');
  if(!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ t.classList.remove('show'); }, 2200);
}

function openSheet(html){
  var root = document.getElementById('modalRoot');
  root.innerHTML =
    '<div class="sheet-backdrop" id="sheetBackdrop">' +
      '<div class="sheet">' +
        '<div class="sheet-top">' +
          '<button class="sheet-x" data-act="close-sheet" aria-label="إغلاق">' +
            '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
          '</button>' +
          '<div class="sheet-handle"></div>' +
        '</div>' + html +
      '</div>' +
    '</div>';
}

function closeSheet(){
  document.getElementById('modalRoot').innerHTML = '';
}

function confirmSheet(title, text, okLabel, onOk, cancelLabel){
  window.__confirmOk = onOk;
  openSheet(
    '<h3>' + esc(title) + '</h3>' +
    '<p class="muted small" style="margin:-6px 0 18px">' + esc(text) + '</p>' +
    '<div class="row">' +
      '<button class="btn danger" data-act="confirm-ok" style="height:48px">' + esc(okLabel) + '</button>' +
      '<button class="btn secondary" data-act="close-sheet" style="height:48px">' + esc(cancelLabel || 'إلغاء') + '</button>' +
    '</div>'
  );
}

/* ---------- الرئيسية ---------- */

function weekStart(){
  var d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.getTime() - 6 * 86400000; // آخر 7 أيام
}

function screenHome(){
  var now = Date.now();
  var since = weekStart();
  var week = DB.workouts.filter(function(w){ return w.startedAt >= since; });
  var weekVol = week.reduce(function(a, w){ return a + workoutVolume(w); }, 0);
  var last = DB.workouts[0];

  var html = '';

  html += '<h1 class="page-title">يا هندسة</h1>';
  html += '<div class="muted small" style="margin:-10px 0 16px">' + fmtDateFull(now) + '</div>';

  if(DB.active){
    html += '<button class="btn" data-act="open-active">كمّل التمرين: ' + esc(DB.active.name) + '</button>';
  } else {
    html += '<button class="btn" data-act="start-empty">ابدأ تمرين فاضي</button>';
  }

  html += '<div class="spacer"></div>';

  html += '<div class="tiles">' +
    '<div class="tile accent"><div class="num">' + week.length + '</div><div class="lbl">تمرينة آخر ٧ أيام</div></div>' +
    '<div class="tile"><div class="num">' + fmtNum(weekVol) + '</div><div class="lbl">حجم آخر ٧ أيام (كجم)</div></div>' +
    '<div class="tile"><div class="num">' + DB.workouts.length + '</div><div class="lbl">إجمالي التمارين</div></div>' +
    '<div class="tile"><div class="num">' + (last ? fmtDateRel(last.startedAt) : '—') + '</div><div class="lbl">آخر تمرينة</div></div>' +
  '</div>';

  // الروتينات
  html += '<div class="section-title"><h2>روتيناتك</h2>' +
    '<a href="#/routines">الكل</a></div>';

  if(!DB.routines.length){
    html += '<div class="card-flat muted small">مفيش روتين محفوظ. اعمل واحد من تاب «الروتين».</div>';
  } else {
    DB.routines.forEach(function(r){
      html += routineItemHTML(r);
    });
  }

  // آخر التمارين
  if(DB.workouts.length){
    html += '<div class="section-title"><h2>آخر التمارين</h2><a href="#/history">السجل</a></div>';
    DB.workouts.slice(0, 3).forEach(function(wk){
      html += historyItemHTML(wk);
    });
  }

  return html;
}

function routineItemHTML(r){
  var totalSets = r.items.reduce(function(a, i){ return a + (i.sets || 0); }, 0);
  return '<div class="routine-item">' +
    '<div class="ri-body">' +
      '<div class="ri-title">' + esc(r.name) + '</div>' +
      '<div class="ri-meta">' + r.items.length + ' تمرين · ' + totalSets + ' مجموعة</div>' +
    '</div>' +
    '<a class="ghost-btn sm" href="#/routine/' + r.id + '" style="text-decoration:none;display:inline-flex;align-items:center">تعديل</a>' +
    '<button class="ri-go" data-act="start-routine" data-id="' + r.id + '" aria-label="ابدأ">' +
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>' +
    '</button>' +
  '</div>';
}

function historyItemHTML(wk){
  var d = new Date(wk.startedAt);
  var monthShort = AR_MONTHS[d.getMonth()].slice(0, 3);
  return '<a class="hist-item" href="#/history/' + wk.id + '" style="text-decoration:none;color:inherit">' +
    '<div class="hist-date"><b>' + d.getDate() + '</b><small>' + monthShort + '</small></div>' +
    '<div class="hist-body">' +
      '<div class="hist-title">' + esc(wk.name) + '</div>' +
      '<div class="hist-meta">' + fmtDateRel(wk.startedAt) +
        ' · ' + workoutSets(wk) + ' مجموعة · ' + fmtNum(workoutVolume(wk)) + ' كجم</div>' +
    '</div>' +
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#5d6675" stroke-width="2" stroke-linecap="round" style="transform:scaleX(-1)"><path d="m9 6 6 6-6 6"/></svg>' +
  '</a>';
}

/* ---------- الروتين ---------- */

function screenRoutines(){
  var html = '<h1 class="page-title">الروتين</h1>';

  if(!DB.routines.length){
    html += emptyState(
      '<path d="M4 6h16M4 12h16M4 18h10"/>',
      'مفيش روتين لسه',
      'الروتين = قايمة تمارين بترجع تتمرنها بنفس الترتيب'
    );
  } else {
    DB.routines.forEach(function(r){ html += routineItemHTML(r); });
  }

  html += '<div class="spacer"></div>';
  html += '<button class="btn secondary" data-act="new-routine">+ روتين جديد</button>';
  return html;
}

function screenRoutineEditor(id){
  var isNew = id === 'new';
  var r = isNew
    ? { id: 'r_' + Date.now().toString(36), name: '', items: [] }
    : getRoutine(id);

  if(!r){
    return '<div class="empty"><p>الروتين مش موجود</p></div>';
  }

  var html = '<h1 class="page-title">' + (isNew ? 'روتين جديد' : 'تعديل الروتين') + '</h1>';

  html += '<div class="field"><label>اسم الروتين</label>' +
    '<input class="input" id="routineName" value="' + esc(r.name) + '" placeholder="مثال: علوي" autocomplete="off"></div>';

  html += '<div class="section-title"><h2>التمارين</h2></div>';

  if(!r.items.length){
    html += '<div class="card-flat muted small">ضيف تمارين للروتين.</div>';
  }

  r.items.forEach(function(item, i){
    var ex = getExercise(item.exId);
    html += '<div class="card-flat" style="margin-bottom:8px">' +
      '<div class="row between">' +
        '<div style="flex:1">' +
          '<div style="font-weight:600">' + esc(ex.name) + '</div>' +
          '<div class="muted small">' + esc(ex.muscle) + '</div>' +
        '</div>' +
        '<button class="ex-more" data-act="routine-del-item" data-i="' + i + '" aria-label="حذف">×</button>' +
      '</div>' +
      '<div class="row" style="margin-top:10px">' +
        '<div style="flex:1"><label class="muted small">مجموعات</label>' +
          '<input class="input" type="number" inputmode="numeric" min="1" max="12" style="height:42px;text-align:center" ' +
            'data-routine-field="sets" data-i="' + i + '" value="' + (item.sets || 3) + '"></div>' +
        '<div style="flex:1"><label class="muted small">تكرار</label>' +
          '<input class="input" type="number" inputmode="numeric" min="1" max="100" style="height:42px;text-align:center" ' +
            'data-routine-field="reps" data-i="' + i + '" value="' + (item.reps || 10) + '"></div>' +
      '</div>' +
    '</div>';
  });

  html += '<button class="btn secondary" data-act="routine-add-ex" data-id="' + r.id + '">+ ضيف تمرين للروتين</button>';
  html += '<div class="spacer"></div>';
  html += '<button class="btn" data-act="save-routine" data-id="' + r.id + '" data-new="' + (isNew ? '1' : '0') + '">حفظ الروتين</button>';

  if(!isNew){
    html += '<div class="spacer"></div>';
    html += '<button class="btn danger" data-act="delete-routine" data-id="' + r.id + '">امسح الروتين</button>';
  }

  // نخزن نسخة مؤقتة عشان التعديلات
  window.__routineDraft = JSON.parse(JSON.stringify(r));
  return html;
}

/* ---------- السجل ---------- */

function screenHistory(){
  var html = '<h1 class="page-title">السجل</h1>';

  if(!DB.workouts.length){
    return html + emptyState(
      '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
      'مفيش تمارين مسجلة',
      'أول ما تخلص تمرينة هتلاقيها هنا'
    );
  }

  var byMonth = {};
  DB.workouts.forEach(function(wk){
    var d = new Date(wk.startedAt);
    var key = AR_MONTHS[d.getMonth()] + ' ' + d.getFullYear();
    if(!byMonth[key]) byMonth[key] = [];
    byMonth[key].push(wk);
  });

  Object.keys(byMonth).forEach(function(key){
    html += '<div class="section-title"><h2>' + key + '</h2></div>';
    byMonth[key].forEach(function(wk){ html += historyItemHTML(wk); });
  });

  return html;
}

function screenWorkoutDetail(id){
  var wk = getWorkout(id);
  if(!wk) return '<div class="empty"><p>التمرينة مش موجودة</p></div>';

  var html = '<h1 class="page-title">' + esc(wk.name) + '</h1>';
  html += '<div class="muted small" style="margin:-10px 0 16px">' +
    fmtDateFull(wk.startedAt) + ' · ' + fmtTime(wk.startedAt) + '</div>';

  html += '<div class="tiles" style="margin-bottom:16px">' +
    '<div class="tile"><div class="num">' + fmtDuration(workoutDuration(wk)) + '</div><div class="lbl">الوقت</div></div>' +
    '<div class="tile"><div class="num">' + workoutSets(wk) + '</div><div class="lbl">مجموعة</div></div>' +
    '<div class="tile accent"><div class="num">' + fmtNum(workoutVolume(wk)) + '</div><div class="lbl">حجم (كجم)</div></div>' +
    '<div class="tile"><div class="num">' + (wk.entries || []).length + '</div><div class="lbl">تمرين</div></div>' +
  '</div>';

  (wk.entries || []).forEach(function(en){
    var ex = getExercise(en.exId);
    html += '<div class="ex-card">' +
      '<div class="ex-head"><h3>' + esc(ex.name) + '</h3>' +
        '<span class="chip-muscle">' + esc(ex.muscle) + '</span></div>' +
      '<div class="ex-hint">الوزن × التكرار</div>' +
      '<div>' +
      en.sets.map(function(s, i){
        return '<div class="row between" style="padding:7px 0;border-bottom:1px solid var(--line)">' +
          '<span class="muted small">مجموعة ' + (i + 1) + '</span>' +
          '<span dir="ltr" style="font-weight:700;font-variant-numeric:tabular-nums">' +
            fmtNum(s.w) + ' × ' + fmtNum(s.r) + '</span></div>';
      }).join('') +
      '</div></div>';
  });

  html += '<div class="spacer"></div>';
  html += '<button class="btn danger" data-act="delete-workout" data-id="' + wk.id + '">امسح التمرينة من السجل</button>';
  return html;
}

/* ---------- أرقامي ---------- */

function screenStats(){
  var html = '<h1 class="page-title">أرقامي</h1>';

  if(!DB.workouts.length){
    return html + emptyState(
      '<path d="M4 20V12M10 20V6M16 20v-5M22 20H2"/>',
      'مفيش أرقام لسه',
      'سجّل تمرينتين وتلاتة وهتلاقي هنا تطورك'
    );
  }

  var totalVol = 0, totalSets = 0, totalSec = 0;
  DB.workouts.forEach(function(wk){
    totalVol += workoutVolume(wk);
    totalSets += workoutSets(wk);
    totalSec += workoutDuration(wk);
  });

  html += '<div class="tiles">' +
    '<div class="tile accent"><div class="num">' + DB.workouts.length + '</div><div class="lbl">تمرينة</div></div>' +
    '<div class="tile"><div class="num">' + fmtNum(totalVol) + '</div><div class="lbl">إجمالي الحجم (كجم)</div></div>' +
    '<div class="tile"><div class="num">' + totalSets + '</div><div class="lbl">مجموعة</div></div>' +
    '<div class="tile"><div class="num">' + fmtDuration(Math.round(totalSec / DB.workouts.length)) + '</div><div class="lbl">متوسط مدة التمرينة</div></div>' +
  '</div>';

  // حجم آخر 8 أسابيع
  var weeks = [];
  for(var i = 0; i <= 7; i++){   // من الأحدث للأقدم عشان الرسم يمشي صح مع العربي
    var end = Date.now() - i * 7 * 86400000;
    var start = end - 7 * 86400000;
    var vol = DB.workouts.filter(function(w){ return w.startedAt > start && w.startedAt <= end; })
      .reduce(function(a, w){ return a + workoutVolume(w); }, 0);
    var d = new Date(start);
    weeks.push({ label: d.getDate() + '/' + (d.getMonth() + 1), vol: vol });
  }
  var maxVol = Math.max.apply(null, weeks.map(function(w){ return w.vol; }).concat([1]));

  html += '<div class="section-title"><h2>الحجم آخر 8 أسابيع</h2></div>';
  html += '<div class="card"><div class="chart">';
  weeks.forEach(function(w){
    var h = Math.max(3, Math.round((w.vol / maxVol) * 100));
    html += '<div class="bar-wrap">' +
      '<div class="bar" style="height:' + h + '%" title="' + fmtNum(w.vol) + ' كجم"></div>' +
      '<div class="bar-lbl">' + w.label + '</div></div>';
  });
  html += '</div></div>';

  // أرقام كل تمرين
  var recs = [];
  var seen = {};
  DB.workouts.forEach(function(wk){
    (wk.entries || []).forEach(function(en){
      if(seen[en.exId]) return;
      seen[en.exId] = true;
      var b = bestFor(en.exId);
      if(b) recs.push({ exId: en.exId, best: b });
    });
  });
  recs.sort(function(a, b){ return b.best.orm - a.best.orm; });

  if(recs.length){
    html += '<div class="section-title"><h2>أقوى مجموعة في كل تمرين</h2></div>';
    html += '<div class="card">';
    recs.forEach(function(rec){
      var ex = getExercise(rec.exId);
      html += '<div class="rec-row">' +
        '<div><div class="rec-name">' + esc(ex.name) + '</div>' +
          '<div class="rec-sub">' + fmtDateRel(rec.best.date) + ' · تقديري 1RM ' + fmtNum(rec.best.orm) + ' كجم</div></div>' +
        '<div class="rec-val">' + fmtNum(rec.best.w) + ' × ' + fmtNum(rec.best.r) + '</div>' +
      '</div>';
    });
    html += '</div>';
  }

  return html;
}

/* ---------- الإعدادات ---------- */

function screenSettings(){
  var html = '<h1 class="page-title">الإعدادات</h1>';

  html += '<div class="section-title"><h2>مؤقت الراحة</h2></div>';
  html += '<div class="card"><div class="chips" style="padding-bottom:0">';
  [45, 60, 90, 120, 150, 180].forEach(function(sec){
    html += '<button class="chip' + (DB.settings.rest === sec ? ' on' : '') + '" data-act="set-rest" data-sec="' + sec + '">' +
      fmtClock(sec) + '</button>';
  });
  html += '</div><div class="hint">بيبدأ لوحده أول ما تعلّم على أي مجموعة.</div></div>';

  html += '<div class="section-title"><h2>نسخة احتياطية</h2></div>';
  html += '<div class="card">' +
    '<p class="muted small" style="margin:0 0 14px">كل بياناتك متخزنة على التليفون دا لوحده. لو غيّرت التليفون أو مسحت بيانات المتصفح هتضيع، فخد نسخة من وقت للتاني.</p>' +
    '<button class="btn secondary" data-act="export-data">نزّل ملف النسخة (JSON)</button>' +
    '<div class="spacer"></div>' +
    '<button class="btn secondary" data-act="import-data">رجّع من ملف</button>' +
    '<div class="spacer"></div>' +
    '<button class="btn danger" data-act="clear-data">امسح كل البيانات</button>' +
  '</div>';

  html += '<div class="section-title"><h2>عن الأبلكيشن</h2></div>';
  html += '<div class="card">' +
    '<p class="small muted" style="margin:0 0 12px">تمريني v1 — أبلكيشن ويب شغال من غير نت، ومفيش فيه حسابات ولا سيرفر. الكود كله في ملف واحد تقدر تفتحه وتعدل فيه.</p>' +
    '<div class="divider"></div>' +
    '<div style="font-weight:600;margin-bottom:6px">تحطه على الشاشة الرئيسية</div>' +
    '<p class="small muted" style="margin:0 0 12px">افتح الأبلكيشن من كروم ← دوس على الثلاث نقط (⋮) ← «إضافة إلى الشاشة الرئيسية».</p>' +
    '<div style="font-weight:600;margin-bottom:6px">تعدل الكود</div>' +
    '<p class="small muted" style="margin:0">افتح الملف بأي محرر نصوص. الستايل في أول الملف، والكود بعده، وكل حاجة معلّم عليها بالعربي.</p>' +
  '</div>';

  html += '<div class="spacer"></div>';
  html += '<div class="center muted small" style="text-align:center;padding:10px 0 4px">' +
    'مخزّن: ' + DB.exercises.length + ' تمرين · ' + DB.workouts.length + ' تمرينة · ' + DB.routines.length + ' روتين' +
  '</div>';

  return html;
}

/* ---------- نسخ / استرجاع ---------- */

function exportData(){
  var data = JSON.stringify(DB, null, 2);
  try {
    var blob = new Blob([data], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'tamrini-backup-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a);
    a.click();
    setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    toast('اتنزّل ملف النسخة الاحتياطية');
  } catch(e){
    // لو التحميل مش مسموح، نعرض البيانات في شاشة ينسخها
    openSheet('<h3>انسخ البيانات دي</h3>' +
      '<p class="muted small">حدد الكل وانسخ، واحفظها في ملف على تليفونك.</p>' +
      '<textarea class="input" style="height:220px;padding:10px;direction:ltr;font-size:11px">' + esc(data) + '</textarea>' +
      '<div class="spacer"></div><button class="btn" data-act="close-sheet">تمام</button>');
  }
}

function importData(){
  var input = document.createElement('input');
  input.type = 'file';
  input.accept = 'application/json,.json';
  input.onchange = function(){
    var file = input.files && input.files[0];
    if(!file) return;
    var reader = new FileReader();
    reader.onload = function(){
      try {
        var d = JSON.parse(String(reader.result));
        if(!d || !d.exercises || !d.workouts){
          toast('الملف مش نسخة صحيحة من تمريني');
          return;
        }
        confirmSheet('استرجاع النسخة؟', 'البيانات الحالية هتتبدل باللي في الملف. متأكد؟', 'استرجع', function(){
          var base = seedState();
          d.settings = Object.assign(base.settings, d.settings || {});
          d.routines = d.routines || [];
          d.active = null;
          DB = d;
          saveState();
          closeSheet();
          render();
          toast('رجعت البيانات: ' + DB.workouts.length + ' تمرينة');
        });
      } catch(e){
        toast('مش قادر أقرا الملف دا');
      }
    };
    reader.readAsText(file);
  };
  input.click();
}

function clearAllData(){
  confirmSheet('مسح كل البيانات؟', 'كل التمارين والروتينات هتتمسح نهائي. خد نسخة احتياطية الأول لو محتاجها.', 'امسح كل حاجة', function(){
    DB = seedState();
    saveState();
    closeSheet();
    go('#/home');
    render();
    toast('اتمسحت البيانات');
  });
}

/* ---------- الروتر ---------- */

function currentRoute(){
  var h = (location.hash || '#/home').replace(/^#\/?/, '');
  if(!h) return ['home'];
  return h.split('/');
}

function render(){
  var view = document.getElementById('view');
  var parts = currentRoute();
  var route = parts[0] || 'home';
  var sub = 'دفتر الجيم';
  var html = '';

  if(route === 'home' || route === ''){
    html = screenHome();
  } else if(route === 'workout'){
    html = screenWorkout();
    sub = 'تمرينة شغالة';
  } else if(route === 'routines'){
    html = screenRoutines();
    sub = 'روتيناتك';
  } else if(route === 'routine'){
    html = screenRoutineEditor(parts[1] || 'new');
    sub = 'روتين';
  } else if(route === 'history'){
    if(parts[1]){ html = screenWorkoutDetail(parts[1]); sub = 'تفاصيل تمرينة'; }
    else { html = screenHistory(); sub = 'كل تمارينك'; }
  } else if(route === 'stats'){
    html = screenStats();
    sub = 'تطورك';
  } else if(route === 'settings'){
    html = screenSettings();
    sub = 'إعدادات';
  } else {
    html = screenHome();
  }

  view.innerHTML = html;
  document.getElementById('topSub').textContent = sub;

  // تاب التنقل النشط
  var tabs = document.querySelectorAll('.tab');
  for(var i = 0; i < tabs.length; i++){
    var r = tabs[i].getAttribute('data-route').replace('#/', '');
    var on = (r === route) || (route === 'workout' && r === 'home');
    tabs[i].classList.toggle('on', on);
  }

  paintRest();
  window.scrollTo(0, 0);
}

/* ---------- الأحداث ---------- */

document.addEventListener('click', function(ev){
  var target = ev.target.closest('[data-act]');

  // قفل الشيت لو دُس بره
  var backdrop = document.getElementById('sheetBackdrop');
  if(backdrop && ev.target === backdrop){ closeSheet(); }

  if(!target) return;
  var act = target.getAttribute('data-act');

  switch(act){
    case 'close-sheet': closeSheet(); break;

    case 'confirm-ok':
      var fn = window.__confirmOk;
      window.__confirmOk = null;
      closeSheet();
      if(fn) fn();
      break;

    case 'start-empty': startWorkout(null); break;
    case 'start-routine': startWorkout(target.getAttribute('data-id')); break;
    case 'open-active': go('#/workout'); break;

    case 'add-exercise':
      exercisePickerSheet(function(id){ wkAddExercise(id); });
      break;

    case 'picker-pick':
      var id = target.getAttribute('data-id');
      if(window.__pickerPick) window.__pickerPick(id);
      break;

    case 'picker-muscle':
      pickerFilter.muscle = target.getAttribute('data-m');
      var chips = document.querySelectorAll('#pickerChips .chip');
      for(var i = 0; i < chips.length; i++){
        chips[i].classList.toggle('on', chips[i].getAttribute('data-m') === pickerFilter.muscle);
      }
      paintPickerList();
      break;

    case 'new-exercise':
      // بعد ما يتضاف نكمّل على نفس الاختيار اللي كان مفتوح
      newExerciseSheet(function(newId){ if(window.__pickerPick) window.__pickerPick(newId); });
      break;

    case 'save-new-exercise':
      var nameEl = document.getElementById('newExName');
      var musEl = document.getElementById('newExMuscle');
      var nm = nameEl ? nameEl.value.trim() : '';
      if(!nm){ toast('اكتب اسم التمرين'); return; }
      var ex = { id: uid('ex'), name: nm, muscle: musEl ? musEl.value : 'صدر' };
      DB.exercises.push(ex);
      saveState();
      if(window.__afterNewExercise) window.__afterNewExercise(ex.id);
      else toast('اتضاف: ' + ex.name);
      closeSheet();
      render();
      break;

    case 'toggle-set':
      wkToggleSet(Number(target.getAttribute('data-ei')), Number(target.getAttribute('data-si')));
      break;

    case 'add-set': wkAddSet(Number(target.getAttribute('data-ei'))); break;
    case 'remove-exercise': wkRemoveExercise(Number(target.getAttribute('data-ei'))); break;

    case 'finish-workout': finishWorkout(); break;
    case 'cancel-workout': cancelWorkout(); break;

    case 'new-routine': go('#/routine/new'); break;

    case 'routine-add-ex':
      exercisePickerSheet(function(exId){
        var draft = window.__routineDraft;
        if(draft){
          draft.items.push({ exId: exId, sets: 3, reps: 10 });
          window.__routineDraft = draft;
        }
        closeSheet();
        renderRoutineDraft(draft);
      });
      break;

    case 'routine-del-item':
      if(window.__routineDraft){
        window.__routineDraft.items.splice(Number(target.getAttribute('data-i')), 1);
        renderRoutineDraft(window.__routineDraft);
      }
      break;

    case 'save-routine':
      saveRoutine(target.getAttribute('data-id'), target.getAttribute('data-new') === '1');
      break;

    case 'delete-routine':
      var rid = target.getAttribute('data-id');
      confirmSheet('تمسح الروتين؟', 'الروتين هيتشال، لكن التمارين اللي عملتها في السجل هتفضل زي ما هي.', 'امسح', function(){
        DB.routines = DB.routines.filter(function(r){ return r.id !== rid; });
        saveState();
        go('#/routines');
        render();
        toast('الروتين اتمسح');
      });
      break;

    case 'delete-workout':
      var wid = target.getAttribute('data-id');
      confirmSheet('تمسح التمرينة؟', 'هتتشال من السجل نهائي.', 'امسح', function(){
        DB.workouts = DB.workouts.filter(function(w){ return w.id !== wid; });
        saveState();
        go('#/history');
        render();
        toast('اتمسحت');
      });
      break;

    case 'set-rest':
      DB.settings.rest = Number(target.getAttribute('data-sec'));
      saveState();
      render();
      toast('الراحة: ' + fmtClock(DB.settings.rest));
      break;

    case 'export-data': exportData(); break;
    case 'import-data': importData(); break;
    case 'clear-data': clearAllData(); break;

    case 'rest-skip': stopRest(); break;
    case 'rest-plus':
      if(DB.active && DB.active.restEndAt){
        DB.active.restEndAt += 30000;
        saveState();
        paintRest();
      }
      break;
  }
});

/* كتابة الأرقام في التمرين النشط */
document.addEventListener('input', function(ev){
  var el = ev.target;

  // حقول التمرين النشط
  if(el.hasAttribute && el.hasAttribute('data-f') && DB.active){
    var ei = Number(el.getAttribute('data-ei'));
    var si = Number(el.getAttribute('data-si'));
    var field = el.getAttribute('data-f');
    var entry = DB.active.entries[ei];
    if(entry && entry.sets[si]){
      entry.sets[si][field] = el.value === '' ? '' : Number(el.value);
      entry.sets[si].touched = true;
      saveState();
    }
    return;
  }

  // حقول الروتين
  if(el.hasAttribute && el.hasAttribute('data-routine-field') && window.__routineDraft){
    var i = Number(el.getAttribute('data-i'));
    var f = el.getAttribute('data-routine-field');
    var item = window.__routineDraft.items[i];
    if(item) item[f] = Number(el.value) || 0;
  }
});

/* حفظ الروتين من المسودة */
function saveRoutine(id, isNew){
  var draft = window.__routineDraft;
  if(!draft) return;

  var nameEl = document.getElementById('routineName');
  var name = nameEl ? nameEl.value.trim() : '';
  if(!name){ toast('اكتب اسم للروتين'); return; }
  if(!draft.items.length){ toast('ضيف تمرين واحد على الأقل'); return; }

  draft.name = name;
  draft.items.forEach(function(it){
    it.sets = Math.max(1, Number(it.sets) || 3);
    it.reps = Math.max(1, Number(it.reps) || 10);
  });

  if(isNew){
    DB.routines.push(draft);
  } else {
    var idx = -1;
    DB.routines.forEach(function(r, i){ if(r.id === id) idx = i; });
    if(idx >= 0) DB.routines[idx] = draft;
    else DB.routines.push(draft);
  }

  saveState();
  window.__routineDraft = null;
  go('#/routines');
  render();
  toast('الروتين اتحفظ');
}

/* إعادة رسم محرر الروتين بعد التعديل على المسودة */
function renderRoutineDraft(draft){
  if(!draft) return;
  var isNew = !DB.routines.some(function(r){ return r.id === draft.id; });
  var nameInput = document.getElementById('routineName');
  var currentName = nameInput ? nameInput.value : draft.name;
  draft.name = currentName;
  window.__routineDraft = draft;
  // نرسم المحرر من المسودة عن طريق حفظ مؤقت في الهاش
  var view = document.getElementById('view');
  var saved = window.__routineDraft;
  view.innerHTML = screenRoutineEditorFromDraft(draft, isNew);
  window.__routineDraft = saved;
  var n = document.getElementById('routineName');
  if(n) n.value = draft.name;
}

function screenRoutineEditorFromDraft(r, isNew){
  var html = '<h1 class="page-title">' + (isNew ? 'روتين جديد' : 'تعديل الروتين') + '</h1>';
  html += '<div class="field"><label>اسم الروتين</label>' +
    '<input class="input" id="routineName" value="' + esc(r.name) + '" placeholder="مثال: علوي" autocomplete="off"></div>';
  html += '<div class="section-title"><h2>التمارين</h2></div>';

  if(!r.items.length){
    html += '<div class="card-flat muted small">ضيف تمارين للروتين.</div>';
  }

  r.items.forEach(function(item, i){
    var ex = getExercise(item.exId);
    html += '<div class="card-flat" style="margin-bottom:8px">' +
      '<div class="row between">' +
        '<div style="flex:1"><div style="font-weight:600">' + esc(ex.name) + '</div>' +
          '<div class="muted small">' + esc(ex.muscle) + '</div></div>' +
        '<button class="ex-more" data-act="routine-del-item" data-i="' + i + '">×</button>' +
      '</div>' +
      '<div class="row" style="margin-top:10px">' +
        '<div style="flex:1"><label class="muted small">مجموعات</label>' +
          '<input class="input" type="number" inputmode="numeric" style="height:42px;text-align:center" data-routine-field="sets" data-i="' + i + '" value="' + (item.sets || 3) + '"></div>' +
        '<div style="flex:1"><label class="muted small">تكرار</label>' +
          '<input class="input" type="number" inputmode="numeric" style="height:42px;text-align:center" data-routine-field="reps" data-i="' + i + '" value="' + (item.reps || 10) + '"></div>' +
      '</div></div>';
  });

  html += '<button class="btn secondary" data-act="routine-add-ex" data-id="' + r.id + '">+ ضيف تمرين للروتين</button>';
  html += '<div class="spacer"></div>';
  html += '<button class="btn" data-act="save-routine" data-id="' + r.id + '" data-new="' + (isNew ? '1' : '0') + '">حفظ الروتين</button>';
  if(!isNew){
    html += '<div class="spacer"></div>';
    html += '<button class="btn danger" data-act="delete-routine" data-id="' + r.id + '">امسح الروتين</button>';
  }
  return html;
}

/* ---------- الساعة اللي في التمرين ---------- */

setInterval(function(){
  if(DB.active){
    var clock = document.getElementById('wkClock');
    if(clock) clock.textContent = fmtDuration(workoutDuration(DB.active));
  }
  paintRest();
}, 1000);

/* ---------- التشغيل ---------- */

window.addEventListener('hashchange', render);

document.getElementById('btnSettings').addEventListener('click', function(){
  go('#/settings');
});

document.getElementById('restSkip').addEventListener('click', function(){ stopRest(); });
document.getElementById('restPlus').addEventListener('click', function(){
  if(DB.active && DB.active.restEndAt){
    DB.active.restEndAt += 30000;
    saveState();
    paintRest();
  }
});

if(!location.hash) location.hash = '#/home';
render();
paintRest();
