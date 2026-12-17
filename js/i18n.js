const LANG_KEY = 'nafis_lang_v1';

let currentLang = (() => {
  try {
    return localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'fa';
  } catch {
    return 'fa';
  }
})();

export function getLang() {
  return currentLang;
}

export function setLang(lang) {
  currentLang = lang === 'en' ? 'en' : 'fa';
  try {
    localStorage.setItem(LANG_KEY, currentLang);
  } catch {
    // ignore storage errors
  }
  applyDocumentLanguage();
  return currentLang;
}

export function toggleLang() {
  return setLang(currentLang === 'fa' ? 'en' : 'fa');
}

export const DISH_EN = {
  'ir-koobideh': {
    name: 'Nafis Royal Chelo Kabab Koobideh',
    description:
      'Two skewers of prime lamb and beef koobideh with saffron chicken fillet, steamed Persian saffron rice, roasted tomato, and local butter.',
    prepTime: '25 min',
  },
  'ir-shishlik': {
    name: 'Shandiz Signature Shishlik',
    description:
      'Six tender lamb chops marinated in brewed saffron and fresh onion, served with golden saffron rice and charred chili.',
    prepTime: '35 min',
  },
  'ir-joojeh': {
    name: 'Saffron Bone-In Jujeh Kabab',
    description:
      'Organic chicken marinated in strained yogurt, Qaenat saffron, and fresh lemon juice, flame-grilled over charcoal.',
    prepTime: '30 min',
  },
  'ir-ghormeh': {
    name: 'Authentic Chelo Ghormeh Sabzi',
    description:
      'Slow-simmered aromatic Persian herbs with tender lamb chunks, red kidney beans, and Jahrom dried lime beside saffron rice.',
    prepTime: '20 min',
  },
  'ir-fesenjan': {
    name: 'Sweet & Sour Duck Fesenjan',
    description:
      'Velvety ground walnut and northern pomegranate molasses stew with slow-braised duck leg and ruby pomegranate seeds.',
    prepTime: '25 min',
  },
  'ir-tahchin': {
    name: 'Saffron Chicken & Barberry Tahchin',
    description:
      'Crispy golden baked saffron rice cake layered with shredded chicken, yogurt, slivered pistachios, and sautéed barberries.',
    prepTime: '25 min',
  },
  'ir-mirza': {
    name: 'Smoky Gilan Mirza Ghasemi',
    description:
      'Charcoal-roasted eggplant, ripe tomatoes, fragrant garlic, and farm egg served with warm sesame flatbread.',
    prepTime: '15 min',
  },
  'ir-kashk': {
    name: 'Royal Kashke Bademjan',
    description:
      'Silky eggplant dip topped with creamy whey sauce, emerald mint oil, crispy golden onions, and crushed walnuts.',
    prepTime: '15 min',
  },
  'ir-doogh': {
    name: 'Mint & Rose Petal Traditional Doogh',
    description:
      'Chilled frothy traditional yogurt drink infused with mint distillate, wild thyme, and Kashan rose petals.',
    prepTime: '5 min',
  },
  'int-ribeye': {
    name: 'Grilled Ribeye Steak & Mushroom Sauce',
    description:
      '300g dry-aged ribeye seared to order with garlic-rosemary butter, glossy mushroom sauce, creamy mash, and grilled vegetables.',
    prepTime: '30 min',
  },
  'int-salmon': {
    name: 'Norwegian Salmon in Lemon Butter',
    description:
      'Crispy-skinned fresh Norwegian salmon fillet with lemon-butter glaze, sautéed green asparagus, and wild rice.',
    prepTime: '25 min',
  },
  'int-alfredo': {
    name: 'Fettuccine Alfredo with Grilled Chicken',
    description:
      'Fresh Italian fettuccine tossed in 24-month Parmigiano cream sauce with sliced grilled chicken breast and sautéed mushrooms.',
    prepTime: '20 min',
  },
  'int-risotto': {
    name: 'Wild Mushroom & Truffle Oil Risotto',
    description:
      'Arborio rice slow-cooked in vegetable broth with seared porcini mushrooms, parmesan crisps, and black truffle oil.',
    prepTime: '25 min',
  },
  'int-arrabbiata': {
    name: 'Spicy Italian Penne Arrabbiata',
    description:
      'Al dente penne coated in rich Roma tomato sauce, roasted garlic, red chili flakes, fresh basil, and extra-virgin olive oil.',
    prepTime: '18 min',
  },
  'int-caesar': {
    name: 'Classic Grilled Chicken Caesar Salad',
    description:
      'Crisp romaine lettuce, grilled chicken breast, golden garlic croutons, shaved parmesan, and house-made Caesar dressing.',
    prepTime: '12 min',
  },
  'int-tiramisu': {
    name: 'House-Made Espresso Tiramisu',
    description:
      'Ladyfingers steeped in fresh Arabica espresso, layered with velvety mascarpone cream and dark cocoa dusting.',
    prepTime: '10 min',
  },
  'int-mojito': {
    name: 'Fresh Lime & Mint Craft Mojito',
    description:
      'Refreshing blend of freshly squeezed lime juice, muddled mint leaves, brown sugar, crushed ice, and sparkling soda.',
    prepTime: '5 min',
  },
  'ff-truffle-burger': {
    name: 'Charcoal Double Truffle Burger',
    description:
      'Two 180g pure beef patties, double melted cheddar, caramelized onions, pickles, and truffle aioli in a toasted brioche bun.',
    prepTime: '20 min',
  },
  'ff-spicy-burger': {
    name: 'Spicy Jalapeño Cheeseburger',
    description:
      'Fresh seared beef patty, melted gouda, sliced green jalapeños, crispy onion rings, and smoky chipotle sauce.',
    prepTime: '18 min',
  },
  'ff-pepperoni': {
    name: 'Wood-Fired Neapolitan Pepperoni Pizza',
    description:
      '48-hour fermented dough, Italian tomato sauce, fresh mozzarella, crispy spicy pepperoni cups, and wild oregano.',
    prepTime: '22 min',
  },
  'ff-margherita': {
    name: 'Basil & Buffalo Mozzarella Margherita',
    description:
      'Thin wood-fired crust topped with crushed tomato sauce, fresh buffalo mozzarella, sweet basil leaves, and olive oil.',
    prepTime: '18 min',
  },
  'ff-roastbeef': {
    name: 'Signature Roast Beef & Mushroom Pizza',
    description:
      'Tender marinated roast beef slices, golden mushrooms, sweet bell peppers, melted mozzarella, and garlic drizzle.',
    prepTime: '25 min',
  },
  'ff-crispy': {
    name: 'Crispy Chicken Tenders (4 pcs)',
    description:
      'Four spiced golden-fried chicken fillets served with seasoned fries, creamy coleslaw, and honey-mustard dip.',
    prepTime: '20 min',
  },
  'ff-fries': {
    name: 'Loaded Cheddar & Beef Bacon Fries',
    description:
      'Crispy golden fries smothered in warm melted cheddar sauce, smoky beef bacon bits, and fresh chives.',
    prepTime: '12 min',
  },
  'ff-lemonade': {
    name: 'Chilled Ruby Strawberry Lemonade',
    description:
      'Fresh strawberry purée shaken with zesty lemon juice, mint sprigs, and crushed ice — ideal with burgers and pizza.',
    prepTime: '5 min',
  },
};

