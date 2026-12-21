// Music Player — skrip bersama semua halaman situs unduhan.
// 1) Menu hamburger (HP)  2) Info rilis dari latest.json (Android, iOS/iPadOS, macOS).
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

  // ---------- Deteksi OS untuk tombol Unduh di navbar ----------
  var ua = navigator.userAgent || "";
  var isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var isMac = !isIOS && /Macintosh|Mac OS X/i.test(ua);
  var isWin = !isIOS && !isMac && /Windows|Win64|Win32/i.test(ua);
  var topCta = document.querySelector(".topnav__cta");
  if (topCta) {
    var span = topCta.querySelector("span");
    if (isIOS) {
      topCta.href = "https://github.com/h3rwthme/Music-/releases/latest/download/music-player-ios.ipa";
      if (span) span.textContent = "Unduh IPA";
    } else if (isMac) {
      topCta.href = "https://github.com/h3rwthme/Music-/releases/latest/download/music-player-macos.dmg";
      if (span) span.textContent = "Unduh Mac";
    } else if (isWin) {
      topCta.href = "https://github.com/h3rwthme/Music-/releases/latest/download/music-player-setup.exe";
      if (span) span.textContent = "Unduh Windows";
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

  // ---------- 2. Info rilis ----------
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
      text("release-label", j.tag + " · Android · iPhone & iPad · macOS · Windows");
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
      if (j.published_at) {
        var dt = new Date(j.published_at).toLocaleDateString("id-ID", { year: "numeric", month: "short", day: "numeric" });
        text("release-date", "Diperbarui " + dt + " · gratis, tanpa iklan, tanpa akun");
      }
      var list = document.getElementById("whats-new");
      if (list && j.notes) {
        var lines = String(j.notes).split("\n").map(function (s) { return s.trim(); }).filter(Boolean).slice(0, 4);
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
})();
