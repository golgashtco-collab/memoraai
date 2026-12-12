# راهنمای اتصال دامنه‌ی memoraai.ir به سایت

این فایل چک‌لیست کامل و دقیق اتصال دامنه است. دو کار لازم است: یکی **در پنل دامنه** و یکی **در FreeMilk**.
هر دو کار نیاز به دسترسی شما دارند (من به پنل registrar و حساب انتشار سایت دسترسی ندارم).

---

## ۰) وضعیت فعلی (میزبانی رایگان GitHub Pages — فعال)

- سایت همین حالا روی آدرس رایگان بالا است:
  `https://golgashtco-collab.github.io/`
- کد در مخزن عمومی `golgashtco-collab/golgashtco-collab.github.io` است و هر پوش خودکار منتشر می‌شود.
- فایل `CNAME` فعلاً برداشته شده تا لینک `github.io` کار کند؛ بعد از ست‌شدن DNS، با یک خط
  `memoraai.ir` را برمی‌گردانیم تا دامنه به همین سایت وصل شود.
- اگر می‌خواهی انتشار روی FreeMilk هم بماند: `https://jumbobag-xs2x--preview.freemilk.app`

### رکوردهای DNS لازم برای GitHub Pages

| Type | Name | Value |
|------|------|-------|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `golgashtco-collab.github.io` |

پنل nic.ir فقط نیم‌سرور (NS) را عوض می‌کند و این رکوردها را ندارد؛ پس NS دامنه باید به یک سرویس DNS
رایگان وصل شود (Cloudflare یا پنل هاست فعلی). رکوردها همان‌جا وارد می‌شوند.

---

## ۰٫۱) لینک‌های قدیمی FreeMilk

- پیش‌نمایش خصوصی FreeMilk: `https://jumbobag-xs2x--preview.freemilk.app`
- سایت عمومی FreeMilk: `https://jumbobag-xs2x.freemilk.app`

---

## ۰٫۵) در پنل nic.ir (صفحه‌ی NS و Glue) چه چیزی پر کنم؟

### حالت پیشنهادی: NS را به Cloudflare بده (رایگان، و مشکل ریشه حل می‌شود)

1. اول در `cloudflare.com` ثبت‌نام کن → Add site → `memoraai.ir` → پلن **Free**.
2. Cloudflare دو نیم‌سرور می‌دهد، شبیه: `dana.ns.cloudflare.com` و `rob.ns.cloudflare.com`
   (اسم‌ها مال خودت است؛ از صفحه‌ی Cloudflare کپی کن).
3. در همان صفحه‌ی nic.ir که باز کردی:

| ردیف | نام کارگزار (NS) | آی‌پی کارگزار (Glue) |
|------|------------------|------------------------|
| شماره ۱ | ns اول Cloudflare (مثلاً `dana.ns.cloudflare.com`) | **خالی** |
| شماره ۲ | ns دوم Cloudflare (مثلاً `rob.ns.cloudflare.com`) | **خالی** |
| شماره ۳ | خالی | خالی |
| شماره ۴ | خالی | خالی |

**Glue لازم نیست**، چون نام نیم‌سرورها زیر `memoraai.ir` نیست؛ Glue فقط وقتی لازم است که
مثلاً NS را `ns1.memoraai.ir` بگذاری و بخواهی IP همان را هم اعلام کنی. ذخیره کن.
4. سپس **همه‌ی رکوردها** در Cloudflare ساخته می‌شوند:
   `TXT @` = مقدار تأیید FreeMilk، `CNAME @` = `jumbobag-xs2x.freemilk.app` (Proxied)،
   `CNAME www` = `jumbobag-xs2x.freemilk.app` (Proxied)، و `SSL/TLS = Full`.
5. تا ۲۴ ساعت (معمولاً کمتر از ۲ ساعت) فعال می‌شود.

### حالت جایگزین: همان DNS خود nic.ir را نگه دار

- چهار ردیف NS بالا را **خالی** بگذار و ذخیره کن (یعنی DNS خود nic.ir).
- در بخش رکوردهای DNS همان پنل:
  - `CNAME` با نام `www` و مقدار `jumbobag-xs2x.freemilk.app`
  - برای ریشه (`@`) اگر CNAME قبول نکرد: `A` با IP میزبان FreeMilk (باید از پشتیبانی FreeMilk
    گرفته شود) یا ریدایرکت `@` به `https://www.memoraai.ir`
- رکوردهای `MX` و `TXT` فعلی (ایمیل) را پاک نکن.

> ⚠️ اول از همه: در **Project Details** پروژه، دامنه را اضافه کن (`memoraai.ir` و `www.memoraai.ir`)
> و رکورد تأییدش را بگیر؛ بعد DNS را ست کن. سایت را هم یک بار **Publish** کن تا نسخه‌ی عمومی ساخته شود.

---

## ۱) افزودن دامنه در FreeMilk

