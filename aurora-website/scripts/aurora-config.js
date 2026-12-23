(async function () {
  const fallback = {siteName:"Aurora RP",tagline:"Твоя история. Твой мир. Aurora RP.",discordUrl:"",telegramUrl:"",tiktokUrl:"",launcherUrl:"",announcement:"",maintenance:false,news:[]};
  try {
    const response = await fetch("/api/public-config", {cache:"no-store"});
    if (!response.ok) return;
    const cfg = {...fallback, ...(await response.json())};
    document.title = cfg.siteName + " — " + cfg.tagline;
    document.querySelectorAll('a[href*="discord.gg"],a[href="https://discord.gg/"]').forEach(a => { if(cfg.discordUrl) a.href=cfg.discordUrl; });
    document.querySelectorAll('a[href*="t.me/"],a[href="https://t.me/"]').forEach(a => { if(cfg.telegramUrl) a.href=cfg.telegramUrl; });
    document.querySelectorAll('a[href*="tiktok.com"]').forEach(a => { if(cfg.tiktokUrl) a.href=cfg.tiktokUrl; });
    document.querySelectorAll('.dm-download-main-cta,a[href*="aurora-launcher"]').forEach(a => {
      if (cfg.launcherUrl) { a.href=cfg.launcherUrl; a.target="_blank"; a.rel="noopener noreferrer"; }
      else { a.addEventListener("click", e => { e.preventDefault(); alert("Ссылка на лаунчер скоро появится."); }); }
    });
    if (cfg.announcement) {
      const banner=document.createElement("aside"); banner.className="aurora-announcement";
      banner.textContent=cfg.announcement;
      banner.style.cssText="max-width:1180px;margin:18px auto;padding:14px 22px;border:1px solid #6c8cff55;border-radius:14px;background:#111b2bd9;color:#eef5ff;text-align:center;backdrop-filter:blur(14px)";
      document.querySelector(".home-content")?.prepend(banner);
    }
    if (Array.isArray(cfg.news) && cfg.news.length) {
      const section=document.createElement("section"); section.className="aurora-news";
      section.style.cssText="max-width:1180px;margin:28px auto;padding:0 20px;color:#eef5ff";
      const heading=document.createElement("h2"); heading.textContent="Новости Aurora RP"; section.append(heading);
      const grid=document.createElement("div"); grid.style.cssText="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px";
      cfg.news.forEach(item=>{const card=document.createElement("article");card.style.cssText="padding:18px;border:1px solid #6c8cff55;border-radius:14px;background:#111b2bd9";const title=document.createElement("h3");title.textContent=item.title||"";const body=document.createElement("p");body.textContent=item.text||"";card.append(title,body);grid.append(card)});
      section.append(grid); document.querySelector(".home-content")?.append(section);
    }
    if (cfg.maintenance) {
      const notice=document.createElement("div"); notice.textContent="Сайт временно находится на техническом обслуживании.";
      notice.style.cssText="position:fixed;z-index:99999;inset:0;display:grid;place-items:center;background:#080b13;color:white;font:600 22px Arial;text-align:center;padding:30px";
      document.body.append(notice);
    }
  } catch (error) { console.warn("Aurora settings unavailable", error); }
})();