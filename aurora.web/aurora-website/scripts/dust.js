/* Maj DM • global floating dust: independent movement on all SPA pages. */
(() => {
  'use strict';
  const layer = document.querySelector('.dust');
  if (!layer) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const particles = [];
  const random = (a,b) => a + Math.random() * (b-a);
  const count = () => window.innerWidth <= 600 ? 16 : 24;
  let width = window.innerWidth, height = window.innerHeight;
  let previous = 0, animationId = 0;

  function makeParticle() {
    const element = document.createElement('span');
    element.className = 'dust-particle';
    element.style.setProperty('--dust-size', `${random(1.7,3.8).toFixed(2)}px`);
    element.style.setProperty('--dust-glow', `${random(4,9).toFixed(1)}px`);
    element.style.setProperty('--dust-color', Math.random()<0.45 ? '#ffc4d8' : '#ff9abf');
    const p = {
      element,
      x: random(0,width), y: random(0,height),
      vx: (Math.random() > .5 ? 1 : -1)*random(3.5,11),
      vy: (Math.random() > .5 ? 1 : -1)*random(4,13),
      amplitudeX: random(7,24), amplitudeY: random(5,19),
      frequencyX: random(.14,.37), frequencyY: random(.12,.31),
      phaseX: random(0,Math.PI*2), phaseY: random(0,Math.PI*2),
      opacity: random(.19,.43), fadeSpeed: random(.35,.9), fadePhase: random(0,Math.PI*2)
    };
    particles.push(p);
    layer.appendChild(element);
  }

  for(let i=0;i<count();i++) makeParticle();

  function frame(time) {
    const dt=previous?Math.min((time-previous)/1000,.06):0;
    previous=time;
    const t=time/1000;
    for(const p of particles) {
      p.x+=p.vx*dt; p.y+=p.vy*dt;
      if(p.x < -36) p.x += width+72;
      if(p.x > width+36) p.x -= width+72;
      if(p.y < -36) p.y += height+72;
      if(p.y > height+36) p.y -= height+72;
      const x=p.x+Math.sin(t*p.frequencyX+p.phaseX)*p.amplitudeX;
      const y=p.y+Math.cos(t*p.frequencyY+p.phaseY)*p.amplitudeY;
      const alpha=p.opacity*(.74+.26*Math.sin(t*p.fadeSpeed+p.fadePhase));
      p.element.style.transform=`translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0)`;
      p.element.style.opacity=alpha.toFixed(3);
    }
    animationId=requestAnimationFrame(frame);
  }

  window.addEventListener('resize',()=>{
    width=window.innerWidth; height=window.innerHeight;
    const target=count();
    while(particles.length<target)makeParticle();
    while(particles.length>target)particles.pop().element.remove();
  },{passive:true});
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){cancelAnimationFrame(animationId);previous=0}
    else{cancelAnimationFrame(animationId);animationId=requestAnimationFrame(frame)}
  });
  animationId=requestAnimationFrame(frame);
})();
