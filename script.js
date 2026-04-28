/* ══════════════════════════════════════
   DATA
══════════════════════════════════════ */
const KH = 'bl_habits', KL = 'bl_logs', KM = 'bl_moods';

const getHabits = () => { try { return JSON.parse(localStorage.getItem(KH)) || []; } catch { return []; } };
const savHabits = h => localStorage.setItem(KH, JSON.stringify(h));
const getLogs   = () => { try { return JSON.parse(localStorage.getItem(KL)) || {}; } catch { return {}; } };
const savLogs   = l => localStorage.setItem(KL, JSON.stringify(l));
const getMoods  = () => { try { return JSON.parse(localStorage.getItem(KM)) || {}; } catch { return {}; } };
const savMoods  = m => localStorage.setItem(KM, JSON.stringify(m));

const todayKey  = () => new Date().toISOString().slice(0, 10);
const dKey      = d  => d.toISOString().slice(0, 10);
const getTodayLog = () => { const l = getLogs(); return l[todayKey()] || {}; };
const setTodayLog = (id, n) => { const l = getLogs(); if (!l[todayKey()]) l[todayKey()] = {}; l[todayKey()][id] = n; savLogs(l); };

/* ══════════════════════════════════════
   MODAL STATE
══════════════════════════════════════ */
let editId = null, selCat = 'health', selEmoji = '💧', selColor = '#FF6B9D', selTarget = 1;

/* ══════════════════════════════════════
   QUOTES
══════════════════════════════════════ */
const QUOTES = [
  '"Every day is a fresh start 🌸"',
  '"Small steps, big blooms 🌷"',
  '"Progress, not perfection 💕"',
  '"You\'re doing amazing, keep going! ✨"',
  '"Consistency is the key to growth 🌿"',
  '"Your habits shape your future 🦋"',
  '"Believe in the magic of new beginnings 🪄"',
];

/* ══════════════════════════════════════
   BADGES
══════════════════════════════════════ */
const BADGES = [
  { id:'b1', icon:'🌱', name:'First Bloom',    req:'Complete your first habit',      check: (s,t) => t >= 1 },
  { id:'b2', icon:'🔥', name:'On Fire',         req:'3-day streak',                   check: (s)   => s >= 3 },
  { id:'b3', icon:'💪', name:'Week Warrior',    req:'7-day streak',                   check: (s)   => s >= 7 },
  { id:'b4', icon:'🌸', name:'Bloom Master',    req:'30-day streak',                  check: (s)   => s >= 30 },
  { id:'b5', icon:'⭐', name:'10 Done',         req:'Complete 10 habits total',       check: (s,t) => t >= 10 },
  { id:'b6', icon:'💯', name:'Perfect Day',     req:'100% completion in a day',       check: (s,t,p) => p >= 100 },
];

/* ══════════════════════════════════════
   STREAK
══════════════════════════════════════ */
function calcStreak() {
  const habits = getHabits(); if (!habits.length) return 0;
  const logs = getLogs(); let streak = 0;
  for (let i = 0; i < 365; i++) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const log = logs[dKey(d)] || {};
    const any = habits.some(h => (log[h.id] || 0) >= h.target);
    if (any) streak++;
    else if (i > 0) break;
  }
  return streak;
}
function calcBest() {
  const habits = getHabits(); if (!habits.length) return 0;
  const logs = getLogs(); let best = 0, cur = 0;
  for (let i = 364; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const log = logs[dKey(d)] || {};
    const any = habits.some(h => (log[h.id] || 0) >= h.target);
    if (any) { cur++; best = Math.max(best, cur); } else cur = 0;
  }
  return best;
}
function totalDone() {
  const habits = getHabits(); const logs = getLogs(); let t = 0;
  Object.values(logs).forEach(day => habits.forEach(h => { if ((day[h.id]||0) >= h.target) t++; }));
  return t;
}

/* ══════════════════════════════════════
   WAVE TEXT
══════════════════════════════════════ */
function applyWave(el) {
  const text = el.textContent;
  el.innerHTML = [...text].map((c, i) =>
    c === ' ' ? ' ' : `<span class="char" style="animation-delay:${i * 0.07}s">${c}</span>`
  ).join('');
}

