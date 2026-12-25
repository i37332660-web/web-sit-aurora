/* Maj DM: owner-supplied rule documents, accessible tabs, search and stable links. */
(()=>{
  'use strict';
  const page=document.getElementById('rules'),data=window.MAJ_WEBSITE_RULES;
  if(!page||!Array.isArray(data?.categories))return;
  if(location.hash.slice(1).split('/')[0]==='rules'){
    const intro=document.getElementById('siteIntro');intro?.querySelector('video')?.pause();if(intro?.open)intro.close();intro?.remove();document.documentElement.classList.remove('intro-pending');
  }
  const categories=data.categories,byCategory=new Map(categories.map(c=>[c.id,c])),tabs=document.getElementById('rulesTabs'),contents=document.getElementById('rulesContents'),results=document.getElementById('rulesResults'),search=document.getElementById('rulesSearch'),status=document.getElementById('rulesSearchStatus');
  let selected=categories[0].id,query='',observer=null,activeSection=null,lastRoute=null;
  const node=(tag,className,text)=>{const el=document.createElement(tag);if(className)el.className=className;if(text!==undefined)el.textContent=text;return el;};
  const normalize=s=>String(s).toLocaleLowerCase('ru-RU').replace(/ё/g,'е');
  const current=()=>byCategory.get(selected),sectionById=()=>new Map(current().sections.map(s=>[s.id,s])),ruleById=()=>new Map(current().sections.flatMap(s=>s.rules.map(r=>[r.linkId||r.id,{section:s,rule:r}])));
  const ruleDOMId=id=>'rules-item-'+selected+'-'+id.replace(/\./g,'-'),sectionDOMId=id=>'rules-'+selected+'-'+id;
  const smooth=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
  function plural(n,one,few,many){const ten=n%10,hundred=n%100;return n+' '+(ten===1&&hundred!==11?one:ten>=2&&ten<=4&&(hundred<12||hundred>14)?few:many);}
  page.querySelector('[data-rules-total]').textContent=String(categories.reduce((n,c)=>n+c.ruleCount,0));
  function writeHash(target){const hash='#rules'+(selected===categories[0].id&&!target?'':'/'+selected)+(target?'/'+encodeURIComponent(target):'');if(location.hash!==hash)history.pushState(null,'',hash);}
  function markContents(id){activeSection=id;for(const link of contents.querySelectorAll('a')){if(link.dataset.section===id)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');}}
  function scrollTarget(target,behavior=smooth()){
    const id=ruleById().has(target)?ruleDOMId(target):sectionById().has(target)?sectionDOMId(target):null;
    requestAnimationFrame(()=>{const el=id?document.getElementById(id):null;if(el){el.scrollIntoView({block:'start',behavior});if(ruleById().has(target))el.focus({preventScroll:true});}else window.scrollTo({top:0,behavior});});
  }
  function select(category,target=null,updateURL=true){
    const changed=selected!==category;selected=byCategory.has(category)?category:categories[0].id;query='';search.value='';
    if(updateURL)writeHash(target);lastRoute=location.hash;
    if(changed)renderContents();render();markContents(ruleById().get(target)?.section.id||(sectionById().has(target)?target:current().sections[0]?.id));
    if(target)scrollTarget(target);else requestAnimationFrame(()=>document.querySelector('.rules-toolbar').scrollIntoView({block:'start',behavior:smooth()}));
  }
  function appendParagraphs(body,paragraphs){
    let list=null;
    for(const text of paragraphs){
      if(text.startsWith('- ')){if(!list){list=node('ul','rules-definitions');body.append(list);}list.append(node('li','',text.slice(2)));}
      else{
        list=null;const note=/^(Примечание|Пояснение|Пример|Например|Исключение|Дополнение):/.test(text);
        const heading=/^(Причинами|Правила подачи|Форма запроса|Пример забития)/.test(text);
        body.append(node(heading?'h3':'p',heading?'rules-inline-heading':note?'rules-note':'',text));
      }
    }
  }
  function makeRule(section,rule){
    const row=node('article','rules-rule'+(rule.penalty?' has-penalty':''));const key=rule.linkId||rule.id;row.id=ruleDOMId(key);row.dataset.ruleId=rule.id;row.tabIndex=-1;if(location.hash.split('/')[2]===encodeURIComponent(key))row.classList.add('is-linked');
    const link=node('a','rules-number',rule.id);link.href='#rules/'+selected+'/'+key;link.title='Ссылка на пункт '+rule.id;link.setAttribute('aria-label','Пункт '+rule.id+' — постоянная ссылка');link.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();select(selected,key);});row.append(link);
    const body=node('div','rules-rule-body');appendParagraphs(body,rule.paragraphs);row.append(body);
    if(rule.penalty){const penalty=node('div','rules-penalty'+(/PermBan|Перманент|навсегда/i.test(rule.penalty)?' is-serious':''));penalty.append(node('span','rules-penalty-label','Наказание'),node('p','',rule.penalty));row.append(penalty);}
    return row;
  }
  function renderContents(){
    contents.replaceChildren();document.getElementById('rulesChapterCount').textContent=plural(current().sections.length,'глава','главы','глав');
    for(const section of current().sections){
      const link=node('a','rules-contents-link');link.href='#rules/'+selected+'/'+section.id;link.dataset.section=section.id;link.append(node('span','',section.number?section.number+'.':''),node('span','',section.title));link.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();select(selected,section.id);});contents.append(link);
    }
  }
  function render(){
    observer?.disconnect();const category=current(),terms=normalize(query.trim()).split(/\s+/).filter(Boolean);let count=0,visible=0;
    const fragment=document.createDocumentFragment();
    const label=node('div','rules-document-heading');label.append(node('span','','Раздел'),node('h2','',category.title));fragment.append(label);
    if(category.intro.length&&!query.trim()){const intro=node('div','rules-context');appendParagraphs(intro,category.intro);fragment.append(intro);}
    for(const section of category.sections){
      const rows=section.rules.filter(r=>terms.every(t=>normalize(r.id+' '+r.raw).includes(t)));
      const introMatch=section.intro.length&&terms.every(t=>normalize(section.intro.join(' ')).includes(t));
      if(!rows.length&&!introMatch)continue;
      count+=rows.length;visible++;
      const article=node('section','rules-section');article.id=sectionDOMId(section.id);article.dataset.section=section.id;
      const heading=node('header','rules-section-header');if(section.number)heading.append(node('span','rules-section-number',section.number.padStart(2,'0')));heading.append(node('h2','',section.title));if(rows.length)heading.append(node('span','rules-section-count',plural(rows.length,'пункт','пункта','пунктов')));article.append(heading);
      if(section.intro.length){const intro=node('div','rules-section-intro');appendParagraphs(intro,section.intro);article.append(intro);}
      for(const rule of rows)article.append(makeRule(section,rule));fragment.append(article);
    }
    results.replaceChildren(fragment);
    if(!visible){const empty=node('div','rules-empty');empty.append(node('h2','','Ничего не найдено'),node('p','','Попробуй другой запрос или выбери другой раздел.'));const reset=node('button','rules-reset','Сбросить поиск');reset.type='button';reset.addEventListener('click',()=>{query='';search.value='';render();search.focus();});empty.append(reset);results.append(empty);}
    for(const button of tabs.children){const isCurrent=button.dataset.tab===selected;button.setAttribute('aria-selected',String(isCurrent));button.tabIndex=isCurrent?0:-1;if(isCurrent)results.setAttribute('aria-labelledby',button.id);}
    status.textContent=query.trim()?'Найдено: '+plural(count,'пункт','пункта','пунктов')+(count?'':' в разделе «'+category.title+'»'):'';
    if('IntersectionObserver' in window){observer=new IntersectionObserver(entries=>{const shown=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top);if(shown.length)markContents(shown[0].target.dataset.section);},{rootMargin:'-120px 0px -65% 0px',threshold:0});for(const section of results.querySelectorAll('.rules-section'))observer.observe(section);}
  }
  for(const category of categories){const button=node('button','rules-tab',category.label);button.type='button';button.id='rules-tab-'+category.id;button.dataset.tab=category.id;button.setAttribute('role','tab');button.setAttribute('aria-controls','rulesResults');button.addEventListener('click',()=>select(category.id));tabs.append(button);}
  tabs.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const buttons=[...tabs.children],at=buttons.indexOf(document.activeElement),next=e.key==='Home'?0:e.key==='End'?buttons.length-1:(at+(e.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;buttons[next].focus();select(buttons[next].dataset.tab);});
  search.addEventListener('input',()=>{query=search.value;render();});
  function navigate(){
    const parts=location.hash.slice(1).split('/');if(parts[0]!=='rules'||lastRoute===location.hash)return;lastRoute=location.hash;
    selected=byCategory.has(parts[1])?parts[1]:categories[0].id;let target=parts[2]||null;try{if(target)target=decodeURIComponent(target);}catch{target=null;}
    query='';search.value='';renderContents();render();markContents(ruleById().get(target)?.section.id||(sectionById().has(target)?target:current().sections[0]?.id));scrollTarget(target,'auto');
  }
  renderContents();render();markContents(current().sections[0]?.id);window.MajRules={navigate};
})();
