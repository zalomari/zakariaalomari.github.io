(function(){
  const q = document.getElementById('q');
  const chips = Array.from(document.querySelectorAll('[data-filter]'));
  const items = Array.from(document.querySelectorAll('.pub'));
  let active = 'all';

  function apply(){
    const term = (q.value || '').toLowerCase().trim();
    items.forEach(el=>{
      const type = el.getAttribute('data-type') || '';
      const matchesType = (active==='all') || (type===active);
      const matchesText = !term || el.textContent.toLowerCase().includes(term);
      el.style.display = (matchesType && matchesText) ? '' : 'none';
    });
  }

  chips.forEach(ch=>{
    ch.addEventListener('click', ()=>{
      chips.forEach(c=>c.classList.remove('active'));
      ch.classList.add('active');
      active = ch.getAttribute('data-filter');
      apply();
    });
  });

  q.addEventListener('input', apply);

  // default
  const allBtn = chips.find(c=>c.getAttribute('data-filter')==='all') || chips[0];
  if(allBtn){ allBtn.classList.add('active'); }
  apply();
})();
