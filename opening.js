(() => {
  const overlay=document.getElementById('opening'), video=document.getElementById('opening-video');
  const close=()=>{overlay.hidden=true;video.pause();};
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  overlay.hidden=false;
  document.getElementById('skip-opening').addEventListener('click',close);
  video.addEventListener('ended',close);
  video.addEventListener('error',close);
  video.play().catch(close);
  setTimeout(close,10000);
})();
