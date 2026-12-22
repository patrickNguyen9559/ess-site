/* Home page: the product tour in the hero (ESS Sky, Option C).

   The tour plays the Next Level Help Center introduction film (MOMAPI, HelpIntro.razor). Each
   take in js/tour-data.js is the markup the component renders, with its CSS keyframes and pointer
   paths, so the motion is the app's own. The film runs in a shadow root: its CSS and the site's
   never touch. The host is display:contents, so the shadow's stage and feature row sit straight
   in the hero grid (column 2, and the full-width row under it).

   Re-armed after router.js swaps <main> (ess:contentswap); stopped when it leaves. */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var stops = [];

  /* ------------------------------------------------------------ product tour --- */

  var dataLoad = null;
  function tourData() {
    if (window.ESS_TOUR) return Promise.resolve(window.ESS_TOUR);
    if (!dataLoad) {
      dataLoad = new Promise(function (resolve, reject) {
        var s = document.createElement('script');
        s.src = 'js/tour-data.js';
        s.onload = function () { resolve(window.ESS_TOUR); };
        s.onerror = function () { dataLoad = null; reject(new Error('tour data')); };
        document.head.appendChild(s);
      });
    }
    return dataLoad;
  }

  function tour(host) {
    var player = null, gone = false;
    var near = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return;
      near.disconnect();
      tourData().then(function (data) { if (!gone && host.isConnected) player = film(host, data); })
        .catch(function () { host.innerHTML = '<p class="sky-tour-fail">The product tour did not load. Refresh the page to try again.</p>'; });
    }, { rootMargin: '700px 0px' });
    near.observe(host.parentElement);
    return function () { gone = true; near.disconnect(); if (player) player(); };
  }

  /* The film, as HelpIntro.razor plays it: each feature's takes in turn, a take for its own time,
     resting on the closing thumbnail; Pause holds the clock and the CSS; out of sight it holds;
     with reduced motion it plays nothing and a pick shows the feature's last take.
     The shell around it is the design system's tour (the ESS Sky product tour): a feature list on the
     sky panel, the stage on the sky surface, round controls with a segmented progress bar. */
  var TOUR_ICONS = ['schedule', 'customer', 'map', 'invoice', 'proposal', 'project', 'chat']; // design-system/js/nl-icons.js
  // The open card's line, cut from the film's own (tour-data.js features) so every card reads in two even lines.
  var TOUR_LINES = [
    'Everyone’s day on one board. Drag a ticket to assign it.',
    'Customers pick a time, then see the technician coming.',
    'Know where every technician is and when they’ll arrive.',
    'Get paid from the email, and see when it was opened.',
    'Price a job once. It becomes a proposal, then a project.',
    'Drag projects onto their days and crews, month in view.',
    'Technicians show the office the problem on live video.'
  ];
  // The design system's role row (design-system/js/tour.js roleData): each role opens the feature it lives in.
  // The film has no purchasing or warehouse scene, so those two roles are left out. [key, label, feature, scale, rgb]
  // The portraits are cut-out photos, so their own transparency shapes them over the circle.
  var ROLES = [
    ['dispatch', 'Dispatch', 0, '125%', '0 114 255'],
    ['field-service', 'Field Service', 6, '125%', '15 216 235'],
    ['accounting', 'Accounting', 3, '125%', '255 118 0'],
    ['sales', 'Sales', 4, '125%', '0 161 255']
  ];
  var ROLE_OF = [0, 0, 0, 2, 3, 0, 1]; // feature → role
  var TOUR_CSS =
    ':host{display:contents}' +
    '.stage,.features{font-family:var(--ess-heading),sans-serif;color:var(--ess-graphite)}' +
    '.stage{grid-column:2;grid-row:1;align-self:start;min-width:0}' +
    /* roles: design-system/css/tour.css #roles, ess-sky.css .ess-avatar, motion.css underline */
    '.roles{display:flex;align-items:center;justify-content:space-between;gap:16px;margin:0 0 18px;padding:12px 3px 12px}' +
    '.role{position:relative;flex:none;display:flex;align-items:center;gap:10px;min-height:46px;margin:0;padding:0;border:0;background:none;color:#435560;font:700 clamp(.95rem,1.22vw,1.05rem)/1.2 var(--ess-heading);letter-spacing:-.035em;white-space:nowrap;cursor:pointer;transition:color .2s}' +
    '.role:hover,.role[aria-pressed=true]{color:var(--ess-graphite)}' +
    '.role::before{content:"";position:absolute;inset:auto 0 -7px;height:2px;border-radius:3px;background:linear-gradient(to left,#60C0E4,#9CD8F0);transform:scaleX(0);transform-origin:left;transition:transform .22s var(--ess-ease);pointer-events:none}' +
    '.role:is(:hover,:focus-visible,[aria-pressed=true])::before{transform:none}' +
    '.role:focus-visible{outline:2px solid #35addd;outline-offset:6px;border-radius:6px}' +
    '.ess-avatar{position:relative;isolation:isolate;flex:none;width:40px;aspect-ratio:1;border-radius:50%;transition:transform .2s var(--ess-ease)}' +
    '.ess-avatar::before,.ess-avatar::after{content:"";position:absolute;inset:0;border-radius:50%;pointer-events:none}' +
    '.ess-avatar::before{background:rgb(var(--avatar-rgb)/.62);box-shadow:0 4px 10px rgb(var(--avatar-rgb)/.22)}' +
    '.ess-avatar::after{background:rgb(255 255 255/.36);border:1px solid #ffffffeb;box-shadow:inset 0 1px 2px #ffffff94,0 0 0 1px rgb(var(--avatar-rgb)/.19);-webkit-backdrop-filter:blur(var(--ess-blur));backdrop-filter:blur(var(--ess-blur))}' +
    '.ess-avatar>span{position:relative;z-index:1;display:block;width:100%;height:100%;border-radius:0 0 50% 50%;clip-path:inset(-36% 1px 1px round 0 0 50% 50%);filter:drop-shadow(0 1px 1px #25394a2e)}' +
    '.ess-avatar img{position:absolute;inset:auto auto 0 calc((100% - var(--portrait-scale))/2);width:var(--portrait-scale);height:var(--portrait-scale);max-width:none}' +
    '.role:is(:hover,:focus-visible,[aria-pressed=true]) .ess-avatar{transform:translateY(-2px) scale(1.06)}' +
    ROLES.map(function (r) {
      return '.ess-avatar[data-nl=' + r[0] + ']{--portrait-scale:' + r[3] + ';--avatar-rgb:' + r[4] + '}';
    }).join('') +
    /* the player */
    '.player{min-width:0}' +
    /* no frame: a white glow behind the film, wider than it, that thins out into the hero's sky; the film keeps the column's width */
    '.screen{position:relative;isolation:isolate}' +
    '.screen::before{content:"";position:absolute;inset:-12% -7%;z-index:-1;pointer-events:none;background:radial-gradient(closest-side,rgb(255 255 255/.95) 0%,rgb(255 255 255/.72) 52%,rgb(255 255 255/.28) 80%,rgb(255 255 255/0) 100%)}' +
    '.screen .nxi-stage{padding:0;border-radius:0;background:none}' +
    '.screen .nxi-room{width:calc(906px*var(--k));margin-inline:auto}' +
    /* one control beside the features: play, pause, watch again. The open card carries the progress. */
    '.circle{flex:none;display:grid;place-items:center;width:40px;height:40px;margin:0;padding:0;border:0;border-radius:50%;background:var(--ess-graphite);color:#fff;cursor:pointer;transition:background-color .2s,transform .2s var(--ess-ease)}' +
    '.circle:hover{background:#25394a;transform:scale(1.06)}' +
    '.circle[hidden]{display:none}' +
    '.circle svg{width:16px;height:16px}' +
    '.feat:focus-visible,.circle:focus-visible{outline:none;box-shadow:var(--ess-sky-ring)}' +
    '.feat-bar{display:none}' +
    '.feat[aria-selected=true] .feat-bar{display:block;position:absolute;left:13px;right:13px;bottom:10px;height:3px;overflow:hidden;border-radius:3px;background:rgb(37 57 74/.1)}' +
    '.feat-bar b{position:absolute;inset:0;background:var(--ess-graphite);transform:scaleX(0);transform-origin:left}' +
    '.feat-bar.is-on b{animation:ess-seg var(--ms) linear both}' +
    '.dock[data-state=done] .feat-bar b{transform:none}' +
    '.dock[data-state=still] .feat-bar{display:none}' +
    '.dock.is-held .feat-bar b{animation-play-state:paused}' +
    '@keyframes ess-seg{from{transform:scaleX(0)}to{transform:none}}' +
    /* Key features. Wide: under the film in column 2, the feature playing open to its line, the rest as icons
       (named in a tooltip and to screen readers). Narrower: a full-width row of titles under the hero. */
    '.dock{grid-column:2;grid-row:2;align-self:start;display:flex;align-items:center;gap:10px;min-width:0}' +
    '.features{flex:1;min-width:0;position:relative;display:flex;align-items:center;gap:8px;height:112px;scrollbar-width:none}' +
    '.features::-webkit-scrollbar{display:none}' +
    '.feat{position:relative;flex:0 0 44px;height:44px;min-width:0;overflow:hidden;display:flex;align-items:center;justify-content:center;gap:14px;box-sizing:border-box;margin:0;padding:0;border:1px solid rgb(255 255 255/.9);border-radius:22px;background:rgb(255 255 255/.5);box-shadow:0 2px 8px rgb(37 57 74/.07);color:inherit;font:inherit;text-align:left;cursor:pointer;transition:flex .45s var(--ess-ease),height .45s var(--ess-ease),border-radius .45s var(--ess-ease),padding .45s var(--ess-ease),background-color .2s,border-color .2s,box-shadow .2s}' +
    '.feat:hover{background:#fff}' +
    '.feat[aria-selected=true]{flex:1 1 0;height:100%;align-items:flex-start;justify-content:flex-start;padding:16px 13px;border-radius:16px;background:var(--ess-glass);border-color:rgb(255 255 255/.88);box-shadow:var(--ess-edge);-webkit-backdrop-filter:blur(var(--ess-blur));backdrop-filter:blur(var(--ess-blur))}' +
    '.feat-icon{flex:none;display:grid;place-items:center;width:24px;height:24px}' +
    '.feat-icon svg{width:22px;height:22px}' +
    // one soft sky stroke: the dock already carries the film, the card and the progress
    '.feat-icon svg{color:var(--ess-sky)}.feat-icon svg :is(*,[stroke]){stroke:currentColor}' +
    '.feat[aria-selected=true] .feat-icon svg *{stroke-width:2.3}' +
    '.feat-text{display:grid;gap:4px;min-width:0}' +
    '.feat:not([aria-selected=true]) .feat-text{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}' +
    '.feat[aria-selected=true] .feat-text{flex:1 0 200px}' + /* keeps its lines while the card opens; the card clips */
    '.feat b{font:400 .95rem/1.3 var(--ess-heading);letter-spacing:-.02em;color:var(--ess-graphite)}' +
    '.feat[aria-selected=true] b{font-weight:700;font-size:1.06rem;letter-spacing:-.028em}' +
    '.feat small{display:none;font:400 .9rem/1.45 var(--ess-ui);color:#445C69;text-wrap:balance}' +
    '.feat[aria-selected=true] small{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;animation:feat-in .3s .25s var(--ess-ease) both}' +
    '@keyframes feat-in{from{opacity:0;transform:translateY(4px)}}' +
    /* the film rests on its closing thumbnail: every feature back to an icon, and Watch again is the one big control */
    '.dock[data-state=done] .circle{width:64px;height:64px}.dock[data-state=done] .circle svg{width:26px;height:26px}' +
    '.dock[data-state=done] .feat-bar{display:none}.dock[data-state=done] .feat[aria-selected=true] .feat-icon svg *{stroke-width:1.75}' +
    '@media (min-width:1201px){' +
      '.dock[data-state=done] .features{justify-content:space-between}' + /* the icons spread as the open card folds */
      '.dock[data-state=done] .feat[aria-selected=true]{flex:0 0 44px;height:44px;align-items:center;justify-content:center;padding:0;border-radius:22px;background:rgb(255 255 255/.5);border-color:rgb(255 255 255/.9);box-shadow:0 2px 8px rgb(37 57 74/.07);-webkit-backdrop-filter:none;backdrop-filter:none}' +
      '.dock[data-state=done] .feat[aria-selected=true] .feat-text{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}' +
    '}' +
    '@media (max-width:1200px){' +
      '.features{overflow-x:auto;scroll-snap-type:x proximity}' +
      '.feat{--open:300px;flex:0 0 128px;height:100%;flex-direction:column;align-items:flex-start;justify-content:flex-start;gap:10px;padding:16px 12px;border-color:transparent;border-radius:16px;background:none;box-shadow:none;scroll-snap-align:center}' +
      '.feat:hover{background:rgb(255 255 255/.4)}' +
      '.feat:not([aria-selected=true]) .feat-text{position:static;width:auto;height:auto;overflow:visible;clip-path:none;white-space:normal}' +
      '.feat[aria-selected=true]{flex:0 0 var(--open);flex-direction:row;gap:14px}' +
      '.feat[aria-selected=true] .feat-text{flex:none;width:calc(var(--open) - 64px)}' +
      '.dock[data-state=done] .feat[aria-selected=true]{flex:0 0 128px;flex-direction:column;gap:10px;border-color:transparent;background:none;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none}' +
      '.dock[data-state=done] .feat[aria-selected=true] .feat-text{width:auto}' +
      '.dock[data-state=done] .feat[aria-selected=true] b{font-weight:400;font-size:.95rem;letter-spacing:-.02em}' +
      '.dock[data-state=done] .feat small{display:none}' +
    '}' +
    '@media (max-width:1200px){.stage,.dock{grid-column:1;justify-self:center;width:100%;max-width:880px}.stage{grid-row:2}.dock{grid-row:3}}' +
    '@media (max-width:560px){' +
      '.roles{display:grid;grid-template-columns:1fr 1fr;gap:12px 16px;padding-top:14px}.role{justify-self:start}' +
      '.feat,.dock[data-state=done] .feat[aria-selected=true]{flex-basis:112px}' +
    '}' +
    '@media (prefers-reduced-motion:reduce){.feat,.feat[aria-selected=true],.circle,.role,.role::before,.ess-avatar{transition:none}.feat small{animation:none!important}}';

  function film(host, D) {
    var B = ' ' + D.scope + '=""';
    var WIDTH = 906, HEIGHT = 553;

    if (!document.getElementById('ess-tour-fonts')) {
      var faces = document.createElement('style');
      faces.id = 'ess-tour-fonts';
      faces.textContent = D.faces;
      document.head.appendChild(faces);
    }

    var takes = D.takes; // [feature, ms, scene, view, caption, html]
    var byFeature = [];
    takes.forEach(function (t, i) { (byFeature[t[0]] = byFeature[t[0]] || []).push(i); });
    var featureMs = byFeature.map(function (list) { return list.reduce(function (a, i) { return a + takes[i][1]; }, 0); });
    var count = byFeature.length;
    var glyph = typeof nlIcon === 'function' ? nlIcon : function () { return ''; };
    function svg(d, filled) {
      return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="' + (filled ? 'currentColor' : 'none') + '" stroke="' + (filled ? 'none' : 'currentColor') +
        '" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>';
    }
    var sym = typeof symbols === 'object' ? symbols : {}; // design-system/js/icons.js

    var list = D.features.map(function (f, i) {
      var key = takes[byFeature[i][0]][2];
      return '<button type="button" role="tab" id="tour-' + key + '" class="feat" title="' + f[0] + '" aria-selected="false" aria-controls="tour-panel" tabindex="-1">' +
        '<span class="feat-icon" aria-hidden="true">' + glyph(TOUR_ICONS[i], 22) + '</span>' +
        '<span class="feat-text"><b>' + f[0] + '</b><small>' + (TOUR_LINES[i] || f[1]) + '</small></span><i class="feat-bar" aria-hidden="true"><b></b></i></button>';
    }).join('');
    var roleRow = ROLES.map(function (r, i) {
      return '<button type="button" class="role" data-role="' + i + '" aria-pressed="false">' +
        '<span class="ess-avatar" data-nl="' + r[0] + '" aria-hidden="true"><span><img src="design-system/assets/NL-' + r[0] + '.webp" alt="" width="50" height="50" decoding="async"></span></span>' + r[1] + '</button>';
    }).join('');

    var root = host.shadowRoot || host.attachShadow({ mode: 'open' });
    root.innerHTML = '<style>' + D.css + '</style><style>' + TOUR_CSS + '</style>' +
      '<div class="stage">' +
      '<div class="roles" role="group" aria-label="Explore by role">' + roleRow + '</div>' +
      '<div class="player">' +
      '<div class="screen" id="tour-panel" role="tabpanel"><div class="body k-body"><div class="nxhelp nxtlvl-v2-font">' +
      '<section class="nxi" data-state="loading"' + B + '><div class="nxi-stage"' + B + '><div class="nxi-room"' + B + '></div></div></section>' +
      '</div></div></div>' +
      '</div></div>' +
      '<div class="dock"><div class="features" role="tablist" aria-label="Key features">' + list + '</div>' +
      '<button type="button" class="circle play"></button></div>';

    var stage = root.querySelector('.stage');
    var player = root.querySelector('.player');
    var screen = root.querySelector('.screen');
    var nxi = root.querySelector('.nxi');
    var room = root.querySelector('.nxi-room');
    var dock = root.querySelector('.dock');
    var play = root.querySelector('.play');
    var features = root.querySelector('.features');
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role=tab]'));
    var bars = Array.prototype.slice.call(root.querySelectorAll('.feat-bar'));
    var roles = root.querySelector('.roles');
    var roleEls = Array.prototype.slice.call(root.querySelectorAll('.role'));

    var state = reduce.matches ? 'still' : 'playing';
    var at = 0, step = 0, run = 0, shown = false;
    var timer = 0, left = 0, since = 0;

    function moving() { return state === 'playing' && shown; }

    // The clock counts while the film moves and keeps what it has left while held.
    function hold() {
      if (moving()) {
        if (!timer && left > 0) { since = performance.now(); timer = setTimeout(next, left); }
      } else if (timer) {
        clearTimeout(timer);
        timer = 0;
        left -= performance.now() - since;
      }
      var held = !moving();
      nxi.classList.toggle('is-held', held);
      dock.classList.toggle('is-held', held);
    }

    function wait(ms) { clearTimeout(timer); timer = 0; left = ms; hold(); }

    function next() {
      timer = 0;
      left = 0;
      if (step + 1 < byFeature[at].length) { step++; show(false); return; }
      if (at + 1 < count) { at++; step = 0; show(true); return; }
      state = 'done';
      paint();
      hold();
    }

    // A new feature gets a new window (its entrance plays again); every take is a new .nxi-take.
    function show(newFeature) {
      var t = takes[byFeature[at][step]];
      var thumb = room.querySelector('.nxi-thumb');
      if (thumb) thumb.remove();
      var win = room.querySelector('.nxi-window');
      if (newFeature || !win) {
        run++;
        if (win) win.remove();
        room.insertAdjacentHTML('afterbegin', '<div class="nxi-window" aria-hidden="true" inert' + B + '><div class="nxi-screen nxtlvl-v2-font"' + B + '></div></div>');
        win = room.querySelector('.nxi-window');
      }
      win.firstChild.innerHTML = t[5];
      nxi.dataset.scene = t[2];
      nxi.dataset.view = t[3];
      screen.setAttribute('aria-labelledby', tabs[at].id);
      paint(newFeature);
      if (state === 'playing' || state === 'paused') wait(t[1]);
    }

    function paint(newRun) {
      var live = state === 'playing' || state === 'paused';
      nxi.dataset.state = dock.dataset.state = state;
      play.hidden = state === 'still';
      var name = state === 'paused' ? 'Play' : state === 'done' ? 'Watch again' : 'Pause';
      play.setAttribute('aria-label', name);
      play.title = name;
      play.innerHTML = state === 'paused' ? svg(sym.play, true) : state === 'done' ? svg(sym.replay) : svg(sym.pause, true);

      bars.forEach(function (bar, i) {
        var on = live && i === at;
        if (newRun || !on) bar.classList.remove('is-on');
        if (on && !bar.classList.contains('is-on')) {
          bar.innerHTML = '<b style="--ms:' + featureMs[i] + 'ms"></b>'; // a new <b> restarts the fill
          bar.classList.add('is-on');
        }
      });

      roleEls.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === ROLE_OF[at])); });

      tabs.forEach(function (tab, i) {
        tab.setAttribute('aria-selected', String(i === at));
        tab.tabIndex = i === at ? 0 : -1;
      });
      if (features.scrollWidth > features.clientWidth + 1) {
        var card = tabs[at];
        features.scrollTo({ left: card.offsetLeft - (features.clientWidth - (parseFloat(getComputedStyle(card).getPropertyValue('--open')) || 300)) / 2, behavior: reduce.matches ? 'auto' : 'smooth' });
      }

      if (state === 'done') {
        if (!room.querySelector('.nxi-thumb')) room.insertAdjacentHTML('beforeend', D.thumb);
      }
    }

    function start(from) {
      at = from;
      step = state === 'still' ? byFeature[from].length - 1 : 0;
      if (state !== 'still') state = 'playing';
      show(true);
    }

    function onPlay() {
      if (state === 'playing') state = 'paused';
      else if (state === 'paused') state = 'playing';
      else if (state === 'done') { start(0); return; }
      paint();
      hold();
    }

    function onPick(e) {
      var tab = e.target.closest('[role=tab]');
      if (tab) start(tabs.indexOf(tab));
    }

    function onRole(e) {
      var b = e.target.closest('.role');
      if (b) start(ROLES[+b.dataset.role][2]);
    }

    function onKey(e) {
      var i = tabs.indexOf(root.activeElement);
      if (i < 0) return;
      var to = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: count - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      var tab = tabs[(to + count) % count];
      tab.focus();
      tab.click();
    }

    // The screens are 906 × 553; --k scales them to the stage and, as helpIntro.js fit() does, to the window's
    // height with the features in view; below half size a short window scrolls instead.
    function resize() {
      if (!stage.clientWidth) return;
      var across = screen.clientWidth;
      var header = (document.querySelector('.site-header') || { offsetHeight: 0 }).offsetHeight;
      var above = screen.getBoundingClientRect().top - stage.getBoundingClientRect().top; // the role row
      var down = window.innerHeight - header - above - dock.offsetHeight - 16 - 40; // the film, the role row and the features in one screen
      var k = Math.min(across / WIDTH, Math.max(0.5, down / HEIGHT));
      nxi.style.setProperty('--k', (Math.floor(k * 1e4) / 1e4).toFixed(4));
    }

    function onReduce() {
      state = reduce.matches ? 'still' : 'playing';
      start(at);
      hold();
    }

    var sizes = new ResizeObserver(resize);
    sizes.observe(stage);
    window.addEventListener('resize', resize);
    var sight = new IntersectionObserver(function (es) { shown = es[0].isIntersecting; hold(); }, { threshold: 0.25 });
    sight.observe(stage);
    play.addEventListener('click', onPlay);
    features.addEventListener('click', onPick);
    features.addEventListener('keydown', onKey);
    roles.addEventListener('click', onRole);
    reduce.addEventListener('change', onReduce);
    start(0);

    return function () {
      clearTimeout(timer);
      sizes.disconnect();
      window.removeEventListener('resize', resize);
      sight.disconnect();
      reduce.removeEventListener('change', onReduce);
    };
  }

  /* ----------------------------------------------------------- testimonials --- */

  /* One card in the middle and the next on either side. The cards share one spot and each moves by its place
     from the middle, the shortest way round, so there is always one on either side; Bethanie's opens in the
     middle (data-start). It moves on by itself every 5s (the dot's fill in css/sky.css runs the same 5s),
     unless the pointer rests on it, the keyboard is in it, it is paused, or the system asks for less motion;
     it waits while off the screen or in a hidden tab, and any move starts the 5s again. */
  var VOICE_MS = 5000;

  function voices(host) {
    var cards = Array.prototype.slice.call(host.querySelectorAll('.voice-card'));
    var n = cards.length;
    if (n < 2) return function () {};
    var box = host.querySelector('.voice-dots');
    var play = host.querySelector('.voice-play');
    var at = Math.max(0, cards.findIndex(function (c) { return c.hasAttribute('data-start'); }));
    var paused = reduce.matches, hover = false, keys = false, seen = false, timer = 0, x0 = null, y0 = 0, swiped = false;
    var wheelX = 0, wheelLock = false, wheelEnd = 0;

    box.textContent = '';
    var dots = cards.map(function (c, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'voice-dot';
      b.setAttribute('aria-label', c.querySelector('.voice-id b').textContent + ', ' + c.querySelector('.voice-co').textContent);
      b.addEventListener('click', function () { go(i); });
      box.append(b);
      return b;
    });

    function go(i) {
      at = (i % n + n) % n;
      cards.forEach(function (c, k) {
        var o = k - at;
        if (o > n / 2) o -= n; else if (o < -n / 2) o += n;
        c.style.setProperty('--o', o);
        c.style.setProperty('--d', Math.abs(o));
        c.classList.toggle('is-on', o === 0);
      });
      dots.forEach(function (d, k) { d.setAttribute('aria-current', k === at ? 'true' : 'false'); });
      arm();
    }

    // Restarts the 5s and the dot's fill together, or holds both.
    function arm() {
      clearTimeout(timer);
      var run = !paused && !hover && !keys && seen && !document.hidden;
      host.classList.remove('is-running');
      if (!run) return;
      void host.offsetWidth; // let the fill start again from empty
      host.classList.add('is-running');
      timer = setTimeout(function () { go(at + 1); }, VOICE_MS);
    }

    function setPaused(p) {
      paused = p;
      host.classList.toggle('is-paused', p);
      play.setAttribute('aria-label', p ? 'Play testimonials' : 'Pause testimonials');
      arm();
    }

    function onStep(e) { go(at + Number(e.currentTarget.dataset.step)); }
    function onPlay() { setPaused(!paused); }
    function onKey(e) {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); go(at + (e.key === 'ArrowLeft' ? -1 : 1)); }
    }
    function onEnter(e) { if (e.pointerType === 'mouse') { hover = true; arm(); } }
    function onLeave(e) { if (e.pointerType === 'mouse') { hover = false; arm(); } }
    // Only keyboard focus holds it: a mouse click leaves focus on the button, and the 5s should still run.
    function onFocusIn(e) { keys = e.target.matches(':focus-visible'); arm(); }
    function onFocusOut(e) { if (!host.contains(e.relatedTarget)) { keys = false; arm(); } }
    function onDown(e) { if (e.pointerType !== 'mouse') { x0 = e.clientX; y0 = e.clientY; } }
    function onUp(e) {
      if (x0 === null) return;
      var dx = e.clientX - x0, dy = e.clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { swiped = true; go(at + (dx < 0 ? 1 : -1)); }
    }
    function onCancel() { x0 = null; }
    // A sideways two-finger swipe on a touchpad moves one card. The swipe and its momentum arrive as many wheel
    // events, so one move per gesture: the lock lifts once they stop for a moment. Up-and-down scrolling passes by.
    function onWheel(e) {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault(); // or the browser takes the swipe as back / forward
      clearTimeout(wheelEnd);
      wheelEnd = setTimeout(function () { wheelX = 0; wheelLock = false; }, 220);
      if (wheelLock) return;
      wheelX += e.deltaX * (e.deltaMode === 1 ? 16 : 1);
      if (Math.abs(wheelX) > 40) { wheelLock = true; go(at + (wheelX > 0 ? 1 : -1)); }
    }
    // A side card comes to the middle when clicked (not when a swipe ends on it).
    function onCard(e) {
      if (swiped) { swiped = false; return; }
      var k = cards.indexOf(e.currentTarget);
      if (k !== at) go(k);
    }
    function onVis() { arm(); }
    function onReduce() { setPaused(reduce.matches); }

    var arrows = Array.prototype.slice.call(host.querySelectorAll('.voice-arrow'));
    arrows.forEach(function (a) { a.addEventListener('click', onStep); });
    cards.forEach(function (c) { c.addEventListener('click', onCard); });
    play.addEventListener('click', onPlay);
    host.addEventListener('keydown', onKey);
    host.addEventListener('pointerenter', onEnter);
    host.addEventListener('pointerleave', onLeave);
    host.addEventListener('focusin', onFocusIn);
    host.addEventListener('focusout', onFocusOut);
    host.addEventListener('pointerdown', onDown);
    host.addEventListener('pointerup', onUp);
    host.addEventListener('pointercancel', onCancel);
    host.addEventListener('wheel', onWheel, { passive: false });
    document.addEventListener('visibilitychange', onVis);
    reduce.addEventListener('change', onReduce);
    var sight = new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; arm(); }, { threshold: 0.4 });
    sight.observe(host);

    host.classList.add('is-on');
    setPaused(paused);
    go(at);

    return function () {
      clearTimeout(timer);
      clearTimeout(wheelEnd);
      sight.disconnect();
      host.removeEventListener('wheel', onWheel);
      arrows.forEach(function (a) { a.removeEventListener('click', onStep); });
      cards.forEach(function (c) { c.removeEventListener('click', onCard); c.classList.remove('is-on'); c.style.removeProperty('--o'); c.style.removeProperty('--d'); });
      play.removeEventListener('click', onPlay);
      host.removeEventListener('keydown', onKey);
      host.removeEventListener('pointerenter', onEnter);
      host.removeEventListener('pointerleave', onLeave);
      host.removeEventListener('focusin', onFocusIn);
      host.removeEventListener('focusout', onFocusOut);
      host.removeEventListener('pointerdown', onDown);
      host.removeEventListener('pointerup', onUp);
      host.removeEventListener('pointercancel', onCancel);
      document.removeEventListener('visibilitychange', onVis);
      reduce.removeEventListener('change', onReduce);
      host.classList.remove('is-on', 'is-running', 'is-paused');
      box.textContent = '';
    };
  }

  /* --------------------------------------------------------------- mounting --- */

  function init() {
    stops.forEach(function (stop) { stop(); });
    stops = [];
    var host = document.querySelector('[data-tour]');
    if (host) stops.push(tour(host));
    var said = document.querySelector('[data-voices]');
    if (said) stops.push(voices(said));
  }

  document.addEventListener('ess:contentswap', init);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
