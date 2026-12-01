const byId = id => document.getElementById(id);
const chapterFilter = byId("chapterFilter");
const levelFilter = byId("levelFilter");
const picker = byId("problemPicker");
const levels = ["", "基础", "进阶", "挑战"];
let pool = [];
let current = 0;
const drafts = new Map();
const compactLayout = window.matchMedia("(max-width: 760px)");
function sizeDirectory() {
  byId("directory").open = !compactLayout.matches;
}
sizeDirectory();
compactLayout.addEventListener("change", sizeDirectory);
byId("total").textContent = examProblems.length;
byId("chaptersTotal").textContent = lessons.length;

lessons.forEach((lesson, index) => chapterFilter.add(new Option(lesson.name, index + 1)));
const initialChapter = new URLSearchParams(location.search).get("chapter");
if (/^[1-7]$/.test(initialChapter)) chapterFilter.value = initialChapter;

function draftKey(problem) {
  return "calculus-draft-" + problem.year + "-" + problem.number;
}

function showProblem(index) {
  current = index;
  const problem = pool[index];
  picker.selectedIndex = index;
  byId("rank").textContent = levels[problem.rank];
  byId("rank").dataset.level = problem.rank;
  byId("chapterName").textContent = lessons[problem.chapter - 1].name;
  byId("examSource").textContent = problem.year + " 学年" + (problem.paper || "期末 A 卷") + " · 第 " + problem.number + " 题";
  byId("examTitle").textContent = problem.topic;
  byId("prompt").innerHTML = mathText(problem.question);
  byId("answer").innerHTML = mathText(problem.answer);
  byId("steps").innerHTML = problem.steps.map(step => "<li>" + mathText(step) + "</li>").join("");
  byId("solution").open = false;
  const key = draftKey(problem);
  let draft = drafts.get(key) || "";
  try { draft = drafts.get(key) ?? localStorage.getItem(key) ?? ""; } catch {}
  byId("scratch").value = draft;
  byId("prev").disabled = index === 0;
  byId("next").disabled = index === pool.length - 1;
  byId("position").textContent = "第 " + (index + 1) + " / " + pool.length + " 题";
  byId("lessonLink").href = "index.html#chapter-" + problem.chapter;
}

function filterProblems() {
  pool = examProblems.filter(problem =>
    (!chapterFilter.value || problem.chapter === Number(chapterFilter.value)) &&
    (!levelFilter.value || problem.rank === Number(levelFilter.value))
  ).sort((first, second) => first.rank - second.rank || first.chapter - second.chapter);
  picker.replaceChildren(...pool.map((problem, index) => new Option(problem.topic, index)));
  byId("poolCount").textContent = pool.length + " 道";
  showProblem(0);
}

byId("scratch").oninput = event => {
  const key = draftKey(pool[current]);
  drafts.set(key, event.target.value);
  try { localStorage.setItem(key, event.target.value); } catch {}
};
chapterFilter.onchange = levelFilter.onchange = filterProblems;
picker.onchange = () => showProblem(picker.selectedIndex);
byId("prev").onclick = () => showProblem(current - 1);
byId("next").onclick = () => showProblem(current + 1);
filterProblems();
