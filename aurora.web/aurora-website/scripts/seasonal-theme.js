/* Loads the administrator-selected public seasonal theme. */
(async function(){
  try{
    const response=await fetch("/api/public-config",{cache:"no-store"});
    if(!response.ok)return;
    const config=await response.json();
    const theme=["aurora","christmas","halloween"].includes(config.theme)?config.theme:"aurora";
    document.body.dataset.auroraTheme=theme;
    document.documentElement.dataset.auroraTheme=theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content",theme==="halloween"?"#100b19":theme==="christmas"?"#061522":"#071321");
  }catch(error){console.warn("Aurora seasonal theme could not be loaded",error);}
})();
