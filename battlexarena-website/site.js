(function(){
  var c=document.getElementById('embers');
  if(!c||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var x=c.getContext('2d'),w,h,p=[],N=46;
  function size(){w=c.width=innerWidth;h=c.height=innerHeight}
  size();addEventListener('resize',size);
  for(var i=0;i<N;i++)p.push(mk(true));
  function mk(r){var v=Math.random()<.5;return{x:Math.random()*w,y:r?Math.random()*h:h+10,r:Math.random()*2+.6,s:Math.random()*.6+.2,d:Math.random()*2-1,c:v?'162,75,255':'255,106,26'}}
  function f(){
    x.clearRect(0,0,w,h);
    for(var i=0;i<p.length;i++){var q=p[i];q.y-=q.s;q.x+=Math.sin(q.y/60)*.3+q.d*.1;
      if(q.y<-10)p[i]=mk(false);
      x.beginPath();x.fillStyle='rgba('+q.c+',.85)';x.shadowColor='rgb('+q.c+')';x.shadowBlur=10;x.arc(q.x,q.y,q.r,0,6.3);x.fill()}
    requestAnimationFrame(f)}
  f();
})();
