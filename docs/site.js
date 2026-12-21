// Music Player — skrip bersama semua halaman situs unduhan.
// 1) Menu hamburger (HP)  2) Deteksi OS otomatis (Windows, macOS, iOS/iPadOS, Android)  3) Info rilis dari latest.json.
(function () {
  // ---------- 1. Menu hamburger ----------
  var nav = document.getElementById("topnav");
  var btn = nav && nav.querySelector(".topnav__burger");
  var menu = document.getElementById("nav-menu");
  var scrim = document.querySelector(".nav-scrim");

  function setOpen(open) {
    if (!nav || !btn) return;
    nav.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
  }
  function isOpen() { return !!nav && nav.classList.contains("is-open"); }

  if (btn) {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      setOpen(!isOpen());
      if (isOpen() && menu && e.detail === 0) {
        var first = menu.querySelector("a");
        if (first) first.focus({ preventScroll: true });
      }
    });
  }
  document.addEventListener("click", function (e) {
    if (isOpen() && !nav.contains(e.target)) setOpen(false);
  });
  if (scrim) scrim.addEventListener("click", function () { setOpen(false); });
  if (menu) {
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && isOpen()) {
      setOpen(false);
      if (btn) btn.focus();
    }
  });
  var scrollStart = 0;
  window.addEventListener("scroll", function () {
    if (!isOpen()) { scrollStart = window.scrollY; return; }
    if (Math.abs(window.scrollY - scrollStart) > 24) setOpen(false);
  }, { passive: true });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 720 && isOpen()) setOpen(false);
  });

  // ---------- 2. Deteksi OS otomatis ala Antigravity ----------
  var ua = navigator.userAgent || "";
  var isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var isMac = !isIOS && /Macintosh|Mac OS X/i.test(ua);
  var isWin = !isIOS && !isMac && /Windows|Win64|Win32/i.test(ua);
  var osKey = isWin ? "windows" : isMac ? "macos" : isIOS ? "ios" : "android";

  var BASE_DL = "https://github.com/h3rwthme/Music-/releases/latest/download/";
  var OS_CFG = {
    windows: {
      cta: "Unduh untuk Windows",
      navCta: "Unduh Windows",
      href: BASE_DL + "music-player-setup.exe",
      altText: "Portable ZIP",
      altHref: BASE_DL + "music-player-windows.zip",
      metaPrefix: "Windows 10/11 64-bit",
      sizeFallback: "4.2 MB",
      icon: '<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 4.5 11.2 3.3v8.1H3V4.5zm9.6-1.4L21 2v9.4h-8.4V3.1zM3 12.6h8.2v8.1L3 19.5v-6.9zm9.6 0H21V22l-8.4-1.2v-8.2z"/></svg>'
    },
    macos: {
      cta: "Unduh untuk macOS",
      navCta: "Unduh macOS",
      href: BASE_DL + "music-player-macos.dmg",
      altText: "Panduan",
      altHref: "cara-install-ios.html#macos",
      metaPrefix: "Apple Silicon (M1–M4)",
      sizeFallback: "6.5 MB",
      icon: '<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.4 12.7c0-2.1 1.7-3.1 1.8-3.2-1-1.5-2.5-1.7-3.1-1.7-1.3-.1-2.6.8-3.2.8-.7 0-1.7-.8-2.8-.7-1.5 0-2.8.9-3.6 2.2-1.5 2.6-.4 6.5 1.1 8.6.7 1 1.6 2.2 2.7 2.2 1.1 0 1.5-.7 2.8-.7 1.3 0 1.7.7 2.8.7 1.2 0 1.9-1 2.6-2.1.8-1.2 1.2-2.4 1.2-2.5-.1 0-2.3-.9-2.3-3.6zM14.3 6.2c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6 1 .1 1.9-.5 2.5-1.2z"/></svg>'
    },
    ios: {
      cta: "Unduh untuk iPhone & iPad",
      navCta: "Unduh IPA",
      href: BASE_DL + "music-player-ios.ipa",
      altText: "Cara Install",
      altHref: "cara-install-ios.html#sideloadly",
      metaPrefix: "iOS / iPadOS · Sideloadly",
      sizeFallback: "5.7 MB",
      icon: '<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.4 12.7c0-2.1 1.7-3.1 1.8-3.2-1-1.5-2.5-1.7-3.1-1.7-1.3-.1-2.6.8-3.2.8-.7 0-1.7-.8-2.8-.7-1.5 0-2.8.9-3.6 2.2-1.5 2.6-.4 6.5 1.1 8.6.7 1 1.6 2.2 2.7 2.2 1.1 0 1.5-.7 2.8-.7 1.3 0 1.7.7 2.8.7 1.2 0 1.9-1 2.6-2.1.8-1.2 1.2-2.4 1.2-2.5-.1 0-2.3-.9-2.3-3.6zM14.3 6.2c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6 1 .1 1.9-.5 2.5-1.2z"/></svg>'
    },
    android: {
      cta: "Unduh untuk Android",
      navCta: "Unduh APK",
      href: BASE_DL + "music-player.apk",
      altText: "Cara Install",
      altHref: "cara-install.html",
      metaPrefix: "Android 7+ (arm64)",
      sizeFallback: "9.4 MB",
      icon: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/></svg>'
    }
  };

  var cur = OS_CFG[osKey];
  var topCta = document.querySelector(".topnav__cta");
  if (topCta) {
    topCta.href = cur.href;
    var span = topCta.querySelector("span");
    if (span) span.textContent = cur.navCta;
  }

  var heroCta = document.getElementById("hero-cta");
  var heroLabel = document.getElementById("hero-cta-label");
  var heroIcon = document.getElementById("hero-cta-icon");
  var heroAlt = document.getElementById("hero-alt");
  var heroMeta = document.getElementById("hero-os-meta");

  if (heroCta) heroCta.href = cur.href;
  if (heroLabel) heroLabel.textContent = cur.cta;
  if (heroIcon) heroIcon.innerHTML = cur.icon;
  if (heroAlt) {
    heroAlt.textContent = cur.altText;
    heroAlt.href = cur.altHref;
  }
  if (heroMeta) heroMeta.textContent = cur.metaPrefix + " · " + cur.sizeFallback;

  // Tandai kartu platform yang sesuai perangkat user + pindah ke posisi pertama
  var activeCard = document.querySelector('.platform-card[data-platform="' + osKey + '"]');
  if (activeCard) {
    activeCard.classList.add("is-current");
    var badge = activeCard.querySelector(".tag--device");
    if (badge) badge.hidden = false;
    var grid = activeCard.parentElement;
    if (grid && grid.firstElementChild !== activeCard) {
      grid.insertBefore(activeCard, grid.firstElementChild);
    }
  }

  // ---------- Muncul halus saat di-scroll (.reveal) ----------
  var items = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("IntersectionObserver" in window) || reduce) {
    items.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      var batch = entries.filter(function (en) { return en.isIntersecting; });
      batch.forEach(function (en, i) {
        var el = en.target;
        var delay = Math.min(i * 60, 300);
        el.style.transitionDelay = delay + "ms";
        el.classList.add("is-in");
        setTimeout(function () { el.style.transitionDelay = ""; }, delay + 550);
        io.unobserve(el);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  // ---------- 3. Info rilis dari latest.json ----------
  function text(id, value) {
    var el = document.getElementById(id);
    if (el && value) el.textContent = value;
  }
  function fmtMb(bytes) {
    return bytes > 0 ? (bytes / 1048576).toFixed(1) + " MB" : "";
  }
  fetch("latest.json?t=" + Math.floor(Date.now() / 60000))
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (j) {
      if (!j || !j.tag) return;
      text("release-label", j.tag);
      text("whats-new-tag", j.tag);
      text("hash-ver", j.tag);
      text("hash-ver-ios", j.tag);
      text("hash-ver-mac", j.tag);
      text("hash-ver-win", j.tag);
      text("hash-ver-win-zip", j.tag);
      if (j.size_bytes > 0) text("size-android", fmtMb(j.size_bytes));
      if (j.ios_size_bytes > 0) text("size-ios", fmtMb(j.ios_size_bytes));
      if (j.macos_size_bytes > 0) text("size-macos", fmtMb(j.macos_size_bytes));
      if (j.windows_size_bytes > 0) text("size-windows", fmtMb(j.windows_size_bytes));

      var liveBytes = osKey === "windows" ? j.windows_size_bytes
        : osKey === "macos" ? j.macos_size_bytes
        : osKey === "ios" ? j.ios_size_bytes
        : j.size_bytes;
      if (heroMeta && liveBytes > 0) {
        heroMeta.textContent = cur.metaPrefix + " · " + fmtMb(liveBytes);
      }

      var list = document.getElementById("whats-new");
      if (list && j.notes) {
        var lines = String(j.notes).split("\n").map(function (s) { return s.trim(); }).filter(Boolean).slice(0, 3);
        if (lines.length) {
          list.textContent = "";
          lines.forEach(function (line) {
            var li = document.createElement("li");
            li.textContent = line;
            list.appendChild(li);
          });
        }
      }
      if (j.sha256) {
        text("apk-sha256", j.sha256);
        var vt = "https://www.virustotal.com/gui/file/" + j.sha256;
        ["vt-proof-link", "vt-btn-link"].forEach(function (id) {
          var a = document.getElementById(id);
          if (a) a.href = vt;
        });
      }
      if (j.ios_sha256) text("ios-sha256", j.ios_sha256);
      if (j.macos_sha256) text("macos-sha256", j.macos_sha256);
      if (j.windows_sha256) text("windows-sha256", j.windows_sha256);
      if (j.windows_zip_sha256) text("windows-zip-sha256", j.windows_zip_sha256);
    })
    .catch(function () { /* offline: pakai teks bawaan halaman */ });

  // ---------- Tombol salin umum ([data-copy-target] & #copy-sha256) ----------
  function bindCopy(btnEl, targetId) {
    if (!btnEl) return;
    btnEl.addEventListener("click", function () {
      var target = document.getElementById(targetId);
      var val = ((target && target.textContent) || "").trim();
      if (!val || !navigator.clipboard) return;
      var orig = btnEl.textContent;
      navigator.clipboard.writeText(val).then(function () {
        btnEl.textContent = "Tersalin";
        setTimeout(function () { btnEl.textContent = orig; }, 1800);
      }).catch(function () {});
    });
  }
  bindCopy(document.getElementById("copy-sha256"), "apk-sha256");
  Array.prototype.slice.call(document.querySelectorAll("[data-copy-target]")).forEach(function (el) {
    bindCopy(el, el.getAttribute("data-copy-target"));
  });

  // ---------- 4. Event klik unduhan privat ke Umami (tanpa cookie/pelacak invasif) ----------
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a || !window.umami || typeof window.umami.track !== "function") return;
    var href = a.getAttribute("href") || "";
    if (href.indexOf("/releases/") === -1 && !/\.(apk|ipa|dmg|exe|zip)(\?|$)/i.test(href)) return;
    var ev = null;
    if (/\.apk(\?|$)/i.test(href)) ev = "download-android-apk";
    else if (/\.ipa(\?|$)/i.test(href)) ev = "download-ios-ipa";
    else if (/\.dmg(\?|$)/i.test(href)) ev = "download-macos-dmg";
    else if (/\.exe(\?|$)/i.test(href)) ev = "download-windows-exe";
    else if (/\.zip(\?|$)/i.test(href)) ev = "download-windows-zip";
    if (!ev) return;
    var file = href.split("/").pop().split("?")[0];
    try {
      window.umami.track(ev, { file: file, os: osKey, page: location.pathname });
    } catch (_) {}
  });
})();