export const MENU_NAME_EN = {
  iranian: 'Iranian Menu',
  international: 'International Menu',
  fastfood: 'Fast Food Menu',
};

export const CATEGORY_EN = {
  همه: 'All',
  کباب‌ها: 'Kebabs',
  خورشت‌ها: 'Stews & Rice',
  پیش‌غذا: 'Appetizers',
  'نوشیدنی سنتی': 'Traditional Drinks',
  'استیک و گریل': 'Steak & Grill',
  'پاستا و ریزوتو': 'Pasta & Risotto',
  سالادها: 'Salads',
  'دسر و نوشیدنی': 'Desserts & Drinks',
  'برگرهای دست‌ساز': 'Craft Burgers',
  'پیتزای تنوری': 'Wood-Fired Pizza',
  'ساندویچ و سوخاری': 'Crispy & Tenders',
  'پیش‌غذا و نوشیدنی': 'Sides & Drinks',
};

export const TAG_EN = {
  پرفروش: 'Bestseller',
  'پیشنهاد سرآشپز': "Chef's Pick",
  گیاهی: 'Vegetarian',
  تند: 'Spicy',
};

export const UI_TEXT = {
  fa: {
    // Titles
    'title.home': 'رستوران نفیس | طعم اصیل ایرانی، فرنگی و فست‌فود',
    'title.iranian': 'منوی ایرانی | رستوران نفیس',
    'title.international': 'منوی فرنگی | رستوران نفیس',
    'title.fastfood': 'منوی فست‌فود | رستوران نفیس',

    // Header & Nav
    'brand.name': 'رستوران نفیس',
    'brand.sub.home': 'ایرانی · فرنگی · فست‌فود',
    'brand.sub.iranian': 'آشپزخانه اصیل ایرانی',
    'brand.sub.international': 'آشپزخانه فرنگی و بین‌المللی',
    'brand.sub.fastfood': 'برگر دست‌ساز و پیتزای تنوری',
    'brand.sub.footer': 'تجربه اصیل و امروزی',
    'nav.home': 'خانه',
    'nav.iranian': 'منوی ایرانی',
    'nav.international': 'منوی فرنگی',
    'nav.fastfood': 'منوی فست‌فود',
    'nav.reserve': 'رزرو میز',
    'nav.tray': 'لیست سفارش',

    // Home Hero
    'hero.title': 'اصالت سفره ایرانی در کنار طعم‌های مدرن جهان',
    'hero.lead':
      'در رستوران نفیس سه آشپزخانه مستقل با سرآشپزهای تخصصی کنار هم قرار گرفته‌اند؛ تا چه هوس کباب زعفرانی و خورشت جاافتاده داشته باشید، چه استیک گریل‌شده یا برگر ذغالی، هر سلیقه‌ای روی یک میز راضی بماند.',
    'hero.cta.menus': 'مشاهده سه منوی مجزا',
    'hero.cta.reserve': 'رزرو میز',
    'hero.meta.hours.val': '۱۲:۰۰ تا ۲۳:۳۰',
    'hero.meta.hours.lbl': 'پذیرایی همه‌روزه',
    'hero.meta.menus.val': '۳ منوی تخصصی',
    'hero.meta.menus.lbl': 'ایرانی، فرنگی و فست‌فود',
    'hero.meta.fresh.val': 'مواد اولیه روزانه',
    'hero.meta.fresh.lbl': 'گوشت تازه و زعفران قائنات',
    'hero.preset.ir': 'کباب ایرانی',
    'hero.preset.int': 'استیک فرنگی',
    'hero.preset.ff': 'دبل برگر',
    'hero.ready': 'تومان · آماده سرو',
    'hero.detailBtn': 'نمای ویژه و جزئیات',

    // Portals
    'portals.title': 'سه دنیای طعم در سه صفحه مجزا',
    'portals.desc':
      'هر منو طراحی، دسته‌بندی و حال‌وهوای خاص خودش را دارد. می‌توانید هم‌زمان از هر سه منو غذا انتخاب کنید و مجموع سفارش را یکجا ببینید.',
    'portal.ir.count': '۹ آیتم اصیل',
    'portal.ir.title': 'منوی ایرانی',
    'portal.ir.desc':
      'کباب‌های ذغالی با زعفران قائنات، خورشت‌های جاافتاده، ته‌چین برشته و پیش‌غذاهای محلی با عطر و طعم سنتی.',
    'portal.ir.cta': 'ورود به منوی ایرانی',
    'portal.int.count': '۸ آیتم بین‌المللی',
    'portal.int.title': 'منوی فرنگی',
    'portal.int.desc':
      'استیک‌های گریل‌شده، سالمون نروژی، پاستا و ریزوتو با پنیر پارمزان واقعی، سالاد سزار و تیرامیسو خانگی.',
    'portal.int.cta': 'ورود به منوی فرنگی',
    'portal.ff.count': '۸ آیتم پرانرژی',
    'portal.ff.title': 'منوی فست‌فود',
    'portal.ff.desc':
      'برگرهای دست‌ساز ذغالی، پیتزاهای تنوری با خمیر ۴۸ ساعته، فیله سوخاری ترد و نوشیدنی‌های خنک.',
    'portal.ff.cta': 'ورود به منوی فست‌فود',

    // Featured
    'featured.title': 'انتخاب سرآشپز از هر سه منو',
    'featured.desc': 'محبوب‌ترین غذاهای هر بخش که مهمان‌های نفیس بیشتر از همه سفارش می‌دهند.',

    // Reviews & Accolades
    'reviews.title': 'تجربه مهمانان و افتخارات نفیس',
    'reviews.desc': 'رضایت مهمانان ما بهترین نشان کیفیت آشپزخانه‌های سه‌گانه رستوران نفیس است.',
    'reviews.score': '۴.۹ از ۵',
    'reviews.based': 'بر اساس ۳۴۰+ نظر تأییدشده مهمانان',
    'accolade.1': 'برگزیده کیفیت مواد اولیه ۱۴۰۵',
    'accolade.2': 'استاندارد میزبانی ۵ ستاره',
    'accolade.3': 'تضمین تازگی روزانه',
    'rev.1.quote':
      '«شیشلیک و کوبیده نفیس دقیقاً همان عطر زعفران و ذغال اصیل را داشت. برخورد پرسنل و چیدمان میزها هم واقعاً در سطح رستوران‌های ۵ ستاره بود.»',
    'rev.1.author': 'مهسا کریمی',
    'rev.1.meta': 'مهمان سالن اصلی · سفارش شیشلیک شاندیز',
    'rev.2.quote':
      '«بهترین نکته‌اش این است که برای جمع خانوادگی، هم استیک ریب‌آی بی‌نظیر دارد هم قورمه‌سبزی جاافتاده و هم پیتزای تنوری برای بچه‌ها.»',
    'rev.2.author': 'امیررضا تهرانی',
    'rev.2.meta': 'مهمان اتاق VIP · سفارش استیک ریب‌آی',
    'rev.3.quote':
      '«ریزوتو قارچ و تیرامیسو خانگی فوق‌العاده بودند. نورپردازی فضا، آرامش موسیقی و سرعت سرویس‌دهی باعث شد مشتری ثابت نفیس شویم.»',
    'rev.3.author': 'نگار شریفی',
    'rev.3.meta': 'مهمان تراس سرپوشیده · سفارش ریزوتو و تیرامیسو',

    // Reserve
    'reserve.title': 'رزرو میز در رستوران نفیس',
    'reserve.desc':
      'برای دورهمی‌های خانوادگی، قرارهای کاری یا شام دونفره می‌توانید از قبل میز دلخواهتان را در سالن اصلی، تراس سرپوشیده یا اتاق VIP رزرو کنید.',
    'reserve.addr.lbl': 'نشانی',
    'reserve.addr.val': 'تهران، بلوار فرشته، نبش خیابان نیلوفر، پلاک ۲۴، عمارت نفیس',
    'reserve.hours.lbl': 'ساعت پذیرش',
    'reserve.hours.val': 'همه‌روزه از ۱۲:۰۰ ظهر تا ۲۳:۳۰ شب (ناهار، عصرانه و شام)',
    'reserve.phone.lbl': 'تلفن رزرو و هماهنگی',
    'reserve.phone.val': '۰۲۱-۲۲۶۵۴۸۹۰ · ۰۹۱۲-۳۴۵۶۷۸۹',
    'form.name': 'نام و نام خانوادگی',
    'form.name.ph': 'مثلاً سارا احمدی',
    'form.phone': 'شماره تماس',
    'form.phone.ph': '۰۹۱۲۱۲۳۴۵۶۷',
    'form.date': 'تاریخ',
    'form.time': 'ساعت حضور',
    'form.guests': 'تعداد نفرات',
    'form.area': 'فضای دلخواه',
    'form.submit': 'ثبت درخواست رزرو میز',
    'opt.t1': '۱۳:۰۰ (ناهار)',
    'opt.t2': '۱۴:۳۰ (ناهار)',
    'opt.t3': '۱۹:۳۰ (شام)',
    'opt.t4': '۲۰:۳۰ (شام)',
    'opt.t5': '۲۱:۳۰ (شام)',
    'opt.g2': '۲ نفر',
    'opt.g4': '۴ نفر',
    'opt.g6': '۶ نفر',
    'opt.g8': '۸ نفر',
    'opt.g10': '۱۰ نفر به بالا',
    'opt.a1': 'سالن اصلی',
    'opt.a2': 'تراس سرپوشیده',
    'opt.a3': 'اتاق VIP خانوادگی',

    // Menu Pages
    'menu.ir.title': 'منوی غذاهای ایرانی نفیس',
    'menu.ir.desc':
      'طعم اصیل کباب‌های ذغالی، خورشت‌های جاافتاده با سبزی تازه و برنج ایرانی اعلا — طبخ‌شده با زعفران قائنات و کره محلی.',
    'menu.ir.search': 'جستجو در منوی ایرانی (مثلاً کوبیده، فسنجان...)',
    'menu.int.title': 'منوی غذاهای فرنگی و بین‌المللی',
    'menu.int.desc':
      'استیک‌های استراحت‌داده روی گریل، سالمون تازه، پاستا و ریزوتوی ایتالیایی با سس‌های دست‌ساز و دسرهای کلاسیک.',
    'menu.int.search': 'جستجو در منوی فرنگی (مثلاً استیک، پاستا، سزار...)',
    'menu.ff.title': 'منوی فست‌فود و تنوری نفیس',
    'menu.ff.desc':
      'برگرهای گوشت تازه با نان بریوش روز، پیتزاهای تنوری با خمیر ۴۸ ساعته، سوخاری‌های ترد و نوشیدنی‌های خنک.',
    'menu.ff.search': 'جستجو در منوی فست‌فود (مثلاً برگر، پپرونی...)',
    'switch.toIr': 'رفتن به منوی ایرانی',
    'switch.toInt': 'رفتن به منوی فرنگی',
    'switch.toFf': 'رفتن به منوی فست‌فود',
    'tag.bestseller': 'پرفروش‌ها',
    'tag.chef': 'پیشنهاد سرآشپز',
    'tag.spicy': 'تند',
    'tag.veg': 'گیاهی',

    // Footer
    'footer.about':
      'وب‌سایت سه‌بعدی و تعاملی رستوران نفیس، مجهز به ویترین تعاملی، نمایشگر لوکس غذاها و سه منوی مجزا با هویت سرمه‌ای و طلایی.',
    'footer.menus': 'منوهای مجزا',
    'footer.quick': 'دسترسی سریع',
    'footer.ir': 'منوی غذاهای ایرانی',
    'footer.int': 'منوی غذاهای فرنگی',
    'footer.ff': 'منوی فست‌فود',
    'footer.home': 'صفحه اصلی',
    'footer.reserve': 'رزرو آنلاین میز',
    'footer.choose': 'انتخاب منو',
    'footer.copy': '© رستوران نفیس — تمامی حقوق محفوظ است.',
    'footer.credit': 'طراحی‌شده با هویت سرمه‌ای و طلایی و تجربه تعاملی لوکس',
    'footer.sub.ir': 'رستوران نفیس — منوی تخصصی غذاهای ایرانی',
    'footer.sub.int': 'رستوران نفیس — منوی تخصصی غذاهای فرنگی',
    'footer.sub.ff': 'رستوران نفیس — منوی تخصصی فست‌فود',
    'footer.back': 'بازگشت به صفحه اصلی',

    // Drawer & Cards & Modal
    'drawer.title': 'لیست انتخاب سفارش',
    'drawer.subtotal': 'جمع غذاها',
    'drawer.tax': 'مالیات بر ارزش افزوده (۹٪)',
    'drawer.total': 'مبلغ قابل پرداخت',
    'drawer.confirm': 'ثبت پیش‌سفارش (نمونه)',
    'drawer.clear': 'پاک کردن',
    'drawer.copy': 'کپی پیش‌فاکتور',
    'drawer.whatsapp': 'ارسال در واتساپ',
    'drawer.emptyTitle': 'هنوز غذایی انتخاب نکرده‌اید.',
    'drawer.emptyDesc':
      'می‌توانید هم‌زمان از منوی ایرانی، فرنگی و فست‌فود غذا اضافه کنید تا جمع کل محاسبه شود.',
    'card.view': 'نمای ویژه',
    'card.prep': 'آماده‌سازی:',
    'card.add': '+ افزودن',
    'unit.currency': 'تومان',
    'results.prefix': 'نمایش',
    'results.suffix': 'مورد',
    'empty.title': 'موردی با این فیلتر پیدا نشد',
    'empty.desc': 'فیلتر دسته‌بندی یا عبارت جستجو را تغییر دهید تا غذاهای این منو نمایش داده شوند.',
    'empty.reset': 'نمایش همه غذاها',
    'modal.zoomIn': 'بزرگنمایی ۱.۵×',
    'modal.zoomOut': 'بازگشت به نمای عادی',
    'modal.modePhoto': 'نمای لوکس با عمق سه‌بعدی',
    'modal.mode3d': 'مدل سه‌بعدی ۳۶۰°',
    'modal.prepLabel': 'زمان آماده‌سازی',
    'modal.tipLabel': 'نکته تعاملی',
    'modal.tipVal': 'برای بزرگنمایی روی تصویر کلیک کنید',
    'modal.addBtn': '+ افزودن به سفارش',
    'toast.added': '«{name}» به لیست سفارش اضافه شد.',
    'toast.cleared': 'لیست سفارش پاک شد.',
    'toast.copied': 'متن پیش‌فاکتور در کلیپ‌بورد کپی شد.',
    'toast.copyFail': 'کپی خودکار پشتیبانی نشد؛ می‌توانید از دکمه واتساپ استفاده کنید.',
    'toast.confirmed': 'پیش‌سفارش شبیه‌سازی‌شده با کد {code} (مبلغ {total} تومان) ثبت شد.',
    'reserve.feedback':
      'رزرو شبیه‌سازی‌شده برای <strong>{name}</strong> ({guests} نفر، تاریخ {date} ساعت {time} — {area}) با کد پیگیری <strong>{code}</strong> ثبت شد.',
    'invoice.header': 'پیش‌فاکتور سفارش — رستوران نفیس',
    'invoice.subtotal': 'جمع غذاها',
    'invoice.tax': 'مالیات (۹٪)',
    'invoice.total': 'مبلغ کل قابل پرداخت',
    'invoice.demoNote': '(پیش‌سفارش نمونه از وب‌سایت رستوران نفیس)',
  },
  en: {
    // Titles
    'title.home': 'Nafis Restaurant | Authentic Persian, International & Craft Fast Food',
    'title.iranian': 'Iranian Menu | Nafis Restaurant',
    'title.international': 'International Menu | Nafis Restaurant',
    'title.fastfood': 'Fast Food Menu | Nafis Restaurant',

    // Header & Nav
    'brand.name': 'Nafis Restaurant',
    'brand.sub.home': 'Persian · International · Craft Fast Food',
    'brand.sub.iranian': 'Authentic Persian Kitchen',
    'brand.sub.international': 'Fine International Kitchen',
    'brand.sub.fastfood': 'Craft Burgers & Wood-Fired Pizza',
    'brand.sub.footer': 'Timeless & Contemporary Dining',
    'nav.home': 'Home',
    'nav.iranian': 'Iranian Menu',
    'nav.international': 'International',
    'nav.fastfood': 'Fast Food',
    'nav.reserve': 'Reserve',
    'nav.tray': 'Order List',

    // Home Hero
    'hero.title': 'Persian Culinary Heritage Meets Modern Global Dining',
    'hero.lead':
      'Three independent kitchens led by specialist chefs under one roof — whether you crave saffron charcoal kebabs, slow-simmered stews, seared ribeye steak, or a truffle brioche burger, every guest at the table is delighted.',
    'hero.cta.menus': 'Explore Three Menus',
    'hero.cta.reserve': 'Reserve a Table',
    'hero.meta.hours.val': '12:00 – 23:30',
    'hero.meta.hours.lbl': 'Open Daily',
    'hero.meta.menus.val': '3 Dedicated Menus',
    'hero.meta.menus.lbl': 'Persian, International & Fast Food',
    'hero.meta.fresh.val': 'Daily Fresh Cuts',
    'hero.meta.fresh.lbl': 'Prime Meat & Qaenat Saffron',
    'hero.preset.ir': 'Persian Kebab',
    'hero.preset.int': 'Ribeye Steak',
    'hero.preset.ff': 'Truffle Burger',
    'hero.ready': 'Toman · Freshly Prepared',
    'hero.detailBtn': 'Inspect & Details',

    // Portals
    'portals.title': 'Three Culinary Worlds, Three Dedicated Pages',
    'portals.desc':
      'Each menu carries its own curation and character. Mix and match dishes across all three kitchens in a single shared order calculator.',
    'portal.ir.count': '9 Authentic Dishes',
    'portal.ir.title': 'Iranian Menu',
    'portal.ir.desc':
      'Charcoal-grilled kebabs with Qaenat saffron, slow-simmered stews, golden tahchin, and classic Persian starters.',
    'portal.ir.cta': 'Enter Iranian Menu',
    'portal.int.count': '8 Global Dishes',
    'portal.int.title': 'International Menu',
    'portal.int.desc':
      'Dry-aged grilled steaks, Norwegian salmon, Italian pasta and truffle risotto with real Parmigiano, Caesar salad, and tiramisu.',
    'portal.int.cta': 'Enter International Menu',
    'portal.ff.count': '8 Craft Classics',
    'portal.ff.title': 'Fast Food Menu',
    'portal.ff.desc':
      'Charcoal-grilled craft burgers, 48-hour wood-fired Neapolitan pizzas, crispy chicken tenders, and chilled craft drinks.',
    'portal.ff.cta': 'Enter Fast Food Menu',

    // Featured
    'featured.title': "Chef's Signature Picks Across All Menus",
    'featured.desc': 'The most-ordered house favorites chosen by Nafis guests every evening.',

    // Reviews & Accolades
    'reviews.title': 'Guest Reviews & Distinctions',
    'reviews.desc': 'Our guests’ dining experience is the true measure of Nafis hospitality.',
    'reviews.score': '4.9 / 5',
    'reviews.based': 'Based on 340+ verified guest reviews',
    'accolade.1': '2026 Fine Ingredients Selection',
    'accolade.2': '5-Star Hospitality Standard',
    'accolade.3': 'Daily Freshness Guarantee',
    'rev.1.quote':
      '"The Shishlik and Koobideh carried that unmistakable saffron and charcoal aroma. Table presentation and service truly felt 5-star."',
    'rev.1.author': 'Mahsa Karimi',
    'rev.1.meta': 'Main Dining Hall · Ordered Shandiz Shishlik',
    'rev.2.quote':
      '"Ideal for family gatherings — one person enjoys a seared ribeye, another has authentic Ghormeh Sabzi, and the kids get wood-fired pizza."',
    'rev.2.author': 'Amirreza Tehrani',
    'rev.2.meta': 'Private VIP Suite · Ordered Ribeye Steak',
    'rev.3.quote':
      '"The wild mushroom risotto and house-made tiramisu were unforgettable. Warm lighting, calm ambiance, and attentive staff."',
    'rev.3.author': 'Negar Sharifi',
    'rev.3.meta': 'Covered Terrace · Ordered Risotto & Tiramisu',

    // Reserve
    'reserve.title': 'Reserve a Table at Nafis',
    'reserve.desc':
      'For family celebrations, executive dinners, or an intimate evening for two, reserve your preferred seating in our Main Hall, Covered Terrace, or VIP Suite.',
    'reserve.addr.lbl': 'Address',
    'reserve.addr.val': 'No. 24, Niloufar Corner, Fereshteh Blvd, Tehran — Nafis Mansion',
    'reserve.hours.lbl': 'Opening Hours',
    'reserve.hours.val': 'Daily from 12:00 PM to 11:30 PM (Lunch & Dinner)',
    'reserve.phone.lbl': 'Reservations & Concierge',
    'reserve.phone.val': '+98 21 2265 4890 · +98 912 345 6789',
    'form.name': 'Full Name',
    'form.name.ph': 'e.g. Sara Ahmadi',
    'form.phone': 'Phone Number',
    'form.phone.ph': '+98 912 123 4567',
    'form.date': 'Date',
    'form.time': 'Preferred Time',
    'form.guests': 'Party Size',
    'form.area': 'Seating Area',
    'form.submit': 'Submit Reservation Request',
    'opt.t1': '13:00 (Lunch)',
    'opt.t2': '14:30 (Lunch)',
    'opt.t3': '19:30 (Dinner)',
    'opt.t4': '20:30 (Dinner)',
    'opt.t5': '21:30 (Dinner)',
    'opt.g2': '2 Guests',
    'opt.g4': '4 Guests',
    'opt.g6': '6 Guests',
    'opt.g8': '8 Guests',
    'opt.g10': '10+ Guests',
    'opt.a1': 'Main Hall',
    'opt.a2': 'Covered Terrace',
    'opt.a3': 'Private VIP Suite',

    // Menu Pages
    'menu.ir.title': 'Nafis Authentic Iranian Menu',
    'menu.ir.desc':
      'Charcoal-grilled kebabs, slow-simmered traditional stews, and fragrant Iranian saffron rice prepared with local butter.',
    'menu.ir.search': 'Search Iranian dishes (e.g. Koobideh, Fesenjan...)',
    'menu.int.title': 'International & Fine Dining Menu',
    'menu.int.desc':
      'Dry-aged grilled steaks, fresh Norwegian salmon, Italian pasta and risotto with house-made sauces and classic desserts.',
    'menu.int.search': 'Search international dishes (e.g. Steak, Pasta, Caesar...)',
    'menu.ff.title': 'Craft Fast Food & Wood-Fired Menu',
    'menu.ff.desc':
      'Fresh-ground beef burgers on daily brioche, 48-hour wood-fired Neapolitan pizzas, crispy tenders, and chilled drinks.',
    'menu.ff.search': 'Search fast food (e.g. Burger, Pepperoni...)',
    'switch.toIr': 'Go to Iranian Menu',
    'switch.toInt': 'Go to International Menu',
    'switch.toFf': 'Go to Fast Food Menu',
    'tag.bestseller': 'Bestsellers',
    'tag.chef': "Chef's Pick",
    'tag.spicy': 'Spicy',
    'tag.veg': 'Vegetarian',

    // Footer
    'footer.about':
      'Interactive showcase website for Nafis Restaurant featuring 3D depth presentation, three dedicated menus, and a Royal Navy & Gold identity.',
    'footer.menus': 'Dedicated Menus',
    'footer.quick': 'Quick Links',
    'footer.ir': 'Iranian Menu',
    'footer.int': 'International Menu',
    'footer.ff': 'Fast Food Menu',
    'footer.home': 'Home Page',
    'footer.reserve': 'Table Reservation',
    'footer.choose': 'Explore Menus',
    'footer.copy': '© Nafis Restaurant — All rights reserved.',
    'footer.credit': 'Crafted in Royal Navy & Gold with Interactive 3D Depth',
    'footer.sub.ir': 'Nafis Restaurant — Authentic Iranian Kitchen',
    'footer.sub.int': 'Nafis Restaurant — International Kitchen',
    'footer.sub.ff': 'Nafis Restaurant — Craft Fast Food Kitchen',
    'footer.back': 'Back to Home',

    // Drawer & Cards & Modal
    'drawer.title': 'Your Order Selection',
    'drawer.subtotal': 'Subtotal',
    'drawer.tax': 'VAT (9%)',
    'drawer.total': 'Total Payable',
    'drawer.confirm': 'Submit Pre-Order (Demo)',
    'drawer.clear': 'Clear',
    'drawer.copy': 'Copy Invoice',
    'drawer.whatsapp': 'Send via WhatsApp',
    'drawer.emptyTitle': 'No dishes selected yet.',
    'drawer.emptyDesc':
      'Add items from the Iranian, International, or Fast Food menus to calculate your shared total.',
    'card.view': 'Inspect',
    'card.prep': 'Prep:',
    'card.add': '+ Add',
    'unit.currency': 'Toman',
    'results.prefix': 'Showing',
    'results.suffix': 'items',
    'empty.title': 'No matching dishes found',
    'empty.desc': 'Try adjusting the category filter or search term to explore all dishes.',
    'empty.reset': 'Show All Dishes',
    'modal.zoomIn': 'Zoom 1.5×',
    'modal.zoomOut': 'Reset Zoom',
    'modal.modePhoto': 'Luxury 3D Depth View',
    'modal.mode3d': '360° 3D Model',
    'modal.prepLabel': 'Preparation Time',
    'modal.tipLabel': 'Interactive Tip',
    'modal.tipVal': 'Click the photo to toggle 1.5× zoom',
    'modal.addBtn': '+ Add to Order',
    'toast.added': '“{name}” added to your order.',
    'toast.cleared': 'Order list cleared.',
    'toast.copied': 'Order invoice copied to clipboard.',
    'toast.copyFail': 'Clipboard unavailable; you can use Send via WhatsApp instead.',
    'toast.confirmed': 'Simulated pre-order {code} ({total} Toman) submitted.',
    'reserve.feedback':
      'Simulated reservation for <strong>{name}</strong> ({guests} guests, {date} at {time} — {area}) confirmed with code <strong>{code}</strong>.',
    'invoice.header': 'Order Summary — Nafis Restaurant',
    'invoice.subtotal': 'Subtotal',
    'invoice.tax': 'VAT (9%)',
    'invoice.total': 'Total Payable',
    'invoice.demoNote': '(Demo pre-order from Nafis Restaurant website)',
  },
};

