# LIB.SYS — maktab kutubxonasi (yagona tizim)

Ikki dastur birlashtirildi:

- **Kutubxona boshqaruvi** — qog'oz kitoblar fondi, kitob berish/qaytarish, sinflar, o'quvchilar, o'qituvchilar, statistika.
- **Elektron kutubxona** — PDF kitoblar, mutolaa taymeri, testlar, ball va reyting, «Yosh kitobxon» tanlovi.

## Ishga tushirish

1. Python o'rnatilgan bo'lsin (https://www.python.org).
2. Windows: `start-libsys.cmd` ni ikki marta bosing. macOS/Linux: `./start-libsys.sh`.
3. Brauzerda `http://localhost:8080/` oching.

(Faqat `index.html` ni ikki marta bosib ochsa ham ishlaydi, lekin telefonga o'rnatish (PWA) faqat `http://` orqali ishlaydi.)

## Kirish

Bitta kirish sahifasi. Login va parolni yozasiz, tizim kim ekanini o'zi aniqlaydi:

| Kim | Qayerga tushadi | Nima qila oladi |
|---|---|---|
| **Administrator** | Bosh menyu (ikki bo'lim) | Hamma narsa + Sozlamalar |
| **Xodim** (admin qo'shgan) | Bosh menyu | Ikkala bo'limda ishlaydi. Sozlamalar, xodimlar parollari, tanlov sozlamalari, kitob/hisob o'chirish yopiq |
| **O'quvchi** | Faqat elektron kutubxona | O'qish so'rovi, mutolaa, test, reyting |

**Birinchi kirish:** login `admin`, parol `12345`. Darhol **Sozlamalar → Admin hisobi** da o'zgartiring.

## Login-parollar qayerda ko'rinadi

- **Xodimlar:** Sozlamalar → Xodimlar (login va parol ochiq ko'rinadi).
- **O'quvchilar:** o'quvchi qo'shilganda login va parol avtomatik yaratiladi. «O'quvchilar» sahifasida, Sozlamalar → O'quvchi hisoblarida va elektron kutubxonaning «O'quvchilar» oynasida ko'rinadi. Oxirgi kirish vaqti ham yoziladi.
- **Kirishlar tarixi:** Sozlamalar → Kirishlar tarixi (xato urinishlar ham).

O'quvchi bir joyda (masalan «O'quvchilar» sahifasida) qo'shiladi, elektron kutubxonada ham avtomatik paydo bo'ladi.

## Muhim cheklov

Ma'lumotlar **brauzerning ichida** (localStorage) saqlanadi:

- Har bir qurilma/brauzerda ma'lumot alohida. O'quvchilar kutubxonachi kompyuteridagi tizimga kiradi; o'z telefonidan kirsa, u yerda ma'lumot bo'lmaydi.
- Parollar ochiq saqlanadi va brauzer asboblari orqali o'qilishi mumkin. Bu maktab ichidagi qulaylik uchun, jiddiy himoya emas.
- Muntazam **Sozlamalar → Zaxira nusxa** orqali nusxa oling. Shu usul bilan ma'lumotni boshqa kompyuterga ham ko'chirasiz.
- Katta PDF (3 MB dan ortiq) saqlanmaydi, URL ishlating.

Hamma qurilmadan umumiy ishlashi uchun server (ma'lumotlar bazasi) kerak bo'ladi.

## Eski ma'lumotlar

Agar eski LIB.SYS shu manzilda ishlagan bo'lsa (`localhost:8080`), ma'lumotlar avtomatik yangilanadi: kitoblar nusxasi «jami» bo'lib, qo'ldagilar ID bo'yicha bog'lanadi, har bir o'quvchiga hisob yaratiladi.

## Tuzilma

- `index.html` kirish, `hub.html` bosh menyu, `ekutubxona.html` elektron kutubxona
- `boshqaruv.html`, `kitoblar.html`, `oquvchilar.html`, `oqituvchilar.html`, `kitob-berish.html`, `statistika.html`, `sozlamalar.html`
- `assets/js/core.js` — yagona ma'lumot va kirish yadrosi
- `assets/css/tailwind.css` — oldindan yig'ilgan (internetsiz ishlaydi). HTML'ga yangi Tailwind klass qo'shsangiz: `npm install tailwindcss@4`, keyin `node tools/build-css.mjs`.
- Shrift va ikonkalar (Google Fonts, Font Awesome) internetdan olinadi; bir marta ochilgach kesh'dan ishlaydi.
