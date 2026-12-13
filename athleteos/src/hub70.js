// ===== Seven apps, one database =====
// Every page belongs to exactly one app. Each app has its own link (#today, #train, #fuel, #plan, #jarvis, #money, #mind),
// its own short menu and tab bar. All apps read and write the same docs, so logging anywhere shows up everywhere.
const AP7 = [
  ['today', 'Today', 'Your day · habits · inbox', '#e0b44c', 'today', ['today', 'habits', 'inbox', 'activity'], ['today', 'home', 'activity', 'habits', 'routines', 'inbox', 'ask', 'automations', 'widget', 'apps']],
  ['train', 'Training', 'Workouts · film · IQ · coach', '#3fd69b', 'workouts', ['workouts', 'gamelab', 'iqhub', 'aicoach', 'body'], ['workouts', 'whistory', 'aicoach', 'iqhub', 'gamelab', 'body', 'game', 'season', 'records', 'life']],
  ['fuel', 'Fuel', 'Meals · water · game fuel', '#f08a3c', 'fuel', ['fuel', 'fuelweek', 'fuelplan'], ['fuel', 'fuelweek', 'fuelplan']],
  ['plan', 'Plan', 'Day · calendar · tasks · school', '#5b8def', 'planner', ['planner', 'calendar', 'tasks', 'weekplan'], ['planner', 'calendar', 'tasks', 'weekplan', 'week', 'command', 'goals', 'projects', 'notes', 'decide', 'plan']],
  ['jarvis', 'JARVIS', 'Command Center · directors · insights', '#9b7bff', 'cc', ['cc', 'directors', 'jbrief', 'mission', 'insights'], ['cc', 'directors', 'jbrief', 'jrecs', 'dxassign', 'meetings', 'decisions', 'jprojects', 'jintel', 'jactivity', 'jdirs', 'create', 'mission', 'mcp', 'skills', 'time', 'ops', 'people', 'know', 'lifeintel', 'insights', 'review', 'graphs', 'report', 'timeline', 'lifeline', 'history', 'ecosystem']],
  ['money', 'Money', 'Jobs · spending · goals', '#2bb7d9', 'money', ['money', 'moneyinc', 'moneyspend', 'moneygoals'], ['money', 'moneyinc', 'moneyspend', 'moneygoals']],
  ['mind', 'MIND OS', 'Focus · learn · mindset · reflect', '#e86a92', 'mindos', ['mindos', 'mfocus', 'mlearn', 'mset', 'mref'], ['mindos', 'mlab', 'mfocus', 'mlearn', 'mset', 'mref']],
];
const AP7_IC = { today: 'today', train: 'body', fuel: 'fuel', plan: 'planner', jarvis: 'directors', money: 'money', mind: 'life' };
hubSafe(() => {
  for (const k of Object.keys(HAPPS)) delete HAPPS[k];
  for (const [k, name, sub, c, home, tabs, pages] of AP7) HAPPS[k] = { name, sub, c, home, tabs, pages: () => pages, ic: '' };
  Object.assign(HAPP_LBL, { today: 'Today', habits: 'Habits', inbox: 'Inbox', activity: 'Activity', home: 'Apps', workouts: 'Workouts', gamelab: 'Games', iqhub: 'IQ', aicoach: 'Coach', body: 'Body', planner: 'Day', calendar: 'Calendar', tasks: 'Tasks', weekplan: 'Week', cc: 'Center', directors: 'Directors', jbrief: 'Brief', mission: 'Missions', insights: 'Insights', mindos: 'Home', mfocus: 'Focus', mlearn: 'Learn', mset: 'Mindset', mref: 'Reflect' });
  if (happOn && !HAPPS[happOn]) happOn = null;
  const h = (window.__startHash || '').replace('#', '').toLowerCase(); if (h === 'cmd') { happOn = 'jarvis'; state.sub.hub = 'cc'; } if (h === 'today') { happOn = 'today'; state.sub.hub = 'today'; }
  if (h === 'plan') { happOn = 'plan'; state.sub.hub = 'planner'; }
});
hubSafe(() => { for (const [k] of AP7) HAPPS[k].ic = h3Ico(AP7_IC[k]); });
const ap7Of = (p) => (AP7.find((a) => a[6].includes(p)) || AP7[0])[0];
// the app always matches the page you're on
{ const _r = render; render = function () { hubSafe(() => { if (window.APP_MODE !== 'hub' || state.view !== 'hub') return; const p = state.sub.hub || 'home';
  if (!happOn || !HAPPS[happOn] || !HAPPS[happOn].pages().includes(p)) happOn = ap7Of(p); }); _r();
  hubSafe(() => { if (window.APP_MODE !== 'hub' || state.view !== 'hub' || !happOn) return; const A = HAPPS[happOn];
    if (h3Active() === 'home') { const vb = document.querySelector('#view-hub #vbody'); vb?.querySelector(':scope > .ap-h')?.remove(); vb?.querySelector('.hf-sw')?.remove(); }
    const back = document.querySelector('.ap-h .ap-back'); if (back) back.innerHTML = `${h3Ico('apps')}<span>Apps</span>`;
    const tab = document.querySelector('.h3-tab'); if (tab) { tab.style.setProperty('--tabs', A.tabs.length + 1); const x = tab.querySelector('[data-app-exit] span'); if (x) x.textContent = 'Apps'; const xi = tab.querySelector('[data-app-exit]'); if (xi) xi.innerHTML = `${h3Ico('apps')}<span>Apps</span>`; }
    const side = document.querySelector('.h3-side nav'); const last = side?.querySelector('.h3-grp:last-child'); if (last && !last.classList.contains('ap-grp'))
      last.outerHTML = `<div class="h3-grp open ap7-sw"><small>Apps</small>${AP7.map(([k, n, , c]) => `<button type="button" class="h3-nv${k === happOn ? ' on' : ''}" style="--c:${c}" data-app-open="${k}">${HAPPS[k].ic}<span>${esc(n)}</span></button>`).join('')}</div>`;
  }); }; }
