(() => {
  "use strict";
  if (document.documentElement.dataset.winterEdition === "ready") return;
  document.documentElement.dataset.winterEdition = "ready";
  const header = document.querySelector(".header");
  const top = document.createElement("div");
  top.className = "winter-topline";
  top.innerHTML = '<span class="winter-spark">✦</span><span>FA5 WINTER EDITION</span><span>✧</span><span>موسم جديد، أفكار أكبر</span><span class="winter-spark">✦</span>';
  if (header) header.before(top);

  const hero = document.querySelector(".hero");
  if (hero) {
    const garland = document.createElement("div");
    garland.className = "winter-garland";
    garland.setAttribute("aria-hidden", "true");
    hero.prepend(garland);
    const red = document.createElement("div");
    red.className = "winter-sticker winter-sticker--red";
    red.innerHTML = 'MERRY<br>IDEAS<br><span>✦</span>';
    red.setAttribute("aria-hidden", "true");
    hero.append(red);
    const gold = document.createElement("div");
    gold.className = "winter-sticker winter-sticker--gold";
    gold.innerHTML = 'MADE<br>TO SHINE<br>✧';
    gold.setAttribute("aria-hidden", "true");
    hero.append(gold);
    const badge = document.createElement("div");
    badge.className = "winter-badge";
    badge.innerHTML = '<i class="fa-regular fa-snowflake" aria-hidden="true"></i> SEASON\'S GREETINGS · 2026';
    const lead = hero.querySelector(".hero-lead");
    if (lead) lead.before(badge);
  }

  const ribbon = document.createElement("div");
  ribbon.className = "winter-ribbon";
  ribbon.setAttribute("aria-label", "FA5 Winter Edition");
  ribbon.innerHTML = '<span>DESIGN WITH PURPOSE</span><i>✦</i><span>BUILD WITH CARE</span><i>✦</i><span>MAKE IT MEMORABLE</span><i>✦</i><span>FA5 / WINTER 2026</span>';
  const intro = document.querySelector("#about");
  if (intro) intro.before(ribbon);

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const snow = document.createElement("div");
    snow.className = "winter-snow";
    snow.setAttribute("aria-hidden", "true");
    const count = window.innerWidth < 700 ? 16 :  thirty();
    for (let i = 0; i < count; i++) {
      const flake = document.createElement("span");
      flake.className = "winter-flake";
      flake.textContent = ["✦", "❄", "·", "✧"][i % 4];
      flake.style.left = (Math.random() * 100) + "%";
      flake.style.fontSize = (7 + Math.random() * 10) + "px";
      flake.style.animationDuration = (12 + Math.random() * 18) + "s";
      flake.style.animationDelay = (-Math.random() * 25) + "s";
      flake.style.setProperty("--drift", ((Math.random() - .5) * 130) + "px");
      snow.append(flake);
    }
    document.body.append(snow);
  }
  function thirty(){ return 30; }
})();