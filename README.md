# Challenge AMCC - Portofolio Web

Proyek ini adalah hasil implementasi kode dari desain UI/UX yang telah disediakan di Figma. Proyek ini berupa website portofolio pribadi yang responsif dan interaktif.

## 🚀 Teknologi yang Digunakan

Proyek ini dibangun menggunakan teknologi web dasar tanpa mengandalkan framework besar, untuk memastikan performa yang cepat dan pemahaman dasar yang kuat. Proyek ini juga didesain agar bisa berjalan secara lokal sehingga semua aset dan library berada di dalam direktori `src` dan `public`.

- **HTML5**: Sebagai kerangka dan struktur utama halaman web.
- **CSS3 (Vanilla CSS)**: Digunakan untuk *styling*, tata letak (Flexbox/Grid), dan animasi.
- **JavaScript (Vanilla JS)**: Digunakan untuk memberikan interaktivitas pada halaman (seperti menu navigasi responsif, *smooth scrolling*, dll).
- **Boxicons**: Digunakan sebagai pustaka ikon (*icon library*) untuk mempercantik antarmuka.

## 📁 Struktur Direktori

Berikut adalah gambaran struktur folder dan file utama pada proyek ini:

```text
challenge-amcc/
├── public/
│   └── assets/
│       ├── font/      # Aset font kustom yang digunakan pada website
│       ├── icon/      # Aset ikon tambahan (SVG/PNG)
│       └── img/       # Aset gambar statis (foto profil, logo teknologi, dsb)
├── src/
│   └── assets/
│       ├── css/       # Berisi struktur file CSS yang dimodularisasi
│       │   ├── base/        # Pengaturan dasar: reset, variabel warna/font, tipografi, dan layout global
│       │   ├── components/  # File CSS khusus untuk tiap komponen (navbar, hero, button, card, dll.)
│       │   └── main.css     # File CSS utama yang mengimpor seluruh file dari base dan components
│       ├── js/        # File logika JavaScript
│       │   └── main.js      # Script utama pengatur interaktivitas (seperti menu mobile toggle)
│       └── vendor/    # Pustaka pihak ketiga dari luar (Boxicons)
├── index.html         # File utama HTML (Entry point website)
└── README.md          # Dokumentasi proyek (file ini)
```

## 🎨 Gaya Koding dan Styling

Proyek ini mengadopsi standar dan praktik terbaik dalam penulisan kode untuk menjaga kerapian, keterbacaan, dan kemudahan pemeliharaan (*maintainability*):

1. **Semantic HTML**: Menggunakan tag HTML5 yang semantik (seperti `<nav>`, `<main>`, `<section>`, `<article>`, dan `<footer>`). Ini membuat struktur halaman lebih bermakna, baik untuk aksesibilitas maupun SEO.
2. **Metodologi BEM (Block Element Modifier)**: Penamaan *class* CSS menggunakan konvensi BEM. Contoh penerapannya dapat dilihat pada *class* seperti `.navbar`, `.navbar__container`, `.btn--primary`, atau `.hero__floating-card--tr`. Hal ini membuat struktur CSS menjadi sangat modular dan menghindari konflik spesifisitas.
3. **Komponen Berulang (Reusable Components)**: CSS dirancang dengan pendekatan berorientasi komponen. Elemen yang sering digunakan dipisah menjadi komponen independen (seperti `.btn`, `.card`, `.heading-1`) sehingga desain tetap konsisten di seluruh halaman.
4. **Vanilla CSS murni**: Fokus pada penggunaan Vanilla CSS murni tanpa *framework* utilitas seperti Tailwind CSS atau Bootstrap. Ini bertujuan untuk mengasah dan menunjukkan penguasaan fundamental tata letak (seperti Flexbox dan CSS Grid) serta *styling* secara langsung.
