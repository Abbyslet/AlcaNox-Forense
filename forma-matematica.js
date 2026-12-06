(() => {
  const canvas = document.querySelector('.mathematical-form');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const w = 800, h = 650, dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = w*dpr; canvas.height = h*dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const source = document.createElement('canvas');
  source.width = 400; source.height = 325;
  const s = source.getContext('2d', { willReadFrequently: true });
  if (!s) return;
  const glyphs = ' .,:;ox%#@';

  function draw(time) {
    s.clearRect(0,0,400,325);
    const angle = reduced.matches ? 0 : Math.sin(time*.0005)*.045;
    s.save(); s.translate(200,160); s.rotate(angle); s.translate(-200,-160);

    // Luz y sombras de la montura, el cristal y el mango.
    const handle = s.createLinearGradient(225,200,255,175);
    handle.addColorStop(0,'#343e35'); handle.addColorStop(.35,'#a6b2a5');
    handle.addColorStop(.65,'#667a68'); handle.addColorStop(1,'#263029');
    s.strokeStyle=handle; s.lineWidth=25; s.lineCap='round';
    s.beginPath(); s.moveTo(224,190); s.lineTo(287,253); s.stroke();
    s.strokeStyle='rgba(220,232,219,.42)'; s.lineWidth=2;
    s.beginPath(); s.moveTo(222,184); s.lineTo(288,250); s.stroke();

    const rim=s.createLinearGradient(100,60,238,210);
    rim.addColorStop(0,'#3d4c40'); rim.addColorStop(.2,'#c0cec0');
    rim.addColorStop(.48,'#6a7c6c'); rim.addColorStop(.73,'#a5b6a6'); rim.addColorStop(1,'#303b32');
    s.beginPath(); s.arc(168,133,82,0,Math.PI*2); s.strokeStyle=rim; s.lineWidth=19; s.stroke();
    s.beginPath(); s.arc(168,133,91,0,Math.PI*2); s.strokeStyle='rgba(213,226,212,.48)'; s.lineWidth=1; s.stroke();
    s.beginPath(); s.arc(168,133,72,0,Math.PI*2); s.strokeStyle='rgba(205,220,205,.42)'; s.lineWidth=1; s.stroke();

    const glass=s.createLinearGradient(110,70,215,200);
    glass.addColorStop(0,'rgba(100,130,105,.22)'); glass.addColorStop(.45,'rgba(22,34,25,.05)'); glass.addColorStop(1,'rgba(105,130,107,.12)');
    s.beginPath(); s.arc(168,133,70,0,Math.PI*2); s.fillStyle=glass; s.fill();
    s.beginPath(); s.arc(168,133,58,3.75,4.65); s.strokeStyle='rgba(205,225,206,.32)'; s.lineWidth=4; s.lineCap='round'; s.stroke();
    s.restore();

    const pixels=s.getImageData(0,0,400,325).data;
    ctx.clearRect(0,0,w,h);
    ctx.font='10px monospace'; ctx.textAlign='center'; ctx.textBaseline='middle';
    for (let y=2; y<325; y+=4) for (let x=2; x<400; x+=4) {
      const i=(y*400+x)*4, a=pixels[i+3]/255;
      if (a<.07) continue;
      const light=(pixels[i]*.2126+pixels[i+1]*.7152+pixels[i+2]*.0722)/255;
      const strength=light*a;
      const glyph=glyphs[Math.min(glyphs.length-1,Math.max(1,Math.floor(strength*glyphs.length*1.5)))];
      ctx.fillStyle=`rgba(191, 211, 192, ${Math.min(.9,.15+strength*.9)})`;
      ctx.fillText(glyph,x*2,y*2);
    }
  }
  let frame=0, visible=true, last=0;
  function tick(time) {
    if (!visible || reduced.matches || document.hidden) { frame=0; return; }
    if (time-last>50) { draw(time); last=time; }
    frame=requestAnimationFrame(tick);
  }
  function start() { if (!frame && visible && !reduced.matches && !document.hidden) frame=requestAnimationFrame(tick); }
  draw(0);
  if ('IntersectionObserver' in window) new IntersectionObserver(entries=>{visible=entries[0].isIntersecting; start();}).observe(canvas);
  reduced.addEventListener?.('change',()=>{if(reduced.matches) draw(0); else start();});
  document.addEventListener('visibilitychange',start);
  start();
})();
