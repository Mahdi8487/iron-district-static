# سایت آیرون دیستریکت (نسخهٔ HTML / CSS / JavaScript)

این نسخه هیچ برنامه‌ای نیاز ندارد. **فقط روی `index.html` دابل‌کلیک کن** تا در مرورگر باز شود.
(Node، VS Code، pnpm و بقیهٔ ابزارها لازم نیست. حتی بدون اینترنت هم کار می‌کند.)

## ساختار پوشه‌ها

```
index.html              صفحهٔ اصلی
about.html              درباره باشگاه
programs.html           برنامه‌های تمرینی
program-muscle.html     ┐
program-fitness.html    │ صفحهٔ هر برنامه
program-strength.html   │
program-performance.html┘
coaches.html            مربیان
coach-arash.html        ┐
coach-negar.html        │ صفحهٔ هر مربی
coach-saman.html        ┘
membership.html         تعرفه عضویت
contact.html            تماس با ما
register.html           ثبت‌نام
css/style.css           استایل اصلی سایت (نیازی به ویرایش نیست)
css/custom.css          استایل‌های خودت را اینجا بنویس
js/script.js            همهٔ بخش‌های تعاملی (با توضیح فارسی)
images/                 عکس‌ها
images/hero-frames/     ۹ فریم چرخش سر
fonts/                  فونت‌ها (وزیرمتن و Anton)
```

## چطور چیزی را عوض کنم؟

- **متن یا لینک:** فایل `.html` همان صفحه را با هر ویرایشگر متن (حتی Notepad) باز کن و متن را عوض کن.
- **عکس:** عکس جدید را با همان نام در پوشهٔ `images` جایگزین کن.
- **فریم‌های چرخش سر:** در `images/hero-frames` با همان نام‌ها (`head_turn_01.png` تا `09`) جایگزین کن.
  اگر تعداد فریم را زیاد کردی، در `index.html` برای هر فریم جدید یک تگ `<img>` مثل بقیه اضافه کن (تعداد فریم‌ها خودکار از همین تگ‌ها خوانده می‌شود).
- **سرعت چرخش سر:** در `js/script.js` مقدار `FRAMES_PER_SECOND` را عوض کن.
- **قیمت یا امکانات پلن‌ها:** در `js/script.js` بخش «فرم ثبت‌نام» و همچنین متن `membership.html`.
- **استایل جدید:** در `css/custom.css` بنویس.

## یک نکتهٔ مهم دربارهٔ استایل

کلاس‌هایی که داخل HTML می‌بینی (مثل `text-lime` یا `px-6`) از Tailwind هستند و فایل `css/style.css` فقط همان‌هایی را دارد که سایت استفاده کرده.
اگر در HTML کلاس Tailwind تازه‌ای بنویسی ممکن است اثری نداشته باشد؛ برای چیزهای جدید از `css/custom.css` استفاده کن.
