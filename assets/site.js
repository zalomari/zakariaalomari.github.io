// progress bar
(function(){
  const bar = document.querySelector('.progress > div');
  if(!bar) return;
  const onScroll = () => {
    const h = document.documentElement;
    const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight);
    bar.style.width = Math.max(0, Math.min(1, scrolled)) * 100 + '%';
  };
  document.addEventListener('scroll', onScroll, {passive:true});
  onScroll();
})();

// fade-in sections
(function(){
  const els = document.querySelectorAll('.fade-in');
  if(!('IntersectionObserver' in window) || els.length===0){
    els.forEach(e=>e.classList.add('visible'));
    return;
  }
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(ent=>{
      if(ent.isIntersecting) ent.target.classList.add('visible');
    });
  }, {threshold: 0.08});
  els.forEach(e=>io.observe(e));
})();

// footer date
(function(){
  const y = document.getElementById('y');
  const d = document.getElementById('d');
  if(!y || !d) return;
  const now = new Date();
  y.textContent = now.getFullYear();
  d.textContent = now.toLocaleDateString(undefined, {year:'numeric', month:'short', day:'numeric'});
})();
