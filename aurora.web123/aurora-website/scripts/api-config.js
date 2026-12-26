// Local development uses the same-origin API served by admin-server/server.js.
// Production continues to use the dedicated Aurora API host.
const isLocalHost = location.hostname === "localhost" ||
  location.hostname === "127.0.0.1";
window.MAJ_SITE_CONFIG=Object.freeze({accountsEnabled:true,paymentsEnabled:false});
window.MAJ_API_ORIGIN = isLocalHost ? "" : "https://api.majdm.ru";
window.MAJ_PLATEGA_DEMO=false;
