"use strict";
const studyFiles = (() => {
  const prefixes={calculus:"calculus-atlas-v1:",linear:"linear-atlas-v1:"};
  function collect(course) {
    const prefix=prefixes[course], data={drafts:{},oldDrafts:{}};
    for (let index=0;index<localStorage.length;index++) {
      const address=localStorage.key(index);
      if (address.startsWith(prefix)) {
        const key=address.slice(prefix.length);
        if (!["read","quiz","exercise-marks","last"].includes(key) && !key.startsWith("draft:")) continue;
        try {
          const value=JSON.parse(localStorage.getItem(address));
          if (key.startsWith("draft:")) data.drafts[key.slice(6)]=value;
          else data[key]=value;
        } catch {}
      } else if (course==="calculus" && address.startsWith("calculus-draft-")) {
        data.oldDrafts[address]=localStorage.getItem(address);
      }
    }
    return data;
  }
  function download(courses) {
    const data={format:"course-atlas-progress",version:1,courses:{}};
    for (const course of courses) data.courses[course]=collect(course);
    const url=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:"application/json"}));
    const anchor=document.createElement("a");
    anchor.href=url;anchor.download="复习记录-"+courses.join("-")+".json";anchor.click();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
  }
  function merge(course,data) {
    const read=(key,fallback)=>atlasProgress.read(course.id,key,fallback);
    const save=(key,value)=>atlasProgress.write(course.id,key,value);
    const readSet=new Set(read("read",[])), incoming=new Set(Array.isArray(data.read)?data.read:[]);
    const answers=read("quiz",{}),marks=read("exercise-marks",{});
    for (const unit of course.units) {
      course.notes[unit.id].forEach((note,index)=>{
        const key=unit.id+"."+(index+1);
        if (incoming.has(key)) readSet.add(key);
      });
      course.quiz[unit.id].forEach((question,index)=>{
        const choice=data.quiz?.[unit.id]?.[index];
        if (Number.isInteger(choice) && choice>=0 && choice<question[1].length && answers[unit.id]?.[index]===undefined) {
          (answers[unit.id]??={})[index]=choice;
        }
      });
    }
    for (const item of course.bank) {
      const mark=data["exercise-marks"]?.[item.id];
      if (mark && !marks[item.id]) {
        marks[item.id]={wrong:mark.wrong===true,master:mark.wrong!==true && mark.master===true,
          reason:typeof mark.reason==="string"?mark.reason.slice(0,80):"",wrongAt:Number.isFinite(mark.wrongAt)?mark.wrongAt:0};
      }
      const draft=data.drafts?.[item.id] ?? (item.legacyDraft && data.oldDrafts?.[item.legacyDraft]);
      if (typeof draft==="string" && read("draft:"+item.id,null)===null) {
        let original=null;
        if (item.legacyDraft) { try { original=localStorage.getItem(item.legacyDraft); } catch {} }
        if (original===null) save("draft:"+item.id,draft);
      }
    }
    save("read",[...readSet]);save("quiz",answers);save("exercise-marks",marks);
    const last=data.last;
    if (!read("last",null) && last && (last.view==="study" && course.units.some(unit=>unit.id===last.unit) ||
      last.view==="practice" && course.bank.some(item=>item.id===last.id))) save("last",last);
  }
  async function restore(file,catalog) {
    const doc=JSON.parse(await file.text());
    if (doc?.format!=="course-atlas-progress" || doc.version!==1 || !doc.courses || typeof doc.courses!=="object") throw Error();
    const matches=catalog.filter(course=>doc.courses[course.id] && typeof doc.courses[course.id]==="object");
    if (!matches.length) throw Error();
    for (const course of matches) merge(course,doc.courses[course.id]);
    return matches.map(course=>course.name).join("、");
  }
  return {download,restore};
})();
if (location.protocol==="file:" && document.querySelector(".rail-lower")) {
  const button=document.createElement("button");
  button.type="button";button.className="subtle";button.textContent="导出本页学习记录";
  button.onclick=()=>studyFiles.download([document.body.dataset.course || "linear"]);
  document.querySelector(".rail-lower").append(button);
}