/* ══════════════════════════════════════
   SCROLL REVEAL
══════════════════════════════════════ */
function setupReveal() {
  const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-scale');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
}

/* ══════════════════════════════════════
   DASHBOARD
══════════════════════════════════════ */
function renderDash() {
  renderGreeting();
  renderProgress();
  renderHabitsToday();
  renderWeek();
  renderBadges();
  renderMoodState();
}

function renderGreeting() {
  const h = new Date().getHours();
  const [greet, emoji] = h < 12 ? ['Good morning','🌷'] : h < 17 ? ['Good afternoon','🌸'] : ['Good evening','🌙'];
  const el = document.getElementById('gTitle');
  el.textContent = `${greet}! ${emoji}`;
  applyWave(el);
  const streak = calcStreak();
  document.getElementById('sNum').textContent = streak;
  const subs = ['You\'re doing amazing! 💕','Every small step counts 🌟','Keep blooming! 🌺','Your future self thanks you 🦋'];
  document.getElementById('gSub').textContent = subs[Math.floor(Math.random() * subs.length)];
}

function renderProgress() {
  const habits = getHabits(), log = getTodayLog();
  const total = habits.length;
  const done = habits.filter(h => (log[h.id]||0) >= h.target).length;
  const pct = total ? Math.round((done/total)*100) : 0;
  document.getElementById('ringF').style.strokeDashoffset = 314 - (pct/100)*314;
  document.getElementById('rPct').textContent = pct + '%';
  document.getElementById('pDetail').textContent = `${done} of ${total} habits completed`;
  document.getElementById('mBar').style.width = pct + '%';
  document.getElementById('pQuote').textContent = QUOTES[new Date().getDay() % QUOTES.length];
}

function renderHabitsToday() {
  const habits = getHabits(), log = getTodayLog();
  const c = document.getElementById('habitsToday');
  if (!habits.length) {
    c.innerHTML = `<div class="empty-state"><span class="empty-emoji">🌱</span><p style="font-weight:800">No habits yet!</p><p class="empty-sub">Add your first habit to start blooming.</p><button class="btn-pink" style="margin-top:12px" onclick="openAdd()">Add My First Habit</button></div>`;
    return;
  }
  c.innerHTML = habits.map(h => {
    const count = log[h.id]||0, done = count >= h.target;
    const dots = h.target > 1 ? `<div class="tap-dots">${Array.from({length:h.target},(_,i)=>`<div class="tap-dot${i<count?' filled':''}"></div>`).join('')}</div>` : '';
    return `<div class="habit-card${done?' done':''}" style="--hc:${h.color}">
      <span class="habit-emoji">${h.emoji}</span>
      <div class="habit-info">
        <div class="habit-name">${esc(h.name)}</div>
        <div class="habit-cat">${h.category}</div>
      </div>
      <div class="habit-right">
        ${dots}
        <button class="check-btn${done?' checked':''}" style="--hc:${h.color}" onclick="toggle('${h.id}')">${done?'✓':''}</button>
      </div>
    </div>`;
  }).join('');
}

function renderWeek() {
  const habits = getHabits(), logs = getLogs();
  const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  document.getElementById('weekGrid').innerHTML = Array.from({length:7},(_,i)=>{
    const d = new Date(); d.setDate(d.getDate()-(6-i));
    const log = logs[dKey(d)]||{};
    const total = habits.length, done = habits.filter(h=>(log[h.id]||0)>=h.target).length;
    const pct = total ? Math.round((done/total)*100) : 0;
    const isT = i===6;
    return `<div class="week-day${isT?' today':''}">
      <div class="wd-name">${days[d.getDay()]}</div>
      <div class="wd-bar"><div class="wd-fill" style="height:${pct}%"></div></div>
      <div class="wd-pct">${pct}%</div>
    </div>`;
  }).join('');
}

function renderBadges() {
  const streak = calcStreak(), total = totalDone();
  const log = getTodayLog(), habits = getHabits();
  const done = habits.filter(h=>(log[h.id]||0)>=h.target).length;
  const pct = habits.length ? Math.round((done/habits.length)*100) : 0;
  document.getElementById('badgesRow').innerHTML = BADGES.map(b => {
    const unlocked = b.check(streak, total, pct);
    return `<div class="badge-item${unlocked?' unlocked':' locked'}">
      <span class="badge-icon">${b.icon}</span>
      <div class="badge-info">
        <div class="badge-name">${b.name}</div>
        <div class="badge-req">${unlocked ? '✓ Unlocked!' : b.req}</div>
      </div>
    </div>`;
  }).join('');
}

