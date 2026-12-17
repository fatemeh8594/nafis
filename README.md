# رستوران نفیس | Nafis Restaurant

وب‌سایت مدرن و لوکس **رستوران نفیس** با هویت بصری سرمه‌ای سلطنتی و طلایی، طراحی دوزبانه (فارسی RTL و انگلیسی LTR)، سه منوی مجزا (ایرانی، فرنگی و فست‌فود)، نمایش تعاملی غذاها با عمق سه‌بعدی و سبد محاسبه سفارش مشترک.

A luxury bilingual (Persian RTL / English LTR) multi-page restaurant showcase website built with Vite, featuring Royal Navy & Gold styling, interactive 3D depth/tilt effects, 25 cohesive WebP dish photos, and a shared order calculator.

## ویژگی‌ها | Features

- **۴ صفحه مجزا (Multi-Page):** صفحه اصلی (`index.html`)، منوی ایرانی (`iranian.html`)، منوی فرنگی (`international.html`) و منوی فست‌فود (`fastfood.html`).
- **دوزبانه کامل (فارسی / انگلیسی):** تغییر آنی زبان و جهت صفحه (`RTL` / `LTR`) همراه با ترجمه کامل هر ۲۵ غذا و رابط کاربری.
- **تصاویر یکدست با فرمت WebP:** تمامی ۲۵ تصویر غذا با ابعاد یکسان و فرمت بهینه `.webp` در پوشه `public/images/dishes/`.
- **جستجو و فیلتر زنده:** فیلتر بر اساس دسته‌بندی، برچسب‌ها (پرفروش، پیشنهاد سرآشپز، گیاهی، تند) و جستجوی لحظه‌ای.
- **سبد سفارش مشترک:** ذخیره خودکار در `localStorage` در هر ۴ صفحه، محاسبه مالیات ۹٪، کپی متن پیش‌فاکتور و ارسال مستقیم به واتساپ.
- **فرم رزرو میز و بخش نظرات مهمانان:** فرم رزرو شبیه‌سازی‌شده با کد پیگیری و بخش امتیاز و نظرات مهمانان.

## اجرای محلی | Local Development

```bash
npm install
npm run dev
```

ساخت نسخه نهایی (Production Build):

```bash
npm run build
```
