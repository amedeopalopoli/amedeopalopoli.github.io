(function () {
  "use strict";

  // Reveal-on-scroll
  var items = document.querySelectorAll(".reveal");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("IntersectionObserver" in window) || reduce) {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    document.documentElement.classList.add("js-reveal");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  // YouTube lite embed: load the iframe only on click
  document.addEventListener("click", function (ev) {
    var btn = ev.target.closest(".video-facade");
    if (!btn) return;
    var id = btn.getAttribute("data-video");
    var iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0";
    iframe.title = btn.getAttribute("aria-label") || "YouTube video";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    btn.replaceWith(iframe);
  });

  // Fix the obfuscated mailto on click
  document.querySelectorAll("a.js-mail").forEach(function (a) {
    a.addEventListener("click", function () {
      a.href = a.href.replace("-remove-", "");
    });
  });

  // Subtle shadow on the mobile top bar once scrolled
  var nav = document.getElementById("sideNav");
  var onScroll = function () { nav && nav.classList.toggle("scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
