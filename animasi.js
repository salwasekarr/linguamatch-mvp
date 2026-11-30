// LinguaMatch: efek riak saat tombol dipencet + bagian muncul saat di-scroll
(function () {
  // riak (ripple) di titik yang dipencet
  document.addEventListener("pointerdown", function (e) {
    var t = e.target.closest(".btn, button");
    if (!t || t.classList.contains("off")) return;
    var r = t.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2.2;
    var s = document.createElement("span");
    s.className = "riak";
    s.style.width = s.style.height = d + "px";
    s.style.left = (e.clientX - r.left - d / 2) + "px";
    s.style.top = (e.clientY - r.top - d / 2) + "px";
    t.appendChild(s);
    setTimeout(function () { s.remove(); }, 650);
  });

  var hemat = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (hemat) return;

  // bulatan warna di belakang bagian atas (halaman utama)
  var hero = document.querySelector(".hero");
  if (hero) ["g1", "g2", "g3"].forEach(function (c) {
    var b = document.createElement("span"); b.className = "gelembung " + c; b.setAttribute("aria-hidden", "true"); hero.appendChild(b);
  });

  // muncul saat di-scroll
  if (!("IntersectionObserver" in window)) return;
  var el = document.querySelectorAll("section:not(.topic) h2, .grid3 .card, .grid2 > div, .faq details, .side .card");
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("tampil"); io.unobserve(x.target); } });
  }, { threshold: 0.15 });
  el.forEach(function (n) { n.classList.add("muncul-scroll"); io.observe(n); });
})();
