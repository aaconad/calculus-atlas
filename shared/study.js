"use strict";
let currentUnit, quizIndex = 0;
let readTopics = new Set(stored("read", []));
let quizAnswers = stored("quiz", {});
const totalNotes = Object.values(lessonNotes).reduce((sum, items) => sum + items.length, 0);
function refreshProgress() {
  byId("read-count").textContent = readTopics.size + " / " + totalNotes;
  byId("read-progress").max = totalNotes;
  byId("read-progress").value = readTopics.size;
}

function noteBody(note) {
  const explanation = '<p>'+rich(note.opening)+'</p><div class="formula">'+rich(note.formula)+'</div>';
  const worked = '<h3>例题</h3><p>'+rich(note.example)+'</p>'+listSteps(note.steps);
  if (isCalculus) return explanation+'<p class="method"><strong>解题思路</strong>'+rich(note.hint)+'</p>'+worked+
    '<div class="answer-block">'+rich(note.answer)+'</div><p class="page-ref">'+escapeText(note.exampleSource)+'</p>';
  return explanation+'<p>'+rich(note.reason)+'</p>'+worked+'<p class="check"><strong>怎么验算</strong>'+rich(note.check)+'</p>'+
    '<p class="trap"><strong>易错点</strong>'+rich(note.trap)+'</p>';
}

