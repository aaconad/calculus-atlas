"use strict";
const byId = id => document.getElementById(id);
const courseId = document.body.dataset.course;
const isCalculus = courseId === "calculus";
if (isCalculus) atlasProgress.importOldQuiz(units, lessons);
function stored(key, fallback) { return atlasProgress.read(courseId, key, fallback); }
function save(key, value) { atlasProgress.write(courseId, key, value); }
const mathCache = new Map();
function escapeText(value) {
  return String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
}
function rich(text) {
  return String(text).split("$").map((part, index) => {
    if (index % 2 === 0) return escapeText(part);
    if (!mathCache.has(part)) {
      const markup = temml.renderToString("\\displaystyle " + part, {throwOnError:true, trust:false});
      mathCache.set(part, '<span class="math-inline">' + markup + '</span>');
    }
    return mathCache.get(part);
  }).join("");
}
function listSteps(steps) {
  return '<ol class="steps">' + steps.map(step => "<li>" + rich(step) + "</li>").join("") + "</ol>";
}
function topicKey(unit, part) { return unit + "." + (part + 1); }
function topicUrl(unit, part) { return "index.html#u=" + unit + "&t=" + (part + 1); }
function bookUrl(printedPage) { return isCalculus ? "reader.html?page=" + printedPage : "sources/textbook.pdf#page=" + (10 + printedPage); }
document.querySelector(".skip").addEventListener("click", event => {
  event.preventDefault();
  const main = byId("main");
  main.tabIndex = -1;
  main.focus({preventScroll:true});
  main.scrollIntoView({block:"start"});
});
function setDrawer(open) {
  byId("rail").classList.toggle("shown", open);
  byId("menu").setAttribute("aria-expanded", String(open));
  byId("veil").hidden = !open;
  document.body.classList.toggle("drawer-open", open);
  if (open) {
    const target = byId("rail").querySelector('a[aria-current], button.active, a, button, select');
    if (target) target.focus();
  }
}
byId("menu").addEventListener("click", () => setDrawer(!byId("rail").classList.contains("shown")));
byId("veil").addEventListener("click", () => { setDrawer(false); byId("menu").focus(); });
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && byId("rail").classList.contains("shown")) {
    setDrawer(false); byId("menu").focus();
  }
});
matchMedia("(min-width:791px)").addEventListener("change", event => { if (event.matches) setDrawer(false); });
