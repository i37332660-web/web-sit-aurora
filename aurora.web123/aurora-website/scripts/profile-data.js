(()=>{'use strict';
 function render(){const u=MajLocalAccount.current();for(const widget of document.querySelectorAll('maj-dm-store[profile]')){const root=widget.shadowRoot;if(!root)continue;let block=root.querySelector('.real-profile-stats');if(!block){block=document.createElement('section');block.className='history-card real-profile-stats';block.style.cssText='display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px';root.querySelector('.member-card').after(block);}block.replaceChildren();block.hidden=!u;if(!u)continue;
  const n=v=>v===null||v===undefined?'—':Number(v).toLocaleString('ru-RU');
  const rows=[['Статический ID',u.staticId?'#'+u.staticId:'—'],['Игровой баланс',u.cash===null?'—':'$'+n(u.cash)],['MAJ Coins',n(u.coins)],['Убийства / смерти',n(u.kills)+' / '+n(u.deaths)],['Время в игре',u.hoursPlayed===null?'—':n(u.hoursPlayed)+' ч.'],['Персонаж',u.characterList?.map(c=>[c.name,c.surname].filter(Boolean).join(' ')).join(', ')||'Не создан']];
  for(const[label,value]of rows){const div=document.createElement('div'),caption=document.createElement('small'),strong=document.createElement('strong');caption.textContent=label;strong.textContent=value;strong.style.cssText='display:block;margin-top:6px;overflow-wrap:anywhere';div.append(caption,strong);block.append(div);}
 }}document.addEventListener('maj-auth-changed',render);render();
})();
