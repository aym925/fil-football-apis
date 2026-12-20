/* ==========================================================================
   FIL — Behaviour
   لا مكتبات خارجية. كل شيء هنا يعمل من file:// أيضًا.
   ========================================================================== */

(function () {
  "use strict";

  var D = window.FIL_DATA || { APIS: [], CATS: [] };
  var APIS = D.APIS, CATS = D.CATS;
  var PAGE = document.body.dataset.page || "home";
  var LANG = localStorage.getItem("fil-lang") || "ar";

  var T = {
    ar: {
      results: function (n) { return n + " واجهة"; },
      noResults: "لا شيء يطابق هذا الفلتر",
      noResultsBody: "جرّب كلمة أعم أو أزل الفلاتر. الفهرس كامل، والمطابقة تبحث في الاسم والوصف والدوري.",
      reset: "إزالة الفلاتر",
      loading: "نُرتّب الفهرس",
      errTitle: "تعذّر تحميل الفهرس",
      errBody: "ملف البيانات لم يُقرأ. افتح الصفحة من المجلد كاملًا وتأكد أن assets/js/data.js موجود.",
      retry: "أعد المحاولة",
      notFound: "لا واجهة بهذا المعرّف",
      notFoundBody: "الرابط يشير إلى معرّف غير موجود في الفهرس. ارجع إلى القائمة واختر من هناك.",
      backCatalog: "إلى الفهرس",
      copy: "نسخ",
      copied: "نُسخ",
      authNone: "بلا مفتاح",
      authFree: "مفتاح مجاني",
      corsYes: "مدعوم",
      corsNo: "مغلق",
      run: "نفّذ الطلب",
      running: "جارٍ التنفيذ",
      runErr: "فشل الطلب",
      runErrBody: "المتصفح منع الطلب (CORS) أو الشبكة لم تستجب. جرّب الرابط في تبويب جديد للتأكد، أو نفّذه من الخادم.",
      empty: "لا نتيجة بعد",
      emptyBody: "اضغط «نفّذ الطلب» لترى الاستجابة الحقيقية من المزوّد، كما تصل إلى متصفحك.",
      reqErr: "أدخل رابطًا صحيحًا يبدأ بـ https://"
    },
    en: {
      results: function (n) { return n + (n === 1 ? " API" : " APIs"); },
      noResults: "Nothing matches this filter",
      noResultsBody: "Try a broader word or clear the filters. The index is complete; matching searches name, description and league.",
      reset: "Clear filters",
      loading: "Ordering the index",
      errTitle: "The index failed to load",
      errBody: "The data file could not be read. Open the page from the full folder and check that assets/js/data.js exists.",
      retry: "Try again",
      notFound: "No API with that id",
      notFoundBody: "This link points to an id that is not in the index. Go back to the list and pick from there.",
      backCatalog: "Back to the index",
      copy: "Copy",
      copied: "Copied",
      authNone: "No key",
      authFree: "Free key",
      corsYes: "Allowed",
      corsNo: "Closed",
      run: "Send request",
      running: "Sending",
      runErr: "Request failed",
      runErrBody: "The browser blocked it (CORS) or the network did not answer. Open the URL in a new tab to check, or send it from a server.",
      empty: "No result yet",
      emptyBody: "Press “Send request” to see the real response from the provider, exactly as it reaches your browser.",
      reqErr: "Enter a valid URL starting with https://"
    }
  };

  function t(k) { return T[LANG][k]; }
  function tx(obj) { return obj ? (obj[LANG] || obj.ar || "") : ""; }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function catLabel(id) {
    var c = CATS.filter(function (x) { return x.id === id; })[0];
    return c ? c[LANG] || c.ar : id;
  }
  function pad(n) { return String(n).length < 2 ? "0" + n : String(n); }

  /* ---------------- language ---------------- */
  function applyLang(l) {
    LANG = l;
    localStorage.setItem("fil-lang", l);
    document.documentElement.lang = l;
    document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-lang-set]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.langSet === l));
    });
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = T[l][el.dataset.i18n];
      if (typeof v === "string") el.textContent = v;
    });
    render();
  }

  /* ---------------- components ---------------- */
  function cardHTML(api, i) {
    var tags = api.cats.slice(0, 3).map(function (c) {
      return '<span class="pill">' + esc(catLabel(c)) + "</span>";
    }).join("");
    return (
      '<article class="card">' +
        '<div class="card__top">' +
          '<div><div class="card__idx">' + pad(i + 1) + "</div>" +
          '<h3 class="card__name"><a href="api.html?id=' + esc(api.id) + '">' + esc(api.name) + '</a></h3></div>' +
          '<span class="pill ' + (api.auth === "none" ? "pill--ok" : "pill--off") + '">' +
            '<span class="pill__dot"></span>' + (api.auth === "none" ? t("authNone") : t("authFree")) +
          "</span>" +
        "</div>" +
        '<p class="card__desc">' + esc(tx(api.desc)) + "</p>" +
        '<div class="tags">' + tags + "</div>" +
        '<div class="card__meta">' +
          '<div class="card__meta-row"><span class="card__meta-k">CORS</span><span class="card__meta-v">' +
            (api.cors ? t("corsYes") : t("corsNo")) + "</span></div>" +
          '<div class="card__meta-row"><span class="card__meta-k">HTTPS</span><span class="card__meta-v">' +
            (api.https ? "yes" : "no") + "</span></div>" +
        "</div>" +
        '<div class="card__foot">' +
          '<a class="btn btn--quiet btn--sm" href="api.html?id=' + esc(api.id) + '">' +
            (LANG === "ar" ? "التفاصيل" : "Details") + filIcon(LANG === "ar" ? "arrow-left" : "arrow-right") + "</a>" +
          '<a class="micro mono dim" href="' + esc(api.url) + '" target="_blank" rel="noopener">' +
            esc(api.url.replace(/^https?:\/\//, "").split("/")[0]) + "</a>" +
        "</div>" +
      "</article>"
    );
  }

  function stateHTML(kind, title, body, actionHTML) {
    var icon = kind === "error" ? "alert" : "inbox";
    return (
      '<div class="state' + (kind === "error" ? " state--error" : "") + '">' +
        '<div class="state__icon">' + filIcon(icon) + "</div>" +
        "<h3>" + esc(title) + "</h3><p>" + esc(body) + "</p>" +
        (actionHTML || "") +
      "</div>"
    );
  }

  function skeletonHTML(n) {
    var out = "";
    for (var i = 0; i < n; i++) {
      out += '<div class="skeleton"><div class="sk-line"></div><div class="sk-line"></div><div class="sk-line"></div><div class="sk-line"></div></div>';
    }
    return out;
  }

  /* ---------------- catalog ---------------- */
  var F = { q: "", cat: "all", auth: "none", sort: "name" };

  function renderCatalog() {
    var host = document.getElementById("catalog");
    if (!host) return;
    if (!APIS || !APIS.length) {
      host.innerHTML = stateHTML("error", t("errTitle"), t("errBody"),
        '<button class="btn btn--ghost btn--sm" onclick="location.reload()">' + t("retry") + "</button>");
      return;
    }
    var q = F.q.trim().toLowerCase();
    var list = APIS.filter(function (a) {
      if (F.auth === "none" && a.auth !== "none") return false;
      if (F.auth === "free" && a.auth !== "free") return false;
      if (F.cat !== "all" && a.cats.indexOf(F.cat) === -1) return false;
      if (!q) return true;
      var hay = (a.name + " " + tx(a.desc) + " " + tx(a.coverage) + " " + a.cats.map(catLabel).join(" ")).toLowerCase();
      return hay.indexOf(q) !== -1;
    });
    if (F.sort === "name") list.sort(function (a, b) { return a.name.localeCompare(b.name); });
    if (F.sort === "cats") list.sort(function (a, b) { return b.cats.length - a.cats.length; });

    var count = document.getElementById("catalog-count");
    if (count) count.textContent = t("results")(list.length);

    if (!list.length) {
      host.innerHTML = stateHTML("empty", t("noResults"), t("noResultsBody"),
        '<button class="btn btn--ghost btn--sm" data-reset>' + t("reset") + "</button>");
      var r = host.querySelector("[data-reset]");
      if (r) r.addEventListener("click", resetFilters);
      return;
    }
    host.innerHTML = '<div class="grid-api">' + list.map(cardHTML).join("") + "</div>";
  }

  function resetFilters() {
    F = { q: "", cat: "all", auth: "none", sort: "name" };
    var inp = document.getElementById("q");
    if (inp) inp.value = "";
    document.querySelectorAll("[data-cat]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.cat === "all"));
    });
    document.querySelectorAll("[data-auth]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.auth === "none"));
    });
    renderCatalog();
  }

  function wireCatalog() {
    var inp = document.getElementById("q");
    if (inp) inp.addEventListener("input", function () { F.q = inp.value; renderCatalog(); });
    document.querySelectorAll("[data-cat]").forEach(function (b) {
      b.addEventListener("click", function () {
        F.cat = b.dataset.cat;
        document.querySelectorAll("[data-cat]").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        renderCatalog();
      });
    });
    document.querySelectorAll("[data-auth]").forEach(function (b) {
      b.addEventListener("click", function () {
        F.auth = b.dataset.auth;
        document.querySelectorAll("[data-auth]").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        renderCatalog();
      });
    });
    var sort = document.getElementById("sort");
    if (sort) sort.addEventListener("change", function () { F.sort = sort.value; renderCatalog(); });
  }

  /* ---------------- detail ---------------- */
  function renderDetail() {
    var host = document.getElementById("detail-body");
    if (!host) return;
    var id = new URLSearchParams(location.search).get("id");
    var api = APIS.filter(function (a) { return a.id === id; })[0];
    if (!api) {
      host.innerHTML = stateHTML("error", t("notFound"), t("notFoundBody"),
        '<a class="btn btn--ghost btn--sm" href="apis.html">' + t("backCatalog") + "</a>");
      var h1 = document.getElementById("detail-title");
      if (h1) h1.textContent = t("notFound");
      return;
    }
    document.title = api.name + " — FIL";
    var h1 = document.getElementById("detail-title");
    if (h1) h1.textContent = api.name;
    var lede = document.getElementById("detail-lede");
    if (lede) lede.textContent = tx(api.desc);

    var pills = '<div class="tags">' + api.cats.map(function (c) {
      return '<span class="pill">' + esc(catLabel(c)) + "</span>";
    }).join("") + '<span class="pill ' + (api.auth === "none" ? "pill--ok" : "pill--off") + '"><span class="pill__dot"></span>' +
      (api.auth === "none" ? t("authNone") : t("authFree")) + "</span></div>";
    var pillHost = document.getElementById("detail-pills");
    if (pillHost) {
      pillHost.innerHTML = pills +
        '<div class="detail__actions"><a class="btn btn--primary" href="' + esc(api.docs) +
        '" target="_blank" rel="noopener">' +
        (LANG === "ar" ? "افتح الوثائق" : "Open the docs") + filIcon("arrow-up-right") + "</a>" +
        '<a class="btn btn--ghost" href="playground.html">' +
        (LANG === "ar" ? "جرّبها في الملعب" : "Try it in the playground") + "</a></div>";
    }

    var sample = api.sample || api.url;
    var curl = "curl -s '" + sample + "' \\\n  -H 'accept: application/json' | head -c 400";
    var js = "const res = await fetch(\"" + sample + "\");\nif (!res.ok) throw new Error(res.status);\nconst data = await res.json();\nconsole.log(data);";
    var py = "import httpx\n\nr = httpx.get(\"" + sample + "\", timeout=10)\nr.raise_for_status()\nprint(r.json())";

    host.innerHTML =
      '<div class="detail__grid">' +
        "<div>" +
          '<div class="panel"><h2>' + (LANG === "ar" ? "جرّبه الآن" : "Try it now") + "</h2>" +
            '<div class="code" data-tabs>' +
              '<div class="tabs" role="tablist">' +
                '<button class="tab" role="tab" aria-selected="true" data-tab="curl">curl</button>' +
                '<button class="tab" role="tab" aria-selected="false" data-tab="js">JavaScript</button>' +
                '<button class="tab" role="tab" aria-selected="false" data-tab="py">Python</button>' +
              "</div>" +
              '<div data-pane="curl"><pre>' + esc(curl) + "</pre></div>" +
              '<div data-pane="js" hidden><pre>' + esc(js) + "</pre></div>" +
              '<div data-pane="py" hidden><pre>' + esc(py) + "</pre></div>" +
            "</div>" +
            '<p class="micro dim" style="margin-block-start:var(--s-4)">' +
              (LANG === "ar"
                ? "الرابط أعلاه هو نقطة البداية الموصى بها من التوثيق. غيّر المعاملات حسب حاجتك."
                : "The URL above is the documented starting point. Change the parameters to fit your need.") +
            "</p>" +
          "</div>" +
          '<div class="panel"><h2>' + (LANG === "ar" ? "ملاحظة عملية" : "Field note") + "</h2>" +
            '<p class="small" style="color:var(--c-ink-soft)">' + esc(tx(api.note)) + "</p></div>" +
        "</div>" +
        "<aside>" +
          '<div class="panel"><h2>' + (LANG === "ar" ? "المواصفات" : "Specification") + "</h2>" +
            '<div class="kv">' +
              row("Auth", api.auth === "none" ? t("authNone") : t("authFree")) +
              row("HTTPS", api.https ? "yes" : "no") +
              row("CORS", api.cors ? t("corsYes") : t("corsNo")) +
              row(LANG === "ar" ? "التغطية" : "Coverage", tx(api.coverage)) +
              row(LANG === "ar" ? "الحدود" : "Limits", tx(api.limit)) +
              row(LANG === "ar" ? "المصدر" : "Source", api.src) +
            "</div>" +
          "</div>" +
          '<div class="panel"><h2>' + (LANG === "ar" ? "الروابط" : "Links") + "</h2>" +
            '<div class="kv">' +
              '<div class="kv__row"><span class="kv__k">SITE</span><span class="kv__v"><a class="link-underline" target="_blank" rel="noopener" href="' + esc(api.url) + '">' + esc(api.url.replace(/^https?:\/\//, "")) + "</a></span></div>" +
              '<div class="kv__row"><span class="kv__k">DOCS</span><span class="kv__v"><a class="link-underline" target="_blank" rel="noopener" href="' + esc(api.docs) + '">' + (LANG === "ar" ? "التوثيق" : "Documentation") + "</a></span></div>" +
            "</div>" +
          "</div>" +
        "</aside>" +
      "</div>";

    function row(k, v) {
      return '<div class="kv__row"><span class="kv__k">' + esc(k) + '</span><span class="kv__v">' + esc(v) + "</span></div>";
    }

    host.querySelectorAll("[data-tabs] .tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var box = btn.closest("[data-tabs]");
        box.querySelectorAll(".tab").forEach(function (b) { b.setAttribute("aria-selected", String(b === btn)); });
        box.querySelectorAll("[data-pane]").forEach(function (p) { p.hidden = p.dataset.pane !== btn.dataset.tab; });
      });
    });
  }

  /* ---------------- compare ---------------- */
  function renderCompare() {
    var host = document.getElementById("compare-body");
    if (!host) return;
    var sels = [1, 2, 3].map(function (i) { return document.getElementById("cmp" + i); });
    var picked = sels.map(function (s) { return s ? s.value : ""; }).filter(Boolean);
    var items = picked.map(function (id) { return APIS.filter(function (a) { return a.id === id; })[0]; }).filter(Boolean);
    if (items.length < 2) {
      host.innerHTML = stateHTML("empty",
        LANG === "ar" ? "اختر واجهتين على الأقل" : "Pick at least two APIs",
        LANG === "ar" ? "المقارنة تُظهر الفرق الحقيقي بين الخيارات: هل تحتاج مفتاحًا، هل يعمل من المتصفح، وما حدود الطلبات." : "The comparison shows the real difference: whether a key is needed, whether it works from the browser, and what the limits are.");
      return;
    }
    var rows = [
      ["Auth", function (a) { return a.auth === "none" ? t("authNone") : t("authFree"); }],
      ["CORS", function (a) { return a.cors ? t("corsYes") : t("corsNo"); }],
      ["HTTPS", function (a) { return a.https ? "yes" : "no"; }],
      [LANG === "ar" ? "التغطية" : "Coverage", function (a) { return tx(a.coverage); }],
      [LANG === "ar" ? "الحدود" : "Limits", function (a) { return tx(a.limit); }],
      [LANG === "ar" ? "الفئات" : "Categories", function (a) { return a.cats.map(catLabel).join(" · "); }]
    ];
    host.innerHTML =
      '<div class="table-wrap"><table class="data"><thead><tr><th></th>' +
        items.map(function (a) { return "<th>" + esc(a.name) + "</th>"; }).join("") +
      "</tr></thead><tbody>" +
        rows.map(function (r) {
          return "<tr><td class=\"micro mono dim\">" + esc(r[0]) + "</td>" +
            items.map(function (a) { return "<td>" + esc(r[1](a)) + "</td>"; }).join("") + "</tr>";
        }).join("") +
      "</tbody></table></div>";
  }

  function wireCompare() {
    var sels = [1, 2, 3].map(function (i) { return document.getElementById("cmp" + i); });
    if (!sels[0]) return;
    sels.forEach(function (s, idx) {
      s.innerHTML = '<option value="">—</option>' + APIS.map(function (a) {
        return '<option value="' + esc(a.id) + '">' + esc(a.name) + "</option>";
      }).join("");
      s.value = ["openligadb", "football-standings", "scorebat"][idx] || "";
      s.addEventListener("change", renderCompare);
    });
    renderCompare();
  }

  /* ---------------- playground ---------------- */
  function wirePlayground() {
    var sel = document.getElementById("pg-api");
    if (!sel) return;
    var urlIn = document.getElementById("pg-url");
    var out = document.getElementById("pg-out");
    var btn = document.getElementById("pg-run");
    var timer = document.getElementById("pg-time");

    sel.innerHTML = APIS.map(function (a) {
      return '<option value="' + esc(a.id) + '">' + esc(a.name) + (a.cors ? "" : " (CORS closed)") + "</option>";
    }).join("");

    function sync() {
      var a = APIS.filter(function (x) { return x.id === sel.value; })[0];
      if (a) urlIn.value = a.sample || a.url;
    }
    sel.addEventListener("change", sync);
    sync();

    btn.addEventListener("click", function () {
      var url = urlIn.value.trim();
      out.innerHTML = "";
      timer.textContent = "";
      if (!/^https?:\/\//.test(url)) {
        out.innerHTML = stateHTML("error", t("runErr"), t("reqErr"));
        return;
      }
      out.innerHTML = '<div class="state"><div class="state__icon">' + filIcon("refresh") + "</div><h3>" +
        t("running") + '</h3><p class="mono micro">' + esc(url) + "</p></div>";
      var started = performance.now();
      fetch(url, { headers: { accept: "application/json" } })
        .then(function (r) {
          return r.text().then(function (body) {
            return { status: r.status, ok: r.ok, body: body };
          });
        })
        .then(function (r) {
          var ms = Math.round(performance.now() - started);
          timer.textContent = r.status + " · " + ms + "ms";
          var body = r.body;
          try { body = JSON.stringify(JSON.parse(body), null, 2); } catch (e) {}
          out.innerHTML =
            '<div class="divider-label" style="margin-block-end:var(--s-3)">' + r.status + " · " + ms + "ms</div>" +
            '<div class="result-box">' + esc(body.slice(0, 6000)) + "</div>";
        })
        .catch(function (e) {
          timer.textContent = "CORS / network";
          out.innerHTML = stateHTML("error", t("runErr"), t("runErrBody"));
        });
    });
  }

  /* ---------------- home featured ---------------- */
  function renderFeatured() {
    var host = document.getElementById("featured");
    if (!host) return;
    var picks = ["openligadb", "scorebat", "football-standings", "sportscore", "touchlinewire", "footballdatacouk"];
    var items = picks.map(function (id) { return APIS.filter(function (a) { return a.id === id; })[0]; }).filter(Boolean);
    host.innerHTML = '<div class="grid-api">' + items.map(cardHTML).join("") + "</div>";
  }

  /* ---------------- copy + tabs + nav ---------------- */
  function wireCopy() {
    document.querySelectorAll("[data-copy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var sel = btn.dataset.copy;
        var src = sel ? document.querySelector(sel) : btn.closest(".code").querySelector("pre");
        if (!src) return;
        var text = src.textContent;
        var done = function () {
          var old = btn.innerHTML;
          btn.innerHTML = filIcon("check") + " " + t("copied");
          setTimeout(function () { btn.innerHTML = old; }, 1600);
        };
        if (navigator.clipboard) navigator.clipboard.writeText(text).then(done).catch(done);
        else done();
      });
    });
  }

  function wireNav() {
    var btn = document.querySelector(".menu-btn");
    var nav = document.getElementById("nav");
    if (!btn || !nav) return;
    btn.addEventListener("click", function () {
      var open = nav.dataset.open === "true";
      nav.dataset.open = String(!open);
      btn.setAttribute("aria-expanded", String(!open));
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { nav.dataset.open = "false"; });
    });
  }

  /* ---------------- render switch ---------------- */
  function render() {
    if (PAGE === "catalog") renderCatalog();
    if (PAGE === "detail") renderDetail();
    if (PAGE === "compare") renderCompare();
    if (PAGE === "home") renderFeatured();
  }

  /* ---------------- boot ---------------- */
  document.addEventListener("DOMContentLoaded", function () {
    filHydrateIcons();
    wireNav();
    wireCopy();
    document.querySelectorAll("[data-lang-set]").forEach(function (b) {
      b.addEventListener("click", function () { applyLang(b.dataset.langSet); });
    });
    document.documentElement.lang = LANG;
    document.documentElement.dir = LANG === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-lang-set]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.langSet === LANG));
    });

    if (PAGE === "catalog") {
      var host = document.getElementById("catalog");
      if (host) host.innerHTML = '<div class="grid-api">' + skeletonHTML(6) + "</div>";
      setTimeout(function () {
        wireCatalog();
        renderCatalog();
      }, 260);
    }
    if (PAGE === "detail") renderDetail();
    if (PAGE === "compare") wireCompare();
    if (PAGE === "playground") wirePlayground();
    if (PAGE === "home") renderFeatured();
  });
})();
