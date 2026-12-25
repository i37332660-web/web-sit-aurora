// Use one website origin, matching the private API allowlist. Preserve links.
if(location.hostname==='www.majdm.ru')location.replace('https://majdm.ru'+location.pathname+location.search+location.hash);
window.MAJ_SITE_CONFIG=Object.freeze({accountsEnabled:true,paymentsEnabled:false});
window.MAJ_API_ORIGIN='https://api.majdm.ru';
window.MAJ_PLATEGA_DEMO=false;