function renderMoodState() {
  const moods = getMoods(), today = todayKey();
  const saved = moods[today];
  document.querySelectorAll('.mood-btn').forEach(b => b.classList.toggle('selected', b.dataset.mood === saved));
  document.getElementById('moodSaved').textContent = saved ? `Today's mood: ${saved}` : '';
}

/* ══════════════════════════════════════
   TOGGLE HABIT
══════════════════════════════════════ */
function toggle(id) {
  const habits = getHabits(), habit = habits.find(h=>h.id===id); if (!habit) return;
  const log = getTodayLog(), cur = log[id]||0;
  if (cur >= habit.target) { setTodayLog(id, 0); toast(`↩ Unmarked: ${habit.name}`); }
  else {
    const n = cur + 1; setTodayLog(id, n);
    if (n >= habit.target) { toast(`🎉 ${habit.name} — done!`); confetti(habit.color); }
    else toast(`✓ ${n}/${habit.target} — keep going!`);
  }
  renderDash(); renderStats();
}

/* ══════════════════════════════════════
   HABITS PAGE
══════════════════════════════════════ */
function renderHabitsPage() {
  const habits = getHabits(), logs = getLogs();
  const c = document.getElementById('habitsList');
  if (!habits.length) {
    c.innerHTML = `<div class="empty-state"><span class="empty-emoji">🌿</span><p style="font-weight:800">No habits yet!</p><button class="btn-pink" style="margin-top:12px" onclick="openAdd()">Create Habit</button></div>`;
    return;
  }
  c.innerHTML = habits.map(h => {
    let done7 = 0;
    for (let i=0;i<7;i++){const d=new Date();d.setDate(d.getDate()-i);const log=logs[dKey(d)]||{};if((log[h.id]||0)>=h.target)done7++;}
    const rate = Math.round((done7/7)*100);
    return `<div class="hmcard" style="--hc:${h.color}">
      <span style="font-size:1.5rem">${h.emoji}</span>
      <div class="hmcard-info">
        <div class="hmcard-name">${esc(h.name)}</div>
        <div class="hmcard-meta">${h.category} · target ${h.target}× · ${rate}% last 7 days</div>
      </div>
      <div class="hmcard-actions">
        <button class="btn-mg" onclick="openEdit('${h.id}')">✏️ Edit</button>
        <button class="btn-mg del" onclick="delHabit('${h.id}')">🗑️</button>
      </div>
    </div>`;
  }).join('');
}

/* ══════════════════════════════════════
   STATS PAGE
══════════════════════════════════════ */
function renderStats() {
  const habits = getHabits(), logs = getLogs();
  document.getElementById('sBest').textContent = calcBest();
  document.getElementById('sHabits').textContent = habits.length;
  document.getElementById('sTotal').textContent = totalDone();
  let pos=0, dn=0;
  for (let i=0;i<30;i++){const d=new Date();d.setDate(d.getDate()-i);const log=logs[dKey(d)]||{};habits.forEach(h=>{pos++;if((log[h.id]||0)>=h.target)dn++;});}
  document.getElementById('sRate').textContent = pos ? Math.round((dn/pos)*100)+'%' : '0%';

  document.getElementById('perfList').innerHTML = habits.length ? habits.map(h=>{
    let hd=0;
    for(let i=0;i<30;i++){const d=new Date();d.setDate(d.getDate()-i);const log=logs[dKey(d)]||{};if((log[h.id]||0)>=h.target)hd++;}
    const hr=Math.round((hd/30)*100);
    return `<div class="perf-item"><div class="perf-top"><span class="perf-name">${h.emoji} ${esc(h.name)}</span><span class="perf-pct" style="color:${h.color}">${hr}%</span></div><div class="perf-bar-wrap"><div class="perf-bar" style="width:${hr}%;background:linear-gradient(90deg,${h.color},${h.color}99)"></div></div></div>`;
  }).join('') : '<p style="color:var(--text-3);font-size:0.82rem;font-weight:600">No habits yet.</p>';

  let hHtml='';
  for(let i=29;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const log=logs[dKey(d)]||{};const hd=habits.filter(h=>(log[h.id]||0)>=h.target).length;const tot=habits.length||1;const r=hd/tot;const lv=r===0?0:r<0.34?1:r<0.67?2:r<1?3:4;hHtml+=`<div class="hc" data-l="${lv}" title="${dKey(d)}: ${hd}/${tot}"></div>`;}
  document.getElementById('heatmap').innerHTML = hHtml;

  const moods = getMoods();
  const mhHtml = Object.entries(moods).slice(-14).reverse().map(([date,mood])=>`<div class="mh-item"><span>${mood}</span><span style="opacity:0.5;font-size:0.65rem">${date.slice(5)}</span></div>`).join('');
  document.getElementById('moodHistory').innerHTML = mhHtml || '<p style="color:var(--text-3);font-size:0.82rem;font-weight:600">No mood data yet.</p>';
}