// Home is now just the launcher: seven apps, nothing else
const AP7_INFO = { today: () => hubSafe(() => HM_T.find((t) => t[0] === 'today')?.[5](), ''), train: () => hubSafe(() => nvInfo('game'), ''), fuel: () => hubSafe(() => { const t = todayIso(), T = totalsOf(t), G = targets(t); return `Protein ${Math.round(T.protein || 0)} / ${G.protein} g · water ${dayDoc(t)?.water || 0} oz`; }, ''),
  plan: () => hubSafe(() => nvInfo('planner'), ''), jarvis: () => hubSafe(() => nvInfo('directors'), ''), money: () => hubSafe(() => nvInfo('money'), ''), mind: () => '' };
HUB.home = (el) => { const t = todayIso(); el.innerHTML = `<section class="hm ap7"><div class="hm-h"><div><span class="hm-k">The Hub</span><h1>${esc(fmtDL(t))}</h1></div><button type="button" class="btn sm ghost" data-hm="all">All pages</button></div>
  <div class="hm-grid">${AP7.map(([k, n, sub, c], i) => `<button type="button" class="hm-t${i === 0 ? ' big' : i === 1 ? ' wide' : ''}" style="--c:${c}" data-app-open="${k}"><span class="hm-n">· ${String(i + 1).padStart(2, '0')}</span><span class="hm-e">${HAPPS[k].ic}</span><span class="hm-b"><b>${esc(n)}</b><small>${esc(String(AP7_INFO[k]?.() || sub))}</small></span><i class="hm-a">→</i></button>`).join('')}</div>
  <p class="tiny muted ap-links">Each app has its own link to bookmark or add to your home screen: ${AP7.map(([k]) => `<code>…#${k}</code>`).join(' · ')}. They all share the same data.</p></section>`; };
window.addEventListener('hashchange', () => { const h = location.hash.slice(1).toLowerCase(); if (!HAPPS[h] && h !== 'cmd') return; hubSafe(() => happOpen(h === 'cmd' ? 'jarvis' : h)); });
hubSafe(() => { const d = ccDoc()?.def; if (d && HAPPS.jarvis.pages().includes(d)) HAPPS.jarvis.home = d; });