export function t(key, vars = null) {
  const dict = UI_TEXT[currentLang] || UI_TEXT.fa;
  let val = dict[key] ?? UI_TEXT.fa[key] ?? key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      val = val.replaceAll(`{${k}}`, String(v));
    }
  }
  return val;
}

export function getDishLocale(dish) {
  if (currentLang === 'en' && DISH_EN[dish.id]) {
    return {
      name: DISH_EN[dish.id].name,
      description: DISH_EN[dish.id].description,
      prepTime: DISH_EN[dish.id].prepTime,
      category: CATEGORY_EN[dish.category] || dish.category,
    };
  }
  return {
    name: dish.name,
    description: dish.description,
    prepTime: dish.prepTime,
    category: dish.category,
  };
}

export function getMenuNameLocale(menuKey, fallback) {
  if (currentLang === 'en') return MENU_NAME_EN[menuKey] || fallback;
  return fallback;
}

export function getCategoryLocale(cat) {
  if (currentLang === 'en') return CATEGORY_EN[cat] || cat;
  return cat;
}

export function getTagLocale(tag) {
  if (currentLang === 'en') return TAG_EN[tag] || tag;
  return tag;
}

export function formatLocaleNumber(num) {
  return Number(num || 0).toLocaleString(currentLang === 'en' ? 'en-US' : 'fa-IR');
}

export function applyDocumentLanguage() {
  const isEn = currentLang === 'en';
  document.documentElement.lang = isEn ? 'en' : 'fa';
  document.documentElement.dir = isEn ? 'ltr' : 'rtl';

  const pageMenu = document.body.dataset.menuPage;
  const titleKey = pageMenu ? `title.${pageMenu}` : 'title.home';
  document.title = t(titleKey);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (key) el.setAttribute('placeholder', t(key));
  });

  document.querySelectorAll('[data-portal-arrow]').forEach((el) => {
    el.textContent = isEn ? '→' : '←';
  });

  const langBtn = document.getElementById('lang-toggle');
  if (langBtn) {
    langBtn.textContent = isEn ? 'فا' : 'EN';
    langBtn.setAttribute('aria-label', isEn ? 'تغییر زبان به فارسی' : 'Switch language to English');
  }
}
