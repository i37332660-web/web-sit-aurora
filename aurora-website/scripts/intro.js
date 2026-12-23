(() => {
  const dialog = document.getElementById('siteIntro');
  const button = dialog.querySelector('button');
  const video = dialog.querySelector('video');
  const canvas = dialog.querySelector('canvas');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const unlock = () => document.documentElement.classList.remove('intro-pending');
  if (!dialog.showModal) { unlock(); return; }
  dialog.showModal();
  if (!reduced.matches) video.play().catch(() => {});
  video.addEventListener('error', () => { video.style.visibility = 'hidden'; button.style.background = 'url("pics/aurora-logo.svg") center / contain no-repeat'; }, {once:true});

  function finish() {
    unlock();
    dialog.close();
    dialog.remove();
  }
  dialog.addEventListener('pointermove', event => {
    if (reduced.matches || event.pointerType === 'touch' || dialog.classList.contains('revealing')) return;
    const x = event.clientX / dialog.clientWidth * 2 - 1;
    const y = event.clientY / dialog.clientHeight * 2 - 1;
    button.style.setProperty('--yaw', x * 11 + 'deg');
    button.style.setProperty('--pitch', -y * 8 + 'deg');
  });
  dialog.addEventListener('pointerleave', () => {
    button.style.removeProperty('--yaw');
    button.style.removeProperty('--pitch');
  });

  function enter() {
    if (dialog.classList.contains('revealing')) return;
    video.pause();
    const ctx = canvas.getContext('2d');
    if (reduced.matches || !ctx) { finish(); return; }
    // Each cell opens as the wave from the centre reaches it.
    const started = performance.now();
    function paint(now) {
      const w = dialog.clientWidth, h = dialog.clientHeight;
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      const t = Math.min(1, (now-started)/950);
      const reach = Math.hypot(w,h)/2;
      const step = Math.max(15, Math.round(w/90));
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#000';
      ctx.fillRect(0,0,w,h);
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      for (let y=0; y<h+step; y+=step) {
        for (let x=0; x<w+step; x+=step) {
          const local = Math.min(1, Math.max(0,(t-Math.hypot(x-w/2,y-h/2)/reach*.72)/.26));
          if (!local) continue;
          const r = step*.76*local*local*(3-2*local);
          ctx.moveTo(x+r,y);
          ctx.arc(x,y,r,0,Math.PI*2);
        }
      }
      ctx.fill();
      if (t < 1) requestAnimationFrame(paint);
      else finish();
    }
    paint(started);
    dialog.classList.add('revealing');
    unlock();
  }
  button.addEventListener('click',enter);
  dialog.addEventListener('cancel',event => {event.preventDefault();enter();});
})();
