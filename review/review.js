"use strict";
const courseCatalog = [
  {id:"calculus", name:"高等数学", base:"../", icon:"../shared/calculus.svg",
    units:calculus.units, notes:calculus.notes, quiz:calculus.quizzes, bank:calculus.exercises, papers:calculus.papers},
  {id:"linear", name:"线性代数", base:"../linear-algebra/", icon:"../linear-algebra/assets/mark.svg",
    units, notes:lessonNotes, quiz:quizzes, bank:[...typedExams,...examScans,...drills], papers}
];
atlasProgress.importOldQuiz(calculus.units, lessons);
const getNode = id => document.getElementById(id);
let wrongItems = [], visibleCount = 8;

function makeNode(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}
function link(label, href, className) {
  const anchor = makeNode("a", label, className);
  anchor.href = href;
  return anchor;
}
function practiceUrl(course, options = {}) {
  const params = new URLSearchParams(options);
  return course.base+"practice.html"+(params.size ? "#"+params : "");
}
function resume(course) {
  const last = atlasProgress.read(course.id,"last",null);
  if (last?.view === "practice" && course.bank.some(item=>item.id===last.id)) {
    const options = {};
    for (const key of ["scope","unit","part","source","level"]) {
      if (last.filters?.[key]) options[key] = last.filters[key];
    }
    const mark = atlasProgress.read(course.id,"exercise-marks",{})[last.id];
    if ((options.scope === "wrong" && !mark?.wrong) || (options.scope === "master" && !mark?.master)) {
      delete options.scope;
    }
    options.id = last.id;
    return practiceUrl(course,options);
  }
  let location = course.base+"index.html";
  if (last?.view === "study" && course.notes[last.unit]) {
    const params = new URLSearchParams({u:last.unit});
    if (Number.isInteger(last.part) && course.notes[last.unit][last.part]) params.set("t",last.part+1);
    location += "#"+params;
  }
  return location;
}
function snapshot(course) {
  const read = new Set(atlasProgress.read(course.id,"read",[]));
  const scores = atlasProgress.read(course.id,"quiz",{});
  const marks = atlasProgress.read(course.id,"exercise-marks",{});
  let noteTotal=0, readCount=0, quizTotal=0, correct=0, mastered=0;
  const wrong=[];
  for (const unit of course.units) {
    course.notes[unit.id].forEach((note,index) => {
      noteTotal++;
      if (read.has(unit.id+"."+(index+1))) readCount++;
    });
    course.quiz[unit.id].forEach((question,index) => {
      quizTotal++;
      if (scores[unit.id]?.[index]===question[2]) correct++;
    });
  }
  for (const item of course.bank) {
    const mark=marks[item.id];
    if (mark?.master) mastered++;
    if (mark?.wrong) wrong.push({course,item,mark});
  }
  return {noteTotal,readCount,quizTotal,correct,mastered,wrong};
}
function metric(label, content) {
  const block=makeNode("div");
  const value=makeNode("dd");
  value.append(content);
  block.append(makeNode("dt",label),value);
  return block;
}
function courseCard(course,state) {
  const card=makeNode("article",undefined,"course");
  const title=makeNode("h2",course.name);
  const icon=document.createElement("img");
  icon.alt=""; icon.src=course.icon; title.prepend(icon);
  const reading=makeNode("div",undefined,"course-progress");
  const caption=makeNode("div",undefined,"progress-caption");
  caption.append("已读知识点",makeNode("strong",state.readCount+" / "+state.noteTotal));
  const bar=makeNode("progress");
  bar.setAttribute("aria-label",course.name+"已读知识点");
  bar.max=state.noteTotal; bar.value=state.readCount; reading.append(caption,bar);
  const stats=makeNode("dl");
  stats.append(metric("自测答对",state.correct+" / "+state.quizTotal),
    metric("练习已掌握",state.mastered+" / "+course.bank.length),
    metric("待重做",link(state.wrong.length+" 题",practiceUrl(course,{scope:"wrong"}))));
  const actions=makeNode("div",undefined,"course-links");
  const previous=atlasProgress.read(course.id,"last",null);
  actions.append(link(previous?"继续复习":"开始研读",resume(course),"button primary"),
    link("刷题 →",practiceUrl(course)));
  if (previous?.view==="practice") actions.append(link("章节目录",course.base+"index.html"));
  card.append(title,reading,stats,actions);
  return card;
}
function renderNotebook() {
  const filter=getNode("wrong-course").value;
  const items=wrongItems.filter(row=>!filter || row.course.id===filter);
  getNode("wrong-count").textContent=items.length+" 道待重做";
  getNode("wrong-empty").hidden=items.length>0;
  getNode("wrong-empty").textContent="做题时点「加入错题本」，就能从这里重新练习。";
  getNode("more").hidden=items.length<=visibleCount;
  const rows=items.slice(0,visibleCount).map(({course,item,mark}) => {
    const row=makeNode("li");
    const anchor=link("",practiceUrl(course,{scope:"wrong",id:item.id}),"wrong-link");
    const paper=course.papers[item.paper];
    const source=paper?paper.year+" · "+paper.term+" · 第 "+item.number+" 题":"专题自编";
    anchor.append(makeNode("small",[course.name,source,mark.reason].filter(Boolean).join("　·　")),
      makeNode("strong",item.title),makeNode("span","重做 →","redo"));
    row.append(anchor);
    return row;
  });
  getNode("wrong-list").replaceChildren(...rows);
}
function renderOverview() {
  wrongItems=[];
  let read=0, noteTotal=0;
  const cards=courseCatalog.map(course=>{
    const state=snapshot(course);
    read+=state.readCount; noteTotal+=state.noteTotal; wrongItems.push(...state.wrong);
    return courseCard(course,state);
  });
  wrongItems.sort((first,second)=>(second.mark.wrongAt || 0)-(first.mark.wrongAt || 0));
  getNode("overall").textContent=courseCatalog.length+" 门课程 · 已读 "+read+" / "+noteTotal+" 个知识点";
  getNode("course-list").replaceChildren(...cards);
  renderNotebook();
}
getNode("wrong-course").onchange=()=>{visibleCount=8;renderNotebook();};
getNode("more").onclick=()=>{visibleCount+=8;renderNotebook();};
atlasProgress.watch(courseCatalog.map(course=>course.id),renderOverview);
renderOverview();
getNode("export-records").onclick=()=>{
  try { studyFiles.download(courseCatalog.map(course=>course.id)); }
  catch { getNode("transfer-status").textContent="当前浏览器无法导出记录。"; }
};
getNode("import-records").onchange=async event=>{
  const input=event.currentTarget,file=input.files[0];
  if (!file) return;
  try {
    const names=await studyFiles.restore(file,courseCatalog);
    renderOverview();
    getNode("transfer-status").textContent=names+"的学习记录已合并。";
  } catch { getNode("transfer-status").textContent="无法读取这份文件，请选择从复习站导出的 JSON 学习记录。"; }
  input.value="";
};
