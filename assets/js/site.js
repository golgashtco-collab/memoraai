/* =========================================================
   منطق سایت — بدون وابستگی، بدون بیلد
   ========================================================= */
(function () {
  "use strict";

  var cfg = window.SITE_CONFIG || {};
  var FA_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

  /* ---------- کمکی‌ها ---------- */
  function faNum(value) {
    return String(value).replace(/\d/g, function (d) {
      return FA_DIGITS[+d];
    });
  }

  function el(sel, root) {
    return (root || document).querySelector(sel);
  }

  function els(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  function whatsappLink(text) {
    var number = String(cfg.whatsapp || "").replace(/\D/g, "");
    var base = "https://wa.me/" + number;
    if (text) base += "?text=" + encodeURIComponent(text);
    return base;
  }

  /* ---------- توست ---------- */
  var toastTimer = null;
  function toast(message) {
    var node = el("#toast");
    if (!node) {
      node = document.createElement("div");
      node.id = "toast";
      node.className = "toast";
      node.setAttribute("role", "status");
      document.body.appendChild(node);
    }
    node.textContent = message;
    node.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      node.classList.remove("is-visible");
    }, 3200);
  }

  /* ---------- تزریق اطلاعات تماس از config ---------- */
  function applyConfig() {
    els("[data-site]").forEach(function (node) {
      var key = node.getAttribute("data-site");
      if (cfg[key]) node.textContent = cfg[key];
    });

    els("[data-href]").forEach(function (node) {
      var key = node.getAttribute("data-href");
      if (key === "whatsapp") node.href = whatsappLink(node.getAttribute("data-msg") || "");
      else if (key === "tel") node.href = "tel:" + String(cfg.phone || "").replace(/[^\d+]/g, "");
      else if (key === "mobile") node.href = "tel:" + String(cfg.mobile || "").replace(/[^\d+]/g, "");
      else if (key === "email") node.href = "mailto:" + (cfg.email || "");
      else if (cfg[key]) node.href = cfg[key];
    });

    var year = el("[data-year]");
    if (year) year.textContent = "۱۴۰۵";
  }

  /* ---------- منوی موبایل ---------- */
  function initNav() {
    var toggle = el("#navToggle");
    var nav = el("#nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    var current = location.pathname.split("/").pop() || "index.html";
    els("a", nav).forEach(function (link) {
      var href = link.getAttribute("href");
      if (href === current) link.classList.add("is-active");
    });

    // نوار تماس چسبیده به پایین در موبایل
    if (window.matchMedia("(max-width: 720px)").matches && !el(".mobile-bar")) {
      var bar = document.createElement("div");
      bar.className = "mobile-bar";
      bar.innerHTML =
        '<a class="btn btn--primary" data-href="tel" href="tel:09107426073">تماس تلفنی</a>' +
        '<a class="btn btn--accent" data-href="whatsapp" data-msg="سلام، برای جامبو بگ استعلام قیمت می‌خواهم." href="contact.html">واتساپ</a>';
      document.body.appendChild(bar);
      applyConfig();
    }
  }

  /* ---------- فیلتر محصولات ---------- */
  function initFilters() {
    var chips = els("[data-filter]");
    if (!chips.length) return;
    var items = els("[data-group]");

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        chips.forEach(function (c) { c.classList.remove("is-active"); });
        chip.classList.add("is-active");
        var key = chip.getAttribute("data-filter");
        items.forEach(function (item) {
          var tags = (item.getAttribute("data-group") || "").split(" ");
          var show = key === "all" || tags.indexOf(key) !== -1;
          item.style.display = show ? "" : "none";
        });
      });
    });
  }

  /* ---------- لیست استعلام (localStorage) ---------- */
  var QUOTE_KEY = "jumbobag_quote_v1";

  function getQuote() {
    try {
      var raw = window.localStorage.getItem(QUOTE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function setQuote(list) {
    try { window.localStorage.setItem(QUOTE_KEY, JSON.stringify(list)); } catch (e) {}
    renderQuoteChip();
    renderQuoteList();
  }

  function addToQuote(item) {
    var list = getQuote();
    var exists = list.some(function (row) { return row.id === item.id; });
    if (exists) {
      list = list.filter(function (row) { return row.id !== item.id; });
      toast("«" + item.name + "» از لیست استعلام حذف شد.");
    } else {
      list.push(item);
      toast("«" + item.name + "» به لیست استعلام اضافه شد.");
    }
    setQuote(list);
    markQuoteButtons();
  }

  function renderQuoteChip() {
    var chip = el("#quoteChip");
    var count = el("#quoteCount");
    if (!chip || !count) return;
    var n = getQuote().length;
    count.textContent = faNum(n);
    chip.hidden = n === 0;
  }

  function renderQuoteList() {
    var box = el("#quoteList");
    if (!box) return;
    var list = getQuote();

    if (!list.length) {
      box.innerHTML =
        '<p class="hint" style="margin:0">هنوز محصولی انتخاب نشده است. از صفحه‌ی ' +
        '<a href="new.html">جامبو بگ نو</a> یا <a href="used.html">دست دوم</a> ' +
        "مورد دلخواه را اضافه کنید.</p>";
      return;
    }

    box.innerHTML = list
      .map(function (row) {
        return (
          '<div class="quote-row" style="display:flex;justify-content:space-between;gap:.75rem;' +
          'align-items:center;padding:.5rem 0;border-bottom:1px dashed var(--line)">' +
          "<span style=\"font-size:.86rem\">" + row.name +
          ' <small style="color:var(--ink-3)">' + (row.spec || "") + "</small></span>" +
          '<button type="button" class="chip" data-remove="' + row.id +
          '" style="font-size:.75rem;padding:.2em .7em">حذف</button></div>'
        );
      })
      .join("");

    els("[data-remove]", box).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-remove");
        setQuote(getQuote().filter(function (row) { return row.id !== id; }));
        markQuoteButtons();
      });
    });
  }

  function markQuoteButtons() {
    var list = getQuote();
    els("[data-quote-add]").forEach(function (btn) {
      var id = btn.getAttribute("data-quote-add");
      var active = list.some(function (row) { return row.id === id; });
      btn.classList.toggle("btn--primary", active);
      btn.classList.toggle("btn--ghost", !active);
      btn.textContent = active ? "در لیست ✓" : "افزودن به استعلام";
    });
  }

  function initQuoteButtons() {
    els("[data-quote-add]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        addToQuote({
          id: btn.getAttribute("data-quote-add"),
          name: btn.getAttribute("data-name") || "محصول",
          spec: btn.getAttribute("data-spec") || ""
        });
      });
    });
    renderQuoteChip();
    renderQuoteList();
    markQuoteButtons();
  }

  /* ---------- محاسبه‌گر کیسه ---------- */
  function initCalculator() {
    var form = el("#calcForm");
    if (!form) return;

    var outputs = {
      volume: el("#calcVolume"),
      weight: el("#calcWeight"),
      count: el("#calcCount"),
      total: el("#calcTotal")
    };

    function num(id) {
      var input = el("#" + id);
      var value = input ? parseFloat(String(input.value).replace(/[^\d.]/g, "")) : NaN;
      return isFinite(value) ? value : 0;
    }

    function compute() {
      var l = num("calcL"), w = num("calcW"), h = num("calcH");
      var density = num("calcDensity") || 600;
      var tons = num("calcTons");

      var volumeLiters = (l * w * h) / 1000;            // سانتی‌متر مکعب → لیتر
      var fillWeight = (l * w * h / 1000000) * density;  // متر مکعب × چگالی (kg/m³)
      var count = fillWeight > 0 ? Math.ceil((tons * 1000) / fillWeight) : 0;

      outputs.volume.textContent = faNum(Math.round(volumeLiters).toLocaleString("en-US")) + " لیتر";
      outputs.weight.textContent = faNum(Math.round(fillWeight).toLocaleString("en-US")) + " کیلوگرم";
      outputs.count.textContent = faNum(count.toLocaleString("en-US")) + " عدد";
      outputs.total.textContent = faNum((volumeLiters * count / 1000).toFixed(1)) + " متر مکعب";
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      compute();
      toast("محاسبه انجام شد. برای تأیید نهایی با ما تماس بگیرید.");
    });

    els("input", form).forEach(function (input) {
      input.addEventListener("input", compute);
    });

    compute();
  }

  /* ---------- فرم استعلام ---------- */
  function initOrderForm() {
    var form = el("#orderForm");
    if (!form) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!form.reportValidity()) return;

      var data = new FormData(form);
      var lines = ["درخواست استعلام — " + (cfg.brand || "جامبو بگ")];
      lines.push("نام: " + (data.get("name") || "-"));
      lines.push("موبایل: " + (data.get("mobile") || "-"));
      lines.push("نوع: " + (data.get("type") || "-"));
      if (data.get("size")) lines.push("ابعاد: " + data.get("size"));
      if (data.get("qty")) lines.push("تعداد: " + data.get("qty"));
      if (data.get("city")) lines.push("شهر: " + data.get("city"));
      if (data.get("note")) lines.push("توضیحات: " + data.get("note"));

      var quote = getQuote();
      if (quote.length) {
        lines.push("— موارد انتخابی از سایت —");
        quote.forEach(function (row) {
          lines.push("• " + row.name + (row.spec ? " (" + row.spec + ")" : ""));
        });
      }

      var text = lines.join("\n");
      var target = el("#orderResult");
      var wa = whatsappLink(text);

      window.open(wa, "_blank");

      if (target) {
        target.hidden = false;
        target.innerHTML =
          '<p style="margin:0 0 .5rem;font-size:.87rem">واتساپ در پنجره‌ی جدید باز شد. ' +
          "اگر باز نشد، متن زیر را کپی کنید و برای ما بفرستید:</p>" +
          '<textarea readonly style="min-height:150px;font-size:.85rem">' +
          text.replace(/</g, "&lt;") +
          "</textarea>" +
          '<div style="display:flex;gap:.5rem;flex-wrap:wrap;margin-top:.6rem">' +
          '<a class="btn btn--primary btn--sm" href="' + wa + '" target="_blank" rel="noopener">باز کردن واتساپ</a>' +
          '<a class="btn btn--ghost btn--sm" data-href="email" ' +
          'href="mailto:' + (cfg.email || "") + '?subject=' +
          encodeURIComponent("درخواست استعلام جامبو بگ") + '&body=' +
          encodeURIComponent(text) + '">ارسال با ایمیل</a></div>';
      }
    });
  }

  /* ---------- انیمیشن ورود ---------- */
  function initReveal() {
    var nodes = els(".reveal");
    if (!nodes.length) return;

    if (!("IntersectionObserver" in window)) {
      nodes.forEach(function (node) { node.classList.add("is-in"); });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    nodes.forEach(function (node) { observer.observe(node); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyConfig();
    initNav();
    initFilters();
    initQuoteButtons();
    initCalculator();
    initOrderForm();
    initReveal();
  });
})();
