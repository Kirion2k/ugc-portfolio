// Renders content.js into the page. You shouldn't need to edit this file.
(() => {
  const S = window.SITE;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const get = path => path.split(".").reduce((o, k) => (o == null ? o : o[k]), S);
  const preview = (new URLSearchParams(location.search).get("mode") || S.mode) !== "production";

  // h("a", {href: "#"}, "text", childEl) builds an element; strings become text nodes (never HTML).
  function h(tag, attrs = {}, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? "" : v);
    }
    el.append(...kids.flat().filter(k => k != null && k !== ""));
    return el;
  }
  const svg = (paths, cls = "icon") => {
    const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("viewBox", "0 0 24 24");
    s.setAttribute("aria-hidden", "true");
    s.setAttribute("class", cls);
    s.innerHTML = paths; // static icon markup only
    return s;
  };
  const ICON = {
    email: '<rect x="2.5" y="5" width="19" height="14" rx="1.5"/><path d="m3 6.5 9 6.5 9-6.5"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r=".4"/>',
    tiktok: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.4 2.8 2.2 4.6 5 4.9"/>',
    pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>',
    play: '<path d="M8 5.5v13l10.5-6.5Z"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>'
  };

  // **bold** -> <strong>; text only, never HTML.
  const rich = t => t.split("**").map((part, i) => i % 2 ? h("strong", {}, part) : part);

  /* ── Plain text fields ── */
  $$("[data-text]").forEach(el => {
    const v = get(el.dataset.text);
    if (v) el.textContent = v; else el.hidden = true;
  });
  $$(".full-name").forEach(el => { el.textContent = [S.firstName, S.lastName].filter(Boolean).join(" "); });
  if (S.availability) Object.assign($(".availability"), { hidden: false, textContent: S.availability });
  $(".year").textContent = new Date().getFullYear();
  if (preview) $(".preview-bar").hidden = false;

  /* ── Video tiles ── */
  const playable = v => !!v.video;
  const visible = v => preview || (playable(v) && (v.status ? v.status === "published" : true));

  function thumb(v, eager) {
    const fallback = () => h("span", { class: "thumb-fallback", "aria-hidden": "true" }, h("span", {}, v.brand || v.title));
    if (!v.thumbnail) return fallback();
    const img = h("img", { src: v.thumbnail, alt: "", width: 540, height: 960, loading: eager ? "eager" : "lazy", decoding: "async" });
    img.addEventListener("error", () => img.replaceWith(fallback()));
    return img;
  }

  function tile(v, { eager = false } = {}) {
    const label = v.brand || v.title;
    const badge = v.projectType === "commissioned" ? "Brand collab" : v.projectType === "spec" ? "Spec" : "";
    const ready = playable(v);
    // Brand logo laid over the video's opening frame, behind a see-through tint of the brand colour.
    const logo = v.cover || v.coverText;
    let coverEl = null;
    if (v.cover) {
      coverEl = h("img", { class: "cover-logo", src: v.cover, alt: "", loading: eager ? "eager" : "lazy", decoding: "async" });
      coverEl.addEventListener("error", () => coverEl.replaceWith(h("span", { class: "cover-text" }, label)));
    } else if (v.coverText) coverEl = h("span", { class: "cover-text" }, v.coverText);
    const media = h("span", { class: "frame" + (logo ? " logo-cover" : "") },
      thumb(v, eager),
      logo ? h("span", { class: "cover-overlay", style: v.coverBg ? `--cover:${v.coverBg}` : null }, coverEl) : "",
      badge ? h("span", { class: "tag" }, badge) : "",
      v.duration ? h("span", { class: "duration" }, v.duration) : "",
      v.views ? h("span", { class: "views" }, svg(ICON.play), v.views)
        : v.likes ? h("span", { class: "views" }, svg(ICON.heart), v.likes) : "",
      ready ? h("span", { class: "play" }, svg(ICON.play)) : h("span", { class: "in-edit" }, "In the edit")
    );
    const meta = h("div", { class: "tile-meta" },
      h("h3", {}, label),
      v.format ? h("p", { class: "format" }, v.format) : ""
    );
    const aria = `Play ${label}${v.views ? `, ${v.views} views` : v.likes ? `, ${v.likes} likes` : ""}`;
    const body = ready
      ? h("button", { type: "button", class: "tile-btn", "aria-label": aria, onclick: e => openPlayer(v, e.currentTarget) }, media)
      : h("div", { class: "tile-btn is-placeholder" }, media);
    return h("li", { class: "tile" + (ready ? "" : " placeholder"), "data-video": v.video || "" }, body, meta);
  }

  // Production: hide tiles whose video file is missing on the server, so no play button leads nowhere.
  // shortcut: skipped when opened as a local file (fetch can't check file://); the player's error state covers that.
  function dropMissing(list) {
    if (preview || !location.protocol.startsWith("http")) return;
    $$("li[data-video]", list).forEach(li => {
      if (!li.dataset.video) return;
      fetch(li.dataset.video, { method: "HEAD" }).then(r => {
        if (r.ok) return;
        li.hidden = true;
        if (!$$("li", list).some(x => !x.hidden)) list.closest(".group, section").hidden = true;
      }).catch(() => {});
    });
  }

  // UGC demos
  const workList = $("[data-gallery=work]");
  const work = S.work.videos.filter(visible);
  workList.append(...work.map((v, i) => tile(v, { eager: i < 2 })));
  $("#work").hidden = !work.length;
  $(".spec-note").hidden = !work.some(v => v.projectType === "spec");
  dropMissing(workList);

  // Results
  const groups = S.results.groups.map(g => {
    const vids = g.videos.filter(visible);
    if (!vids.length) return null;
    const list = h("ul", { class: "reel reel-results" }, vids.map(v => tile(v)));
    dropMissing(list);
    const handle = g.handle ? h("a", { class: "group-handle", href: `https://www.instagram.com/${encodeURIComponent(g.handle)}/`, target: "_blank", rel: "noopener" }, "@" + g.handle) : "";
    return h("div", { class: "group" },
      h("div", { class: "group-head" },
        h("h3", {}, g.name, " ", handle),
        g.role ? h("p", {}, g.role) : "",
        g.stat ? h("p", { class: "group-stat" }, g.stat) : ""),
      list);
  }).filter(Boolean);
  $(".groups").append(...groups);
  $("#results").hidden = !groups.length;

  /* ── Hero: photo, bio, numbers ── */
  $(".highlights").append(...(S.hero.highlights || []).map(x => h("div", {}, h("dt", {}, x.value), h("dd", {}, x.label))));
  // **bold** in the bio becomes <strong>; everything stays text, never HTML.
  const paras = [].concat(S.hero.bio || []);
  $(".bio").append(...paras.map(t => h("p", {}, rich(t))));
  const bg = $(".hero-bg"), pic = $(".hero-pic");
  if (S.hero.photo) {
    bg.src = S.hero.photo;
    bg.alt = S.hero.photoAlt || "";
    bg.onerror = () => pic.remove();
    if (S.hero.photoMobile) $(".hero-src-mobile").srcset = S.hero.photoMobile; else $(".hero-src-mobile").remove();
  } else pic.remove();
  const introPhoto = $(".intro-photo");
  if (S.hero.introPhoto) introPhoto.append(h("img", { src: S.hero.introPhoto, alt: S.hero.introPhotoAlt || "", width: 800, height: 1000, loading: "lazy", decoding: "async", onerror: () => { introPhoto.hidden = true; } }));
  else introPhoto.hidden = true;
  const initials = [S.firstName, S.lastName].filter(Boolean).map(n => n[0]).join("");
  $(".monogram-mark").textContent = initials;

  /* ── Player: a phone on screen, with full screen ── */
  const dialog = $(".player"), video = $("video", dialog), state = $(".player-state", dialog);
  const igLink = $(".player-link", dialog), fullBtn = $(".player-full", dialog);
  let opener = null;
  const setState = msg => { state.textContent = msg; state.hidden = !msg; };
  video.addEventListener("waiting", () => setState("Loading…"));
  video.addEventListener("playing", () => setState(""));
  video.addEventListener("canplay", () => setState(""));
  video.addEventListener("error", () => {
    if (video.getAttribute("src")) setState("This video couldn't load. Please try again, or get in touch and I'll send it over.");
  });
  function openPlayer(v, trigger) {
    opener = trigger;
    $("#player-title").textContent = [v.brand || v.title, v.views ? `${v.views} views` : v.likes && `${v.likes} likes`].filter(Boolean).join(" · ");
    video.poster = v.thumbnail || "";
    video.src = v.video;
    igLink.hidden = !v.link;
    if (v.link) igLink.href = v.link;
    setState("Loading…");
    dialog.showModal();
    // Opened by a click, so play is expected; if the browser blocks it, native controls remain.
    video.play().catch(() => { if (!video.error) setState(""); });
  }
  fullBtn.addEventListener("click", () => {
    if (video.requestFullscreen) video.requestFullscreen().catch(() => {});
    else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen(); // iOS Safari
  });
  dialog.addEventListener("close", () => {
    video.pause();
    video.removeAttribute("src");
    video.load(); // releases the stream so nothing keeps playing or downloading
    setState("");
    if (opener) opener.focus();
  });
  dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
  $(".player-close", dialog).addEventListener("click", () => dialog.close());

  /* ── Proof you add later (hidden while empty) ── */
  const partners = S.partners || [], quotes = S.testimonials || [];
  $(".partners").append(...partners.map(p => {
    const inner = p.logo ? h("img", { src: p.logo, alt: p.name, height: 32, loading: "lazy" }) : p.name;
    return h("li", {}, p.url ? h("a", { href: p.url, rel: "noopener" }, inner) : inner);
  }));
  $(".quotes").append(...quotes.map(q => h("figure", {}, h("blockquote", {}, q.quote), h("figcaption", {}, [q.name, q.role].filter(Boolean).join(", ")))));
  $(".partners").hidden = !partners.length;
  $(".quotes").hidden = !quotes.length;
  $("#proof").hidden = !(partners.length || quotes.length);

  /* ── Services ── */
  $(".service-list").append(...S.services.list.map(s => h("li", {}, s)));
  if (!S.services.deliveryConfirmed && !preview) $(".offer-delivery").hidden = true;

  /* ── Why me? ── */
  if (S.why) {
    $(".why-text").append(...(S.why.paragraphs || []).map(t => h("p", {}, rich(t))));
    const photos = S.why.photos || [], half = Math.ceil(photos.length / 2);
    const photoEl = p => { const li = h("li", {}, h("img", { src: p.src, alt: p.alt || "", width: 480, height: 600, loading: "lazy", decoding: "async" })); $("img", li).onerror = () => li.remove(); return li; };
    $(".why-left").append(...photos.slice(0, half).map(photoEl));
    $(".why-right").append(...photos.slice(half).map(photoEl));
  } else $("#why").hidden = true;

  /* ── Ticker (decorative; the niches also appear in the copy) ── */
  const tick = S.ticker || [];
  if (tick.length) {
    const run = () => h("span", { class: "ticker-run" }, tick.flatMap(t => [h("span", {}, t), h("i", {}, "·")]));
    $(".ticker-track").append(run(), run());
  } else $(".ticker").hidden = true;

  /* ── Contact ── */
  const mailto = S.email ? `mailto:${S.email}?subject=${encodeURIComponent(S.emailSubject || "")}` : "";
  const channels = [
    S.email && { key: "email", label: S.email, href: mailto },
    S.instagram && { key: "instagram", label: "@" + S.instagram, href: "https://www.instagram.com/" + encodeURIComponent(S.instagram) + "/" },
    S.tiktok && { key: "tiktok", label: "@" + S.tiktok, href: "https://www.tiktok.com/@" + encodeURIComponent(S.tiktok) }
  ].filter(Boolean);
  const ext = c => c.key === "email" ? {} : { target: "_blank", rel: "noopener" };
  const name = k => ({ email: "Email", instagram: "Instagram", tiktok: "TikTok" })[k];
  $(".contact-copy").append(...(S.contact.paragraphs || []).map(t => {
    if (!t.includes("{email}")) return h("p", {}, rich(t));
    if (!S.email) return null;
    const [a, b] = t.split("{email}");
    return h("p", {}, a, h("a", { href: mailto }, S.email), b);
  }).filter(Boolean));
  const sticker = $(".contact-sticker");
  if (S.contact.sticker) sticker.append(h("img", { src: S.contact.sticker, alt: S.contact.stickerAlt || "", width: 900, height: 850, loading: "lazy", decoding: "async", onerror: () => { sticker.hidden = true; } }));
  else sticker.hidden = true;
  const actions = $(".contact-actions");
  if (mailto) actions.append(h("a", { class: "btn btn-light", href: mailto }, S.contact.button, svg(ICON.arrow)));
  else if (channels[0]) actions.append(h("a", { class: "btn btn-light", href: channels[0].href, ...ext(channels[0]) }, "Message me on " + name(channels[0].key), svg(ICON.arrow)));
  if (!S.email && preview) actions.append(h("p", { class: "placeholder-note" }, "Add your business email in content.js."));
  $(".channels").append(
    ...channels.map(c => h("li", {}, h("a", { href: c.href, ...ext(c) }, svg(ICON[c.key]), c.label))),
    h("li", {}, svg(ICON.pin), S.location + ", Australia · open to international work")
  );
  $(".hero-links").append(...channels.map(c => h("li", {}, h("a", { href: c.href, "aria-label": `${name(c.key)}: ${c.label}`, ...ext(c) }, svg(ICON[c.key]), h("span", {}, c.label)))));
  $(".footer-links").append(...channels.map(c => h("li", {}, h("a", { href: c.href, ...ext(c) }, name(c.key)))));

  /* ── Structured data: only facts that are set ── */
  const ld = { "@context": "https://schema.org", "@type": "Person", name: [S.firstName, S.lastName].filter(Boolean).join(" "),
    jobTitle: S.title, address: { "@type": "PostalAddress", addressLocality: "Sydney", addressCountry: "AU" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "UNSW Sydney" } };
  if (S.siteUrl) ld.url = S.siteUrl;
  const sameAs = channels.filter(c => c.key !== "email").map(c => c.href);
  if (sameAs.length) ld.sameAs = sameAs;
  document.head.append(h("script", { type: "application/ld+json" }, JSON.stringify(ld)));

})();
