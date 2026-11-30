# LinguaMatch — website MVP

Website statis (HTML, CSS, JavaScript biasa). Tidak perlu install atau build.

## Isi
- `index.html` — beranda: penjelasan, cara kerja, keamanan, bagian untuk mahasiswa asing, FAQ, tombol daftar.
- `sesi.html` — halaman sesi: timer giliran bahasa, topik obrolan, tombol buka Google Meet, skala percaya diri.
- `assets/config.js` — **tempat mengisi link Google Form & WhatsApp tim.** Edit file ini saja.
- `assets/style.css`, `assets/links.js` — tampilan dan pengisi link.

## Mengisi link form
Buka `assets/config.js` di VS Code, tempel link di antara tanda kutip, simpan.
Selama masih kosong, website menampilkan tanda kuning seperti `[LINK FORM PENDAFTARAN]`.

## Mencoba di laptop
Buka `index.html` dengan dua klik, atau pakai ekstensi **Live Server** di VS Code.

## Deploy ke Vercel
**Cara A (lewat GitHub):** upload folder ini ke repo GitHub → vercel.com → Add New → Project → pilih repo → Framework: *Other* → Deploy.

**Cara B (dari terminal VS Code):**
```
npx vercel
```
Ikuti pertanyaannya (login, pilih nama project). Untuk versi final: `npx vercel --prod`.

## Mengubah topik obrolan
Di `sesi.html`, cari `const LANG` (topik bahasa asing) dan `const ID` (topik bahasa Indonesia), lalu tambah/ubah kalimatnya.
