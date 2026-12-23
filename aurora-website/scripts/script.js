/* Maj DM — existing public-site navigation with unified server accounts. */
(function(){
  const pages = [...document.querySelectorAll('[data-page]')];
  const navLinks = [...document.querySelectorAll('[data-nav]')];
  const mosaic = document.getElementById('mosaic');
  const play = document.getElementById('startCta');
  const accountNav = document.getElementById('accountNav');
  const loginPane = document.getElementById('authLoginPane');
  const registerPane = document.getElementById('authRegisterPane');
  const loginTab = document.getElementById('authTabLogin');
  const registerTab = document.getElementById('authTabRegister');
  const feedback = document.getElementById('accountFeedback');
  // Integration point for the site's future account API. No credentials are stored locally.
  function setHero(value){if(!mosaic)return; mosaic.classList.toggle('is-active',value)}
  if(play){
    play.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')setHero(true)});
    play.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch')setHero(false)});
    play.addEventListener('focus',()=>setHero(true));
    play.addEventListener('blur',()=>setHero(false));
    play.addEventListener('click',()=>setHero(false));
  }
  document.getElementById('scrollDown')?.addEventListener('click',()=>document.getElementById('social-title')?.scrollIntoView({behavior:'smooth',block:'start'}));
  document.getElementById('dmDownloadHelp')?.addEventListener('click',()=>{ const faq=document.getElementById('download-faq'); const first=faq?.querySelector('details'); if(first) first.open=true; faq?.scrollIntoView({behavior:'smooth',block:'start'}); });
  const eyes = document.querySelectorAll('.password-eye');
  function setPasswordVisible(button, visible) {
    document.getElementById(button.getAttribute('aria-controls')).type = visible ? 'text' : 'password';
    button.setAttribute('aria-pressed', String(visible));
  }
  for (const eye of eyes) {
    eye.addEventListener('click', () => setPasswordVisible(eye, eye.getAttribute('aria-pressed') !== 'true'));
  }
  const formArea = document.getElementById('authPublic');
  let resizing;
  function selectTab(which){
    const isLogin=which==='login';
    const animate = dialog.open && loginPane.hidden === isLogin &&
      matchMedia('(prefers-reduced-motion:no-preference)').matches;
    const startHeight = formArea.offsetHeight;
    resizing?.cancel();
    eyes.forEach(eye => setPasswordVisible(eye, false));
    loginPane.hidden=!isLogin;
    registerPane.hidden=isLogin;
    loginTab.setAttribute('aria-selected',String(isLogin));
    registerTab.setAttribute('aria-selected',String(!isLogin));
    feedback.textContent='';
    if (animate) {
      resizing = formArea.animate([{height:startHeight+'px'},{height:formArea.offsetHeight+'px'}],
        {duration:360,easing:'cubic-bezier(.22,.76,.24,1)'});
      (isLogin ? loginPane : registerPane).animate([
        {opacity:.2,transform:'translateX('+(isLogin ? -10 : 10)+'px)'},
        {opacity:1,transform:'translateX(0)'}
      ],{duration:300,easing:'cubic-bezier(.22,.76,.24,1)'});
    }
  }
  loginTab.addEventListener('click',()=>selectTab('login'));
  registerTab.addEventListener('click',()=>selectTab('register'));
  loginPane.addEventListener('submit',async e=>{
    e.preventDefault();
    if (loginPane.reportValidity()) await submitAccount(loginPane, false);
  });
  registerPane.addEventListener('submit',async e=>{
    e.preventDefault();
    const password = document.getElementById('registerPassword');
    const confirmation = document.getElementById('registerPasswordAgain');
    confirmation.setCustomValidity(confirmation.value === password.value ? '' : 'Пароли должны совпадать.');
    if (!registerPane.reportValidity()) return;
    await submitAccount(registerPane, true);
  });
  const dialog = document.getElementById('accountDialog');
  if(!MajLocalAccount.isEnabled()){
    for(const pane of [loginPane,registerPane])for(const control of pane.querySelectorAll('input,button'))control.disabled=true;
    const note=document.createElement('p');note.className='account-availability';note.setAttribute('role','status');note.textContent='Вход и регистрация станут доступны после запуска сервера.';document.querySelector('.account-tabs').after(note);
  }
  if(window.MAJ_PLATEGA_DEMO){
    const title=document.getElementById('accountDialogTitle');
    const intro=dialog.querySelector('.account-profile-text p');
    const subtitle=document.querySelector('.local-account-note');
    title.textContent='Тестовый доступ Platega';
    intro.textContent='Просмотр личного кабинета и покупки без реальной оплаты.';
    subtitle.textContent='Демонстрационный аккаунт. Игровая авторизация не подключена.';
    registerTab.disabled=true;
    registerTab.hidden=true;
    registerTab.setAttribute('aria-hidden','true');
    document.getElementById('accountLogin').placeholder='Тестовый логин';
    const banner=document.createElement('p');
    banner.className='maj-demo-banner';
    banner.textContent='Режим проверки Platega · платежи отключены';
    const accountPage=document.getElementById('account');
    accountPage.querySelector('.profile-hero').after(banner);
  }
  // Возврат в магазин после входа, начатого из формы пополнения.
  let returnAfterLogin = null;
  function postLoginDestination(){
    const destination = returnAfterLogin === 'store' ? 'store' : 'account';
    returnAfterLogin = null;
    return destination;
  }
  async function submitAccount(form, register) {
    if(!MajLocalAccount.isEnabled())return;
    const submit = form.querySelector('[type=submit]');
    if (submit.disabled) return;
    submit.disabled = true;
    try {
      const login = form.querySelector('input').value.trim();
      await MajLocalAccount.authenticate(login, form.querySelector('.password-field input').value, register,document.getElementById('registerEmail').value.trim(),register?document.getElementById('registerPromo').value.trim():'');
      form.reset();
      await closeAccount();
      location.hash = postLoginDestination();
    } catch (error) {
      if(error.kind==='email'){
        form.reset();await closeAccount();MajEmailVerification.open(error.challenge,()=>{openAccount();selectTab('login');feedback.textContent='Почта подтверждена. Теперь войди в аккаунт.';});return;
      }
      if(error.kind==='factor'){
        form.reset();await closeAccount();MajLoginFactor.open(error.challenge,()=>{location.hash=postLoginDestination();},()=>openAccount());return;
      }
      feedback.textContent = error.message;
    } finally {
      submit.disabled = false;
    }
  }
  function updateAccountNav() {
    const user = MajLocalAccount.current();
    accountNav.classList.toggle('has-avatar', !!user);
    accountNav.setAttribute('aria-label', user ? 'Личный кабинет · ' + user.login : 'Войти');
    if (user) MajLocalAccount.renderAvatar(accountNav, user);
    else accountNav.textContent = 'Войти';
  }
  document.addEventListener('maj-auth-changed', updateAccountNav);
  document.addEventListener('maj-avatar-changed', updateAccountNav);
  updateAccountNav();
  document.addEventListener('maj-account-notice',e=>{openAccount();feedback.textContent=e.detail;});
  let closing;
  let appearance;
  function animateAccount(outgoing) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (outgoing && appearance?.playState === 'running') {
      appearance.reverse();
      return appearance;
    }
    appearance = dialog.animate([
      {opacity: 0, transform: 'translateY(12px) scale(.97)'},
      {opacity: 1, transform: 'none'}
    ], {
      duration: 460,
      direction: outgoing ? 'reverse' : 'normal',
      easing: 'cubic-bezier(.22,.75,.25,1)',
      fill: 'both'
    });
    return appearance;
  }
  function closeAccount() {
    if (!dialog.open) return;
    if (closing) return closing;
    dialog.classList.add('closing');
    const exit = animateAccount(true);
    closing = Promise.resolve(exit?.finished).catch(() => {}).then(() => {
      dialog.close();
      appearance?.cancel();
      dialog.classList.remove('closing');
      closing = undefined;
    });
    return closing;
  }
  dialog.addEventListener('cancel', event => { event.preventDefault(); closeAccount(); });
  function openAccount() {
    if (MajLocalAccount.current()) { location.hash = 'account'; return; }
    if (dialog.open) return;
    selectTab('login');
    dialog.showModal();
    loginTab.focus({preventScroll:true});
    animateAccount(false);
  }
  accountNav.addEventListener('click', () => {returnAfterLogin=null;openAccount();});
  document.addEventListener('maj-open-account', e=> {returnAfterLogin=e.detail?.returnTo==='store'?'store':null;openAccount();});
  document.addEventListener('click', event => {
    const link = event.composedPath().find(node => node.matches?.('a[href="#account"]'));
    if (link) {
      event.preventDefault();
      returnAfterLogin = link.id === 'loginGate' ? 'store' : null;
      openAccount();
    }
  });
  dialog.querySelector('.account-close').addEventListener('click', () => closeAccount());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) closeAccount();
  });
  dialog.addEventListener('close', () => {
    eyes.forEach(eye => setPasswordVisible(eye, false));
    dialog.querySelectorAll('.password-field input').forEach(input => input.value = '');
  });
  function navigate(){
    const hash=decodeURIComponent(location.hash.slice(1))||'home';
    const [key,section]=hash.split('/');
    if (key === 'account' && !MajLocalAccount.current()) {
      const current = pages.find(el => !el.hidden)?.dataset.page || 'home';
      history.replaceState(null, '', '#' + current);
      openAccount();
      return;
    }
    if (dialog.open) closeAccount();
    const page=['home','rules','store','download','buyers','account'].includes(key)?key:'home';
    pages.forEach(el=>el.hidden=el.dataset.page!==page);
    navLinks.forEach(el=>{if(el.dataset.nav===page)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')});
    document.title=({home:'Главная',rules:'Правила',store:'Магазин',download:'Скачать',buyers:'Покупателям',account:'Личный кабинет'})[page]+' — Maj DM';
    setHero(false);
    if(page==='rules') window.MajRules?.navigate();
    else if(section&&page==='buyers') requestAnimationFrame(()=>document.getElementById(section)?.scrollIntoView({behavior:'smooth',block:'start'}));
    else window.scrollTo({top:0,behavior:'instant'});
  }
  window.addEventListener('hashchange',navigate);
  if(location.hash.slice(1).split('/')[0]==='rules')navigate();
  MajLocalAccount.ready().then(navigate);
})();

document.addEventListener('click',event=>{
  const avatar=event.target.closest('.has-avatar');
  if(!avatar || matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const box=avatar.getBoundingClientRect();
  for(let i=0;i<10;i++){
    const spark=document.createElement('i');
    spark.setAttribute('aria-hidden','true');
    spark.style.cssText='position:fixed;pointer-events:none;z-index:99999;width:9px;height:3px;border-radius:3px;background:#ff86ba;left:'+(box.left+box.width/2-4)+'px;top:'+(box.top+box.height/2-1)+'px';
    document.body.append(spark);
    const angle='rotate('+i*36+'deg) ';
    spark.animate([{transform:angle+'translateX(18px)'},{transform:angle+'translateX(42px) scaleX(.15)',opacity:0}],{duration:430,easing:'ease-out'}).finished.then(()=>spark.remove());
  }
},true);
