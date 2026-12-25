import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown, ArrowUpRight, Menu, X, Shield, BriefcaseBusiness, Flame, Download,
  Gamepad2, Users, Trophy, Newspaper, MessageCircle, ChevronRight, Sparkles,
  Radio, Globe2, Headphones, Zap, Crown, Building2, BookOpen, Search,
  ShoppingBag, UserRound, CircleHelp, FileText, MonitorDown, Check, LockKeyhole
} from 'lucide-react';
import './styles.css';

const nav = [
  ['home','Главная'],['start','Начать играть'],['rules','Правила'],['store','Магазин'],
  ['season','Пропуск'],['events','События'],['team','Команда'],['community','Сообщество']
];
const pages = {
  start:{tag:'AURORA RP / START',title:<>НАЧНИ СВОЮ<br/><em>ИСТОРИЮ</em></>,desc:'Всего несколько шагов отделяют тебя от нового мира.'},
  season:{tag:'AURORA RP / SEASON',title:<>СЕЗОННЫЙ<br/><em>ПРОПУСК</em></>,desc:'Выполняй задания, повышай уровень и открывай награды сезона.'},
  events:{tag:'AURORA RP / EVENTS',title:<>СОБЫТИЯ<br/><em>И РОЗЫГРЫШИ</em></>,desc:'Следи за событиями города и не пропускай специальные активности.'},
  team:{tag:'AURORA RP / CAREER',title:<>СТАНЬ ЧАСТЬЮ<br/><em>КОМАНДЫ</em></>,desc:'Помогай развивать проект и создавать историю Aurora вместе с нами.'},
  community:{tag:'AURORA RP / COMMUNITY',title:<>ТВОЙ ГОРОД.<br/><em>ТВОЁ СООБЩЕСТВО.</em></>,desc:'Общайся с игроками, читай новости и находи ответы на вопросы.'},
  store:{tag:'AURORA RP / STORE',title:<>МАГАЗИН<br/><em>AURORA</em></>,desc:'Дополнительные возможности и предметы для твоей истории.'},
  download:{tag:'AURORA RP / DOWNLOAD',title:<>ИГРА НАЧИНАЕТСЯ<br/><em>ЗДЕСЬ</em></>,desc:'Подготовь игру и установи клиент для подключения к Aurora RP.'},
  buyers:{tag:'AURORA RP / SUPPORT',title:<>ИНФОРМАЦИЯ<br/><em>ПОКУПАТЕЛЯМ</em></>,desc:'Важная информация о покупках, начислениях и обращениях в поддержку.'}
};
const roles=[
  {icon:Shield,num:'01 / ЗАКОН',title:<>СЛУЖИТЬ<br/>И ЗАЩИЩАТЬ</>,desc:'Порядок начинается с тебя.',cls:'police'},
  {icon:BriefcaseBusiness,num:'02 / БИЗНЕС',title:<>ПОСТРОИТЬ<br/>ИМПЕРИЮ</>,desc:'От первой сделки до вершины.',cls:'business'},
  {icon:Flame,num:'03 / УЛИЦЫ',title:<>ЖИТЬ<br/>БЕЗ ГРАНИЦ</>,desc:'У каждого пути своя цена.',cls:'crime'}
];
const ruleGroups=[
  {id:'general',name:'Общие положения',icon:BookOpen,items:[
    ['1.1','Уважение к игрокам','Запрещены оскорбления, травля, угрозы и намеренное создание конфликтов вне ролевого процесса.'],
    ['1.2','Игровой никнейм','Имя персонажа должно соответствовать выбранному ролевому миру и не содержать провокационных выражений.'],
    ['1.3','Решения администрации','Требования администрации, связанные с поддержанием порядка, необходимо выполнять. Спорные ситуации решаются через установленный порядок обжалования.'],
    ['1.4','Обход ограничений','Запрещено использовать альтернативные аккаунты или иные способы для обхода наказаний и ограничений.']
  ]},
  {id:'roleplay',name:'Ролевой процесс',icon:Users,items:[
    ['2.1','NonRP','Запрещены действия, которые явно противоречат логике персонажа и возможностям игрового мира.'],
    ['2.2','Meta Gaming','Нельзя использовать информацию, полученную вне игры, для получения преимущества внутри ролевой ситуации.'],
    ['2.3','Power Gaming','Запрещено навязывать другим участникам действия или результат ситуации без возможности ответной реакции.'],
    ['2.4','FearRP','Персонаж должен ценить свою жизнь и учитывать реальную угрозу в опасных ситуациях.'],
    ['2.5','Выход из ситуации','Нельзя намеренно покидать игру, чтобы избежать последствий активной ролевой сцены.']
  ]},
  {id:'crime',name:'Криминал',icon:Flame,items:[
    ['3.1','Проведение преступлений','Криминальные действия должны развиваться последовательно и оставлять другим участникам возможность взаимодействия.'],
    ['3.2','Зоны безопасности','Запрещено использовать безопасные зоны для ухода от последствий конфликта или провокации других игроков.'],
    ['3.3','Грабежи и похищения','Такие ситуации должны иметь понятную ролевую причину и проводиться без злоупотребления механиками.']
  ]},
  {id:'factions',name:'Государственные фракции',icon:Shield,items:[
    ['4.1','Служебные полномочия','Сотрудники государственных организаций обязаны действовать в рамках должности, устава и ролевых процедур.'],
    ['4.2','Служебный транспорт','Использование ведомственного транспорта допускается только в служебных целях.'],
    ['4.3','Субординация','Внутри государственных структур необходимо соблюдать установленную иерархию и порядок взаимодействия.']
  ]},
  {id:'accounts',name:'Аккаунт и имущество',icon:LockKeyhole,items:[
    ['5.1','Передача аккаунта','Запрещено передавать доступ к аккаунту третьим лицам, если это создаёт угрозу безопасности или нарушает правила проекта.'],
    ['5.2','Честная игра','Запрещено использовать стороннее ПО, уязвимости и ошибки игры для получения нечестного преимущества.'],
    ['5.3','Обман при сделках','Запрещены мошенничество, намеренное введение игроков в заблуждение и злоупотребление игровыми системами.']
  ]},
  {id:'communication',name:'Общение и контент',icon:MessageCircle,items:[
    ['6.1','Игровые чаты','Запрещён спам, реклама без разрешения, распространение вредоносных ссылок и намеренный флуд.'],
    ['6.2','Голосовое общение','Нельзя мешать игровому процессу посторонними звуками, звуковым спамом и намеренными помехами.'],
    ['6.3','Конфиденциальность','Запрещено публиковать личные данные других пользователей без их согласия.']
  ]}
];
const products=[
  {name:'Aurora Coins',desc:'Внутриигровая валюта для будущего магазина.',price:'Скоро',icon:Zap,tag:'ВАЛЮТА'},
  {name:'Премиум статус',desc:'Дополнительные возможности аккаунта.',price:'Скоро',icon:Crown,tag:'СТАТУС'},
  {name:'Особый транспорт',desc:'Уникальные модели и варианты оформления.',price:'Скоро',icon:Gamepad2,tag:'ТРАНСПОРТ'}
];

