// Compatibility facade for the existing UI. Accounts live on the game server.
const MajLocalAccount=(()=>{
 'use strict';let user=null,csrf='',loading;const base=window.MAJ_API_ORIGIN||'',enabled=window.MAJ_SITE_CONFIG?.accountsEnabled!==false;
 const emit=()=>{for(const name of ['maj-auth-changed','maj-security-changed','maj-avatar-changed'])document.dispatchEvent(new Event(name));};
 let sessionLoading=null;
 async function jsonRequest(route,options={},timeout=15000){
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),timeout);
  try{
   const r=await fetch(base+route,{...options,signal:controller.signal});
   let d;try{d=await r.json();}catch(_){throw Error('Сервер авторизации вернул некорректный ответ. Попробуй позже.');}
   if(!r.ok){if(d.code==='AUTH'){user=null;emit();}if(d.code==='CSRF')csrf='';const e=Error(d.message||'Не удалось выполнить действие.');e.code=d.code;if(d.code==='TOTP_REQUIRED')e.kind='otp';throw e;}
   return d;
  }catch(e){if(e.name==='AbortError'||e instanceof TypeError){const error=Error('Нет соединения с сервером авторизации. Попробуй позже.');error.code='NETWORK';throw error;}throw e;}finally{clearTimeout(timer);}
 }
 function bootstrap(){
  if(!enabled){user=null;return Promise.resolve(null);}
  if(sessionLoading)return sessionLoading;
  sessionLoading=(async()=>{const d=await jsonRequest('/api/session',{credentials:'include',cache:'no-store'});if(typeof d.csrf!=='string'||!/^[a-f0-9]{64}$/.test(d.csrf))throw Error('Обнови страницу и повтори вход.');csrf=d.csrf;user=d.user;emit();return user;})().finally(()=>sessionLoading=null);
  return sessionLoading;
 }
 async function request(action,data={}){
  if(!enabled)throw Error('Вход и регистрация станут доступны после запуска сервера.');
  if(!csrf)await bootstrap();
  return jsonRequest('/api/'+action,{method:'POST',headers:{'content-type':'application/json','x-maj-csrf':csrf},credentials:'include',body:JSON.stringify(data)},30000);
 }
 async function authenticate(login,password,register,email='',promo=''){const d=await request(register?'register':'login',{login,password,repeatPassword:password,email,...(register?{promo}:{})});if(register||d.pending){const e=Error('Подтверди адрес электронной почты.');e.kind='email';e.challenge=d.pending||d;throw e;}if(d.twoFactor){const e=Error('Подтверди вход кодом Authenticator.');e.kind='factor';e.challenge=d.twoFactor;throw e;}user=d.user;emit();return user;}
 async function completeFactor(challenge,code){const d=await request('login-factor',{challenge,code});user=d.user;emit();return user;}
 async function updateSecurity(login,password,field,value,otp){if(user?.login!==login)throw Error('Сессия изменилась.');if(field==='email')return request('email',{password,email:value,otp});if(field==='revoke'){const d=await request('revoke',{password,otp});user=null;emit();return d;}if(field==='password'){const d=await request('password',{current:password,password:value,repeatPassword:value,otp});return d;}if(field==='totp'){const d=await request(user.twoFactor?'totp-disable':'totp-enable',{password,otp});if(d.changed){user=null;emit();}else await bootstrap();return d;}throw Error('Неизвестное действие.');}
 async function profile(field,value){const d=await request('profile',{field,value});user=d.user;emit();return user;}
 function renderAvatar(el,u){el.replaceChildren();if(u?.avatar){const img=new Image();img.src=u.avatar;img.alt='';img.style.cssText='width:100%;height:100%;object-fit:cover;border-radius:inherit';el.append(img);}else el.textContent=u?.login?.slice(0,1).toUpperCase()||'';}
 const canUseDesign=(style,tier)=>({rose:0,chrome:0,grid:0,pulse:0,orbit:0,copper:1,argent:2,crown:3}[style]??99)<=({none:0,bronze:1,silver:2,gold:3}[tier]||0);
 loading=bootstrap().catch(()=>{document.dispatchEvent(new Event('maj-api-unavailable'));return null;}).finally(()=>loading=null);
 try{for(const k of Object.keys(localStorage))if(k.startsWith('maj.preview.account.'))localStorage.removeItem(k);sessionStorage.removeItem('maj.preview.session');}catch(_){}
 return {current:()=>user,isEnabled:()=>enabled,ready:()=>loading||Promise.resolve(user),request,refresh:bootstrap,authenticate,completeFactor,updateSecurity,renderAvatar,canUseDesign,
  logout:async()=>{await request('logout');user=null;emit();},setAvatar:(_login,v)=>profile('avatar',v),sign:(_login,v)=>profile('signature',v),setCardStyle:(_login,v)=>profile('cardStyle',v)};
})();
