# وضعیت سئو

## دو سایت، دو property

| سایت | آدرس | وضعیت |
|------|-------|--------|
| اصلی (GitHub Pages) | `https://golgashtco-collab.github.io/` | تأیید شد، sitemap ثبت شد، برای `/` و `/new.html` و `/used.html` درخواست ایندکس رفت |
| دوم (FreeMilk) | `https://jumbobag-xs2x.freemilk.app/` | **تأیید شد**، `sitemap-free.xml` ثبت شد، برای `/` و `/new.html` درخواست ایندکس رفت |

- فایل تأیید هر دو property یکی است: `google09de071c3f41eea4.html`.
- برای هر دامنه، `canonical` با یک اسکریپت کوچک روی همان میزبان تنظیم می‌شود (روی GitHub به GitHub و روی FreeMilk به FreeMilk).
- `sitemap.xml` برای GitHub و `sitemap-free.xml` برای FreeMilk ساخته شد و هر دو در `robots.txt` اعلام شده‌اند.
- `sitemap-index.xml` هم برای GitHub ساخته شد (فهرست sitemap) و در Search Console ثبت شد.
- وضعیت در Search Console: سایتمپ **FreeMilk** = **Success** و ۵ صفحه شناسایی شد. سایتمپ‌های **GitHub**
  هنوز «Couldn't fetch» نشان می‌دهند، ولی **TEST LIVE URL** روی همان آدرس جواب «URL is available to Google»
  می‌دهد؛ یعنی فایل سالم است و گوگل در خواندن بعدی موفق می‌شود (این وضعیت برای دامنه‌های تازه‌ساخته چند ساعت تا چند روز طول می‌کشد).
- برای `used.html` روی FreeMilk، ثبت درخواست ایندکس دو بار خطای موقت گوگل داد؛ از sitemap ایندکس می‌شود
  و در فرصت بعد دوباره می‌زنیم.

## انجام‌شده

- `meta robots`، کارت توییتر، `og:image` و `BreadcrumbList` در همه‌ی صفحه‌ها.
- داده‌ی ساخت‌یافته: `WebSite` + `LocalBusiness` + `Product` + `FAQPage` + `HowTo` + `ContactPage`.
- IndexNow: کلید نصب و ۶ صفحه به Bing/Yandex معرفی شد.

## کار بعدی

1. چند روز دیگر در Search Console هر دو property را چک کن: **Pages** (وضعیت ایندکس) و **Sitemaps**.
2. اگر `used.html` روی FreeMilk در Pages نیامد، یک‌بار دیگر **Request indexing** بزن (خطای قبلی موقت بود).
3. برای هر دو سایت، محتوای کمی متمایز (قیمت به‌روز، مقاله‌ی اختصاصی) شانس ایندکس‌شدن هر دو را بیشتر می‌کند.

## محتوای جدید (تاریخ ۱۴۰۴/۰۹/۲۸ — 2026-12-18)

چهار مقاله‌ی راهنما برای کلمات کلیدی هدف اضافه شد و از صفحه‌ی اصلی، فوتر همه‌ی صفحات و sitemapها لینک شد:

| صفحه | کلمه‌ی کلیدی هدف | عنوان سئو |
|------|------------------|-----------|
| `jumbo-bag-chist.html` | جامبو بگ چیست، FIBC چیست، بیگ بگ چیست | جامبو بگ چیست؟ راهنمای کامل FIBC، انواع، ابعاد و کاربرد |
| `qeymat-jumbo-bag.html` | قیمت جامبو بگ، قیمت جامبو بگ نو، قیمت جامبو بگ دست دوم | قیمت جامبو بگ نو و دست دوم | عوامل مؤثر بر قیمت |
| `jumbo-bag-dast-dovom.html` | تفاوت جامبو بگ نو و دست دوم، خرید جامبو بگ دست دوم | تفاوت جامبو بگ نو و دست دوم + راهنمای خرید دست دوم |
| `andaze-jumbo-bag.html` | ابعاد جامبو بگ، ابعاد استاندارد جامبو بگ، جدول ابعاد | ابعاد استاندارد جامبو بگ + جدول ابعاد و ظرفیت |

- هر صفحه: `title` و `description` یکتا، `canonical` میزبان‌محور (مثل بقیه‌ها)، OG/Twitter، `BreadcrumbList` + `Article` + `FAQPage`.
- `sitemap.xml` و `sitemap-free.xml` هر دو ۱۰ آدرس دارند و `lastmod` به 2026-12-18 به‌روز شد.
- بخش «راهنمای خرید» در صفحه‌ی اصلی و لینک مقالات در فوتر همه‌ی صفحات اضافه شد (لینک‌سازی داخلی).

