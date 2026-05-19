(function(){
  const SK='genetics_lang';
  let lang=localStorage.getItem(SK)||'en';

  function apply(l){
    lang=l; localStorage.setItem(SK,l);
    document.documentElement.lang=l==='zh'?'zh-Hant':'en';
    document.querySelectorAll('[data-lang]').forEach(el=>{
      el.style.display=el.dataset.lang===l?'':'none';
    });
    document.querySelectorAll('[data-zh][data-en]').forEach(el=>{
      el.textContent=el.dataset[l];
    });
    const btn=document.getElementById('langToggle');
    if(btn) btn.textContent=l==='zh'?'EN':'中文';
    document.dispatchEvent(new CustomEvent('langchange',{detail:{lang:l}}));
  }

  function toggle(){ apply(lang==='zh'?'en':'zh'); }
  function get(){ return lang; }

  document.addEventListener('DOMContentLoaded',()=>{
    const nav=document.querySelector('.top-nav-inner');
    if(nav && !document.getElementById('langToggle')){
      const btn=document.createElement('button');
      btn.id='langToggle'; btn.className='lang-toggle';
      btn.textContent=lang==='zh'?'EN':'中文';
      btn.onclick=toggle; nav.appendChild(btn);
    }
    apply(lang);
  });

  // Progress bar
  document.addEventListener('DOMContentLoaded',()=>{
    const bar=document.getElementById('progressBar');
    if(bar){
      window.addEventListener('scroll',()=>{
        const h=document.documentElement;
        const sc=h.scrollTop, mx=h.scrollHeight-h.clientHeight;
        bar.style.width=(mx>0?(sc/mx*100):0)+'%';
      },{passive:true});
    }
  });

  // Code tabs delegation
  document.addEventListener('click',e=>{
    const btn=e.target.closest('.code-tab-btn');
    if(!btn) return;
    const wrap=btn.closest('.code-tabs');
    wrap.querySelectorAll('.code-tab-btn').forEach(b=>b.classList.toggle('active',b===btn));
    const k=btn.dataset.tab;
    wrap.querySelectorAll('.code-tab-content').forEach(c=>c.classList.toggle('active',c.dataset.tab===k));
  });

  // Accordion
  document.addEventListener('click',e=>{
    const btn=e.target.closest('.accordion-btn');
    if(!btn) return;
    btn.classList.toggle('open');
    const body=btn.nextElementSibling;
    if(body) body.classList.toggle('open');
  });

  // Inline quiz
  document.addEventListener('click',e=>{
    const opt=e.target.closest('.quiz-opt');
    if(!opt) return;
    const q=opt.closest('.quiz-q');
    if(!q || q.dataset.locked==='1') return;
    q.dataset.locked='1';
    const correct=opt.dataset.correct==='1';
    opt.classList.add(correct?'correct':'wrong');
    if(!correct){
      const c=q.querySelector('.quiz-opt[data-correct="1"]');
      if(c) c.classList.add('correct');
    }
    const fb=q.querySelector('.quiz-feedback');
    if(fb){ fb.classList.add('show',correct?'correct-fb':'wrong-fb'); }
  });

  window.I18n={apply,toggle,get};
})();
