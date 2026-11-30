// Mengisi semua elemen [data-link="..."] dari assets/config.js
{
  const L = window.LM_LINKS || {};
  const label = { daftar: "LINK FORM PENDAFTARAN", feedback: "LINK FORM FEEDBACK", lapor: "LINK FORM LAPORAN", kontak: "LINK WHATSAPP TIM" };
  const ok = (v) => { try { return new URL(v).protocol === "https:"; } catch (e) { return false; } };
  for (const el of document.querySelectorAll("[data-link]")) {
    const key = el.dataset.link, url = (L[key] || "").trim();
    if (ok(url)) {
      const a = document.createElement("a");
      a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer";
      a.className = el.dataset.class || "";
      a.textContent = el.dataset.text || el.textContent;
      el.replaceWith(a);
    } else {
      const s = document.createElement("span");
      s.className = "ph"; s.textContent = "[" + label[key] + "]";
      s.title = "Link belum diisi di assets/config.js";
      el.replaceWith(s);
    }
  }
}
