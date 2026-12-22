/* ==========================================================================
   Expert Service Solutions — shared chrome + content-only router

   Two jobs:

   1. Header behaviour — dropdown panels, active-route highlighting.
      The header markup itself is generated from tools/nav-config.mjs and
      stamped into every page by tools/sync-layout.mjs, so it is identical
      everywhere and present in the HTML for crawlers and no-JS visitors.

   2. Navigation — clicking an internal link fetches the target page,
      swaps only <main>, and leaves the header and footer mounted. No
      re-parse of the CSS, no re-run of the header, no flash.

   Progressive enhancement: every page is a complete standalone document.
   If fetch is unavailable, blocked (file://), or fails for any reason, the
   link falls through to an ordinary browser navigation.
   ========================================================================== */

(function () {
  'use strict';

  var doc = document;
  var reduceMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------- utils --- */

  /** The page a path shows: "/site/about.html" and "/about" -> "about"; "/" -> "index".
      Netlify serves every page at a URL without .html as well, and rewrites the site's links to that form. */
  function pageOf(pathname) {
    var file = pathname.split('/').pop().replace(/\.html?$/i, '');
    return file === '' ? 'index' : file;
  }

  function samePage(a, b) {
    return pageOf(a) === pageOf(b);
  }

  /* -------------------------------------------------- active route sync --- */

  function syncActive() {
    var current = pageOf(location.pathname);

    function mark(el, on) {
      el.classList.toggle('is-active', on);
      if (on) el.setAttribute('aria-current', 'page');
      else el.removeAttribute('aria-current');
    }

    // Plain links and dropdown children.
    doc.querySelectorAll('.main-nav .nav-link, .main-nav .nav-sub').forEach(function (el) {
      if (el.classList.contains('nav-parent')) return; // handled below
      mark(el, pageOf(new URL(el.href, location.href).pathname) === current);
    });

    // A dropdown parent is active when its own page or any child page is open.
    doc.querySelectorAll('.main-nav [data-nav-group]').forEach(function (group) {
      var parent = group.querySelector('.nav-parent');
      if (!parent) return;
      var own = pageOf(new URL(parent.href, location.href).pathname) === current;
      var child = Array.prototype.some.call(
        group.querySelectorAll('.nav-sub'),
        function (a) {
          return pageOf(new URL(a.href, location.href).pathname) === current;
        },
      );
      parent.classList.toggle('is-active', own || child);
      // If a child links to the same page, let the child announce it.
      if (own && !child) parent.setAttribute('aria-current', 'page');
      else parent.removeAttribute('aria-current');
    });

    // Header actions.
    doc.querySelectorAll('.header-actions a').forEach(function (a) {
      var href = a.getAttribute('href') || '';
      if (/^(tel:|mailto:)/.test(href)) return;
      if (pageOf(new URL(a.href, location.href).pathname) === current) {
        a.setAttribute('aria-current', 'page');
      } else {
        a.removeAttribute('aria-current');
      }
    });
  }

  /* ------------------------------------------------------ nav dropdowns --- */

  function initDropdowns() {
    var groups = Array.prototype.slice.call(doc.querySelectorAll('[data-nav-group]'));
    if (!groups.length) return;

    // Touch opens a panel on the first tap and keyboard on focus. A mouse opens it by hover intent (below), which
    // css/sky.css follows through .is-open once [data-hover-intent] is set; without this file, hover opens it in CSS.
    var coarse = window.matchMedia && window.matchMedia('(hover: none)');
    var nav = doc.querySelector('.main-nav');
    if (nav) nav.setAttribute('data-hover-intent', '');
    var BEAT = 120;   // the pointer rests this long on a menu's name before its panel opens...
    var REST = 6;     // ...staying within this many px of one spot; passing over the name, however slowly, does not
    var LINGER = 300; // a panel the pointer has left stays open this long, so a slip off its edge is forgiven
    var px = null, py = null; // where the pointer last was; null when it comes in from outside the window
    doc.addEventListener('pointermove', function (e) { px = e.clientX; py = e.clientY; }, { passive: true });
    doc.addEventListener('pointerout', function (e) { if (!e.relatedTarget) px = py = null; }, { passive: true });

    function hovering(e) {
      return e.pointerType !== 'touch' && window.innerWidth > 900 && !(coarse && coarse.matches);
    }

    function lingerClose(group) {
      clearTimeout(group.essLinger);
      group.essLinger = setTimeout(function () { close(group); }, LINGER);
    }

    // Waits for the pointer to rest by (x, y); each move further than REST from there starts the wait again.
    function aim(group, x, y) {
      group.essAim = [x, y];
      clearTimeout(group.essBeat);
      group.essBeat = setTimeout(function () { open(group); }, BEAT);
    }

    function unaim(group) {
      group.essAim = null;
      clearTimeout(group.essBeat);
    }

    // Whether the pointer is over the group now. A boundary event reports the hit test made before its handlers ran,
    // and one of them may have just swapped which panel fills the band under the bar.
    function over(group, e) {
      return group.contains(doc.elementFromPoint(e.clientX, e.clientY));
    }

    settleMenus = function () {
      var under = px === null ? null : doc.elementFromPoint(px, py);
      groups.forEach(function (g) {
        if (g.classList.contains('is-open') && !(under && g.contains(under)) && !g.contains(doc.activeElement)) lingerClose(g);
      });
    };

    var PANEL_GAP = 10; // breathing room between the header pill and the panel

    /* Position a panel before it is revealed.

       Vertically: the panel is a child of the nav item, but it should hang
       below the whole header pill — the pill is taller than the link because
       of .header-inner's padding, so `top: 100%` alone tucks the panel under
       the header's own edge. Measure the real distance instead of hardcoding
       it, since the pill's height differs between breakpoints and themes.

       Horizontally: panels are centred on their trigger, so the rightmost
       ones would run off screen. Nudge them back inside the viewport. */
    function clamp(group) {
      var panel = group.querySelector('.nav-panel');
      if (!panel || window.innerWidth <= 900) return;

      var pill = group.closest('.header-inner') || group.closest('.site-header');
      if (pill) {
        var drop = pill.getBoundingClientRect().bottom -
          group.getBoundingClientRect().bottom + PANEL_GAP;
        panel.style.setProperty('--nav-panel-top', Math.round(Math.max(drop, PANEL_GAP)) + 'px');
      }

      panel.style.setProperty('--nav-panel-shift', '0px');
      var gutter = 12;
      var box = panel.getBoundingClientRect();
      var shift = 0;
      if (box.right > window.innerWidth - gutter) shift = window.innerWidth - gutter - box.right;
      else if (box.left < gutter) shift = gutter - box.left;
      if (shift) panel.style.setProperty('--nav-panel-shift', Math.round(shift) + 'px');
    }

    /* `dismiss` marks the group as explicitly closed. The panel is otherwise
       held open by CSS :focus-within, which would immediately re-show it when
       Escape returns focus to the trigger. The mark is cleared as soon as the
       pointer or focus leaves the group. */
    function close(group, dismiss) {
      unaim(group);
      group.classList.remove('is-open');
      if (dismiss) group.classList.add('is-dismissed');
      var parent = group.querySelector('.nav-parent');
      if (parent) parent.setAttribute('aria-expanded', 'false');
    }

    /* Choosing a page shuts its panel, and it stays shut until the pointer is clear of the trigger and of the
       place the panel hangs. pointerleave cannot say when: hiding the panel under the pointer fires it at once,
       and hover would bring the panel straight back. */
    function shutUntilClear(group) {
      close(group, true);
      group.dataset.shut = '1';
      var parent = group.querySelector('.nav-parent'), panel = group.querySelector('.nav-panel');
      function away(e) {
        // one box from the trigger down over the panel, the gap between them included
        var t = parent.getBoundingClientRect(), p = panel ? panel.getBoundingClientRect() : t;
        if (e.clientX >= Math.min(t.left, p.left) && e.clientX <= Math.max(t.right, p.right) &&
            e.clientY >= t.top && e.clientY <= Math.max(t.bottom, p.bottom)) return;
        delete group.dataset.shut;
        group.classList.remove('is-dismissed');
        doc.removeEventListener('pointermove', away);
      }
      doc.addEventListener('pointermove', away, { passive: true });
    }

    function closeAll(except) {
      groups.forEach(function (g) {
        if (g !== except) close(g);
      });
    }

    function open(group) {
      unaim(group);
      closeAll(group);
      clamp(group);
      group.classList.remove('is-dismissed');
      group.classList.add('is-open');
      var parent = group.querySelector('.nav-parent');
      if (parent) parent.setAttribute('aria-expanded', 'true');
    }

    groups.forEach(function (group) {
      var parent = group.querySelector('.nav-parent');
      if (!parent) return;

      // The panel is laid out even while hidden, so it can be measured before it shows.
      group.addEventListener('pointerenter', function (e) {
        clamp(group);
        if (!hovering(e)) return;
        clearTimeout(group.essLinger);
        // Came in over the top, from outside the page: going on down from there is passing by, not choosing.
        group.essFromAbove = py === null || py < parent.getBoundingClientRect().top;
        // The panel this came in on may have just handed the band to another menu (see pointerleave below).
        if (group.dataset.shut || group.classList.contains('is-open') || !over(group, e)) return;
        aim(group, e.clientX, e.clientY);
      });
      group.addEventListener('pointermove', function (e) {
        var a = group.essAim;
        if (a && Math.abs(e.clientX - a[0]) + Math.abs(e.clientY - a[1]) > REST) aim(group, e.clientX, e.clientY);
      }, { passive: true });
      // Pressing the name chooses its page: the beat that would have opened the panel under the press stops.
      group.addEventListener('pointerdown', function (e) { if (e.target.closest('.nav-parent')) unaim(group); });
      group.addEventListener('pointerleave', function (e) {
        if (!group.dataset.shut) group.classList.remove('is-dismissed');
        if (!hovering(e)) return;
        unaim(group);
        // While a page dissolves every hit test lands on <html>; settleMenus() sorts it out afterwards.
        if (doc.documentElement.classList.contains('is-swapping')) return;
        // Leaving the name straight down, towards the panels, opens its panel at once rather than after the beat. The
        // square item is measured, not the pill-shaped name in it, whose rounded corners let go before its bottom edge.
        if (!group.classList.contains('is-open') && !group.dataset.shut && !group.essFromAbove && px !== null) {
          // Only from the bar itself: leaving a closing panel through its foot is not reaching for it.
          var dx = e.clientX - px, dy = e.clientY - py, foot = group.getBoundingClientRect().bottom;
          if (dy > 0 && dy >= Math.abs(dx) && py <= foot && e.clientY >= foot - 1) open(group);
        }
        if (group.classList.contains('is-open') && !group.contains(doc.activeElement) && !over(group, e)) lingerClose(group);
      });
      group.addEventListener('focusin', function () {
        clamp(group);
      });

      parent.addEventListener('click', function (e) {
        var stacked = window.innerWidth <= 900;
        // In the stacked mobile menu every child is already visible, so the
        // parent stays a plain link. On a touch screen at desktop width the
        // first tap reveals the panel instead of navigating.
        if (stacked || !(coarse && coarse.matches)) return;
        if (!group.classList.contains('is-open')) {
          e.preventDefault();
          open(group);
        }
      });

      // Keyboard: opening on focus keeps the panel reachable by Tab. A mouse press focuses the name too; that is a
      // click on its page, so it must not open the panel.
      parent.addEventListener('focus', function () {
        if (group.classList.contains('is-dismissed') || !parent.matches(':focus-visible')) return;
        if (window.innerWidth > 900) open(group);
      });

      // Choosing a page with the pointer shuts the menu, whether from its panel or its own name (a first tap that only
      // opens the panel on a touch screen is not a choice: the handler above prevents its default). A keyboard choice
      // (Enter, detail 0) leaves it be: focus moves on with the page, and a shut menu waits for a pointer to move away,
      // which a keyboard user never makes.
      group.addEventListener('click', function (e) {
        if (window.innerWidth > 900 && e.detail > 0 && !e.defaultPrevented && e.target.closest('.nav-panel a, .nav-parent')) {
          shutUntilClear(group);
        }
      });

      group.addEventListener('focusout', function (e) {
        if (group.contains(e.relatedTarget)) return;
        if (!group.dataset.shut) group.classList.remove('is-dismissed');
        close(group);
      });
    });

    doc.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var group = doc.querySelector('[data-nav-group].is-open') ||
        (doc.activeElement && doc.activeElement.closest('[data-nav-group]'));
      if (!group) return;
      var parent = group.querySelector('.nav-parent');
      close(group, true);
      if (parent) parent.focus();
    });

    doc.addEventListener('click', function (e) {
      if (!e.target.closest('[data-nav-group]')) closeAll(null);
    });

    window.addEventListener('resize', function () {
      closeAll(null);
      groups.forEach(function (g) {
        var panel = g.querySelector('.nav-panel');
        if (!panel) return;
        panel.style.removeProperty('--nav-panel-shift');
        panel.style.removeProperty('--nav-panel-top');
      });
    });
  }

  /* ------------------------------------------------------------- router --- */

  var SUPPORTED =
    typeof window.fetch === 'function' &&
    typeof window.DOMParser === 'function' &&
    !!(window.history && history.pushState) &&
    location.protocol !== 'file:'; // fetch() is blocked on file://

  var cache = new Map(); // url (no hash) -> Promise<Document>
  var token = 0; // guards against out-of-order responses
  var swapping = null; // the view transition of the latest swap
  var settleMenus = function () {}; // set by initDropdowns: closes a menu the pointer left while a page dissolved

  function load(url) {
    if (cache.has(url)) return cache.get(url);
    var p = fetch(url, { credentials: 'same-origin', headers: { 'X-Requested-With': 'router' } })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.text();
      })
      .then(function (html) {
        return new DOMParser().parseFromString(html, 'text/html');
      })
      .catch(function (err) {
        cache.delete(url); // never cache a failure
        throw err;
      });
    cache.set(url, p);
    return p;
  }

  /* A swapped page starts where it should at once ('instant'): the page's CSS asks for smooth
     scrolling, which made the new page glide up from wherever the old one was scrolled to. */
  function scrollToHash(hash) {
    if (!hash) return false;
    var target = doc.getElementById(hash.slice(1));
    if (!target) return false;
    target.scrollIntoView({ block: 'start', behavior: 'instant' });
    return true;
  }

  /** Replace <main>, page metadata and body classes from the fetched document, and scroll to hash or y. */
  function apply(nextDoc, hash, y, dissolving) {
    var oldMain = doc.querySelector('[data-page-main]') || doc.querySelector('main');
    var newMain = nextDoc.querySelector('[data-page-main]') || nextDoc.querySelector('main');
    if (!oldMain || !newMain) return false;
    // A copy, so the fetched page stays whole in the cache and coming back to it is a swap as well, not a full load.
    newMain = doc.importNode(newMain, true);

    // Body classes carry per-page styling (about-page, legal-page, …).
    var bodyClass = nextDoc.body.getAttribute('class') || '';
    doc.body.setAttribute('class', bodyClass);
    doc.body.classList.add('modern-site');

    doc.title = nextDoc.title;

    var nextDesc = nextDoc.querySelector('meta[name="description"]');
    var thisDesc = doc.querySelector('meta[name="description"]');
    if (nextDesc && thisDesc) thisDesc.setAttribute('content', nextDesc.getAttribute('content'));

    newMain.removeAttribute('aria-busy');
    oldMain.replaceWith(newMain);

    // Inline <script> nodes copied by replaceWith are inert; re-create them.
    newMain.querySelectorAll('script').forEach(function (old) {
      var s = doc.createElement('script');
      Array.prototype.forEach.call(old.attributes, function (a) {
        s.setAttribute(a.name, a.value);
      });
      s.textContent = old.textContent;
      old.replaceWith(s);
    });

    syncActive();

    // Let site.js re-bind everything that lives inside the swapped content.
    doc.dispatchEvent(new CustomEvent('ess:contentswap', { detail: { main: newMain } }));

    if (!scrollToHash(hash)) window.scrollTo({ top: y || 0, left: 0, behavior: 'instant' });

    // Move focus into the new content so screen readers and the keyboard
    // land in the right place instead of staying on the old link.
    newMain.focus({ preventScroll: true });

    /* Drive the enter animation from the new <main> and clear it when it
       finishes. The old approach toggled a class on <body> and removed it two
       frames later, which cancelled the animation before it ever rendered. */
    if (!reduceMotion && !dissolving) {
      newMain.classList.add('is-entering');
      newMain.addEventListener('animationend', function () {
        newMain.classList.remove('is-entering');
      }, { once: true });
    }
    return true;
  }

  /* Show the fetched page. Where the browser can, the swap runs inside a view transition: the old page
     is held as a picture and dissolves into the new one (css/site.css), so nothing the swap sets off can
     make the change stutter. Elsewhere, or with reduced motion, apply() swaps at once. */
  function show(nextDoc, hash, y) {
    if (!(doc.querySelector('[data-page-main]') || doc.querySelector('main')) ||
        !(nextDoc.querySelector('[data-page-main]') || nextDoc.querySelector('main'))) return false;
    if (doc.startViewTransition && !reduceMotion && !doc.hidden) {
      var root = doc.documentElement;
      root.classList.add('is-swapping'); // js/site.js keeps the bar's size meanwhile, or the old and new bars both show
      var vt = doc.startViewTransition(function () { apply(nextDoc, hash, y, true); });
      swapping = vt;
      vt.finished.finally(function () {
        if (swapping !== vt) return; // a newer swap is still running
        root.classList.remove('is-swapping');
        window.dispatchEvent(new Event('scroll')); // the bar takes the new page's size now
        settleMenus();
      });
    } else {
      apply(nextDoc, hash, y, false);
    }
    return true;
  }

  function fallback(href) {
    window.location.href = href;
  }

  function navigate(href, opts) {
    opts = opts || {};
    var url = new URL(href, location.href);
    var key = url.origin + url.pathname + url.search;
    var mine = ++token;

    // Remember where we were, so Back can restore the scroll position.
    if (opts.push !== false) {
      history.replaceState({ ess: true, y: window.scrollY }, '', location.href);
    }

    doc.body.classList.add('is-navigating');
    var liveMain = doc.querySelector('[data-page-main]');
    if (liveMain) liveMain.setAttribute('aria-busy', 'true');

    load(key)
      .then(function (nextDoc) {
        if (mine !== token) return; // a newer navigation won
        if (opts.push !== false) history.pushState({ ess: true, y: 0 }, '', url.href);
        if (!show(nextDoc, url.hash, 0)) fallback(url.href);
      })
      .catch(function () {
        if (mine === token) fallback(url.href);
      })
      .finally(function () {
        if (mine === token) doc.body.classList.remove('is-navigating');
      });
  }

  /** Should this click be handled in-page? */
  function routable(link, e) {
    if (!link || e.defaultPrevented) return null;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return null;
    if (link.target && link.target !== '_self') return null;
    if (link.hasAttribute('download') || link.hasAttribute('data-no-router')) return null;

    var raw = link.getAttribute('href');
    if (!raw || raw.charAt(0) === '#' || /^[a-z][a-z0-9+.-]*:/i.test(raw)) {
      // Absolute scheme (tel:, mailto:, http://…) or a pure in-page anchor.
      if (!raw || raw.charAt(0) === '#') return null;
      var abs = new URL(link.href, location.href);
      if (abs.origin !== location.origin) return null;
    }

    var url = new URL(link.href, location.href);
    if (url.origin !== location.origin) return null;
    // A page is about.html here and /about on Netlify (see pageOf); a file such as a PDF is left to the browser.
    var file = url.pathname.split('/').pop();
    if (file.indexOf('.') !== -1 && !/\.html?$/i.test(file)) return null;

    // Same page: let the browser handle the anchor, or scroll to top.
    if (samePage(url.pathname, location.pathname) && url.search === location.search) {
      if (url.hash) return null;
      return { sameTop: true, url: url };
    }
    return { url: url };
  }

  function initRouter() {
    if (!SUPPORTED) return;
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    history.replaceState({ ess: true, y: window.scrollY }, '', location.href);

    doc.addEventListener('click', function (e) {
      var link = e.target.closest('a[href]');
      var hit = routable(link, e);
      if (!hit) return;

      e.preventDefault();

      if (hit.sameTop) {
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
        return;
      }
      navigate(hit.url.href);
    });

    window.addEventListener('popstate', function (e) {
      if (!e.state || !e.state.ess) return;
      var y = e.state.y || 0;
      var mine = ++token;
      var url = new URL(location.href);
      var key = url.origin + url.pathname + url.search;

      load(key)
        .then(function (nextDoc) {
          if (mine !== token) return;
          if (!show(nextDoc, url.hash, y)) window.location.reload();
        })
        .catch(function () {
          if (mine === token) window.location.reload();
        });
    });

    // Warm the cache on intent. Cheap, and makes most clicks feel instant.
    var warmed = new Set();
    function warm(e) {
      var link = e.target.closest && e.target.closest('a[href]');
      var hit = routable(link, { button: 0, defaultPrevented: false });
      if (!hit || hit.sameTop) return;
      var key = hit.url.origin + hit.url.pathname + hit.url.search;
      if (warmed.has(key)) return;
      warmed.add(key);
      load(key).catch(function () {
        warmed.delete(key);
      });
    }
    doc.addEventListener('pointerenter', warm, { capture: true, passive: true });
    doc.addEventListener('focusin', warm, { passive: true });
  }

  /* ------------------------------------------------------- route loader --- */

  /* A spinning ESS mark for the gap between click and swapped content. It is
     mounted once and driven purely by body.is-navigating, and its CSS carries
     a show-delay so a cached navigation (the common case, since links are
     prefetched on hover) completes before it would ever become visible. */
  function mountLoader() {
    if (doc.querySelector('.route-loader')) return;
    var el = doc.createElement('div');
    el.className = 'route-loader';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML =
      '<img class="route-loader-mark" src="assets/ess-mark-' + (reduceMotion ? 'calm' : 'spin') +
      '.svg" alt="" width="56" height="56" decoding="async">';
    doc.body.appendChild(el);
  }

  /* ----------------------------------------------------------------- go --- */

  function boot() {
    syncActive();
    initDropdowns();
    mountLoader();
    initRouter();
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
