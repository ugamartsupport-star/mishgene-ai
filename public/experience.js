/* MishGene AI — Vision Interface 2.0
 * Lightweight, optional comfort settings. No medical eye-protection claims.
 */
(() => {
  "use strict";
  const KEY = "mishgene-vision-preferences-v1";
  const defaults = { theme: "midnight", scale: 1, contrast: false, reduceMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches, dimAmbience: false };
  let prefs = { ...defaults };
  try { prefs = { ...defaults, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch (_) {}
  const apply = () => {
    const body = document.body;
    body.classList.toggle("mg-warm", prefs.theme === "warm");
    body.classList.toggle("mg-high-contrast", !!prefs.contrast);
    body.classList.toggle("mg-reduce-motion", !!prefs.reduceMotion);
    body.classList.toggle("mg-dim-ambience", !!prefs.dimAmbience);
    body.style.setProperty("--mg-scale", String(prefs.scale));
    const theme = document.querySelector('meta[name="theme-color"]');
    if (theme) theme.content = prefs.theme === "warm" ? "#f3f0e9" : "#090b14";
  };
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch (_) {} };
  const make = (tag, attrs = {}, text = "") => {
    const el = document.createElement(tag);
    Object.entries(attrs).forEach(([k,v]) => k === "className" ? el.className = v : el.setAttribute(k, v));
    if (text) el.textContent = text;
    return el;
  };
  const mount = () => {
    apply();
    const art = make("div", { className: "mg-vision-art", "aria-hidden": "true" });
    art.append(make("span", { className: "mg-orbit-core" }));
    document.body.prepend(art);
    const dock = make("div", { className: "mg-vision-dock" });
    const panel = make("section", { className: "mg-vision-panel", id: "mg-vision-panel", "aria-label": "Display and comfort settings", hidden: "" });
    const toggle = make("button", { className: "mg-vision-toggle", type: "button", "aria-expanded": "false", "aria-controls": "mg-vision-panel" }, "✧ DISPLAY & COMFORT");
    const head = make("div", { className: "mg-vision-head" });
    head.append(make("strong", {}, "Vision Interface"), make("button", { type: "button", "aria-label": "Close display settings" }, "Close"));
    panel.append(head);
    const row = (label, hint, control) => {
      const wrap = make("div", { className: "mg-vision-row" });
      const copy = make("div"); copy.append(make("div", {}, label));
      if (hint) copy.append(make("small", {}, hint));
      wrap.append(copy, control); panel.append(wrap); return control;
    };
    const theme = make("select", { "aria-label": "Color theme" });
    [["midnight","Midnight comfort"],["warm","Warm light"]].forEach(([v,t]) => theme.append(make("option",{value:v},t)));
    theme.value = prefs.theme; row("Color theme", "Choose a calmer display palette", theme);
    theme.addEventListener("change", () => { prefs.theme = theme.value; update(); });
    const scale = make("input", { type:"range", min:"0.9", max:"1.2", step:"0.05", value:String(prefs.scale), "aria-label":"Text size" });
    row("Text size", "Adjust interface text", scale);
    scale.addEventListener("input", () => { prefs.scale = Number(scale.value); apply(); });
    scale.addEventListener("change", persist);
    const contrast = make("input", { type:"checkbox", "aria-label":"Increase contrast" }); contrast.checked = !!prefs.contrast;
    row("Higher contrast", "Strengthen text and interface clarity", contrast);
    contrast.addEventListener("change", () => { prefs.contrast = contrast.checked; update(); });
    const motion = make("input", { type:"checkbox", "aria-label":"Reduce motion" }); motion.checked = !!prefs.reduceMotion;
    row("Reduce motion", "Turn off decorative movement and transitions", motion);
    motion.addEventListener("change", () => { prefs.reduceMotion = motion.checked; update(); });
    const ambience = make("input", { type:"checkbox", "aria-label":"Dim background effects" }); ambience.checked = !!prefs.dimAmbience;
    row("Dim background effects", "Lower decorative glow and grid intensity", ambience);
    ambience.addEventListener("change", () => { prefs.dimAmbience = ambience.checked; update(); });
    const note = make("p", {}, "Comfort settings can make the interface easier to view, but they cannot guarantee protection from eye strain. Take regular breaks and adjust your device brightness to suit your surroundings.");
    note.style.cssText = "color:#9da6ba;font-size:9px;line-height:1.6;margin:13px 0 0";
    panel.append(note);
    const reset = make("button", { className:"mg-vision-reset", type:"button" }, "Reset display settings");
    reset.addEventListener("click", () => { prefs = { ...defaults }; theme.value=prefs.theme;scale.value=String(prefs.scale);contrast.checked=prefs.contrast;motion.checked=prefs.reduceMotion;ambience.checked=prefs.dimAmbience;update(); });
    panel.append(reset);
    const close = head.querySelector("button");
    const setOpen = open => { panel.hidden = !open; toggle.setAttribute("aria-expanded", String(open)); if(open) close.focus(); else toggle.focus(); };
    toggle.addEventListener("click", () => setOpen(panel.hidden));
    close.addEventListener("click", () => setOpen(false));
    document.addEventListener("keydown", e => { if(e.key === "Escape" && !panel.hidden) setOpen(false); });
    dock.append(panel,toggle); document.body.append(dock);
    function update(){ apply(); persist(); }
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once:true }); else mount();
})();
