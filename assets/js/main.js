(() => {
  const canvas = document.getElementById('stars');
  const ctx = canvas.getContext('2d');
  let stars = [], w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
  function resize() {
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = Array.from({length: Math.min(115, Math.floor(w*h/8500))}, () => ({
      x: Math.random()*w, y: Math.random()*h, r: Math.random()*1.25+.25,
      phase: Math.random()*Math.PI*2, speed: .004+Math.random()*.012
    }));
  }
  function draw(t) {
    ctx.clearRect(0,0,w,h);
    for (const s of stars) {
      const alpha = .22 + (Math.sin(t*s.speed+s.phase)+1)*.28;
      ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
      ctx.fillStyle = `rgba(230,224,255,${alpha})`; ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  resize(); requestAnimationFrame(draw); window.addEventListener('resize', resize);

  // Scroll-in reveal
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); }
    });
  }, {threshold:.12});
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // Gallery filtering
  const cards = [...document.querySelectorAll('.photo-card')];
  document.querySelectorAll('.filter').forEach(btn => btn.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    cards.forEach(card => card.hidden = filter !== 'all' && card.dataset.category !== filter);
  }));

  // Photo lightbox
  const lightbox = document.getElementById('lightbox');
  const image = document.getElementById('lightboxImage');
  const title = document.getElementById('lightboxTitle');
  const date = document.getElementById('lightboxDate');
  const desc = document.getElementById('lightboxDesc');
  const counter = document.getElementById('lightboxCounter');
  let current = 0, visibleCards = cards;
  function openPhoto(index) {
    visibleCards = cards.filter(c => !c.hidden);
    current = (index + visibleCards.length) % visibleCards.length;
    const card = visibleCards[current];
    image.src = card.dataset.image; image.alt = card.dataset.title;
    title.textContent = card.dataset.title; date.textContent = card.dataset.date;
    desc.textContent = card.dataset.desc; counter.textContent = `${String(current+1).padStart(2,'0')} / ${String(visibleCards.length).padStart(2,'0')}`;
    lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
  }
  function closePhoto() {
    lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  }
  cards.forEach(card => card.addEventListener('click', () => openPhoto(visibleCards.indexOf(card) >= 0 ? visibleCards.indexOf(card) : cards.filter(c=>!c.hidden).indexOf(card))));
  document.getElementById('lightboxClose').addEventListener('click', closePhoto);
  document.getElementById('prevPhoto').addEventListener('click', () => openPhoto(current-1));
  document.getElementById('nextPhoto').addEventListener('click', () => openPhoto(current+1));
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closePhoto(); });
  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closePhoto();
    if (e.key === 'ArrowLeft') openPhoto(current-1);
    if (e.key === 'ArrowRight') openPhoto(current+1);
  });
  let touchStart = 0;
  lightbox.addEventListener('touchstart', e => { touchStart = e.changedTouches[0].clientX; }, {passive:true});
  lightbox.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX-touchStart;
    if (Math.abs(dx)>55) openPhoto(current+(dx<0?1:-1));
  }, {passive:true});

  // Mobile navigation
  const menuButton = document.getElementById('menuButton');
  const nav = document.querySelector('.topbar nav');
  menuButton.addEventListener('click', () => nav.classList.toggle('open'));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
  document.getElementById('year').textContent = new Date().getFullYear();
})();
