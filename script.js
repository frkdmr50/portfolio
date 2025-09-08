// Particle background (lightweight) + subtle shimmer overlay
(function(){
  const canvas = document.getElementById('ai-bg');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  let w=0,h=0, particles=[];
  function resize(){w=canvas.width=innerWidth; h=canvas.height=innerHeight}
  window.addEventListener('resize', resize); resize();

  function rnd(min,max){return Math.random()*(max-min)+min}
  function init(){particles=[]; const count = Math.max(22, Math.round((w*h)/90000)); for(let i=0;i<count;i++){particles.push({x:rnd(0,w), y:rnd(0,h), vx:rnd(-0.6,0.6), vy:rnd(-0.6,0.6), r:rnd(0.4,1.8), hue: Math.floor(rnd(160,210))})}}
  init(); window.addEventListener('resize', init);

  function loop(){ctx.clearRect(0,0,w,h);
    // subtle background gradient overlay
    const g = ctx.createLinearGradient(0,0,w,h);
    g.addColorStop(0,'rgba(0,255,204,0.01)'); g.addColorStop(1,'rgba(0,122,255,0.01)');
    ctx.fillStyle = g; ctx.fillRect(0,0,w,h);

    // particles
    for(let p of particles){p.x+=p.vx; p.y+=p.vy; if(p.x<0) p.x=w; if(p.x>w) p.x=0; if(p.y<0) p.y=h; if(p.y>h) p.y=0;
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fillStyle='hsla('+p.hue+',80% ,60% ,0.06)'; ctx.fill(); }
    // soft connecting lines
    for(let i=0;i<particles.length;i++){for(let j=i+1;j<particles.length;j++){const a=particles[i], b=particles[j]; const dx=a.x-b.x, dy=a.y-b.y; const d=dx*dx+dy*dy; if(d<64000){const alpha=0.09 - d/64000*0.09; ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.strokeStyle='rgba(0,255,204,'+alpha+')'; ctx.lineWidth=0.6; ctx.stroke(); }}} 
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();

// Smooth hash navigation
document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click', (e)=>{e.preventDefault(); const id=a.getAttribute('href').slice(1); const el=document.getElementById(id); if(el){el.scrollIntoView({behavior:'smooth',block:'start'}); history.replaceState(null,null,'#'+id);} });});

// Apply config.js if available
try{
  if(window.APP_CONFIG){
    const cfg=window.APP_CONFIG;
    if(cfg.name) document.getElementById('name').textContent=cfg.name;
    if(cfg.title) document.getElementById('title').textContent=cfg.title;
    if(cfg.lead) document.getElementById('lead').textContent=cfg.lead;
    if(cfg.email){ document.getElementById('email').textContent=cfg.email; document.getElementById('email').href='mailto:'+cfg.email; document.getElementById('contact-email').textContent=cfg.email; document.getElementById('contact-email').href='mailto:'+cfg.email; }
  }
}catch(e){/* silent */}