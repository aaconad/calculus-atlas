"use strict";
const atlasProgress = (() => {
  const cache = new Map();
  const prefixes = {calculus: "calculus-atlas-v1:", linear: "linear-atlas-v1:"};

  function read(course, key, fallback) {
    const address = prefixes[course] + key;
    try {
      const raw = localStorage.getItem(address);
      return raw === null ? (cache.get(address) ?? fallback) : JSON.parse(raw);
    } catch {
      return cache.get(address) ?? fallback;
    }
  }

  function write(course, key, value) {
    const address = prefixes[course] + key;
    cache.set(address, value);
    try { localStorage.setItem(address, JSON.stringify(value)); } catch {}
  }

  function importOldQuiz(units, lessons) {
    let passed;
    try { passed = JSON.parse(localStorage.getItem("calculus-atlas-progress")); } catch { return; }
    if (!passed) return;
    const answers = read("calculus", "quiz", {});
    let changed = false;
    units.forEach((unit, chapter) => {
      lessons[chapter].quiz.forEach((question, index) => {
        if (passed[chapter + "-" + index] === true && answers[unit.id]?.[index] === undefined) {
          (answers[unit.id] ??= {})[index] = question[2];
          changed = true;
        }
      });
    });
    if (changed) write("calculus", "quiz", answers);
  }

  function watch(courses, refresh) {
    window.addEventListener("pageshow", event => { if (event.persisted) refresh(); });
    window.addEventListener("storage", event => {
      if (!event.key || courses.some(course => event.key.startsWith(prefixes[course]))) refresh();
    });
  }

  return {read, write, importOldQuiz, watch};
})();
