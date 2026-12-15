// MacroLens polish (Hub build only): Insights toggle, short-lived reminders.
(function mlPlus() {
  const V = document.getElementById('view-today'); if (!V) return;
  let open = false; try { open = localStorage.getItem('mlp-open') === '1'; } catch (e) {}
  const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'mlp-more';
  btn.innerHTML = '<span><b>Insights &amp; breakdowns</b><small>Split, meal-by-meal, scores, protein spread, nutrients</small></span><i>›</i>';
  V.appendChild(btn); V.classList.toggle('mlp-open', open);
  btn.addEventListener('click', () => { open = !open; V.classList.toggle('mlp-open', open); try { localStorage.setItem('mlp-open', open ? '1' : '0'); } catch (e) {} if (open) setTimeout(() => btn.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50); });
  // reminders slide in above the tab bar and leave on their own after 9 s
  const R = document.getElementById('reminder'); let t = null;
  if (R) new MutationObserver(() => { clearTimeout(t); if (!R.hidden) t = setTimeout(() => { R.hidden = true; }, 9000); }).observe(R, { attributes: true, attributeFilter: ['hidden'] });
})();
