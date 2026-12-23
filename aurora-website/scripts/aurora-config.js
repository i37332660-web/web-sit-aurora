(function () {
  const fallback = {
    siteName: "Aurora RP",
    tagline: "Твоя история. Твой мир. Aurora RP.",
    discordUrl: "",
    telegramUrl: "",
    tiktokUrl: "",
    launcherUrl: "",
    announcement: "",
    maintenance: false,
    news: []
  };

  function setExternalLink(selector, url, label) {
    document.querySelectorAll(selector).forEach(link => {
      if (url) {
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.removeAttribute("aria-disabled");
      } else {
        link.href = "#";
        link.removeAttribute("target");
        link.setAttribute("aria-disabled", "true");
        link.addEventListener("click", event => event.preventDefault());
      }
      const small = link.querySelector("small");
      if (small && label) small.textContent = label;
    });
  }

  function renderNews(config) {
    document.querySelectorAll(".aurora-announcement,.aurora-news").forEach(node => node.remove());
    const host = document.querySelector(".home-content") || document.querySelector(".home-page .content-wrap") || document.querySelector(".home-page");
    if (!host) return;

    if (config.announcement) {
      const banner = document.createElement("aside");
      banner.className = "aurora-announcement";
      banner.textContent = config.announcement;
      banner.style.cssText = "max-width:1180px;margin:18px auto;padding:14px 22px;border:1px solid #ffffff30;border-radius:14px;background:#160d16d9;color:#fff;text-align:center;backdrop-filter:blur(14px)";
      host.prepend(banner);
    }

    if (Array.isArray(config.news) && config.news.length) {
      const section = document.createElement("section");
      section.className = "aurora-news";
      section.style.cssText = "max-width:1180px;margin:28px auto;padding:0 20px;color:#fff";
      const heading = document.createElement("h2");
      heading.textContent = "Новости " + config.siteName;
      section.append(heading);
      const grid = document.createElement("div");
      grid.style.cssText = "display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px";
      config.news.forEach(item => {
        const card = document.createElement("article");
        card.style.cssText = "padding:18px;border:1px solid #ffffff30;border-radius:14px;background:#160d16d9";
        const title = document.createElement("h3");
        title.textContent = item.title || "";
        const body = document.createElement("p");
        body.textContent = item.text || "";
        card.append(title, body);
        grid.append(card);
      });
      section.append(grid);
      host.append(section);
    }
  }

  function apply(config) {
    document.title = config.siteName + " — " + config.tagline;
    document.querySelectorAll(".site-logo img,.footer-brand img").forEach(img => {
      img.alt = config.siteName;
    });
    document.querySelectorAll(".site-logo,.footer-brand a").forEach(link => {
      link.setAttribute("aria-label", config.siteName + " — главная");
    });

    setExternalLink('a[data-aurora-social="discord"]', config.discordUrl, config.discordUrl ? new URL(config.discordUrl).host : "Ссылка скоро появится");
    setExternalLink('a[data-aurora-social="telegram"]', config.telegramUrl, config.telegramUrl ? new URL(config.telegramUrl).host : "Ссылка скоро появится");
    setExternalLink('a[data-aurora-social="tiktok"]', config.tiktokUrl, config.tiktokUrl ? new URL(config.tiktokUrl).host : "Ссылка скоро появится");

    document.querySelectorAll('a[data-aurora-launcher],.dm-download-main-cta').forEach(link => {
      if (config.launcherUrl) {
        link.href = config.launcherUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      } else {
        link.href = "#download";
        link.addEventListener("click", event => {
          event.preventDefault();
          alert("Ссылка на лаунчер Aurora RP пока не добавлена.");
        });
      }
    });

    renderNews(config);

    document.querySelectorAll(".aurora-maintenance").forEach(node => node.remove());
    if (config.maintenance) {
      const notice = document.createElement("div");
      notice.className = "aurora-maintenance";
      notice.textContent = "Сайт временно находится на техническом обслуживании.";
      notice.style.cssText = "position:fixed;z-index:999999;inset:0;display:grid;place-items:center;background:#08070b;color:white;font:600 22px Arial;text-align:center;padding:30px";
      document.body.append(notice);
    }
  }

  fetch("/api/public-config", { cache: "no-store" })
    .then(response => response.ok ? response.json() : fallback)
    .then(config => apply({ ...fallback, ...config }))
    .catch(error => console.warn("Aurora settings unavailable; using local defaults.", error));
})();
