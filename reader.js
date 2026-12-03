"use strict";
const printed = Number(new URLSearchParams(location.search).get("page") || 1);
const printedPage = Number.isSafeInteger(printed) && printed > 0 && printed <= 1000 ? printed : 1;
const input = document.getElementById("choose-book");
const note = document.getElementById("message");
let currentUrl, changed = false;
document.getElementById("reference").textContent += " · 教材第 "+printedPage+" 页";
function show(file) {
  if (currentUrl) URL.revokeObjectURL(currentUrl);
  currentUrl = URL.createObjectURL(file);
  const url = currentUrl+"#page="+(printedPage+13);
  const pane = document.getElementById("pdf-view");
  const link = document.getElementById("external-view");
  pane.src=url; pane.hidden=false; link.href=url; link.hidden=false;
  note.textContent=file.name+" · PDF 第 "+(printedPage+13)+" 页";
}
function sourceDB() {
  return new Promise((resolve,reject) => {
    if (!window.indexedDB) { reject(new Error("unavailable")); return; }
    const request=indexedDB.open("atlas-local-textbooks",1);
    request.onupgradeneeded=()=>request.result.createObjectStore("books");
    request.onsuccess=()=>resolve(request.result);
    request.onerror=()=>reject(request.error);
    request.onblocked=()=>reject(new Error("blocked"));
  });
}
async function restore() {
  try {
    const db=await sourceDB();
    const read=db.transaction("books").objectStore("books").get("calculus");
    read.onsuccess=()=>{if (!changed && read.result) show(read.result);};
    read.transaction.oncomplete=()=>db.close();
  } catch {}
}
async function remember(file) {
  const db=await sourceDB();
  return new Promise((resolve,reject)=>{
    const transaction=db.transaction("books","readwrite");
    transaction.objectStore("books").put(file,"calculus");
    transaction.oncomplete=()=>{db.close();resolve();};
    transaction.onabort=transaction.onerror=()=>{db.close();reject(transaction.error);};
  });
}
input.onchange=async()=>{
  const file=input.files[0];
  if (!file) return;
  if (!file.name.toLowerCase().endsWith(".pdf") && file.type!=="application/pdf") {
    note.textContent="请选择 PDF 文件。"; return;
  }
  changed=true; show(file);
  try { await remember(file); } catch { note.textContent += " · 本次可阅读，下次打开时请重新选择。"; }
};
restore();
