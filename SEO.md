# وضعیت سئو

## انجام‌شده

- سایت لایو: `https://golgashtco-collab.github.io/`
- `canonical`، `og:url`، `og:image`، داده‌ی ساخت‌یافته (LocalBusiness / Product / FAQPage) و
  `sitemap.xml` همه به همین آدرس لایو اشاره می‌کنند تا گوگل نسخه‌ی درست را ایندکس کند.
- `robots.txt` مسیر `sitemap.xml` را اعلام می‌کند و چیزی بلاک نشده است.
- کلید IndexNow ساخته شد (`8f3c1d9a7b2e4f6c5a1b3d7e9f2c4a68.txt`) و هر ۶ صفحه به
  `api.indexnow.org` معرفی شدند (بینگ و یاندکس؛ بدون حساب کاربری).
- `sitemap.xml` شامل ۶ صفحه با priority مناسب است.

## Google Search Console (فقط با لاگین گوگل)

1. `search.google.com/search-console` → با حساب گوگل وارد شو.
2. **Add property → URL prefix** → `https://golgashtco-collab.github.io/`
3. روش تأیید **HTML file** → فایل `googleXXXXXXXX.html` را دانلود کن.
4. فایل را در ریشه‌ی پروژه بگذار (کنار `index.html`) و پوش کن.
5. در Search Console **Verify** را بزن.
6. **Sitemaps → Add new sitemap** → `https://golgashtco-collab.github.io/sitemap.xml`
7. بعد از اتصال `memoraai.ir`: یک property دیگر برای `https://memoraai.ir/` بساز و همان sitemap را ثبت کن؛
   در آن زمان `canonical`ها را از `github.io` به `memoraai.ir` برمی‌گردانیم.

> برای دامنه، تأیید با رکورد DNS TXT هم ممکن است، ولی چون DNS دامنه هنوز ست نشده، فعلاً مسیر
> «HTML file» روی آدرس github.io سریع‌ترین راه است.