1. در چت، بالای صفحه **Project Details** را باز کنید.
2. بخش دامنه / Custom domain را انتخاب کنید.
3. `memoraai.ir` را وارد کنید (و اگر پرسید، `www.memoraai.ir` را هم جداگانه اضافه کنید).
4. صفحه یک رکورد یا مقدار تأیید (TXT یا CNAME) نشان می‌دهد؛ همان را در مرحله‌ی ۳ اضافه کنید.

بدون این مرحله، حتی اگر DNS درست باشد، سایت روی دامنه بالا نمی‌آید.

---

## ۲) گزینه‌ی پیشنهادی: DNS را به Cloudflare رایگان بسپارید (تمیزترین راه)

دامنه‌های `ir.` معمولاً CNAME روی ریشه (apex) را قبول نمی‌کنند. Cloudflare این مشکل را رایگان حل می‌کند
(CNAME Flattening)، HTTPS رایگان می‌دهد و بعداً تغییر میزبان هم ساده است.

1. در `cloudflare.com` ثبت‌نام کنید (پلن Free، بدون کارت بانکی).
2. **Add site** → `memoraai.ir` → پلن Free.
3. Cloudflare دو نیم‌سرور می‌دهد، مثلاً `xxx.ns.cloudflare.com` و `yyy.ns.cloudflare.com`.
4. در پنل ثبت‌کننده‌ی دامنه (nic.ir یا نمایندگی مثل ایران‌سرور / میهن‌وب‌هاست) → **Nameservers / DNS** →
   نیم‌سرورها را به همان دو مقدار تغییر دهید.
5. برگردید به Cloudflare → **DNS → Records** و این‌ها را بسازید:

| Type | Name | Content | Proxy |
|------|------|---------|-------|
| CNAME | `@` | `jumbobag-xs2x.freemilk.app` | Proxied |
| CNAME | `www` | `memoraai.ir` | Proxied |
| TXT | `@` | مقدار تأیید FreeMilk (از مرحله ۱) | — |

6. در Cloudflare → **SSL/TLS** → حالت **Full**.
7. منتظر بمانید (۱۰ دقیقه تا ۲۴ ساعت، معمولاً کمتر از ۲ ساعت).

> اگر ایمیل روی دامنه دارید، رکوردهای `MX` و `TXT` (SPF/DKIM) را **پاک نکنید**. Cloudflare در مرحله‌ی
> اسکن، آن‌ها را وارد می‌کند؛ فقط مطمئن شوید کامل هستند.

---

## ۳) گزینه‌ی جایگزین: DNS را در همان پنل ثبت‌کننده نگه دارید

اگر نمی‌خواهید نیم‌سرور عوض شود، در پنل DNS دامنه این رکوردها را اضافه کنید:

| Type | Host / Name | Value |
|------|-------------|-------|
| CNAME | `www` | `jumbobag-xs2x.freemilk.app` |
| CNAME | `preview` (اختیاری) | `jumbobag-xs2x--preview.freemilk.app` |
| TXT | `@` | مقدار تأیید FreeMilk |

برای ریشه (`memoraai.ir` بدون www) سه راه هست:

- **الف) اگر پنل «ALIAS / ANAME / CNAME Flattening» دارد** (بعضی پنل‌های ایرانی دارند):
  `@` → `jumbobag-xs2x.freemilk.app`
- **ب) اگر فقط A Record دارد:** باید IP میزبان را از FreeMilk بگیرید و
  `A @ → IP` بگذارید. این IP ممکن است تغییر کند، پس گزینه‌ی الف بهتر است.
- **ج) اگر ریدایرکت دارد:** `@` را به `https://www.memoraai.ir` ریدایرکت کنید و سایت را با `www` سرو کنید.
  سپس در FreeMilk دامنه را به‌صورت `www.memoraai.ir` ثبت کنید.

---

## ۴) بررسی نهایی (چند دستور ساده)

```bash
# رکوردها درست شده‌اند؟
dig +short memoraai.ir
dig +short www.memoraai.ir
dig +short TXT memoraai.ir

# سایت جواب می‌دهد و HTTPS فعال است؟
curl -I https://memoraai.ir
curl -I https://www.memoraai.ir
```

نتیجه‌ی درست: کد `200` (یا `301/302` برای ریدایرکت www) و گواهی SSL معتبر.

اگر خطای `DNS_PROBE_FINISHED_NXDOMAIN` دیدید: رکورد ثبت نشده یا هنوز منتشر نشده است.
اگر `SSL handshake failed` دیدید: گواهی هنوز صادر نشده؛ چند دقیقه صبر کنید یا دامنه را در FreeMilk
دوباره تأیید کنید.

---

## ۵) نکته‌های سئو بعد از اتصال

1. در **Google Search Console** دامنه‌ی `memoraai.ir` را اضافه کنید (تأیید با رکورد TXT).
2. `https://memoraai.ir/sitemap.xml` را ثبت کنید (فایل sitemap در ریشه‌ی همین پروژه ساخته شده است).
3. لینک `--preview` را جایی منتشر نکنید و در `robots.txt` هم هست که فقط نسخه‌ی اصلی ایندکس شود.
4. در پروفایل کسب‌وکار Google (اگر دارید) آدرس سایت را `https://memoraai.ir` بگذارید.
