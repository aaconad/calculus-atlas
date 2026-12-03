"use strict";
const exercises=[...typedExams,...examScans,...drills];
const examCount=typedExams.length+examScans.length;
const levelNames=["","基础","进阶","挑战"];
const allGroups=[["all","全部题目"],["wrong","错题本"],["master","已掌握"]];
const defaults={scope:"all",unit:"",part:"",source:"",level:"",id:""};
const selectIds={unit:"filter-unit",part:"filter-part",source:"filter-source",level:"filter-level"};
let savedMarks=stored("exercise-marks",{});
let settings={...defaults}, matches=[], currentIndex=0, toastTimer;
const selectUnit=byId("filter-unit"),selectSource=byId("filter-source"),selectLevel=byId("filter-level");
const partLabel=document.createElement("label");
partLabel.textContent="知识点";
const selectPart=document.createElement("select");
selectPart.id="filter-part";
partLabel.append(selectPart);
selectUnit.parentElement.after(partLabel);
const applyFilters=document.createElement("button");
applyFilters.type="button";applyFilters.className="button primary filter-mobile";
byId("reset").after(applyFilters);
applyFilters.onclick=()=>{setDrawer(false);byId("mobile-filter").focus();};
function unitOf(item){return units.find(unit=>unit.id===item.unit);}
function sourceName(item){const paper=papers[item.paper];return paper?paper.year+" · "+paper.term+" · 第 "+item.number+" 题":"专题自编 · "+unitOf(item).name;}
function buildFilters(){
  selectUnit.add(new Option("全部单元",""));
  units.forEach(unit=>selectUnit.add(new Option(unit.name,unit.id)));
  selectSource.add(new Option("全部来源",""));
  if (drills.length) {
    selectSource.add(new Option("历年真题","exams"));
    selectSource.add(new Option("专题自编","training"));
  }
  const group=document.createElement("optgroup");group.label="按试卷";
  Object.entries(papers).sort(([,first],[,second]) => second.year.localeCompare(first.year) || first.term.localeCompare(second.term,"zh-CN")).forEach(([id,paper])=>group.append(new Option(paper.year+" "+paper.term,id)));
  selectSource.append(group);
  selectLevel.add(new Option("全部难度",""));levelNames.slice(1).forEach((name,i)=>selectLevel.add(new Option(name,String(i+1))));
}
function buildPartFilter(){
  selectPart.replaceChildren(new Option("全部知识点",""));
  if(settings.unit) lessonNotes[settings.unit].forEach((note,i)=>selectPart.add(new Option(note.title,String(i+1))));
  partLabel.hidden=!settings.unit;
  if(!Array.from(selectPart.options).some(option=>option.value===settings.part)) settings.part="";
  selectPart.value=settings.part;
}
function readUrl(){
  const params=new URLSearchParams(location.hash.slice(1)||location.search);
  settings=Object.fromEntries(Object.keys(defaults).map(key=>[key,params.get(key)||defaults[key]]));
  const oldChapter = Number(params.get("chapter"));
  if (isCalculus && !settings.unit && params.has("chapter")) settings.unit = units[oldChapter-1]?.id || "";
  if(!units.some(unit=>unit.id===settings.unit))settings.unit="";
  if(!allGroups.some(([code])=>code===settings.scope))settings.scope="all";
  if(!["","exams","training",...Object.keys(papers)].includes(settings.source))settings.source="";
  if(!["","1","2","3"].includes(settings.level))settings.level="";
  selectUnit.value=settings.unit;selectSource.value=settings.source;selectLevel.value=settings.level;buildPartFilter();
}
function updateUrl(){
  const params=new URLSearchParams();
  for(const [key,value] of Object.entries(settings))if(value!==defaults[key])params.set(key,value);
  const hash=params.toString()||"scope=all";
  history.replaceState(null,"","#"+hash);
}
function displayCounts(){
  const values=Object.values(savedMarks);
  const counts={all:exercises.length,wrong:values.filter(entry=>entry.wrong).length,master:values.filter(entry=>entry.master).length};
  byId("scope").innerHTML=allGroups.map(([code,name])=>'<button type="button" data-scope="'+code+'" class="'+(settings.scope===code?"active":"")+'" aria-pressed="'+(settings.scope===code)+'"><span>'+name+'</span><small>'+counts[code]+'</small></button>').join("");
  byId("mastered-count").textContent=counts.master+" / "+exercises.length;
  byId("mastered-progress").max=exercises.length;byId("mastered-progress").value=counts.master;
  byId("practice-heading").textContent=settings.scope==="all"?"真题练习":allGroups.find(([code])=>code===settings.scope)[1];
  byId("bank-summary").textContent=examCount+" 道历年真题 · "+(drills.length ? drills.length+" 道专题自编题" : Object.keys(papers).length+" 套试卷");
}
function isMatch(item){
  const mark=savedMarks[item.id]||{};
  if(settings.scope==="wrong"&&!mark.wrong||settings.scope==="master"&&!mark.master)return false;
  if(settings.unit&&item.unit!==settings.unit)return false;
  if(settings.part&&item.part+1!==Number(settings.part))return false;
  if(settings.level&&item.level!==Number(settings.level))return false;
  if(settings.source==="training")return !item.paper;
  if(settings.source==="exams")return !!item.paper;
  return !settings.source||settings.source===item.paper;
}
function scan(image,description){
  return '<a class="scan-link" href="'+image+'" target="_blank" rel="noopener" aria-label="放大'+escapeText(description)+'"><img class="scan" src="'+image+'" alt="'+escapeText(description)+'"></a>';
}
function marksPanel(item){
  const entry=savedMarks[item.id]||{};
  byId("wrong").textContent=entry.wrong?"✓ 已入错题本":"加入错题本";
  byId("master").textContent=entry.master?"✓ 已掌握":"标为掌握";
  byId("wrong").setAttribute("aria-pressed",String(!!entry.wrong));
  byId("master").setAttribute("aria-pressed",String(!!entry.master));
  byId("error-entry").hidden=!entry.wrong;
  byId("reason").value=entry.reason||"";
}
function showQuestion(index,preservePanels=false){
  currentIndex=index;
  const item=matches[index], paper=papers[item.paper];
  settings.id=item.id;
  byId("picker").value=item.id;
  byId("position").textContent=(index+1)+" / "+matches.length;
  byId("prev").disabled=index===0;byId("next").disabled=index===matches.length-1;
  byId("difficulty").textContent=levelNames[item.level];
  byId("provenance").textContent=sourceName(item);
  byId("question-title").textContent=item.title;
  byId("prompt").innerHTML=item.questionImage?scan(item.questionImage,item.title+" · 原卷题面"):rich(item.prompt);
  let links="";
  if(paper?.file){
    links='<a target="_blank" rel="noopener" href="'+paper.file+'#page='+item.page+'">查看原卷 ↗</a>';
    if(item.questionImage)links+=' <span>点题图可放大</span>';
  }
  byId("source-links").innerHTML=links;
  byId("source-links").hidden=!links;
  byId("hint").innerHTML=rich(item.hint);
  let solution=item.solutionImage?scan(item.solutionImage,item.title+" · 原卷解答"):'<div class="answer-block">'+rich(item.answer)+'</div>'+listSteps(item.steps);
  if(paper && paper.key){
    const keyPages=({ex18:[1,2,2,2,3,3,3,4,5],ex20:[1,1,2,2,2,3,3,4,5]})[item.paper];
    const keyPage=item.keyPage??(keyPages?keyPages[Number(item.number)-1]:1);
    solution+='<div class="source-links"><a target="_blank" rel="noopener" href="'+paper.key+'#page='+keyPage+'">对照参考解答 ↗</a></div>';
  }
  byId("solution-body").innerHTML=solution;
  let draft = stored("draft:"+item.id,null);
  if (draft === null && item.legacyDraft) {
    try { draft = localStorage.getItem(item.legacyDraft); } catch {}
  }
  byId("scratch").value = draft ?? "";
  if(!preservePanels) ["scratch-box","hint-box","solution"].forEach(id=>byId(id).open=false);
  byId("back-topic").href=topicUrl(item.unit,item.part);
  marksPanel(item);updateUrl();
  save("last", {view:"practice", id:item.id, unit:item.unit, part:item.part, filters:{...settings}});
}
function filterQuestions(preferred="",previousIndex=0,preservePanels=false){
  const previouslyShown=settings.id;
  matches=exercises.filter(isMatch);
  applyFilters.textContent="查看 "+matches.length+" 道题";
  displayCounts();
  byId("picker").replaceChildren(...matches.map(item=>new Option(item.title+" · "+(item.paper?papers[item.paper].year+" / "+item.number:"自编"),item.id)));
  const hasQuestions=matches.length>0;
  byId("empty").hidden=hasQuestions;byId("question").hidden=!hasQuestions;byId("pager").hidden=!hasQuestions;
  byId("picker").disabled=!hasQuestions;
  if(!hasQuestions){
    byId("position").textContent="0 / 0";
    const scopeEmpty=settings.scope!=="all" && !Object.values(savedMarks).some(mark=>mark[settings.scope]);
    byId("empty-title").textContent=scopeEmpty?(settings.scope==="wrong"?"错题本还是空的":"还没有标为掌握的题"):"当前筛选下没有题目";
    byId("empty-text").textContent=scopeEmpty?(settings.scope==="wrong"?"练习时点「加入错题本」，就能在这里重做。":"完成练习后可在题目下方标为掌握。"):"可以放宽单元、来源或难度，再重新选题。";
    settings.id="";updateUrl();return;
  }
  const found=matches.findIndex(item=>item.id===preferred);
  const index=found>=0?found:Math.min(previousIndex,matches.length-1);
  showQuestion(index,preservePanels && matches[index].id===previouslyShown);
}
function clearFilters(){
  settings={...defaults};selectUnit.value="";selectSource.value="";selectLevel.value="";
  buildPartFilter();filterQuestions();setDrawer(false);
}
function announce(message){
  byId("toast").textContent=message;clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>{byId("toast").textContent="";},2100);
}
function changeMark(field){
  const item=matches[currentIndex];
  savedMarks=stored("exercise-marks",savedMarks);
  const entry={...(savedMarks[item.id]||{})};
  entry[field]=!entry[field];
  if(entry[field]) entry[field==="master"?"wrong":"master"]=false;
  if(field==="wrong" && entry.wrong) entry.wrongAt=Date.now();
  savedMarks[item.id]=entry;
  save("exercise-marks",savedMarks);
  announce(field==="wrong"?(entry.wrong?"已加入错题本":"已移出错题本"):(entry.master?"已标为掌握":"已取消掌握标记"));
  filterQuestions(item.id,currentIndex,true);
}
buildFilters();readUrl();filterQuestions(settings.id);
byId("scope").onclick=event=>{
  const button=event.target.closest("button[data-scope]");if(!button)return;
  settings.scope=button.dataset.scope;
  filterQuestions();setDrawer(false);
  if(matchMedia("(max-width:790px)").matches) byId("menu").focus();
};
for(const [key,id] of Object.entries(selectIds)){
  byId(id).onchange=()=>{
    settings[key]=byId(id).value;
    if(key==="unit"){settings.part="";buildPartFilter();}
    filterQuestions();
  };
}
byId("reset").onclick=clearFilters;byId("empty-reset").onclick=clearFilters;
byId("mobile-filter").onclick=()=>setDrawer(true);
byId("picker").onchange=()=>showQuestion(matches.findIndex(item=>item.id===byId("picker").value));
byId("prev").onclick=()=>{if(currentIndex>0){showQuestion(currentIndex-1);byId("question").scrollIntoView({block:"start"});}};
byId("next").onclick=()=>{if(currentIndex+1<matches.length){showQuestion(currentIndex+1);byId("question").scrollIntoView({block:"start"});}};
byId("scratch").oninput=()=>{if(matches[currentIndex])save("draft:"+matches[currentIndex].id,byId("scratch").value);};
byId("wrong").onclick=()=>changeMark("wrong");byId("master").onclick=()=>changeMark("master");
byId("reason").onchange=()=>{
  if(!matches[currentIndex])return;
  const id=matches[currentIndex].id;savedMarks=stored("exercise-marks",savedMarks);
  savedMarks[id]={...savedMarks[id],reason:byId("reason").value};
  save("exercise-marks",savedMarks);
};
window.addEventListener("hashchange",()=>{readUrl();filterQuestions(settings.id);});
atlasProgress.watch([courseId], () => {
  const fresh = stored("exercise-marks",{});
  if (JSON.stringify(savedMarks) !== JSON.stringify(fresh)) {
    savedMarks = fresh;
    filterQuestions(settings.id, currentIndex, true);
  }
});