## نتیجه‌ی اجرای محتوای جدید (2026-12-19)

- تغییرات روی هر دو ریموت push شد: `origin` (`memoraai`) و `pages` (مخزن `golgashtco-collab.github.io`). انتشار GitHub Pages از کانیت `e88f58a`/`6f499d1` انجام شد و هر چهار مقاله روی `https://golgashtco-collab.github.io/` پاسخ ۲۰۰ می‌دهند.
- `sitemap.xml` دوباره در Search Console ثبت شد (پیام «Sitemap submitted successfully») و هر ۱۰ آدرس در آن است. وضعیت سایتمپ‌های گیت‌هاب هنوز «Couldn't fetch» است ولی Live Test جواب «URL is available to Google» می‌دهد.
- `jumbo-bag-chist.html` در URL Inspection تست شد: «URL is available to Google» و Breadcrumb معتبر. «Request indexing» زده شد. برای سه مقاله‌ی دیگر گوگل موقتاً خطای «Something went wrong» داد؛ فردا دوباره زده می‌شود (از sitemap هم خوانده می‌شوند).
- **Product snippet در صفحه‌ی اصلی نامعتبر بود** (Offer بدون قیمت). با `AggregateOffer` و بازه‌ی قیمت (۸۵۰٬۰۰۰ تا ۲٬۵۰۰٬۰۰۰ تومان) جایگزین شد تا دوباره واجد شرایط نتایج محصول باشد.
- صفحات ایندکس‌شده تا این لحظه: ۳ صفحه؛ ۳ صفحه در صف «Crawled - currently not indexed». مقالات جدید هنوز برای گوگل ناشناخته‌اند و باید چند روز صبر کرد.
- کپی عمومی FreeMilk (`jumbobag-xs2x.freemilk.app`) هنوز بیلد قبلی است و مقالات جدید را ندارد؛ تا زمانی که **Project Details → Publish** زده نشود، فقط پیش‌نمایش خصوصی نسخه‌ی جدید را دارد.

## کارهای بعدی سئو (برای رتبه گرفتن)

1. **لینک خارجی:** نام کسب‌وکار در چند دایرکتوری فارسی (ایران تجارت، نیاز روز، دیوار، گوگل بیزینس پروفایل) با آدرس سایت ثبت شود.
2. **محتوای بیشتر:** صفحه‌ی «جامبو بگ برای سیمان» و «جامبو بگ برای مواد معدنی» (کلمات کلیدی دم‌بلند).
3. **Request Indexing:** برای ۴ صفحه‌ی جدید در Search Console درخواست ایندکس بزن (در پنل خودت).
4. **آمار:** بعد از ۲ تا ۴ هفته، Queries در Search Console را ببین و صفحات را بر اساس کلمات واقعی تقویت کن.

## نکته

دو نسخه محتوای یکسان دارند؛ گوگل ممکن است یکی را اصلی‌تر بداند. برای هر دو، `canonical` روی همان میزبان
تنظیم شده تا هر URL خودش را معرفی کند. اگر بعداً محتوای یکی را کمی متمایز کنیم (مثلاً قیمت‌های به‌روزتر،
مقاله‌ی اختصاصی)، شانس ایندکس‌شدن هر دو بیشتر می‌شود.

## جزئیات فنی

- `meta robots`، کارت توییتر، `og:image` و `BreadcrumbList` در همه‌ی صفحه‌ها.
- داده‌ی ساخت‌یافته: `WebSite` + `LocalBusiness` + `Product` + `FAQPage` (صفحه‌ی اصلی)، `HowTo` (مشخصات فنی)،
  `ContactPage` (تماس).
- `sitemap.xml` و `sitemap-free.xml` با `lastmod` و اولویت.
- وضعیت `sitemap.xml` در Search Console فعلاً «Couldn't fetch» است و دوباره ثبت شد؛ فایل از مرورگر ۲۰۰ برمی‌گردد،
  پس گوگل در بررسی بعدی می‌خواندش.
- **IndexNow:** کلید `8f3c1d9a7b2e4f6c5a1b3d7e9f2c4a68.txt` نصب و ۶ صفحه به Bing/Yandex معرفی شد.
- اگر روزی `memoraai.ir` وصل شد: property سوم برای دامنه، همان sitemap، و برگرداندن `canonical`ها به دامنه.

