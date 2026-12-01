const mathCache = new Map();
function mathText(value) {
  return String(value).split("$").map((part, index) => {
    if (index % 2 === 0) return part.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
    if (!mathCache.has(part)) {
      const markup = temml.renderToString("\\displaystyle " + part, { throwOnError: true, trust: false });
      mathCache.set(part, '<span class="math-inline">' + markup + '</span>');
    }
    return mathCache.get(part);
  }).join("");
}
