/* First-visit product tour: dims the page, highlights one element at a time, shows a short card.
   No dependencies. Used by the booking page (js/app.js) and, copied inline, by the admin page.

   Tour.start(steps, { doneLabel, onEnd(reason) })      reason is 'done' or 'skip'
     step: { title, body, target?, before?() }
       target  CSS selector or function returning an element. Missing or hidden: the card is centred instead.
       before  optional function (may return a promise) run before the step shows, for example to switch a tab.
   Tour.seen(key)       true if this tour was already finished or skipped on this device (or storage is blocked, so it never nags)
   Tour.markSeen(key)
   Keys: Escape skips, Right arrow or Enter goes on, Left arrow goes back. */
(function (g) {
  var STYLE_ID = 'tr-style';
  var CSS = [
    '.tr-shade{position:fixed;inset:0;z-index:2147483000;background:transparent}',
    '.tr-shade.dim{background:rgba(0,0,0,.55)}',
    '.tr-hole{position:fixed;z-index:2147483001;border-radius:14px;box-shadow:0 0 0 9999px rgba(0,0,0,.55);pointer-events:none;transition:top .25s,left .25s,width .25s,height .25s}',
    '.tr-pop{position:fixed;z-index:2147483002;box-sizing:border-box;background:#fff;color:#1d1d1f;border-radius:16px;padding:18px 18px 14px;box-shadow:0 12px 40px #0000004d;width:min(360px,calc(100vw - 24px));font:15px/1.45 -apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",sans-serif;text-align:left}',
    '.tr-pop.mid{left:50%;top:50%;transform:translate(-50%,-50%)}',
    '.tr-pop:focus{outline:none}',
    '.tr-count{font-size:12px;color:#6e6e73;margin:0 0 4px}',
    '.tr-title{font-size:18px;font-weight:600;margin:0 0 6px;letter-spacing:-.01em}',
    '.tr-body{margin:0 0 14px;color:#3a3a3c;white-space:pre-line}',
    '.tr-bar{display:flex;gap:8px;align-items:center}',
    '.tr-dots{display:flex;gap:5px;flex:1}',
    '.tr-dots i{width:6px;height:6px;border-radius:50%;background:#d2d2d7}',
    '.tr-dots i.on{background:#0071e3}',
    '.tr-btn{font:inherit;font-size:14px;padding:8px 16px;border-radius:980px;border:1px solid #0071e3;background:#0071e3;color:#fff;cursor:pointer}',
    '.tr-btn.ghost{background:transparent;color:#0071e3}',
    '.tr-btn:focus-visible{outline:3px solid #0071e366;outline-offset:2px}',
    '.tr-btn[hidden]{display:none}',
    '@media(max-width:559px){.tr-pop,.tr-pop.mid{left:12px;right:12px;top:auto;bottom:12px;width:auto;transform:none}}',
    '@media(prefers-reduced-motion:reduce){.tr-hole{transition:none}}'
  ].join('\n');

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var s = document.createElement('style'); s.id = STYLE_ID; s.textContent = CSS; document.head.appendChild(s);
  }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function button(label, cls) { var b = el('button', 'tr-btn' + (cls ? ' ' + cls : ''), label); b.type = 'button'; return b; }
  function visible(n) { if (!n) return false; var r = n.getBoundingClientRect(); return r.width > 0 && r.height > 0; }
  function find(t) { try { return typeof t === 'function' ? t() : t ? document.querySelector(t) : null; } catch (e) { return null; } }
  function pause(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  var active = null;

  function start(steps, opts) {
    opts = opts || {};
    if (!steps || !steps.length) return null;
    if (active) active.end('skip', true);
    injectStyle();

    var i = -1, ended = false, current = null, previousFocus = document.activeElement, raf = 0;
    var uid = 'tr' + Date.now();
    var shade = el('div', 'tr-shade'), hole = el('div', 'tr-hole'), pop = el('div', 'tr-pop');
    pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-modal', 'true'); pop.tabIndex = -1;
    var count = el('p', 'tr-count'), title = el('h3', 'tr-title'), body = el('p', 'tr-body'), dots = el('div', 'tr-dots'), bar = el('div', 'tr-bar');
    title.id = uid + 't'; body.id = uid + 'b';
    pop.setAttribute('aria-labelledby', title.id); pop.setAttribute('aria-describedby', body.id);
    var skip = button('Skip', 'ghost'), back = button('Back', 'ghost'), next = button('Next');
    bar.appendChild(skip); bar.appendChild(dots); bar.appendChild(back); bar.appendChild(next);
    [count, title, body, bar].forEach(function (n) { pop.appendChild(n); });
    document.body.appendChild(shade); document.body.appendChild(hole); document.body.appendChild(pop);

    function centre() {
      hole.hidden = true; shade.className = 'tr-shade dim'; pop.className = 'tr-pop mid';
      pop.style.left = ''; pop.style.top = '';
    }

    function position(t) {
      if (!t || !visible(t)) { centre(); return; }
      var pad = 8, r = t.getBoundingClientRect(), vw = window.innerWidth, vh = window.innerHeight, mobile = vw < 560;
      hole.hidden = false; shade.className = 'tr-shade'; pop.className = 'tr-pop';
      hole.style.top = (r.top - pad) + 'px'; hole.style.left = (r.left - pad) + 'px';
      hole.style.width = (r.width + pad * 2) + 'px'; hole.style.height = (r.height + pad * 2) + 'px';
      if (mobile) { pop.style.left = ''; pop.style.top = ''; return; }   // CSS pins the card to the bottom
      var pw = pop.offsetWidth, ph = pop.offsetHeight;
      var top = r.bottom + pad + 12;
      if (top + ph > vh - 12) top = r.top - pad - 12 - ph;
      if (top < 12) top = Math.max(12, Math.min(vh - ph - 12, vh / 2 - ph / 2));
      var left = Math.max(12, Math.min(vw - pw - 12, r.left + r.width / 2 - pw / 2));
      pop.style.top = top + 'px'; pop.style.left = left + 'px';
    }

    function show(n) {
      i = n;
      var s = steps[i], token = i;
      Promise.resolve().then(function () { return s.before && s.before(); }).catch(function () {}).then(function () { return pause(s.wait || 60); }).then(function () {
        if (ended || token !== i) return;
        var t = find(s.target);
        current = t;
        title.textContent = s.title || ''; body.textContent = s.body || '';
        var many = steps.length > 1;
        count.hidden = !many; count.textContent = (i + 1) + ' of ' + steps.length;
        dots.hidden = !many; dots.textContent = '';
        for (var k = 0; k < steps.length; k++) dots.appendChild(el('i', k === i ? 'on' : ''));
        var last = i === steps.length - 1;
        next.textContent = last ? (opts.doneLabel || 'Done') : 'Next';
        back.hidden = i === 0; skip.hidden = last;
        if (t && visible(t)) {
          var mobile = window.innerWidth < 560;
          try { t.scrollIntoView({ block: mobile ? 'start' : 'center', behavior: 'auto' }); } catch (e) { t.scrollIntoView(); }
          if (mobile) window.scrollBy(0, -70);
        }
        position(t);
        if (t && visible(t) && window.innerWidth < 560) {   // keep the target above the card pinned at the bottom
          var r = t.getBoundingClientRect(), room = window.innerHeight - pop.offsetHeight - 24;
          if (r.bottom > room) { window.scrollBy(0, r.bottom - room); position(t); }
        }
        next.focus();
      });
    }

    function reposition() { if (ended) return; cancelAnimationFrame(raf); raf = requestAnimationFrame(function () { position(current); }); }
    function key(e) {
      if (ended) return;
      if (e.key === 'Escape') { e.preventDefault(); end('skip'); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
      else if (e.key === 'Tab') {
        var f = [skip, back, next].filter(function (b) { return !b.hidden; }), at = f.indexOf(document.activeElement);
        e.preventDefault(); f[(at + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    }
    function go(d) {
      var n = i + d;
      if (n < 0) return;
      if (n >= steps.length) { end('done'); return; }
      show(n);
    }
    function end(reason, silent) {
      if (ended) return;
      ended = true; cancelAnimationFrame(raf);
      document.removeEventListener('keydown', key, true);
      window.removeEventListener('resize', reposition); window.removeEventListener('scroll', reposition, true);
      [shade, hole, pop].forEach(function (n) { if (n.parentNode) n.parentNode.removeChild(n); });
      if (active === api) active = null;
      try { if (previousFocus && previousFocus.focus) previousFocus.focus(); } catch (e) {}
      if (!silent && opts.onEnd) opts.onEnd(reason);
    }

    skip.addEventListener('click', function () { end('skip'); });
    back.addEventListener('click', function () { go(-1); });
    next.addEventListener('click', function () { go(1); });
    document.addEventListener('keydown', key, true);
    window.addEventListener('resize', reposition); window.addEventListener('scroll', reposition, true);

    var api = { next: function () { go(1); }, back: function () { go(-1); }, end: end };
    active = api;
    show(0);
    return api;
  }

  function seen(key) {
    try { return localStorage.getItem(key) !== null; } catch (e) { return true; }   // storage blocked: never auto-show
  }
  function markSeen(key) { try { localStorage.setItem(key, '1'); } catch (e) {} }

  g.Tour = { start: start, seen: seen, markSeen: markSeen };
})(window);