function rememberReading(part) {
  save("last",{view:"study",unit:currentUnit.id,part});
}
function renderNotes(openPart) {
  const notes = lessonNotes[currentUnit.id];
  byId("topic-total").textContent = notes.length + " 个知识点";
  byId("topics").innerHTML = notes.map((note, index) => {
    const isRead = readTopics.has(topicKey(currentUnit.id,index));
    const pageLink = isCalculus ? "" : '<a class="page-ref" target="_blank" rel="noopener" href="'+bookUrl(note.page)+'">教材第 '+note.page+' 页 ↗</a>';
    const pageLabel = isCalculus ? "" : "p. "+note.page;
    return '<details class="topic" id="topic-'+index+'" '+(openPart===index?"open":"")+'><summary class="note-summary">' +
      '<span class="topic-index">'+String(index+1).padStart(2,"0")+'</span><span class="topic-label">'+escapeText(note.title)+
      '<span class="read-tick" aria-label="已读">'+(isRead?"✓":"")+'</span></span><span class="summary-pg">'+pageLabel+'</span></summary>'+
      '<div class="topic-body">'+noteBody(note)+'<div class="topic-bottom">'+pageLink+'<div class="topic-tools"><a class="quiet-link" href="practice.html?unit='+currentUnit.id+'&part='+(index+1)+'">练这一节 →</a> '+
      '<button class="sub-button read-button" data-part="'+index+'" aria-pressed="'+isRead+'">'+(isRead?"✓ 已读":"标为已读")+'</button></div></div></div></details>';
  }).join("");
  byId("topics").querySelectorAll("details").forEach((details,index) => {
    details.querySelector("summary").addEventListener("click", () => {
      if (!details.open) {
        byId("topics").querySelectorAll("details[open]").forEach(other => { if(other!==details) other.open=false; });
        history.replaceState(null,"","#u="+currentUnit.id+"&t="+(index+1));
        rememberReading(index);
      } else {
        history.replaceState(null,"","#u="+currentUnit.id);
        rememberReading(null);
      }
    });
  });
}
function renderSupplement() {
  const area = byId("supplement");
  if (!area) return;
  const lesson = currentUnit.lesson;
  const methods = lesson.tips.map(([title, body])=>'<h3>'+rich(title)+'</h3><p>'+rich(body)+'</p>').join("");
  const cards = lesson.cards.map(([question, answer])=>'<details class="flashcard"><summary>'+rich(question)+'</summary><p>'+rich(answer)+'</p></details>').join("");
  area.innerHTML='<details class="topic"><summary class="note-summary">解题技巧</summary><div class="topic-body">'+methods+'</div></details>'+
    '<details class="topic"><summary class="note-summary">速记卡片</summary><div class="topic-body">'+cards+'</div></details>';
  const video=byId("lesson-video");
  video.href="https://www.bilibili.com/video/BV1Eb411u7Fw/?p="+lesson.video[0];
  video.textContent="宋浩课程 · P"+lesson.video[0]+" "+lesson.video[1]+" ↗";
}
byId("topics").addEventListener("click", event => {
  const button=event.target.closest(".read-button");
  if(!button) return;
  const key=topicKey(currentUnit.id,Number(button.dataset.part));
  readTopics = new Set(stored("read",Array.from(readTopics)));
  if(readTopics.has(key)) readTopics.delete(key); else readTopics.add(key);
  save("read",Array.from(readTopics));
  const isRead=readTopics.has(key);
  button.setAttribute("aria-pressed",String(isRead));
  button.textContent=isRead?"✓ 已读":"标为已读";
  button.closest(".topic").querySelector(".read-tick").textContent=isRead?"✓":"";
  refreshProgress();
});
function renderQuiz() {
  const questions=quizzes[currentUnit.id];
  const [prompt,options,right,explanation]=questions[quizIndex];
  const previous=quizAnswers[currentUnit.id] || {};
  const selected=previous[quizIndex];
  const correctCount=questions.filter((question,index)=>previous[index]===question[2]).length;
  byId("quiz-score").textContent="已答对 "+correctCount+" / "+questions.length;
  byId("quiz-content").innerHTML='<div class="quiz-card"><h3>'+rich(prompt)+'</h3><div class="quiz-choices">'+options.map((option,index)=>
    '<button type="button" class="sub-button '+(index===selected?(index===right?"correct":"miss"):"")+'" data-answer="'+index+'" aria-pressed="'+(index===selected)+'">'+rich(option)+'</button>').join("")+
    '</div><div class="quiz-feedback" aria-live="polite">'+(selected===undefined?"":(selected===right?"答对了。":"再想一步。")+rich(explanation))+'</div>'+
    '<div class="quiz-nav"><span class="muted">第 '+(quizIndex+1)+' / '+questions.length+' 题</span><button id="quiz-next" class="sub-button">'+(quizIndex===questions.length-1?"回到第一题":"下一题 →")+'</button></div></div>';
  byId("quiz-content").querySelectorAll("[data-answer]").forEach(button=>button.onclick=()=>{
    quizAnswers=stored("quiz",quizAnswers);
    quizAnswers[currentUnit.id]={...(quizAnswers[currentUnit.id] || {}),[quizIndex]:Number(button.dataset.answer)};
    save("quiz",quizAnswers);
    renderQuiz();
    byId("quiz-content").querySelector('[data-answer="'+button.dataset.answer+'"]').focus({preventScroll:true});
  });
  byId("quiz-next").onclick=()=>{quizIndex=(quizIndex+1)%questions.length;renderQuiz();};
}
function showUnit() {
  const params=new URLSearchParams(location.hash.slice(1));
  const legacy = isCalculus && /^#chapter-([1-7])$/.exec(location.hash);
  const unitIndex=legacy ? Number(legacy[1])-1 : units.findIndex(unit=>unit.id===params.get("u"));
  const index=unitIndex<0?0:unitIndex;
  currentUnit=units[index];
  const part=Number(params.get("t"))-1;
  const hasPart=params.has("t") && Number.isInteger(part) && part>=0 && part<lessonNotes[currentUnit.id].length;
  const next=units[index+1];
  document.title=currentUnit.name+" · "+(isCalculus?"高数图解":"线代图解");
  byId("unit-list").innerHTML=units.map((unit,order)=>'<a class="unit-item'+(order===index?' active':'')+'" '+(order===index?'aria-current="page"':'')+' href="#u='+unit.id+'"><b>'+String(order+1).padStart(2,"0")+'</b><span>'+escapeText(unit.name)+'</span></a>').join("");
  byId("unit-meta").textContent="单元 "+String(index+1).padStart(2,"0")+" / 07";
  byId("unit-title").textContent=currentUnit.name;
  byId("unit-lead").textContent=currentUnit.lead;
  byId("unit-source").textContent="教材"+currentUnit.book+" · "+(isCalculus ? "第 "+currentUnit.start+" 页起" : currentUnit.sections)+" ↗";
  byId("unit-source").href=bookUrl(currentUnit.start);
  byId("practice-unit").href="practice.html?unit="+currentUnit.id;
  byId("next-unit").textContent=next?"下一单元 · "+next.name+" →":"进入真题练习 →";
  byId("next-unit").href=next?"#u="+next.id:"practice.html";
  byId("start-reading").href="#u="+currentUnit.id+"&t=1";
  byId("start-reading").onclick=event=>{
    event.preventDefault();
    history.replaceState(null,"","#u="+currentUnit.id+"&t=1");
    rememberReading(0);renderNotes(0);byId("topic-0").scrollIntoView({block:"start"});
    byId("topic-0").querySelector("summary").focus({preventScroll:true});
  };
  renderNotes(hasPart?part:0);renderSupplement();rememberReading(hasPart?part:null);startLab(currentUnit);quizIndex=0;renderQuiz();refreshProgress();setDrawer(false);
  if(hasPart) requestAnimationFrame(()=>byId("topic-"+part).scrollIntoView({block:"start"}));
  else window.scrollTo(0,0);
}
byId("unit-list").addEventListener("click",event=>{
  if(event.target.closest("a")) setDrawer(false);
});
window.addEventListener("hashchange",showUnit);
showUnit();
atlasProgress.watch([courseId], () => {
  const freshRead = new Set(stored("read",[]));
  if (readTopics.size !== freshRead.size || [...freshRead].some(key=>!readTopics.has(key))) {
    readTopics = freshRead;
    const opened = byId("topics").querySelector(".topic[open]");
    renderNotes(opened ? Number(opened.id.slice(6)) : -1);
    refreshProgress();
  }
  const freshQuiz = stored("quiz",{});
  if (JSON.stringify(quizAnswers) !== JSON.stringify(freshQuiz)) {
    quizAnswers = freshQuiz;
    renderQuiz();
  }
});