function App(){
 const [page,setPage]=useState('home'),[menu,setMenu]=useState(false),[ruleGroup,setRuleGroup]=useState('general'),[query,setQuery]=useState(''),[expanded,setExpanded]=useState('1.1'),[faq,setFaq]=useState(0);
 const go=id=>{setPage(id);setMenu(false);window.scrollTo({top:0,behavior:'smooth'});};
 const selected=ruleGroups.find(g=>g.id===ruleGroup)||ruleGroups[0];
 const filtered=useMemo(()=>selected.items.filter(x=>(x.join(' ')+' '+selected.name).toLowerCase().includes(query.toLowerCase())),[selected,query]);
 const pageInfo=pages[page];
 return <div className="app-shell"><div className="grain"/>
  <header className="topbar">
   <button className="brand" onClick={()=>go('home')} aria-label="Aurora RP — главная"><span className="brand-mark">A</span><span>AURORA<small>ROLE PLAY</small></span></button>
   <button className="mobile-menu" onClick={()=>setMenu(!menu)} aria-label="Меню">{menu?<X/>:<Menu/>}</button>
   <nav className={menu?'nav nav-open':'nav'}>{nav.map(([id,label])=><button key={id} className={page===id?'nav-link active':'nav-link'} onClick={()=>go(id)}>{label}</button>)}</nav>
   <button className="account-btn" onClick={()=>go('account')}>Личный кабинет <ArrowUpRight size={15}/></button>
  </header>
  <main><AnimatePresence mode="wait">
   {page==='home'?<motion.div key="home" className="page" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.3}}>
    <section className="hero"><div className="hero-grid"/><div className="hero-orb"/><div className="city-art" aria-hidden="true"><div className="city-sun"/><div className="city-building b1"/><div className="city-building b2"/><div className="city-building b3"/><div className="city-road"/><div className="city-word">AURORA <b>RP</b><small>LIVE YOUR STORY</small></div></div>
     <div className="hero-content"><div className="eyebrow"><i/> ТВОЯ НОВАЯ РЕАЛЬНОСТЬ</div><h1>ТВОЯ ИСТОРИЯ.<br/><em>ТВОИ ПРАВИЛА.</em></h1><p className="hero-lead">Открой для себя мир Aurora RP. Создай персонажа, найди своё место в городе и напиши историю, которую будут помнить.</p><div className="actions"><button className="btn primary" onClick={()=>go('start')}>НАЧАТЬ ИГРАТЬ <ArrowUpRight/></button><button className="btn secondary" onClick={()=>document.getElementById('world').scrollIntoView({behavior:'smooth'})}>ИССЛЕДОВАТЬ МИР <ArrowDown/></button></div><div className="hero-foot"><span className="live-dot"/> ГОРОД ЖДЁТ ТЕБЯ <small>LOS SANTOS · AURORA RP</small></div></div><div className="hero-counter">01 <span>/ 08</span></div>
    </section>
    <div className="ticker"><span>ЖИВИ СВОЕЙ ИСТОРИЕЙ</span><b>✳</b><span>СТАНЬ КЕМ ЗАХОЧЕШЬ</span><b>✳</b><span>ТВОЙ ГОРОД — ТВОИ ПРАВИЛА</span><b>✳</b><span>AURORA ROLE PLAY</span></div>
    <section className="section" id="world"><div className="section-heading"><div><div className="eyebrow">БЕСКОНЕЧНЫЕ ВОЗМОЖНОСТИ</div><h2>КЕМ ТЫ <em>СТАНЕШЬ?</em></h2></div><p>Здесь нет готового сценария. Только город, люди и решения, которые определяют твою историю.</p></div><div className="role-grid">{roles.map(r=><button className={'role-card '+r.cls} key={r.num} onClick={()=>go('community')}><span className="role-no">{r.num}</span><r.icon className="role-icon"/><div><h3>{r.title}</h3><p>{r.desc}</p></div><ArrowUpRight className="role-arrow"/></button>)}</div></section>
    <section className="stats"><div><strong>01</strong><span>ТВОЙ ПЕРСОНАЖ</span></div><div><strong>∞</strong><span>ВОЗМОЖНОСТЕЙ</span></div><div><strong>24/7</strong><span>ТВОЙ ГОРОД</span></div><div><strong>RP</strong><span>ТВОЯ ИСТОРИЯ</span></div></section>
    <section className="section split"><div><div className="eyebrow">ПЕРВЫЙ ШАГ</div><h2>ГОТОВ<br/>К <em>НОВОЙ ЖИЗНИ?</em></h2><p>Присоединяйся к Aurora RP. Установи необходимые файлы, выбери персонажа и отправляйся навстречу приключениям.</p><button className="btn primary" onClick={()=>go('start')}>КАК НАЧАТЬ ИГРАТЬ <ArrowUpRight/></button></div><div className="launcher-card"><div className="launcher-logo">A</div><span>ОФИЦИАЛЬНЫЙ КЛИЕНТ</span><h3>AURORA LAUNCHER</h3><p>Всё необходимое для подключения к серверу в одном месте.</p><div className="launcher-status"><Radio size={15}/> РАЗРАБОТКА КЛИЕНТА</div></div></section>
    <section className="section mini-links"><button onClick={()=>go('rules')}><BookOpen/><span><b>Правила проекта</b><small>Ознакомься с правилами города</small></span><ChevronRight/></button><button onClick={()=>go('store')}><ShoppingBag/><span><b>Магазин</b><small>Предметы и возможности</small></span><ChevronRight/></button><button onClick={()=>go('community')}><MessageCircle/><span><b>Сообщество</b><small>Новости и общение</small></span><ChevronRight/></button></section>
   </motion.div>:page==='rules'?<motion.section key="rules" className="inner-page rules-page" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0}}>
    <div className="inner-hero rules-hero"><div className="eyebrow">AURORA RP / KNOWLEDGE BASE</div><h1>ПРАВИЛА<br/><em>ПРОЕКТА</em></h1><p>Правила созданы для честной игры, комфортного общения и качественного ролевого процесса. Ознакомься с ними перед началом игры.</p><span className="soon-pill"><BookOpen size={14}/> РЕДАКЦИЯ 1.0 · 23.12.2026</span></div>
    <div className="rules-layout"><aside className="rules-sidebar"><div className="rules-side-title">РАЗДЕЛЫ ПРАВИЛ</div>{ruleGroups.map(g=><button key={g.id} className={ruleGroup===g.id?'rule-nav active':'rule-nav'} onClick={()=>{setRuleGroup(g.id);setExpanded(g.items[0][0]);}}><g.icon size={17}/><span>{g.name}</span><ChevronRight size={15}/></button>)}<div className="rules-help"><CircleHelp/><b>Остались вопросы?</b><p>Обратись в поддержку проекта, если нужна помощь с трактовкой правил.</p><button onClick={()=>go('community')}>Сообщество <ArrowUpRight size={13}/></button></div></aside>
     <div className="rules-content"><div className="rules-toolbar"><div><small>БАЗА ЗНАНИЙ / {selected.name.toUpperCase()}</small><h2>{selected.name}</h2></div><label className="rule-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Поиск по разделу..."/></label></div>
      <div className="rule-list">{filtered.map(([num,title,desc])=><article className={expanded===num?'rule-item expanded':'rule-item'} key={num}><button className="rule-question" onClick={()=>setExpanded(expanded===num?'':num)}><span className="rule-number">{num}</span><b>{title}</b><ChevronRight className="rule-chevron" size={18}/></button>{expanded===num&&<motion.div className="rule-answer" initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}}>{desc}<p className="rule-note">При рассмотрении ситуации администрация учитывает контекст, доказательства и историю взаимодействия участников.</p></motion.div>}</article>)}{filtered.length===0&&<div className="empty-rules"><Search/><b>Ничего не найдено</b><p>Попробуй изменить поисковый запрос.</p></div>}</div>
      <div className="rules-disclaimer"><Shield/><p><b>Важно:</b> это стартовая редакция правил Aurora RP. Администрация проекта может уточнять положения и публиковать обновления. Перед запуском сервера текст необходимо утвердить и дополнить точными санкциями.</p></div>
     </div></div>
   </motion.section>:page==='account'?<motion.section key="account" className="inner-page" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0}}><div className="inner-hero"><div className="eyebrow">AURORA RP / ACCOUNT</div><h1>ЛИЧНЫЙ<br/><em>КАБИНЕТ</em></h1><p>Войди в аккаунт, чтобы управлять профилем, персонажами и историей активности.</p><span className="soon-pill"><LockKeyhole size={14}/> АВТОРИЗАЦИЯ ГОТОВИТСЯ</span></div><div className="account-preview"><div className="account-panel"><UserRound/><h2>ТВОЙ ПРОФИЛЬ</h2><p>Здесь появятся данные аккаунта, персонажи, покупки и обращения в поддержку.</p><span>ФУНКЦИЯ БУДЕТ ПОДКЛЮЧЕНА ПОСЛЕ НАСТРОЙКИ СЕРВЕРНОГО API</span></div><div className="account-panel"><Shield/><h2>БЕЗОПАСНОСТЬ</h2><p>Защита аккаунта и управление сессиями будут доступны после запуска авторизации.</p></div></div></motion.section>:<motion.section key={page} className="inner-page" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0}}>
    <div className={'inner-hero '+page}><div className="eyebrow">{pageInfo.tag}</div><h1>{pageInfo.title}</h1><p>{pageInfo.desc}</p>{page==='start'&&<span className="soon-pill"><Download size={14}/> ЛАУНЧЕР ГОТОВИТСЯ К ВЫПУСКУ</span>}{page==='community'&&<button className="btn primary" onClick={()=>go('rules')}>ПРАВИЛА ПРОЕКТА <ArrowUpRight/></button>}{page==='download'&&<span className="soon-pill"><MonitorDown size={14}/> СКАЧИВАНИЕ ПОЯВИТСЯ ПОСЛЕ РЕЛИЗА</span>}</div>
    {page==='start'&&<div className="steps">{[['01','ПОДГОТОВЬ ИГРУ','Установи лицензионную версию Grand Theft Auto V, необходимую для подключения.'],['02','УСТАНОВИ ЛАУНЧЕР','Официальный лаунчер Aurora поможет подготовить клиент к игре.'],['03','СОЗДАЙ АККАУНТ','Зарегистрируйся, придумай имя персонажа и выбери свой первый путь.'],['04','ЗАХОДИ В ГОРОД','Подключайся к серверу и начинай создавать собственную историю.']].map(x=><article key={x[0]}><small>ШАГ {x[0]}</small><h3>{x[1]}</h3><p>{x[2]}</p></article>)}</div>}
    {page==='download'&&<div className="download-panel"><div className="download-icon"><MonitorDown/></div><div><small>WINDOWS CLIENT</small><h2>AURORA LAUNCHER</h2><p>Установщик будет опубликован здесь после завершения разработки и проверки клиента.</p><span className="launcher-status"><Radio size={15}/> СКОРО</span></div><button className="btn secondary" disabled>СКОРО ДОСТУПНО</button></div>}
    {page==='store'&&<><div className="store-notice"><ShoppingBag/><p>Магазин пока демонстрационный. Оплата и выдача товаров не подключены.</p></div><div className="product-grid">{products.map((p,i)=><article className="product-card" key={p.name}><div className="product-art"><span className="product-tag">{p.tag}</span><p.icon/></div><div className="product-info"><small>КАТЕГОРИЯ / {p.tag}</small><h3>{p.name}</h3><p>{p.desc}</p><div><b>{p.price}</b><button disabled>СКОРО</button></div></div></article>)}</div></>}
    {page==='buyers'&&<div className="faq-list">{[['Как получить покупку?','После подключения платёжной системы товары будут автоматически начисляться на аккаунт.'],['Что делать, если товар не пришёл?','Сохрани подтверждение оплаты и обратись в поддержку проекта.'],['Можно ли вернуть покупку?','Условия возврата будут опубликованы вместе с запуском официального магазина.']].map(([q,a],i)=><article key={q}><button onClick={()=>setFaq(faq===i?-1:i)}><b>{q}</b><ChevronRight/></button>{faq===i&&<p>{a}</p>}</article>)}</div>}
    {page==='season'&&<div className="feature-grid">{[[Trophy,'УНИКАЛЬНЫЙ ТРАНСПОРТ','Эксклюзивные модели и стили.'],[Crown,'ОБРАЗЫ И АКСЕССУАРЫ','Создай свой неповторимый стиль.'],[Zap,'ИГРОВЫЕ БОНУСЫ','Полезные награды за активность.']].map(([I,t,d],i)=><article key={t}><I/><small>НАГРАДА 0{i+1}</small><h3>{t}</h3><p>{d}</p></article>)}</div>}
    {page==='events'&&<div className="event-card"><Sparkles/><div><small>СЛЕДИ ЗА ОБНОВЛЕНИЯМИ</small><h2>СКОРО БУДЕТ <em>ИНТЕРЕСНО</em></h2><p>Анонсы мероприятий и условия участия появятся здесь.</p></div></div>}
    {page==='team'&&<div className="feature-grid">{[[Headphones,'ТЕХПОДДЕРЖКА','Помогай игрокам решать вопросы и проблемы.'],[Users,'МОДЕРАЦИЯ','Поддерживай порядок и комфортное общение.'],[Newspaper,'МЕДИА-КОМАНДА','Создавай контент о жизни проекта.']].map(([I,t,d])=><article key={t}><I/><small>ВОЗМОЖНОСТЬ</small><h3>{t}</h3><p>{d}</p></article>)}</div>}
    {page==='community'&&<div className="feature-grid">{[[BookOpen,'ПРАВИЛА ПРОЕКТА','Основные положения ролевого мира.'],[MessageCircle,'ПОДДЕРЖКА','Помощь и ответы на вопросы игроков.'],[Globe2,'ФРАКЦИИ','Государственные структуры и организации.']].map(([I,t,d],i)=><article key={t} onClick={()=>i===0?go('rules'):i===1?go('buyers'):null}><I/><small>РАЗДЕЛ 0{i+1}</small><h3>{t}</h3><p>{d}</p></article>)}</div>}
   </motion.section>}
  </AnimatePresence></main>
  <footer className="footer"><button className="brand" onClick={()=>go('home')}><span className="brand-mark">A</span><span>AURORA<small>ROLE PLAY</small></span></button><p>ТВОЯ ИСТОРИЯ НАЧИНАЕТСЯ ЗДЕСЬ.</p><div className="footer-links"><button onClick={()=>go('rules')}>Правила</button><button onClick={()=>go('store')}>Магазин</button><button onClick={()=>go('download')}>Скачать</button><button onClick={()=>go('buyers')}>Покупателям</button><button onClick={()=>go('community')}>Сообщество</button><button onClick={()=>go('account')}>Личный кабинет</button></div><small>© 2026 AURORA RP. ВСЕ ПРАВА ЗАЩИЩЕНЫ.</small></footer>
 </div>;
}
createRoot(document.getElementById('root')).render(<App/>);