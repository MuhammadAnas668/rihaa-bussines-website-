/* =========================================================
   Rihaa — motion & interactions
   ========================================================= */

(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobile = window.matchMedia('(max-width: 1024px)').matches;

  /* ---------- silk cursor + trail ---------- */
  if (!mobile && !reduce) {
    const cursor = document.querySelector('.silk-cursor');
    const svg = document.querySelector('.silk-trail');
    const path = svg && svg.querySelector('path');

    let mx = window.innerWidth/2, my = window.innerHeight/2;
    let cx = mx, cy = my;
    // A short trail of points
    const trail = Array.from({length: 14}, () => ({x: mx, y: my}));

    window.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
    });

    // Hover state for interactive elements
    document.addEventListener('mouseover', e => {
      const t = e.target.closest('a,button,[role="button"],.carousel-card,.model-card,.instagram__tile,.info-card--image');
      if (t) cursor && cursor.classList.add('hover');
    });
    document.addEventListener('mouseout', e => {
      const t = e.target.closest('a,button,[role="button"],.carousel-card,.model-card,.instagram__tile,.info-card--image');
      if (t) cursor && cursor.classList.remove('hover');
    });

    function tick(){
      // Smooth cursor
      cx += (mx - cx) * 0.22;
      cy += (my - cy) * 0.22;
      if (cursor) cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%,-50%)`;

      // Shift trail
      trail.unshift({x: cx, y: cy});
      trail.pop();

      if (path) {
        // Smooth Catmull-Rom to Bezier for silky curve
        const pts = trail;
        let d = `M ${pts[0].x} ${pts[0].y}`;
        for (let i = 1; i < pts.length - 1; i++) {
          const xc = (pts[i].x + pts[i+1].x) / 2;
          const yc = (pts[i].y + pts[i+1].y) / 2;
          d += ` Q ${pts[i].x} ${pts[i].y} ${xc} ${yc}`;
        }
        path.setAttribute('d', d);
      }
      requestAnimationFrame(tick);
    }
    tick();
  }

  /* ---------- nav scroll ---------- */
  const nav = document.querySelector('.nav');
  window.addEventListener('scroll', () => {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 40);
  }, {passive: true});

  /* ---------- scroll reveals ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('.reveal, .info-card, .testimonial').forEach(el => io.observe(el));

  // Safety fallback — if for any reason IO didn't fire (e.g. capture tool
  // rendering full-page snapshot without scrolling), reveal everything after a beat.
  setTimeout(() => {
    document.querySelectorAll('.reveal, .info-card, .testimonial').forEach(el => {
      if (!el.classList.contains('in')) el.classList.add('in');
    });
  }, 2500);

  /* ---------- horizontal scroll models (scroll-jack, edge fade) ---------- */
  const scroller = document.querySelector('.models__scroller');
  const track = document.querySelector('.models__track');
  const fill = document.querySelector('.models__progress-fill');
  const currentEl = document.querySelector('[data-current-model]');
  const cards = document.querySelectorAll('.model-card');
  const total = cards.length;

  if (scroller && track && cards.length) {

    // Compute horizontal travel distance = trackWidth - viewportWidth (+ small tail padding)
    function trackTravel(){
      // track.scrollWidth includes padding
      return Math.max(0, track.scrollWidth - window.innerWidth + 40);
    }

    // Set scroller height = viewportHeight + horizontal travel
    // (that gives us exactly one viewport of vertical scroll per one viewport of horizontal travel,
    //  1:1 feel)
    function sizeScroller(){
      const travel = trackTravel();
      scroller.style.height = (window.innerHeight + travel) + 'px';
    }

    function edgeFade(cardRect){
      // 0 at fully-off-screen (left OR right), 1 in the central band
      const w = window.innerWidth;
      const cx = cardRect.left + cardRect.width / 2;
      // Central sweet spot band
      const bandStart = w * 0.18;
      const bandEnd   = w * 0.82;
      if (cx < 0 || cx > w) return 0;
      if (cx < bandStart) return Math.max(0, cx / bandStart);
      if (cx > bandEnd)   return Math.max(0, (w - cx) / (w - bandEnd));
      return 1;
    }

    function update(){
      const rect = scroller.getBoundingClientRect();
      const scrollLen = scroller.offsetHeight - window.innerHeight;
      const travel = trackTravel();
      if (scrollLen <= 0) return;

      let progress = (-rect.top) / scrollLen;
      progress = Math.max(0, Math.min(1, progress));

      track.style.transform = `translate3d(${-progress * travel}px, 0, 0)`;
      if (fill) fill.style.transform = `scaleX(${progress})`;

      // Update each card's opacity & subtle shift by its live screen position
      let activeIdx = 1;
      let bestDist = Infinity;
      const wCenter = window.innerWidth / 2;

      cards.forEach((card, i) => {
        const r = card.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const dist = Math.abs(cx - wCenter);
        if (dist < bestDist){ bestDist = dist; activeIdx = i + 1; }

        const t = edgeFade(r);              // 0..1
        // ease the fade
        const eased = t < 0.5 ? 2*t*t : 1 - Math.pow(-2*t + 2, 2)/2;
        card.style.opacity = eased;
        // small lift/settle as card enters
        const lift = (1 - eased) * 40;
        // Slight horizontal drift bias: outgoing cards drift a touch further out
        card.style.transform = `translate3d(0, ${lift}px, 0)`;
        // Detail box fades slower — only fully appear when card is near center
        const detail = card.querySelector('.model-card__detail');
        const foot = card.querySelector('.model-card__foot');
        const detailAlpha = Math.max(0, (eased - 0.4) / 0.6);
        if (detail){
          detail.style.opacity = detailAlpha;
          detail.style.transform = `translate3d(${(1-detailAlpha)*-30}px, ${(1-detailAlpha)*10}px, 0)`;
        }
        if (foot){
          foot.style.opacity = detailAlpha;
        }
      });

      if (currentEl){
        currentEl.textContent = String(activeIdx).padStart(2, '0');
      }
    }

    sizeScroller();
    update();
    window.addEventListener('scroll', update, {passive:true});
    window.addEventListener('resize', () => { sizeScroller(); update(); });
  }

  /* ---------- 3D carousel ---------- */
  const cTrack = document.querySelector('.carousel__track');
  const cCards = cTrack ? [...cTrack.querySelectorAll('.carousel-card')] : [];
  const cPrev = document.querySelector('[data-carousel-prev]');
  const cNext = document.querySelector('[data-carousel-next]');
  const cCurr = document.querySelector('[data-carousel-current]');
  const cTotal = document.querySelector('[data-carousel-total]');

  if (cCards.length) {
    let active = Math.floor(cCards.length / 2);
    const RADIUS = 520;   // distance cards travel along arc
    const ANGLE_STEP = 18; // degrees between cards
    const Z_STEP = 100;

    function layout(){
      cCards.forEach((card, i) => {
        const offset = i - active;
        const angle = offset * ANGLE_STEP;
        const x = offset * (RADIUS * 0.42);
        const z = -Math.abs(offset) * Z_STEP;
        const opacity = Math.max(0, 1 - Math.abs(offset) * 0.28);
        const isActive = offset === 0;
        card.style.transform =
          `translate3d(${x}px, 0, ${z}px) rotateY(${-angle}deg) scale(${isActive?1.05:0.92})`;
        card.style.opacity = opacity;
        card.style.zIndex = 100 - Math.abs(offset);
        card.style.filter = isActive ? 'none' : 'saturate(0.85) brightness(0.92)';
        card.classList.toggle('is-active', isActive);
      });
      if (cCurr) cCurr.textContent = String(active + 1).padStart(2, '0');
    }
    if (cTotal) cTotal.textContent = String(cCards.length).padStart(2,'0');
    layout();

    function go(dir){
      active = (active + dir + cCards.length) % cCards.length;
      layout();
    }
    cPrev && cPrev.addEventListener('click', () => go(-1));
    cNext && cNext.addEventListener('click', () => go(1));
    cCards.forEach((card, i) => {
      card.addEventListener('click', () => { active = i; layout(); });
    });

    // Auto-drift
    let auto = setInterval(() => go(1), 5500);
    const stage = document.querySelector('.carousel__stage');
    stage && stage.addEventListener('mouseenter', () => clearInterval(auto));
    stage && stage.addEventListener('mouseleave', () => { auto = setInterval(()=>go(1), 5500); });

    // Keyboard
    window.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'ArrowRight') go(1);
    });
  }

  /* ---------- hero parallax ---------- */
  const heroVisual = document.querySelector('.hero__visual-frame img');
  const heroMonogram = document.querySelector('.hero__monogram');
  if (heroVisual && !reduce) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < window.innerHeight){
        heroVisual.style.transform = `scale(1.04) translateY(${y * 0.12}px)`;
        if (heroMonogram) heroMonogram.style.transform = `translateY(${y * -0.15}px)`;
      }
    }, {passive:true});
  }

  /* ---------- section fabric wipe transitions ---------- */
  const wipe = document.querySelector('.wipe');
  const sectionsToWipe = document.querySelectorAll('[data-wipe]');
  if (wipe && !reduce) {
    let wiping = false;
    const wipeIO = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !wiping) {
          wiping = true;
          // sweep up
          wipe.animate([
            { transform: 'translateY(100%)', opacity: 0.9 },
            { transform: 'translateY(0%)',   opacity: 0.9, offset: 0.5 },
            { transform: 'translateY(-100%)',opacity: 0.9 }
          ], { duration: 1400, easing: 'cubic-bezier(.65,0,.35,1)' })
            .onfinish = () => {
              wipe.style.transform = 'translateY(100%)';
              wipe.style.opacity = 0;
              wiping = false;
            };
          wipeIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05 });
    sectionsToWipe.forEach(s => wipeIO.observe(s));
  }

  /* ---------- word split for hero title (already in HTML) ---------- */
  // handled in markup / css

})();
