(function(){
  const root=document.documentElement;
  const language=document.querySelector('[data-language]');
  function setLang(lang){
    root.lang=lang==='en'?'en':'bn';
    const title=root.lang==='en'?document.body.dataset.titleEn:document.body.dataset.titleBn;
    if(title)document.title=title+' | AALO';
    if(language)language.setAttribute('aria-label',root.lang==='en'?'Switch to Bengali':'Switch to English');
    try{localStorage.setItem('aalo-language',root.lang)}catch(e){}
  }
  let saved='bn';try{saved=localStorage.getItem('aalo-language')||'bn'}catch(e){}
  setLang(saved);
  language?.addEventListener('click',()=>setLang(root.lang==='en'?'bn':'en'));
  const menu=document.querySelector('.menu'),nav=document.querySelector('nav');
  menu?.addEventListener('click',()=>{let open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
  nav?.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');menu?.setAttribute('aria-expanded','false')}});
  const filters=[...document.querySelectorAll('[data-filter]')], cards=[...document.querySelectorAll('[data-album]')];
  filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));cards.forEach(card=>{card.hidden=btn.dataset.filter!=='all'&&card.dataset.album!==btn.dataset.filter});}));
  const dialog=document.querySelector('#lightbox');
  cards.forEach(card=>card.addEventListener('click',()=>{if(!dialog)return;const img=card.querySelector('img');dialog.querySelector('img').src=img.src;dialog.querySelector('img').alt=img.alt;dialog.querySelector('.dialog-caption').textContent=card.querySelector('.'+root.lang)?.textContent||img.alt;dialog.showModal()}));
  dialog?.querySelector('button').addEventListener('click',()=>dialog.close());
  dialog?.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
})();
