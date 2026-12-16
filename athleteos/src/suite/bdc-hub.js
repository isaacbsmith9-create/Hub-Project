/* ==================== THE HUB bridge ====================
   The Development Center lives in a frame inside THE HUB (same site). It keeps its data in the Hub database
   (doc hub-bdc), so it is the same on the phone and the Chromebook. What it had saved on this device is
   merged in once, by id (nothing is deleted). Training logged in the Hub (shooting, skill work, Move of the Day,
   finishing, live play) shows here too: read from the Hub each time, never copied, marked "From the Hub". */
var HUB = (function () { try { return window.parent !== window && parent.hubDocPut && parent.doc ? parent : null; } catch (e) { return null; } })();
var _bdcLoad = load, _bdcSave = save;
function bdcUnion(a, b) { var seen = {}, out = []; (a || []).concat(b || []).forEach(function (x) { var k = x && x.id; if (k && seen[k]) return; if (k) seen[k] = 1; out.push(x); }); return out; }
function bdcOwn(s) { var c = JSON.parse(JSON.stringify(s)); c.sessions = (c.sessions || []).filter(function (x) { return !x.hub; }); return c; }
function bdcHubFeed(s) {
  if (!HUB || !HUB.bdcHubSessions) return s;
  var feed = []; try { feed = HUB.bdcHubSessions(180) || []; } catch (e) {}
  s.sessions = (s.sessions || []).filter(function (x) { return !x.hub; }).concat(JSON.parse(JSON.stringify(feed)));
  return s;
}
load = function () {
  var local = _bdcLoad();
  if (!HUB) return local;
  var s = local;
  try {
    var D = HUB.doc('hub-bdc');
    if (D && D.state) {
      s = Object.assign(blank(), JSON.parse(JSON.stringify(D.state)));
      if (!local.hubMerged) ['workouts', 'sessions', 'customDrills', 'plan', 'programs'].forEach(function (k) { s[k] = bdcUnion(s[k], local[k]); });
    }
    s.hubMerged = true;
    HUB.hubDocPut('hub-bdc', {v: 1, state: bdcOwn(s), at: Date.now()});
    try { localStorage.setItem(KEY, JSON.stringify(bdcOwn(s))); } catch (e) {}
  } catch (e) {}
  return bdcHubFeed(s);
};
save = function () {
  var own = bdcOwn(S);
  try { localStorage.setItem(KEY, JSON.stringify(own)); } catch (e) {}
  if (HUB) { try { HUB.hubDocPut('hub-bdc', {v: 1, state: own, at: Date.now()}); setSync('Saved to THE HUB'); return; } catch (e) {} }
  setSync('Saved on this device');
};
var _bdcRender = render;
render = function () {
  _bdcRender();
  try {
    if (!HUB) return;
    document.querySelectorAll('.li .t').forEach(function (t) {
      var s = (S.sessions || []).find(function (x) { return x.hub && x.name === t.textContent && !t.dataset.hubTagged; });
      if (s) { t.dataset.hubTagged = 1; var made = (s.items || []).reduce(function (a, i) { return a + (i.makes || 0); }, 0);
        var sub = t.parentNode.querySelector('.s'); if (sub && made && sub.textContent.indexOf('makes') < 0) sub.textContent += ' · ' + made + ' makes';
        t.insertAdjacentHTML('beforeend', ' <span class="pill" style="font-size:11px">From the Hub</span>'); }
    });
  } catch (e) {}
};
