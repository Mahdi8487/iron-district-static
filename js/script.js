/*
  script.js — همهٔ بخش‌های تعاملی سایت آیرون دیستریکت (JavaScript ساده، بدون کتابخانه).

  فهرست بخش‌ها:
    ۱. منوی موبایل
    ۲. نوار متحرک (توقف / پخش)
    ۳. شمارندهٔ «باشگاه به روایت اعداد»
    ۴. فرم ثبت‌نام و خلاصهٔ پلن
    ۵. انیمیشن چرخش سر در Hero
    ۶. تصویر جایگزین وقتی عکسی لود نشود
*/

(function () {
  'use strict';

  // ---------- ابزارهای مشترک ----------

  // عددهای فارسی: 1200 -> ۱٬۲۰۰
  var persianNumber = new Intl.NumberFormat('fa-IR');
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // ======================================================================
  // ۱. منوی موبایل
  // ======================================================================
  (function initMenu() {
    var header = document.querySelector('header');
    var button = document.querySelector('button[aria-controls="mobile-menu"]');
    var menu = document.getElementById('mobile-menu');
    if (!header || !button || !menu) return;

    function setMenu(open) {
      menu.hidden = !open; // خاصیت hidden منو را نشان یا پنهان می‌کند
      button.setAttribute('aria-expanded', String(open));
      button.textContent = open ? 'بستن منو' : 'منو';
    }

    button.addEventListener('click', function () {
      setMenu(menu.hidden); // اگر پنهان بود باز شود و برعکس
    });

    // با زدن Escape منو بسته می‌شود و فوکوس به دکمه برمی‌گردد
    header.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !menu.hidden) {
        setMenu(false);
        button.focus();
      }
    });

    // با کلیک بیرون از هدر یا کلیک روی لینک‌های منو، منو خودکار بسته می‌شود
    document.addEventListener('click', function (event) {
      if (!menu.hidden && !header.contains(event.target)) {
        setMenu(false);
      }
    });

    menu.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        setMenu(false);
      }
    });

    // هنگام بزرگ شدن پنجره به اندازهٔ لپ‌تاپ، منوی موبایل خودکار بسته می‌شود
    var desktopQuery = window.matchMedia('(min-width: 1024px)');
    function handleResize(e) {
      if (e.matches && !menu.hidden) setMenu(false);
    }
    if (desktopQuery.addEventListener) {
      desktopQuery.addEventListener('change', handleResize);
    }
  })();

  // ======================================================================
  // ۲. نوار متحرک (دکمهٔ توقف / پخش)
  // ======================================================================
  (function initTicker() {
    var track = document.querySelector('.animate-marquee');
    var button = track && track.parentElement.querySelector('button');
    if (!track || !button) return;

    var PAUSE_ICON = 'M5 4h3v12H5zm7 0h3v12h-3z';
    var PLAY_ICON = 'm6 3 11 7-11 7z';
    var paused = false;

    button.addEventListener('click', function () {
      paused = !paused;
      track.style.animationPlayState = paused ? 'paused' : 'running';
      button.setAttribute('aria-label', paused ? 'پخش نوار متحرک' : 'توقف نوار متحرک');
      button.querySelector('path').setAttribute('d', paused ? PLAY_ICON : PAUSE_ICON);
    });
  })();

  // ======================================================================
  // ۳. شمارندهٔ «باشگاه به روایت اعداد»
  //    وقتی بخش وارد صفحه شد، اعداد از صفر تا مقدار نهایی بالا می‌روند.
  // ======================================================================
  (function initCounters() {
    var counters = document.querySelectorAll('[data-counter]');
    if (!counters.length || !('IntersectionObserver' in window) || reducedMotion.matches) return;

    var DURATION = 1050; // میلی‌ثانیه

    function show(progress) {
      counters.forEach(function (el) {
        var value = Number(el.dataset.value);
        var plus = el.dataset.more === 'true' ? '+' : '';
        el.textContent = persianNumber.format(Math.round(value * progress)) + plus;
      });
    }

    var observer = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      observer.disconnect();
      var start = performance.now();

      function tick(now) {
        var elapsed = Math.min(1, (now - start) / DURATION);
        show(1 - Math.pow(1 - elapsed, 3)); // شروع سریع و پایان آرام
        if (elapsed < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }, { threshold: 0.3 });

    observer.observe(counters[0].closest('dl'));
  })();

  // ======================================================================
  // ۴. فرم ثبت‌نام و خلاصهٔ پلن
  // ======================================================================
  (function initRegister() {
    var form = document.getElementById('register-form');
    var summary = document.getElementById('plan-summary');
    var status = document.getElementById('register-status');
    if (!form || !summary || !status) return;

    // اطلاعات پلن‌ها. برای تغییر قیمت یا امکانات، فقط همین‌جا را عوض کن
    // (و در صفحهٔ membership.html هم متن را عوض کن).
    var plans = [
      { id: 'base', name: 'عضویت پایه', price: 590000, features: ['دسترسی کامل به باشگاه', 'تمرین آزاد در ساعات کاری', 'جلسهٔ آشنایی اعضای جدید'] },
      { id: 'pro', name: 'عضویت حرفه‌ای', price: 990000, features: ['تمام امکانات عضویت پایه', 'تمرین گروهی نامحدود', 'ارزیابی ماهانهٔ پیشرفت'] },
      { id: 'elite', name: 'عضویت ویژه', price: 1590000, features: ['تمام امکانات عضویت حرفه‌ای', 'دو جلسهٔ خصوصی در ماه', 'برنامهٔ تمرینی اختصاصی'] }
    ];

    var select = form.querySelector('select[name="plan"]');
    var nameEl = summary.querySelector('[data-plan-name]');
    var priceEl = summary.querySelector('[data-plan-price]');
    var listEl = summary.querySelector('[data-plan-features]');

    var STATUS_HIDDEN = 'sr-only';
    var STATUS_VISIBLE = 'border-s-2 border-lime bg-night p-4 text-sm leading-relaxed';

    function formatPrice(price) {
      return persianNumber.format(price) + ' تومان';
    }

    function currentPlan() {
      return plans.find(function (p) { return p.id === select.value; }) || plans[1];
    }

    // خلاصهٔ پلن سمت چپ فرم را با پلن انتخاب‌شده به‌روز می‌کند
    function updateSummary() {
      var plan = currentPlan();
      nameEl.textContent = plan.name;
      priceEl.textContent = formatPrice(plan.price) + ' برای یک ماه';
      listEl.innerHTML = '';
      plan.features.forEach(function (feature) {
        var li = document.createElement('li');
        li.textContent = '• ' + feature;
        listEl.appendChild(li);
      });
    }

    function hidePreview() {
      status.className = STATUS_HIDDEN;
      status.textContent = '';
    }

    // پلن از آدرس صفحه خوانده می‌شود: register.html?plan=elite
    var incoming = new URLSearchParams(window.location.search).get('plan');
    var found = plans.find(function (p) { return p.id === incoming; });
    select.value = found ? found.id : 'pro';
    updateSummary();

    select.addEventListener('change', updateSummary);

    // هر تغییری در فرم، پیام پیش‌نمایش قبلی را پنهان می‌کند
    form.addEventListener('input', hidePreview);
    form.addEventListener('change', hidePreview);

    // فرم فقط وقتی به اینجا می‌رسد که همهٔ فیلدها درست پر شده باشند
    form.addEventListener('submit', function (event) {
      event.preventDefault(); // صفحه را دوباره بارگذاری نکن؛ چیزی هم ارسال نمی‌شود
      var plan = currentPlan();
      status.className = STATUS_VISIBLE;
      status.textContent = 'پیش‌نمایش ' + plan.name + ' با تعرفهٔ ' + formatPrice(plan.price) + ' آماده است. ثبت‌نام یا پرداختی انجام نشده است.';
    });
  })();

  // ======================================================================
  // ۵. انیمیشن چرخش سر در Hero
  //    ۹ تصویر روی هم قرار دارند. موقعیت فعلی (مثلاً ۳٫۴) مشخص می‌کند
  //    کدام دو تصویر دیده شوند و opacity هرکدام چقدر باشد.
  // ======================================================================
  (function initHero() {
    var hero = document.getElementById('hero');
    var container = hero && hero.querySelector('[data-hero-frames]');
    if (!hero || !container) return;

    var images = Array.prototype.slice.call(container.querySelectorAll('img'));
    var FRAME_COUNT = images.length;     // تعداد فریم‌ها
    var LAST = FRAME_COUNT - 1;
    var FRAMES_PER_SECOND = 18;          // سرعت: عدد بزرگ‌تر = سریع‌تر
    var TAP_MOVE_LIMIT = 10;             // حداکثر حرکت انگشت (پیکسل) که هنوز «تپ» حساب شود

    var progress = 0;   // موقعیت فعلی بین 0 تا LAST
    var target = 0;     // مقصد: 0 (فریم اول) یا LAST (فریم آخر)
    var rafId = 0;
    var lastTime = 0;
    var ready = false;

    // نمایش: فریم پایین کامل، فریم بالایی با opacity برابر قسمت اعشاری
    function render() {
      var base = Math.floor(progress);
      var mix = progress - base;
      images.forEach(function (img, i) {
        img.style.opacity = i === base ? '1' : i === base + 1 ? String(mix) : '0';
      });
    }

    function tick(time) {
      var dt = Math.min((time - lastTime) / 1000, 0.05); // سقف 50ms تا بعد از تب غیرفعال پرش نکند
      lastTime = time;
      var step = FRAMES_PER_SECOND * dt;
      var diff = target - progress;

      if (Math.abs(diff) <= step) { // به مقصد رسیدیم
        progress = target;
        render();
        rafId = 0;
        return;
      }
      progress += (diff > 0 ? 1 : -1) * step;
      render();
      rafId = requestAnimationFrame(tick);
    }

    // اگر انیمیشن در حال اجرا نیست، شروعش کن (هیچ‌وقت دو انیمیشن هم‌زمان نداریم)
    function start() {
      if (!ready || reducedMotion.matches || rafId) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    }

    function goTo(value) {
      target = value;
      start();
    }

    // Preload: همهٔ فریم‌ها را قبل از شروع انیمیشن لود می‌کنیم
    Promise.all(images.map(function (img) {
      return new Promise(function (resolve, reject) {
        var loader = new Image();
        loader.onload = resolve;
        loader.onerror = function () { reject(new Error('frame failed: ' + img.src)); };
        loader.src = img.src;
      });
    })).then(function () {
      ready = true;
      if (target !== progress) start(); // اگر کاربر هنگام لود موس را آورده بود
    }).catch(function () {
      // یک فریم لود نشد: تصویر اصلی Hero را نشان بده
      container.hidden = true;
      var fallback = hero.querySelector('[data-hero-fallback]');
      if (fallback) fallback.hidden = false;
    });

    // اگر کاربر حرکت کمتر خواسته، انیمیشن اجرا نمی‌شود
    reducedMotion.addEventListener('change', function () {
      if (reducedMotion.matches) {
        cancelAnimationFrame(rafId);
        rafId = 0;
        progress = target = 0;
        render();
      }
    });

    // دسکتاپ: فقط موس (لمس هم pointerenter می‌سازد، پس نوع اشاره‌گر را چک می‌کنیم)
    hero.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') goTo(LAST); });
    hero.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') goTo(0); });

    // موبایل: تپ کوتاه = چرخش، تپ دوم = بازگشت. اگر انگشت حرکت کند (اسکرول) اتفاقی نمی‌افتد.
    var touchStart = null;
    hero.addEventListener('pointerdown', function (e) {
      touchStart = e.pointerType === 'mouse' ? null : { x: e.clientX, y: e.clientY };
    });
    hero.addEventListener('pointerup', function (e) {
      if (!touchStart || e.pointerType === 'mouse') return;
      var moved = Math.hypot(e.clientX - touchStart.x, e.clientY - touchStart.y);
      touchStart = null;
      if (moved > TAP_MOVE_LIMIT) return;
      if (e.target.closest('a, button')) return; // دکمه‌ها و لینک‌های Hero کار خودشان را بکنند
      goTo(target === LAST ? 0 : LAST);
    });
    hero.addEventListener('pointercancel', function () { touchStart = null; });

    if (reducedMotion.matches) render();
  })();

  // ======================================================================
  // ۶. تصویر جایگزین وقتی عکسی لود نشود
  // ======================================================================
  (function initImageFallback() {
    var PLACEHOLDER = 'grid place-items-center bg-[#202020] bg-[repeating-linear-gradient(130deg,transparent_0px,transparent_30px,#ffffff08_31px,#ffffff08_32px)]';
    var LABEL = 'text-sm font-semibold rounded bg-night px-3 py-2 text-paper';

    function replaceWithPlaceholder(img) {
      if (img.closest('[data-hero-frames]')) return; // فریم‌های Hero مدیریت جداگانه دارند
      var box = document.createElement('div');
      box.className = img.className + ' ' + PLACEHOLDER;
      if (img.alt) { box.setAttribute('role', 'img'); box.setAttribute('aria-label', img.alt); }
      var label = document.createElement('span');
      label.className = LABEL;
      label.textContent = 'تصویر در دسترس نیست';
      box.appendChild(label);
      img.replaceWith(box);
    }

    document.querySelectorAll('img').forEach(function (img) {
      if (img.complete && img.naturalWidth === 0 && img.getAttribute('loading') !== 'lazy') {
        replaceWithPlaceholder(img); // قبلاً خطا داده
      } else {
        img.addEventListener('error', function () { replaceWithPlaceholder(img); });
      }
    });
  })();
})();
