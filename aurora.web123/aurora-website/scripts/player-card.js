class MajPlayerCard extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    const root = this.attachShadow({mode:'open'});
    root.innerHTML = `
      <style>
        :host{display:block;margin:24px 0;color:#fff;font-family:inherit}
        [hidden]{display:none!important} *{box-sizing:border-box}
        h2,p{margin:0} h2{font-size:22px} p,small{color:#c6b8c2}
        .pad{max-width:580px;border:1px solid #403039;border-radius:18px;padding:20px;background:#171217}
        .pad p{margin:6px 0 14px;font-size:14px}
        canvas{display:block;width:100%;aspect-ratio:3.6;background:linear-gradient(to bottom,transparent 72%,#543447 72%,#543447 73%,transparent 73%),#100d10;border:1px solid #47313d;border-radius:12px;touch-action:none;cursor:crosshair}
        .actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
        button{font:inherit;cursor:pointer;color:inherit} .actions button{border:1px solid #694056;border-radius:10px;padding:9px 14px;background:#30212a}
        .actions .save{background:#d90b59;border-color:#fa377d}.actions button:disabled{opacity:.45;cursor:default}
        button:focus-visible{outline:3px solid #ff8bb6;outline-offset:4px}
        .stage{--tone:#f04b8b;display:block;width:min(100%,330px);margin:12px auto 0;perspective:1100px}
        .stage[data-tier=bronze]{--tone:#d59564}.stage[data-tier=silver]{--tone:#c2cfdf}.stage[data-tier=gold]{--tone:#ffca63}
        .flip{display:block;width:100%;position:relative;aspect-ratio:3/3.65;border:0;padding:0;background:none;touch-action:pan-y;text-align:center;user-select:none;transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) scale(var(--scale,1));transition:transform .18s ease-out;transform-style:preserve-3d}
        .rotor{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .74s cubic-bezier(.2,.82,.23,1.08);transform:rotateY(var(--turn,0deg))}
        .face{position:absolute;inset:0;backface-visibility:hidden;border-radius:22px;border:1px solid var(--tone);box-shadow:0 8px 34px color-mix(in srgb,var(--tone) 20%,transparent);background:radial-gradient(ellipse at var(--light,50% 0%),color-mix(in srgb,var(--tone) 18%,transparent),transparent 65%),#171217;padding:24px;display:flex;flex-direction:column;align-items:center;justify-content:space-between}
        .reverse{transform:rotateY(180deg)}.brand{align-self:flex-start;width:72px}.avatar{width:86px;height:86px;border:1px solid var(--tone);border-radius:50%;display:grid;place-items:center;margin:auto auto 12px;background:#32212d;font-size:32px}
        .nickname{font-size:clamp(18px,4vw,27px);overflow-wrap:anywhere}.stats{display:flex;justify-content:space-around;gap:16px;width:100%;border-top:1px solid #ffffff22;padding-top:16px;margin-top:auto}
        .stats small,.stats strong{display:block}.stats strong{margin-top:4px}.signed{width:100%;max-height:105px;object-fit:contain}
        .hint{text-align:center;font-size:13px;margin:14px auto}
        @media(prefers-reduced-motion:reduce){.flip,.rotor{transition:none}.flip{transform:none}}
        .face{background-image:radial-gradient(ellipse at var(--light,50% 0%),color-mix(in srgb,var(--tone) 20%,transparent),transparent 65%),repeating-linear-gradient(135deg,transparent 0 12px,#ffffff07 12px 13px,transparent 13px 24px);background-color:#171217}
        .avatar{width:clamp(96px,30vw,128px);height:auto;aspect-ratio:1;font-size:44px}
        .nickname{font-size:clamp(24px,5vw,36px);line-height:1.1}
        .signature-center{position:absolute;inset:25% 7%;display:flex;flex-direction:column;align-items:center;justify-content:center}
        .signature-center small{position:absolute;bottom:76%}.signed{max-height:50%}
        .tools{justify-content:center}.actions button{background:#df0d59;border:1px solid #ff5b99;border-radius:12px;font-weight:700;transition:box-shadow .25s}
        .actions button:not(:disabled):is(:hover,:focus-visible){box-shadow:0 0 22px #ff286b65}
        .stage{margin-top:32px}.hint{margin:24px 0 18px}.tools{margin:0}.tools button{min-height:44px;padding:10px 22px;background:linear-gradient(115deg,#fa216d,#d80854)}
        .face,.sample{background-color:var(--surface,#171217);background-image:var(--pattern);background-size:var(--tile,auto);border-style:var(--card-border-style,solid);border-width:var(--weight,1px)}
        [data-design=rose]{--surface:#261020;--pattern:repeating-linear-gradient(135deg,transparent 0 14px,#ff74a817 14px 15px)}
        [data-design=chrome]{--surface:#202126;--pattern:linear-gradient(125deg,#131217 20%,#424049 46%,#19191e 70%);--card-border-style:double;--weight:4px}
        [data-design=grid]{--surface:#13141d;--pattern:linear-gradient(#a39ed61b 1px,transparent 1px),linear-gradient(90deg,#a39ed61b 1px,transparent 1px);--tile:19px 19px;--card-border-style:dashed}
        [data-design=pulse]{--surface:#290e24;--pattern:radial-gradient(ellipse at 24% 28%,#77244e,transparent 63%)}
        [data-design=orbit]{--surface:#20132a;--pattern:repeating-radial-gradient(ellipse at 80% 14%,transparent 0 16px,#cd99dc22 17px 18px)}
        [data-design=pulse] .face,[data-design=pulse] .sample{animation:rim-pulse 2.8s ease-in-out infinite alternate}
        [data-design=orbit] .face:after,[data-design=orbit] .sample:after{content:"";position:absolute;inset:2px;border:2px solid transparent;border-top-color:var(--tone,#ff6b9a);border-radius:inherit;pointer-events:none;animation:rim-chase 4s linear infinite}
        @keyframes rim-pulse{to{box-shadow:0 0 24px var(--tone,#f04b8b),inset 0 0 8px var(--tone,#f04b8b)}}
        @keyframes rim-chase{0%,100%{border-color:var(--tone) transparent transparent transparent}25%{border-color:transparent var(--tone) transparent transparent}50%{border-color:transparent transparent var(--tone) transparent}75%{border-color:transparent transparent transparent var(--tone)}}
        .styles{display:flex;justify-content:center;flex-wrap:wrap;gap:10px;margin:18px auto}.styles button{background:#211920;border:1px solid #54414d;border-radius:10px;padding:6px;color:white;font-size:12px}.styles button[aria-pressed=true]{border-color:var(--tone)}
        .sample{display:grid;place-items:center;position:relative;width:70px;height:74px;border-radius:7px;border-color:var(--tone);margin-bottom:6px;font-style:italic;font-weight:900}
        @media(prefers-reduced-motion:reduce){.face,.face:after,.sample,.sample:after{animation:none!important}}
        .stage{width:min(100%,345px);margin:48px auto 0}.hint{margin:30px 0 23px}
        .face{padding:clamp(24px,4vw,34px)}.avatar{width:clamp(100px,32vw,148px)}
        [data-design=copper]{--surface:#2b1c18;--metal:#cf936b;--pattern:repeating-linear-gradient(145deg,transparent 0 9px,#f6ba8620 10px,transparent 11px)}
        [data-design=argent]{--surface:#20232d;--metal:#c5d4ea;--pattern:linear-gradient(122deg,#16181f 12%,#505361 42%,#252631 56%,#161922 92%)}
        [data-design=crown]{--surface:#281b20;--metal:#ffda85;--pattern:repeating-linear-gradient(45deg,transparent 0 23px,#f6c36b16 24px,transparent 25px),repeating-linear-gradient(-45deg,transparent 0 23px,#f6c36b16 24px,transparent 25px)}
        :is([data-design=copper],[data-design=argent],[data-design=crown]) :is(.face,.sample){border:3px ridge var(--metal);box-shadow:inset 0 1px 5px #ffffff38,0 4px 0 color-mix(in srgb,var(--metal) 43%,#140d12),0 10px 32px color-mix(in srgb,var(--tone) 30%,transparent)}
        :is([data-design=argent],[data-design=crown]) :is(.face,.sample):after{content:"";position:absolute;inset:5px;border:1px solid var(--metal);border-radius:inherit;opacity:.55;pointer-events:none}
        [data-design=crown] :is(.face,.sample):after{inset:6px;border:3px double var(--metal);animation:gilded 3s ease-in-out infinite alternate}
        @keyframes gilded{to{opacity:1;box-shadow:inset 0 0 14px #ffd88955,0 0 9px #ffca6a66}}
        .styles button:disabled{opacity:.58;cursor:default}.styles button small{display:block;font-size:10px;margin:4px 0 0}
        @media(prefers-reduced-motion:reduce){[data-design=crown] :is(.face,.sample):after{animation:none}}
        .styles{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;align-items:stretch}
        .styles button{display:grid;grid-template-rows:72px 18px 16px;justify-items:center;align-items:center;gap:3px;padding:7px;width:100%;height:132px}
        .styles .sample{width:100%;height:100%;margin:0}.styles small{margin:0}
        @media(max-width:490px){.styles{grid-template-columns:repeat(2,minmax(0,1fr))}}
        .face{isolation:isolate;overflow:hidden;border-width:clamp(2px,var(--weight,2px),4px)}
        .face small{font-weight:700}.face strong,.nickname{font-weight:900}.stats{width:100%;justify-content:space-evenly}.stats>span{flex:1}
        .actions button:not(:disabled){transition:var(--action-transition)}
        .actions button:not(:disabled):is(:hover,:focus-visible){box-shadow:var(--button-glow);filter:var(--button-halo);transform:translateY(-3px)}
        :host{margin-top:0}.stage{margin-top:0}.pad{margin-inline:auto}
        @media(prefers-reduced-motion:no-preference){.styles:not([hidden]){animation:picker-in .3s cubic-bezier(.2,.78,.28,1) both}@keyframes picker-in{from{opacity:0;transform:translateY(-7px) scale(.985)}to{opacity:1;transform:none}}}
        .face,.sample{border-color:color-mix(in srgb,var(--metal,var(--tone)) 77%,white)}
        .face{outline:1px solid #100a10;outline-offset:0}
        .styles button[aria-pressed=true]{border-color:#ff93bb;background:#35212c;box-shadow:inset 0 0 0 1px #ff93bb66}
      </style>
      <section class="pad"><h2>Подпись игрока</h2><p>Распишись мышью или пальцем, чтобы получить карточку аккаунта.</p>
      <canvas width="1080" height="300" aria-label="Поле для подписи"></canvas>
      <div class="actions"><button class="save" disabled>Сохранить подпись</button><button class="clear" disabled>Очистить</button><button class="cancel-sign" hidden>Отмена</button></div><small role="status"></small></section>
      <section class="stage" hidden><button class="flip" type="button" aria-label="Показать оборот карточки" aria-pressed="false"><span class="rotor">
      <span class="face front"><img class="brand" src="assets/maj-logo.svg" alt="Maj DM"><span class="avatar"></span><strong class="nickname"></strong><span class="stats"><span><small>Статик</small><strong class="static"></strong></span><span><small>Часы на сервере</small><strong class="hours"></strong></span><span><small>K/D</small><strong class="kd"></strong></span></span></span>
      <span class="face reverse" aria-hidden="true"><img class="brand" src="assets/maj-logo.svg" alt=""><span class="signature-center"><small>Подпись игрока</small><img class="signed" alt="Сохранённая подпись"></span><span class="stats"><span><small>Регистрация</small><strong class="date"></strong></span><span><small>Премиум</small><strong class="tier"></strong></span></span></span>
      </span></button><p class="hint">Нажми или потяни в сторону, чтобы перевернуть</p><div class="actions tools"><button class="style-toggle" aria-expanded="false">Сменить стиль карточки</button><button class="edit-sign">Сменить подпись</button></div><div class="styles" role="group" aria-label="Дизайн карточки" hidden></div><small class="export-status" role="status"></small></section>`;
    const el = name => root.querySelector(name);
    const canvas = el('canvas'), ctx = canvas.getContext('2d');
    const save = el('.save'), clear = el('.clear'), flip = el('.flip');
    let editing=false, owner, pointer, back=false, startX, dragged=false;
    function erase() {
      ctx.clearRect(0,0,canvas.width,canvas.height);
      pointer=undefined;
      save.disabled=clear.disabled=true;
      el('[role=status]').textContent='';
    }
    el('.edit-sign').onclick=()=>{editing=true;erase();refresh();el('.cancel-sign').focus({preventScroll:true});};
    el('.cancel-sign').onclick=()=>{editing=false;erase();refresh();el('.edit-sign').focus({preventScroll:true});};
    function point(e) {
      const r=canvas.getBoundingClientRect();
      return [(e.clientX-r.left)*canvas.width/r.width,(e.clientY-r.top)*canvas.height/r.height];
    }
    canvas.onpointerdown=e=>{
      if(e.button!==0 || pointer!==undefined) return;
      pointer=e.pointerId; canvas.setPointerCapture(pointer);
      ctx.strokeStyle='#ffe2ee'; ctx.lineWidth=4.5; ctx.lineCap=ctx.lineJoin='round';
      ctx.beginPath(); ctx.moveTo(...point(e));
    };
    canvas.onpointermove=e=>{
      if(pointer!==e.pointerId) return;
      const p=point(e); ctx.lineTo(...p); ctx.stroke(); ctx.beginPath(); ctx.moveTo(...p);
      save.disabled=clear.disabled=false;
    };
    canvas.onlostpointercapture=()=>{pointer=undefined};
    clear.onclick=erase;
    save.onclick=async()=>{
      try { await MajLocalAccount.sign(owner,canvas.toDataURL()); editing=false;refresh(); this.dispatchEvent(new Event('player-card-signed',{bubbles:true,composed:true})); flip.focus({preventScroll:true}); }
      catch {el('[role=status]').textContent='Не удалось сохранить подпись на сервере.';}
    };
    function turn(value) {
      back=value; flip.style.setProperty('--turn',back?'180deg':'0deg');
      flip.setAttribute('aria-pressed',String(back));
      flip.setAttribute('aria-label',back?'Показать лицевую сторону':'Показать оборот карточки');
      el('.front').setAttribute('aria-hidden',String(back)); el('.reverse').setAttribute('aria-hidden',String(!back));
    }
    flip.onclick=e=>{if(!dragged || e.detail===0) turn(!back); dragged=false;};
    flip.onpointerdown=e=>{if(!e.isPrimary || e.button!==0)return; startX=e.clientX; dragged=false; flip.setPointerCapture(e.pointerId);};
    flip.onpointermove=e=>{
      const r=flip.getBoundingClientRect(), x=(e.clientX-r.left)/r.width, y=(e.clientY-r.top)/r.height;
      if(startX!==undefined && Math.abs(e.clientX-startX)>8){
        dragged=true; flip.style.setProperty('--turn',((back?180:0)+Math.max(-1,Math.min(1,(e.clientX-startX)/r.width))*180)+'deg');
      }else if(e.pointerType==='mouse'){
        flip.style.setProperty('--ry',((x-.5)*24)+'deg');flip.style.setProperty('--rx',((.5-y)*24)+'deg');
        flip.style.setProperty('--sweep',(100-x*100)+'%');flip.style.setProperty('--scale','1.03');flip.style.setProperty('--light',x*100+'% '+y*100+'%');
      }
    };
    flip.onpointerup=e=>{if(startX!==undefined && dragged) turn(Math.abs(e.clientX-startX)>30?!back:back);startX=undefined;};
    flip.onpointercancel=()=>{startX=undefined;turn(back);};
    flip.onpointerleave=()=>{for(const k of ['--rx','--ry','--scale','--light','--sweep']) flip.style.removeProperty(k);};
    function refresh() {
      const u=MajLocalAccount.current();
      if(owner!==u?.login){owner=u?.login;editing=false;erase();turn(false);}
      el('.pad').hidden=!u || (!!u.signature && !editing); el('.stage').hidden=!u?.signature || editing;el('.cancel-sign').hidden=!editing;
      if(!u?.signature) return;
      MajLocalAccount.renderAvatar(el('.avatar'),u);
      const activeDesign=MajLocalAccount.canUseDesign(u.cardStyle,u.premiumTier) ? u.cardStyle : 'rose';
      el('.rotor').dataset.design=activeDesign;
      for(const option of el('.styles').children) option.disabled=!MajLocalAccount.canUseDesign(option.dataset.design,u.premiumTier);
      for(const option of el('.styles').children) option.setAttribute('aria-pressed',String(option.dataset.design===activeDesign));
      el('.nickname').textContent=u.login;
      const staticNumber=String(u.staticId ?? '').trim().replace(/^#+/, '');
      el('.static').textContent=/^\d+$/.test(staticNumber) ? '#'+staticNumber : '—';
      el('.hours').textContent=u.hoursPlayed ?? '—';
      const hasStats = [u.kills,u.deaths].every(v=>Number.isInteger(v) && v>=0);
      el('.kd').textContent=hasStats ? (u.deaths ? (u.kills/u.deaths).toFixed(2) : u.kills ? '∞' : '0.00') : '—';
      el('.signed').src=u.signature;
      el('.date').textContent=new Date(u.created).toLocaleDateString('ru-RU');
      const tiers={bronze:'Бронзовый',silver:'Серебряный',gold:'Золотой'};
      el('.stage').dataset.tier=u.premiumTier; el('.tier').textContent=tiers[u.premiumTier] || 'Без премиума';
    }
    const designs={rose:'Роза',chrome:'Хром',grid:'Чертёж',pulse:'Пульс',orbit:'Орбита',copper:'Чеканка',argent:'Платина',crown:'Корона'};
    const picker=el('.styles'),toggle=el('.style-toggle');
    toggle.onclick=()=>{picker.hidden=!picker.hidden;toggle.setAttribute('aria-expanded',String(!picker.hidden));};
    for(const [id,label] of Object.entries(designs)){
      const option=document.createElement('button');option.type='button';option.dataset.design=id;
      option.innerHTML='<span class="sample" aria-hidden="true">DM</span>';option.append(label);
      const tierLabel={copper:'Бронзовый',argent:'Серебряный',crown:'Золотой'}[id];
      if(tierLabel){const note=document.createElement('small');note.textContent=tierLabel;option.append(note);}
      option.onclick=async()=>{try {await MajLocalAccount.setCardStyle(owner,id);refresh();} catch {el('.export-status').textContent='Не удалось сохранить оформление.';}};
      picker.append(option);
    }
    this.download=async()=>{
      const user=MajLocalAccount.current();
      if(!user?.signature) return;
      const design=el('.rotor').dataset.design;
      await document.fonts.ready;
      const surface=document.createElement('canvas');
      surface.width=1280; surface.height=760;
      const pen=surface.getContext('2d');
      const tone=getComputedStyle(el('.stage')).getPropertyValue('--tone').trim();
      const label=(text,x,y,size,color='#fff',bold=false)=>{
        pen.font=(bold?'bold ':'')+size+ 'px "Majestic Font"'; pen.fillStyle=color;
        pen.textAlign='center'; pen.fillText(text,x,y,536);
      };
      async function picture(src){
        const img=new Image(); img.src=src; await img.decode(); return img;
      }
      try {
        const [signature,logo]=await Promise.all([picture(user.signature),picture(majBrandImage)]);
        const avatar=user.avatar ? await picture(user.avatar) : null;
        for(const x of [20,650]){
          pen.save();pen.beginPath();pen.roundRect(x,20,610,720,36);
          pen.fillStyle=getComputedStyle(el('.front')).backgroundColor;pen.shadowColor=tone;pen.shadowBlur=16;pen.fill();pen.shadowBlur=0;
          pen.strokeStyle=getComputedStyle(el('.front')).borderTopColor;pen.lineWidth=5;pen.stroke();pen.clip();
          pen.strokeStyle='#ffffff0b';pen.lineWidth=1;
                    if(design==='orbit'){
            for(let r=30;r<940;r+=38){pen.beginPath();pen.arc(x+490,130,r,0,Math.PI*2);pen.stroke();}
          }else if(design==='grid'){
            for(let n=0;n<720;n+=34){pen.beginPath();pen.moveTo(x+n,20);pen.lineTo(x+n,740);pen.moveTo(x,20+n);pen.lineTo(x+610,20+n);pen.stroke();}
          }else if(design==='pulse'||design==='chrome'){
            const shine=pen.createLinearGradient(x,20,x+610,700);shine.addColorStop(0,'transparent');shine.addColorStop(.45,design==='chrome'?'#b9bfd63a':'#fd4c992d');shine.addColorStop(1,'transparent');pen.fillStyle=shine;pen.fillRect(x,20,610,720);
          }else for(let i=-720;i<610;i+=34){pen.beginPath();pen.moveTo(x+i,740);pen.lineTo(x+i+720,20);pen.stroke();}
          const metal={copper:'#cf936b',argent:'#c5d4ea',crown:'#ffda85'}[design];
          if(metal){
            const rim=pen.createLinearGradient(x,20,x+610,740);
            ['#35272b',metal,'#fff5df',metal,'#35272b'].forEach((c,i)=>rim.addColorStop(i/4,c));
            const rings=design==='crown'?3:design==='argent'?2:1;
            for(let n=0;n<rings;n++){const d=4+n*7;pen.beginPath();pen.roundRect(x+d,20+d,610-2*d,720-2*d,32-d/2);pen.strokeStyle=rim;pen.lineWidth=n?2:6;pen.stroke();}
          }
          pen.drawImage(logo,x+42,60,130,130*logo.height/logo.width);pen.restore();
        }
        pen.save();pen.beginPath();pen.arc(325,314,110,0,Math.PI*2);pen.clip();
        pen.fillStyle='#412338';pen.fillRect(215,204,220,220);
        if(avatar) pen.drawImage(avatar,215,204,220,220);
        else label(user.login[0].toUpperCase(),325,342,80);
        pen.restore();label(user.login,325,494,52,'#fff',true);
        [['Статик','.static'],['Часы','.hours'],['K/D','.kd']].forEach(([name,selector],i)=>{
          label(name,130+i*195,620,21,'#cebec8');label(el(selector).textContent,130+i*195,664,30);
        });
        label('Подпись игрока',955,275,23,'#cebec8');pen.drawImage(signature,700,309,510,142);
        label('Регистрация',805,620,21,'#cebec8');label(el('.date').textContent,805,664,28);
        label('Премиум',1100,620,21,'#cebec8');label(el('.tier').textContent,1100,664,28);
        const link=document.createElement('a');link.download='Maj-DM-'+user.login+'.png';
        link.href=surface.toDataURL('image/png');link.click();
      } catch { el('.export-status').textContent='Не удалось скачать карточку. Попробуй ещё раз.'; }
    };
    document.addEventListener('maj-auth-changed',refresh);
    document.addEventListener('maj-avatar-changed',refresh);
    refresh();
  }
}
customElements.define('maj-player-card',MajPlayerCard);
