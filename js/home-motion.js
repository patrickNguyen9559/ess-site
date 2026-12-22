/* Home page motion below the hero. Each section moves in the way that suits
   what it holds, and all of it follows the scroll position, so it plays every
   time, up and down:
     products   – the three cards pin and stack, each sinking as the next covers it
     industries – the section pins and its row of trades runs sideways
     people     – the heading pins on the left while the four roles pass on the right
     closing    – the band widens to the full width and its words rise
     the rest   – headings and cards rise in and lift away (css/home-motion.css)
   Nothing changes until this script has run, so a page without it shows all.

   Speed: every position is measured once, in layout(). While scrolling the
   script only does arithmetic on scrollY and writes a value when it changes,
   straight onto the one small element that uses it, so a frame never makes the
   browser recompute a whole section. */
(function () {
  'use strict';

  var root = document.documentElement;
  var main = document.querySelector('main');
  if (!main) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var wide = window.matchMedia('(min-width: 900px) and (min-height: 600px)');
  var tall = window.matchMedia('(min-width: 900px) and (min-height: 680px)');
  var HEADER = 64; // the header bar once the page has scrolled
  var GAP = 24;    // between stacked product cards, as css/home-motion.css sets it

  function qa(scope, sel) { return Array.prototype.slice.call(scope.querySelectorAll(sel)); }
  function clamp(n) { return n < 0 ? 0 : n > 1 ? 1 : n; }
  function docTop(el) { return el.getBoundingClientRect().top + window.scrollY; }
  // Writes only when the value changes.
  function put(el, prop, val) {
    var key = '_m' + prop;
    if (el[key] === val) return;
    el[key] = val;
    if (prop.charAt(0) === '-') el.style.setProperty(prop, val); else el.style[prop] = val;
  }

  // site.js's own one-off reveal (.rv) would fight these.
  qa(main, ':scope > section .rv').forEach(function (el) { el.classList.remove('rv', 'in'); el.style.transitionDelay = ''; });

  qa(main, ':scope > section').forEach(function (s) {
    function mark(list, cls) { list.forEach(function (el, i) { el.classList.add(cls); el.style.setProperty('--i', Math.min(i, 3)); }); }
    mark(qa(s, '.sky-head .eyebrow, .sky-head h2, .sky-head > p, .sky-closer .wrap > div:first-child > *'), 'm-head');
    mark(qa(s, '.product-card, .trade-card, .persona, .voice-lead, .voice-mini, .affil-logo-card, .sky-closer .btn-row'), 'm-item');
  });

  /* About reads in steps (css/home-motion.css): the heading word by word, the paragraph
     sentence by sentence. Only where the browser can run it, so elsewhere the text stays as written. */
  var about = main.querySelector('#about .sky-head');
  if (about && window.CSS && CSS.supports('animation-timeline: view()')) {
    var aboutH = about.querySelector('h2');
    if (aboutH && aboutH.children.length === 0) {
      var whole = document.createElement('span');
      whole.className = 'visually-hidden';
      whole.textContent = aboutH.textContent;
      var shown = document.createElement('span');
      shown.setAttribute('aria-hidden', 'true');
      aboutH.textContent.trim().split(/\s+/).forEach(function (w, i) {
        var outer = document.createElement('span'), inner = document.createElement('span');
        outer.className = 'm-w';
        outer.style.setProperty('--w', i);
        inner.textContent = w;
        outer.append(inner);
        if (i) shown.append(' ');
        shown.append(outer);
      });
      aboutH.replaceChildren(whole, shown);
    }
    var aboutP = about.querySelector(':scope > p');
    if (aboutP && aboutP.children.length === 0) {
      var parts = aboutP.textContent.match(/[^.!?]+[.!?]+\s*|[^.!?]+$/g) || [];
      aboutP.replaceChildren.apply(aboutP, parts.map(function (t, i) {
        var s = document.createElement('span');
        s.className = 'm-s';
        s.style.setProperty('--s', Math.min(i, 5));
        s.textContent = t;
        return s;
      }));
    }
  }

  var blocks = qa(main, ':scope > section');
  var products = main.querySelector('#products');
  var cards = products ? qa(products, '.product-card') : [];
  var people = main.querySelector('#people');
  var peopleHead = people && people.querySelector('.sky-head');
  var row = { s: main.querySelector('#industries') };
  if (row.s) { row.t = row.s.querySelector('.trade-grid'); row.wrap = row.s.querySelector('.wrap'); row.head = row.s.querySelector('.sky-head'); row.photos = qa(row.s, '.trade-photo img'); }
  var closer = main.querySelector(':scope > .sky-closer');
  // The closing words come up in reading order, the buttons last.
  var closerParts = closer ? qa(closer, '.m-head, .m-item').map(function (el, i) {
    return { el: el, lag: el.classList.contains('btn-row') ? 0.4 : i * 0.12 };
  }) : [];

  /* ----------------------------------------------------------- counters --- */

  // The real figure stays in the page for screen readers; only a hidden copy counts.
  var nums = qa(main, '.outcome-n, .story-figure-n').map(function (el) {
    var text = el.textContent.trim();
    var m = text.match(/^(\D*)(\d+)(.*)$/);
    if (!m) return null;
    var live = document.createElement('span');
    live.className = 'm-num';
    live.setAttribute('aria-hidden', 'true');
    live.textContent = text;
    var real = document.createElement('span');
    real.className = 'visually-hidden';
    real.textContent = text;
    el.textContent = '';
    el.append(live, real);
    // The story's figure sits low in its panel, under the words: it counts while it climbs from the foot of the
    // screen to just below the middle, so it is whole while the panel and its photo are still in full view.
    var low = !!el.closest('.story-panel');
    return { el: el, live: live, pre: m[1], to: Number(m[2]), post: m[3], shown: Number(m[2]), from: low ? 0.95 : 0.7, span: low ? 0.33 : 0.28 };
  }).filter(Boolean);

  /* ------------------------------------------------------------- layout --- */

  var geo = {};

  function layout() {
    var vh = window.innerHeight;
    var still = reduce.matches;
    // Keep the reader where they are: the spacer and the pins change the page's height, and a
    // jump to #demo or a resize must not leave the reader a section off.
    var anchor = window.scrollY > 0 ? blocks.filter(function (s) { return s.getBoundingClientRect().bottom > HEADER; })[0] : null;
    var anchorTop = anchor ? anchor.getBoundingClientRect().top : 0;

    if (products) products.classList.toggle('m-stack', tall.matches && !still);
    // A panel that sticks taller than the screen would keep its foot, and its link, under the next one: no stack then.
    if (products && products.classList.contains('m-stack') && cards.some(function (c, i) {
      return i < cards.length - 1 && parseFloat(getComputedStyle(c).top) + c.offsetHeight > vh;
    })) products.classList.remove('m-stack');
    cards.forEach(function (c) { put(c, 'scale', ''); });
    if (people) people.classList.toggle('m-split', wide.matches);

    // Industries: how far the row runs past the column decides how long the section stays pinned.
    if (row.t) {
      row.s.classList.remove('m-on');
      put(row.t, 'translate', '');
      row.photos.forEach(function (img) { put(img, 'translate', ''); });
      if (row.pin) { row.pin.classList.remove('m-pin'); row.pin.style.top = ''; row.spacer.remove(); row.pin = row.spacer = null; }
      if (wide.matches && !still) {
        row.s.classList.add('m-on');
        var cs = getComputedStyle(row.wrap);
        var run = Math.ceil(row.t.scrollWidth - (row.wrap.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)));
        // Pin only a row that fits under the header; a taller one would run with its card feet cut off.
        if (run > 8 && row.t.offsetHeight <= vh - HEADER - 16) {
          // The whole section pins when it fits under the header, otherwise just the row.
          row.pin = row.wrap.offsetHeight <= vh - HEADER - 32 ? row.wrap : row.t;
          row.run = run;
          row.pinH = row.pin.offsetHeight;
          row.top = Math.max(HEADER + 16, Math.round((vh + HEADER - row.pinH) / 2));
          row.pin.classList.add('m-pin');
          row.pin.style.top = row.top + 'px';
          row.spacer = document.createElement('div');
          row.spacer.style.height = run + 'px';
          row.pin.after(row.spacer);
        } else {
          row.s.classList.remove('m-on');
        }
      }
    }

    if (anchor) {
      var shift = anchor.getBoundingClientRect().top - anchorTop;
      if (Math.abs(shift) > 1) window.scrollBy({ top: shift, behavior: 'instant' });
    }

    // Measure once, here, with the layout settled; scrolling only reads scrollY.
    geo.vh = vh;
    geo.vw = window.innerWidth;
    geo.max = root.scrollHeight - vh;
    geo.bodyH = document.body.offsetHeight;
    nums.forEach(function (n) { n.top = docTop(n.el); });
    if (people) { geo.peopleTop = docTop(people); geo.peopleH = people.offsetHeight; }
    if (row.spacer) row.spacerTop = docTop(row.spacer);
    if (products && products.classList.contains('m-stack')) {
      geo.stackTop = docTop(products.querySelector('.sky-products'));
      geo.cards = cards.map(function (c) { return { h: c.offsetHeight, stick: parseFloat(getComputedStyle(c).top) || 0 }; });
    } else {
      geo.cards = null;
    }
    if (closer) geo.closerTop = docTop(closer);
    onScroll();
  }

  /* ------------------------------------------------- per-frame progress --- */

  var pending = false;
  function onScroll() {
    pending = false;
    var y = window.scrollY;
    var vh = geo.vh;
    var still = reduce.matches;

    // The band's figures start once they are a third of the way up, with their band, and are whole just
    // above the middle of the screen, so a reader who stops there never reads one still counting.
    // The story's figure runs earlier (see its from and span above).
    nums.forEach(function (n) {
      var v = still ? n.to : Math.round(n.to * clamp((vh * n.from - (n.top - y)) / (vh * n.span)));
      // Edit the text node in place: a new node would wake the page's body:has() rules and restyle every element.
      if (v !== n.shown) { n.shown = v; n.live.firstChild.data = n.pre + v + n.post; }
    });

    if (peopleHead && people.classList.contains('m-split')) {
      put(peopleHead, '--p', clamp((vh * 0.55 - (geo.peopleTop - y)) / Math.max(1, geo.peopleH - vh * 0.35)).toFixed(3));
    }

    if (row.pin) {
      var p = clamp((row.top + row.pinH - (row.spacerTop - y)) / row.run);
      put(row.t, 'translate', (-p * row.run).toFixed(1) + 'px 0');
      put(row.head, '--p', p.toFixed(3));
      // The photos drift against the run, each on its own: a custom property on the row would restyle every card.
      var drift = ((p - 0.5) * 10).toFixed(2) + '% 0';
      row.photos.forEach(function (img) { put(img, 'translate', drift); });
    }

    if (geo.cards) {
      // A sticky card sits at its flow position until it reaches its sticking line.
      var at = geo.stackTop - y;
      var tops = geo.cards.map(function (c) { var t = Math.max(at, c.stick); at += c.h + GAP; return t; });
      // 0 while the next card trails this one in the flow, 1 once it has stuck on top of it.
      cards.forEach(function (card, i) {
        var next = geo.cards[i + 1];
        if (!next) return;
        var trail = tops[i] + geo.cards[i].h + GAP;
        var sink = clamp((trail - tops[i + 1]) / Math.max(1, trail - next.stick));
        put(card, 'scale', sink ? (1 - sink * 0.05).toFixed(4) : '');
      });
    }

    if (closer) {
      // Starts once the band is a third of the way up the screen; done by the time it is a third of
      // the way down, or at the foot of the page if the page ends first.
      var top = geo.closerTop - y;
      var done = Math.max(geo.closerTop - geo.max, vh * 0.3);
      var from = Math.max(vh * 0.67, done + vh * 0.2);
      var cp = still ? 1 : clamp((from - top) / (from - done));
      // The band grows out of nothing at the centre to the full width, quick at first and settling at the end;
      // the words wait until it is wide enough to sit on.
      put(closer, '--cs', cp < 1 ? (1 - (1 - cp) * (1 - cp)).toFixed(4) : '');
      closerParts.forEach(function (part) {
        var o = clamp((cp - 0.5 - part.lag * 0.5) / 0.3);
        put(part.el, 'opacity', o < 1 ? o.toFixed(3) : '');
        put(part.el, 'translate', cp < 1 ? '0 ' + ((1 - cp) * 48).toFixed(1) + 'px' : '');
      });
    }
  }
  function schedule() { if (!pending) { pending = true; requestAnimationFrame(onScroll); } }

  root.classList.add('m-ready');
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', layout, { passive: true });
  window.addEventListener('load', layout);
  reduce.addEventListener('change', layout);
  if (document.fonts) document.fonts.ready.then(layout);
  // Anything above that changes height (the tour, late fonts) moves every measured position.
  if ('ResizeObserver' in window) {
    new ResizeObserver(function () { if (document.body.offsetHeight !== geo.bodyH) layout(); }).observe(document.body);
  }
  layout();
})();
