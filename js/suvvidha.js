/* Suvvidha Kannan page: scroll reveals, counters, sticky header, and the "In Action" slider.
   Plain script with no framework, so the page also works as a standalone HTML file. */
(function () {
  var root = document.documentElement;
  root.classList.add('sk-js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* reveals + counters */
  var els = Array.prototype.slice.call(document.querySelectorAll('[data-r]'));
  function count(el) {
    var end = Number(el.dataset.count), start = Number(el.dataset.from || 0), t0 = performance.now();
    function step(t) {
      var p = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(start + (end - start) * e));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if (reduce || !('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        en.target.querySelectorAll('[data-count]').forEach(count);
        io.unobserve(en.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  /* slider */
  var win = document.getElementById('iaWindow');
  var track = document.getElementById('iaTrack');
  if (!win || !track) return;
  var pauseBtn = null; /* auto slide is always on */
  var paused = false, dragging = false, hold = 0, startX = 0, startLeft = 0, last = 0, pos = 1;

  function half() { return track.scrollWidth / 2; }
  function wrap() {
    var h = half();
    if (win.scrollLeft >= h) win.scrollLeft -= h;
    else if (win.scrollLeft <= 0) win.scrollLeft += h;
    pos = win.scrollLeft;
  }
  function itemW() {
    var it = track.querySelector('.ia-item');
    return it ? it.getBoundingClientRect().width + 14 : 300;
  }
  function setPaused(p) {
    paused = p;
    if (pauseBtn) {
      pauseBtn.setAttribute('aria-pressed', String(!p));
      pauseBtn.classList.toggle('on', !p);
      var lbl = pauseBtn.querySelector('b');
      if (lbl) lbl.textContent = p ? 'Auto slide: off' : 'Auto slide: on';
      pauseBtn.setAttribute('aria-label', p ? 'Turn auto slide on' : 'Turn auto slide off');
    }
  }
  function tick(t) {
    var dt = last ? Math.min(50, t - last) : 16;
    last = t;
    if (!paused && !dragging && t > hold) {
      pos += dt * 0.06;
      var h = half();
      if (pos >= h) pos -= h;
      win.scrollLeft = pos;
    } else {
      pos = win.scrollLeft;
    }
    requestAnimationFrame(tick);
  }
  function nudge(dir) {
    hold = performance.now() + 2500;
    win.scrollBy({ left: dir * itemW(), behavior: reduce ? 'auto' : 'smooth' });
    setTimeout(wrap, 600);
  }

  win.scrollLeft = pos;
  setPaused(paused);
  requestAnimationFrame(tick);

  var back = document.getElementById('iaBack'), next = document.getElementById('iaNext');
  if (back) back.addEventListener('click', function () { nudge(-1); });
  if (next) next.addEventListener('click', function () { nudge(1); });
  if (pauseBtn) pauseBtn.addEventListener('click', function () { setPaused(!paused); });

  win.addEventListener('pointerdown', function (e) {
    dragging = true; startX = e.clientX; startLeft = win.scrollLeft;
    win.classList.add('drag');
    win.setPointerCapture(e.pointerId);
  });
  win.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    win.scrollLeft = startLeft - (e.clientX - startX);
    wrap();
  });
  function end() {
    if (!dragging) return;
    dragging = false; hold = performance.now() + 1500;
    win.classList.remove('drag');
  }
  win.addEventListener('pointerup', end);
  win.addEventListener('pointercancel', end);
  win.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') nudge(1);
    if (e.key === 'ArrowLeft') nudge(-1);
  });
})();
