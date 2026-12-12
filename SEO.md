# وضعیت سئو

## دو سایت، دو property

| سایت | آدرس | وضعیت |
|------|-------|--------|
| اصلی (GitHub Pages) | `https://golgashtco-collab.github.io/` | تأیید شد، sitemap ثبت شد، برای ۳ صفحه درخواست ایندکس رفت |
| دوم (FreeMilk) | `https://jumbobag-xs2x.freemilk.app/` | property ساخته شد؛ منتظر **Publish** تا فایل تأیید روی نسخه‌ی عمومی قرار بگیرد |

- فایل تأیید هر دو property یکی است: `google09de071c3f41eea4.html` (چون هر دو با یک حساب گوگل ساخته شده‌اند).
- برای هر دامنه، `canonical` با یک اسکریپت کوچک روی همان میزبان تنظیم می‌شود (روی GitHub به GitHub اشاره می‌کند و روی FreeMilk به FreeMilk).
- `sitemap.xml` برای GitHub و `sitemap-free.xml` برای FreeMilk ساخته شد و هر دو در `robots.txt` اعلام شده‌اند.

## انجام‌شده

- `meta robots`، کارت توییتر، `og:image` و `BreadcrumbList` در همه‌ی صفحه‌ها.
- داده‌ی ساخت‌یافته: `WebSite` + `LocalBusiness` + `Product` + `FAQPage` + `HowTo` + `ContactPage`.
- IndexNow: کلید نصب و ۶ صفحه به Bing/Yandex معرفی شد.

## کار بعدی

1. دکمه‌ی **Project Details → Publish** (نسخه‌ی عمومی FreeMilk را به‌روز می‌کند؛ publish از سمت من فقط پیش‌نمایش خصوصی را عوض می‌کند).
2. بعد از آن: در Search Console روی property دوم **VERIFY** → **Sitemaps** → `https://jumbobag-xs2x.freemilk.app/sitemap-free.xml`
   → **URL Inspection** برای صفحه‌ی اصلی → **Request indexing**.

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

