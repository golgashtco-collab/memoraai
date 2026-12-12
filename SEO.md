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

