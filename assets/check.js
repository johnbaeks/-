(()=> {
  const main=document.querySelector('main');
  const src=document.currentScript?.src;
  if(!main||!src) return;
  const notice=document.createElement('aside');
  notice.className='callout';
  notice.setAttribute('aria-label','이전 일정 안내');
  const line=document.createElement('p');
  line.append('이 페이지는 사막을 포함했던 이전 초안이에요. ');
  const link=document.createElement('a');
  link.href=new URL('../',src).href;
  link.textContent='빅토리아 폭포가 포함된 최신 일정 보기';
  line.append(link);
  notice.append(line);
  main.prepend(notice);
})();
(()=> {
  const prefix='africa-guide-2027-15d:';
  let safe={ get(k){try{return localStorage.getItem(prefix+k)}catch{return null}},set(k,v){try{localStorage.setItem(prefix+k,v)}catch{}} };
  const counts=()=>document.querySelectorAll('.checks').forEach(g=>{
    let all=[...g.querySelectorAll('input')], n=all.filter(c=>c.checked).length;
    g.previousElementSibling.textContent='완료 '+n+' / '+all.length;
  });
  document.querySelectorAll('input[data-key]').forEach(c=>{
    c.checked=safe.get(c.dataset.key)==='1';
    c.addEventListener('change',()=>{safe.set(c.dataset.key,c.checked?'1':'0');counts()});
  });
  counts();
  const articles=[...document.querySelectorAll('article.section')];
  const render=(scroll=false)=>{
    if(!articles.length)return;
    let key=location.hash.slice(1)||'index';
    if(!articles.some(i=>i.id===key))key='index';
    articles.forEach(a=>a.hidden=a.id!==key);
    const current=articles.find(a=>a.id===key);
    if(current)document.title=current.querySelector('h1').textContent+' | 아프리카 여행 매뉴얼';
    let group=key.startsWith('tr-')?'transport':key.startsWith('day-')?'calendar':key;
    document.querySelectorAll('nav a:not(.brand)').forEach(a=>{
      if(a.getAttribute('href')==='#'+group)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
    });
    if(scroll){window.scrollTo(0,0);const h=current?.querySelector('h1');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}
  };
  window.addEventListener('hashchange',()=>render(true));render();
  document.querySelectorAll('[data-skip]').forEach(a=>a.addEventListener('click',e=>{
    e.preventDefault();let m=document.querySelector('main');m.tabIndex=-1;m.focus();m.scrollIntoView();
  }));
  document.querySelectorAll('.copy').forEach(b=>b.addEventListener('click',async()=>{
    const el=b.parentElement.querySelector('.en'),status=b.parentElement.querySelector('.copied');
    try{await navigator.clipboard.writeText(el.textContent); status.textContent='복사됨';}
    catch{const r=document.createRange();r.selectNodeContents(el);const s=getSelection();s.removeAllRanges();s.addRange(r);status.textContent='문장을 선택했어요. 기기에서 복사하세요.';}
  }));
})();