/* ══════════════════════════════════════
   MODAL
══════════════════════════════════════ */
function openAdd() {
  editId=null; selCat='health'; selEmoji='💧'; selColor='#FF6B9D'; selTarget=1;
  document.getElementById('mTitle').textContent = 'New Habit 🌸';
  document.getElementById('hName').value = '';
  document.getElementById('cVal').textContent = 1;
  document.querySelectorAll('#catPills .pill').forEach((p,i)=>p.classList.toggle('active',i===0));
  document.querySelectorAll('#emoGrid .emo-btn').forEach((b,i)=>b.classList.toggle('active',i===0));
  document.querySelectorAll('#colorRow .clr-dot').forEach((d,i)=>d.classList.toggle('active',i===0));
  document.getElementById('mOverlay').classList.add('open');
  setTimeout(()=>document.getElementById('hName').focus(), 300);
}
function openEdit(id) {
  const h = getHabits().find(x=>x.id===id); if (!h) return;
  editId=id; selCat=h.category; selEmoji=h.emoji; selColor=h.color; selTarget=h.target;
  document.getElementById('mTitle').textContent = 'Edit Habit ✏️';
  document.getElementById('hName').value = h.name;
  document.getElementById('cVal').textContent = h.target;
  document.querySelectorAll('#catPills .pill').forEach(p=>p.classList.toggle('active',p.dataset.cat===h.category));
  document.querySelectorAll('#emoGrid .emo-btn').forEach(b=>b.classList.toggle('active',b.dataset.e===h.emoji));
  document.querySelectorAll('#colorRow .clr-dot').forEach(d=>d.classList.toggle('active',d.dataset.c===h.color));
  document.getElementById('mOverlay').classList.add('open');
}
function closeModal() { document.getElementById('mOverlay').classList.remove('open'); editId=null; }

function saveHabit() {
  const name = document.getElementById('hName').value.trim();
  if (!name) { toast('⚠️ Enter a habit name!'); return; }
  const habits = getHabits();
  if (editId) {
    const i = habits.findIndex(h=>h.id===editId);
    if (i!==-1) habits[i]={...habits[i],name,category:selCat,emoji:selEmoji,color:selColor,target:selTarget};
    savHabits(habits); toast('✅ Habit updated!');
  } else {
    habits.push({id:Date.now().toString(),name,category:selCat,emoji:selEmoji,color:selColor,target:selTarget,createdAt:new Date().toISOString()});
    savHabits(habits); toast('🌸 New habit added!');
  }
  closeModal(); renderAll();
}
function delHabit(id) {
  if (!confirm('Delete this habit?')) return;
  savHabits(getHabits().filter(h=>h.id!==id));
  toast('🗑️ Deleted.'); renderAll();
}

/* ══════════════════════════════════════
   NAVIGATION
══════════════════════════════════════ */
function switchPage(name) {
  document.querySelectorAll('.nav-btn').forEach(b=>b.classList.toggle('active',b.dataset.page===name));
  document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id===`page-${name}`));
  // Re-trigger scroll reveal for newly shown page
  setTimeout(setupReveal, 50);
  if (name==='stats') renderStats();
  if (name==='habits') renderHabitsPage();
  if (name==='dashboard') renderDash();
}

