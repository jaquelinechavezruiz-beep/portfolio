(function () {
  var root = document.documentElement;
  var KEY = "theme";

  function systemDark() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  function isDark() {
    var t = root.getAttribute("data-theme");
    return t ? t === "dark" : systemDark();
  }

  // Theme toggle
  var themeBtn = document.querySelector(".theme-btn");
  if (themeBtn) {
    var sync = function () {
      themeBtn.setAttribute("aria-pressed", String(isDark()));
      themeBtn.setAttribute("aria-label", isDark() ? "Switch to light mode" : "Switch to dark mode");
    };
    sync();
    themeBtn.addEventListener("click", function () {
      var next = isDark() ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem(KEY, next); } catch (e) {}
      sync();
    });
  }

  // Mobile menu
  var menuBtn = document.querySelector(".menu-btn");
  var list = document.getElementById("site-nav");
  if (menuBtn && list) {
    var close = function () {
      list.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    };
    menuBtn.addEventListener("click", function () {
      var open = list.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    list.addEventListener("click", function (e) { if (e.target.closest("a")) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }
})();
