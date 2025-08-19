
// Theme + collapsible + progress
(function(){
  const KEY='pref_theme';
  const saved = localStorage.getItem(KEY)||'dark';
  document.documentElement.setAttribute('data-theme', saved);
  const tbtn = document.getElementById('themeToggle');
  if(tbtn){
    tbtn.textContent = 'Thème: ' + (saved==='light'?'Clair':'Sombre');
    tbtn.addEventListener('click', ()=>{
      const cur = document.documentElement.getAttribute('data-theme')||'dark';
      const next = cur==='dark'?'light':'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem(KEY,next);
      tbtn.textContent = 'Thème: ' + (next==='light'?'Clair':'Sombre');
    });
  }
  // Expand/collapse on header click
  document.querySelectorAll('.card').forEach(card=>{
    const head = card.querySelector('.month');
    const det = card.querySelector('.details');
    if(head && det){
      head.style.cursor='pointer';
      head.addEventListener('click', ()=> det.classList.toggle('open'));
    }
  });
  // Per-card progress on first "À apprendre" list
  const NS='roadmap_progress_v1';
  function slug(s){ return (s||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,''); }
  function load(){ try{return JSON.parse(localStorage.getItem(NS)||"{}");}catch(e){return {}; } }
  function save(x){ localStorage.setItem(NS, JSON.stringify(x)); }
  const STATE = load();
  document.querySelectorAll('.card').forEach((card,i)=>{
    const title = card.querySelector('.month h2')?.textContent?.trim() || 'card-'+i;
    const id = slug(document.title)+'::'+slug(title);
    const learn = card.querySelector('.section + ul');
    if(!learn) return;
    const barwrap = document.createElement('div');
    barwrap.className='barwrap small';
    const bar = document.createElement('div'); bar.className='bar'; bar.style.width='0%';
    barwrap.appendChild(bar);
    learn.parentElement.appendChild(barwrap);
    const saved = STATE[id] || {};
    const items = Array.from(learn.querySelectorAll('li'));
    items.forEach((li,idx)=>{
      const key='i'+idx;
      const chk=document.createElement('input'); chk.type='checkbox'; chk.className='rmchk'; chk.checked=!!saved[key];
      li.prepend(chk);
      chk.addEventListener('change', ()=>{
        const s = STATE[id] || {}; s[key]=chk.checked?1:0; STATE[id]=s; save(STATE); render();
      });
    });
    function pct(){
      const vals = items.map((_,k)=> (STATE[id]&&STATE[id]['i'+k])?1:0);
      const done = vals.reduce((a,b)=>a+b,0);
      return items.length? Math.round(100*done/items.length) : 0;
    }
    function render(){ bar.style.width = pct() + '%'; }
    render();
  });

  // Header icons (emoji)
  const iconMap=[
    {k:'Éducation',e:'📚'},{k:'Oulpan',e:'🕎'},{k:'VAE',e:'🧩'},{k:'Master',e:'🎓'},
    {k:'Permis',e:'🚗'},{k:'Moto',e:'🏍️'},{k:'Créa',e:'🎨'},{k:'Photo',e:'📷'},
    {k:'Guitare',e:'🎸'},{k:'DJ',e:'🎧'},{k:'ONG',e:'🤝'},{k:'Timeline',e:'🗓️'},
    {k:'Flow',e:'🧭'},{k:'Focus',e:'🎯'}
  ];
  document.querySelectorAll('.card .month h2').forEach(h=>{
    const txt = h.textContent;
    const it = iconMap.find(x=> txt.includes(x.k));
    if(it) h.textContent = it.e + ' ' + txt;
  });
})();