/* ══════════════════════════════════════
   CONFETTI
══════════════════════════════════════ */
function confetti(color='#FF6B9D') {
  const cv = document.getElementById('confetti');
  const ctx = cv.getContext('2d');
  cv.width = window.innerWidth; cv.height = window.innerHeight;
  const parts = Array.from({length:90},()=>({
    x:Math.random()*cv.width, y:-10,
    r:Math.random()*7+3, d:Math.random()*4+1.5,
    color:[color,'#FF8FB1','#FFB3CC','#C084FC','#FBBF24','#34D399'][Math.floor(Math.random()*6)],
    ta:0, ts:Math.random()*0.1+0.04,
  }));
  let f=0;
  function draw() {
    ctx.clearRect(0,0,cv.width,cv.height);
    parts.forEach(p=>{p.ta+=p.ts;p.y+=p.d;p.x+=Math.sin(p.ta)*1.8;ctx.beginPath();ctx.ellipse(p.x,p.y,p.r,p.r*0.4,p.ta,0,Math.PI*2);ctx.fillStyle=p.color;ctx.fill();});
    if(++f<100) requestAnimationFrame(draw); else ctx.clearRect(0,0,cv.width,cv.height);
  }
  draw();
}

/* ══════════════════════════════════════
   TOAST
══════════════════════════════════════ */
let tT;
function toast(msg) {
  const t=document.getElementById('toast');
  t.textContent=msg; t.classList.add('show');
  clearTimeout(tT); tT=setTimeout(()=>t.classList.remove('show'),2600);
}

/* ══════════════════════════════════════
   UTILS
══════════════════════════════════════ */
function esc(s) { return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function renderAll() { renderDash(); renderHabitsPage(); renderStats(); }

/* ══════════════════════════════════════
   EVENT LISTENERS
══════════════════════════════════════ */
function setup() {
  // Nav
  document.querySelectorAll('.nav-btn').forEach(b=>b.addEventListener('click',()=>switchPage(b.dataset.page)));
  // Modal
  document.getElementById('mClose').addEventListener('click', closeModal);
  document.getElementById('mOverlay').addEventListener('click', e=>{ if(e.target===document.getElementById('mOverlay')) closeModal(); });
  document.getElementById('saveBtn').addEventListener('click', saveHabit);
  document.getElementById('hName').addEventListener('keydown', e=>{ if(e.key==='Enter') saveHabit(); });
  // Category
  document.querySelectorAll('#catPills .pill').forEach(p=>p.addEventListener('click',()=>{ document.querySelectorAll('#catPills .pill').forEach(x=>x.classList.remove('active')); p.classList.add('active'); selCat=p.dataset.cat; }));
  // Emoji
  document.querySelectorAll('#emoGrid .emo-btn').forEach(b=>b.addEventListener('click',()=>{ document.querySelectorAll('#emoGrid .emo-btn').forEach(x=>x.classList.remove('active')); b.classList.add('active'); selEmoji=b.dataset.e; }));
  // Counter
  document.getElementById('cMinus').addEventListener('click',()=>{ if(selTarget>1){selTarget--;document.getElementById('cVal').textContent=selTarget;} });
  document.getElementById('cPlus').addEventListener('click',()=>{ if(selTarget<10){selTarget++;document.getElementById('cVal').textContent=selTarget;} });
  // Color
  document.querySelectorAll('#colorRow .clr-dot').forEach(d=>d.addEventListener('click',()=>{ document.querySelectorAll('#colorRow .clr-dot').forEach(x=>x.classList.remove('active')); d.classList.add('active'); selColor=d.dataset.c; }));
  // Mood
  document.querySelectorAll('.mood-btn').forEach(b=>b.addEventListener('click',()=>{
    const moods=getMoods(); moods[todayKey()]=b.dataset.mood; savMoods(moods);
    renderMoodState(); toast(`Mood saved: ${b.dataset.mood}`);
  }));
  // Header date
  document.getElementById('hDate').textContent = new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});
}

/* ══════════════════════════════════════
   INIT
══════════════════════════════════════ */
window.openAdd    = openAdd;
window.openEdit   = openEdit;
window.toggle     = toggle;
window.delHabit   = delHabit;

document.addEventListener('DOMContentLoaded', () => {
  setup();
  renderAll();
  setTimeout(setupReveal, 100);
});
