(function () {
  const section = document.querySelector(".countdown");
  if (!section) return;
  const time = section.querySelector("time");
  const clock = section.querySelector(".clock-roll");
  if (!time || !clock) return;

  const labels = ["Дни", "Часы", "Минуты", "Секунды"];
  let timer = null;

  function render(target) {
    if (timer) clearInterval(timer);
    const timestamp = target ? Date.parse(target) : NaN;
    if (!Number.isFinite(timestamp)) {
      time.hidden = false;
      time.removeAttribute("datetime");
      time.textContent = "Дата открытия будет объявлена позже";
      clock.hidden = true;
      return;
    }

    time.hidden = false;
    time.dateTime = new Date(timestamp).toISOString();
    time.textContent = new Date(timestamp).toLocaleString("ru-RU", {
      day: "numeric", month: "long", year: "numeric",
      hour: "2-digit", minute: "2-digit"
    });
    clock.hidden = false;

    function tick() {
      const remaining = Math.max(0, Math.ceil((timestamp - Date.now()) / 1000));
      const values = [
        Math.floor(remaining / 86400),
        Math.floor(remaining / 3600) % 24,
        Math.floor(remaining / 60) % 60,
        remaining % 60
      ];
      clock.replaceChildren(...values.map((value, index) => {
        const unit = document.createElement("div");
        unit.className = "clock-unit";
        const number = document.createElement("span");
        number.className = "clock-value";
        number.textContent = String(value).padStart(2, "0");
        const label = document.createElement("small");
        label.textContent = labels[index];
        unit.append(number, label);
        return unit;
      }));
      if (remaining === 0) clearInterval(timer);
    }

    tick();
    timer = setInterval(tick, 1000);
  }

  fetch("/api/public-config", { cache: "no-store" })
    .then(response => response.ok ? response.json() : Promise.reject(new Error("Config unavailable")))
    .then(config => render(config.serverOpenAt || ""))
    .catch(() => render(time.getAttribute("datetime") || ""));
})();