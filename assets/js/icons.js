/* ==========================================================================
   FIL — Icons
   مكتبة واحدة فقط: Lucide (هندسة 24×24، خط 1.5). لا خلط مع أي مجموعة أخرى.
   ========================================================================== */

const FIL_ICONS = {
  "arrow-left":      '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
  "arrow-right":     '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  "arrow-up-right":  '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
  "search":          '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  "filter":          '<path d="M3 6h18"/><path d="M7 12h10"/><path d="M11 18h2"/>',
  "sliders":         '<path d="M4 21v-7"/><path d="M4 10V3"/><path d="M12 21v-9"/><path d="M12 8V3"/><path d="M20 21v-5"/><path d="M20 12V3"/><path d="M1 14h6"/><path d="M9 8h6"/><path d="M17 16h6"/>',
  "code":            '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
  "terminal":        '<path d="m4 17 6-6-6-6"/><path d="M12 19h8"/>',
  "copy":            '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  "check":           '<path d="M20 6 9 17l-5-5"/>',
  "alert":           '<path d="m21.7 18-8-14a2 2 0 0 0-3.4 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  "inbox":           '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5.1 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.7 1.1"/>',
  "database":        '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
  "activity":        '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  "globe":           '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18"/>',
  "refresh":         '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
  "menu":            '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
  "close":           '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  "chevron-down":    '<path d="m6 9 6 6 6-6"/>',
  "external":        '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  "book":            '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2"/>',
  "layers":          '<path d="m12 2 9 5-9 5-9-5 9-5"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
  "scale":           '<path d="M12 3v18"/><path d="M5 7h14"/><path d="m5 7-3 8h6Z"/><path d="m19 7-3 8h6Z"/>',
  "play":            '<path d="M6 3v18"/><path d="m6 4 14 8-14 8Z"/>',
  "clock":           '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  "shield":          '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>',
  "key":             '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9"/><path d="m17 6 3 3"/>'
};

const FIL_ICON_ATTRS = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';

function filIcon(name, cls) {
  const p = FIL_ICONS[name];
  if (!p) return "";
  return '<svg ' + FIL_ICON_ATTRS + (cls ? ' class="' + cls + '"' : "") + '>' + p + '</svg>';
}

function filHydrateIcons(root) {
  (root || document).querySelectorAll("[data-icon]").forEach(function (el) {
    if (el.dataset.iconDone === "1") return;
    el.insertAdjacentHTML("afterbegin", filIcon(el.dataset.icon));
    el.dataset.iconDone = "1";
  });
}
