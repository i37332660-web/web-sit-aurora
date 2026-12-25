/* Loads the administrator-selected public seasonal theme and its decorations. */
(function(){
  function decorate(theme){
    document.querySelector(".seasonal-decor")?.remove();
    if(theme==="aurora")return;
    const layer=document.createElement("div");
    layer.className="seasonal-decor seasonal-"+theme;
    layer.setAttribute("aria-hidden","true");
    const items=theme==="halloween"
      ? [["🎃","season-pumpkin p1"],["🎃","season-pumpkin p2"],["🎃","season-pumpkin p3"],["🦇","season-bat b1"],["🦇","season-bat b2"]]
      : [["🎄","season-tree t1"],["🎄","season-tree t2"],["🎁","season-gift g1"],["🎁","season-gift g2"],["✦","season-star s1"],["✦","season-star s2"]];
    for(const [symbol,className] of items){
      const item=document.createElement("span");
      item.className=className;
      item.textContent=symbol;
      layer.append(item);
    }
    document.body.append(layer);
  }
  async function apply(){
    try{
      const response=await fetch("/api/public-config",{cache:"no-store"});
      if(!response.ok)return;
      const config=await response.json();
      const theme=["aurora","christmas","halloween"].includes(config.theme)?config.theme:"aurora";
      document.body.dataset.auroraTheme=theme;
      document.documentElement.dataset.auroraTheme=theme;
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content",theme==="halloween"?"#100b19":theme==="christmas"?"#061522":"#071321");
      decorate(theme);
    }catch(error){console.warn("Aurora seasonal theme could not be loaded",error);}
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",apply,{once:true});
  else apply();
})();
