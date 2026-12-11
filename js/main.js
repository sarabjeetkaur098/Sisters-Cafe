(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const rupee = n => "₹" + n.toLocaleString("en-IN");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Images with graceful fallback (tinted background shows if the file is missing)
  // Tries each source in turn (your local file first, then the web photo); placeholder colour shows if none load
  const loadImg = (el, src) => { const list = [].concat(src); (function t(i){ if (i >= list.length) return; const im = new Image(); im.onload = () => { el.style.backgroundImage = `url("${list[i]}")`; el.classList.add("has-img"); }; im.onerror = () => t(i + 1); im.src = list[i]; })(0); };
  document.querySelectorAll("[data-img]").forEach(el => loadImg(el, PHOTOS[el.dataset.img] || el.dataset.img));

  // Contact details
  $("#addr").textContent = CAFE.address;
  $("#phone").textContent = CAFE.phone; $("#phone").href = "tel:" + CAFE.phone.replace(/[^+\d]/g, "");
  $("#hours").innerHTML = CAFE.hours.join("<br>");
  $("#insta").href = $("#fInsta").href = CAFE.instagram; $("#fFb").href = CAFE.facebook;
  $("#insta").textContent = "@" + CAFE.instagram.split("/").filter(Boolean).pop();
  const q = encodeURIComponent("Sisters Cafe, " + CAFE.address);
  $("#dir").href = "https://www.google.com/maps/dir/?api=1&destination=" + q;
  $("#map").src = "https://maps.google.com/maps?q=" + q + "&output=embed";
  document.querySelectorAll("[data-order]").forEach(a => {
    a.href = CAFE.orderUrl || "tel:" + CAFE.phone.replace(/[^+\d]/g, "");
    if (CAFE.orderUrl) { a.target = "_blank"; a.rel = "noopener"; }
  });
  $("#yr").textContent = new Date().getFullYear();

  // Nav
  const nav = $("#nav"), burger = $("#burger");
  const onScroll = () => nav.classList.toggle("solid", scrollY > 60);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  burger.onclick = () => { const o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); };
  document.querySelectorAll("#links a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); burger.setAttribute("aria-expanded", false); }));

  // Menu
  const CATS = [["all", "All"], ["veg", "Vegetarian"], ["non", "Non-Vegetarian"], ["bev", "Beverages & Drinks"]];
  const LIMIT = 9; let cat = "all", expanded = false;
  const tabs = $("#tabs"), grid = $("#menuGrid"), more = $("#moreBtn");
  CATS.forEach(([k, l]) => { const b = document.createElement("button"); b.textContent = l; b.role = "tab"; b.dataset.k = k; b.onclick = () => { cat = k; expanded = false; render(true); }; tabs.append(b); });
  function render(animate) {
    tabs.querySelectorAll("button").forEach(b => b.setAttribute("aria-selected", b.dataset.k === cat));
    const list = MENU.filter(m => cat === "all" || m.cat === cat);
    const shown = expanded ? list : list.slice(0, LIMIT);
    grid.innerHTML = "";
    shown.forEach((m, i) => {
      const c = document.createElement("article"); c.className = "card" + (animate && !reduce ? " pop" : ""); c.style.animationDelay = i * 40 + "ms";
      c.innerHTML = `<div class="ph" role="img" aria-label="${m.name}"></div><div class="cb"><div class="top"><h3>${m.name}</h3><span class="price">${rupee(m.price)}</span></div><p>${m.desc}</p><span class="tag"><span class="dot ${m.cat === "non" ? "non" : m.cat === "veg" ? "veg" : "bev"}"></span>${m.cat === "non" ? "Non-veg" : m.cat === "veg" ? "Veg" : "Drink"}</span></div>`;
      loadImg(c.firstChild, m.img); grid.append(c);
    });
    more.hidden = list.length <= LIMIT; more.textContent = expanded ? "Show less" : "View full menu";
  }
  more.onclick = () => { expanded = !expanded; render(true); if (!expanded) $("#menu").scrollIntoView({ behavior: "smooth" }); };
  render(false);

  // Gallery
  GALLERY.forEach(g => { const d = document.createElement("figure"); d.className = "tile reveal " + g.size; d.innerHTML = `<div class="im" role="img" aria-label="${g.alt}"></div>`; loadImg(d.firstChild, g.img); $("#masonry").append(d); });

  // Reveal on scroll
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll(".reveal").forEach(el => reduce ? el.classList.add("in") : io.observe(el));

  // Gentle parallax
  const px = document.querySelectorAll("[data-parallax]");
  if (!reduce) addEventListener("scroll", () => px.forEach(el => { const r = el.parentElement.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) el.style.transform = `translate3d(0,${-r.top * el.dataset.parallax}px,0)`; }), { passive: true });

  // Reservation form
  const f = $("#form"); f.date.min = new Date().toISOString().split("T")[0];
  const rules = {
    name: v => v.trim().length >= 2 || "Please enter your name.",
    phone: v => /^[+\d][\d\s-]{8,14}$/.test(v.trim()) || "Enter a valid phone number.",
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Enter a valid email address.",
    guests: v => (v >= 1 && v <= 20) || "Guests must be between 1 and 20.",
    date: v => !!v && v >= f.date.min || "Choose today or a future date."
  };
  const check = n => { const el = f[n], r = rules[n](el.value); el.parentElement.classList.toggle("bad", r !== true); el.nextElementSibling.textContent = r === true ? "" : r; return r === true; };
  Object.keys(rules).forEach(n => f[n].addEventListener("blur", () => check(n)));
  f.addEventListener("submit", e => {
    e.preventDefault();
    if (!Object.keys(rules).map(check).every(Boolean)) { f.querySelector(".bad input")?.focus(); return; }
    const d = Object.fromEntries(new FormData(f));
    const body = `Name: ${d.name}\nPhone: ${d.phone}\nEmail: ${d.email}\nGuests: ${d.guests}\nDate: ${d.date}\nMessage: ${d.message || "-"}`;
    location.href = `mailto:${CAFE.email}?subject=${encodeURIComponent("Table reservation request – " + d.name)}&body=${encodeURIComponent(body)}`;
    $("#ok").textContent = "Thank you, " + d.name.split(" ")[0] + "! Your email app has opened with the request. Just press send.";
    f.reset(); f.guests.value = 2;
  });
})();
