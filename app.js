const element = id => document.getElementById(id);
const pad = value => String(value).padStart(2, "0");
const format = value => Number(value.toFixed(4)).toString();
const textAt = (id, value) => { element(id).innerHTML = mathText(value); };
const bookPath = "file:///D:/Harmes%20Workspace/大学资料/01_教材/高等数学（齐民友·第二版）上册(OCR).pdf";
const tabNames = ["必备知识点", "解题技巧", "速记卡片", "章节闯关"];
let chapter = 0;
let tab = 0;
let passed = {};
try { passed = JSON.parse(localStorage.getItem("calculus-atlas-progress")) || {}; } catch {}
const key = (index, level) => index + "-" + level;
const complete = (index, level) => passed[key(index, level)] === true;
function showProgress() {
  let count = 0;
  element("chapters").innerHTML = lessons.map((lesson,index) => {
    const score = lesson.quiz.filter((_, level) => complete(index, level)).length;
    count += score;
    return `<a class="chapterLink ${index===chapter?"active":""}" href="#chapter-${index+1}" ${index===chapter?'aria-current="page"':""}><span class="num">${pad(index+1)}</span><span>${lesson.name}</span><span class="tick">${score===3?"✓":""}</span></a>`;
  }).join("");
  textAt("doneCount",count);
  element("progress").value = count;
}
function renderPanel() {
  const lesson = lessons[chapter];
  element("tabs").innerHTML = tabNames.map((title,index)=>`<button data-tab="${index}" class="${index===tab?"selected":""}" aria-pressed="${index===tab}">${mathText(title)}</button>`).join("");
  let html;
  if(tab===0) html = '<div class="notegrid">'+lesson.notes.map(([title,formula,body])=>`<article class="note"><h3>${mathText(title)}</h3><div class="formula">${mathText(formula)}</div><p>${mathText(body)}</p></article>`).join("")+"</div>";
  if(tab===1) html = '<div class="techgrid">'+lesson.tips.map(([title,body])=>`<article class="tech"><h3>${mathText(title)}</h3><p>${mathText(body)}</p></article>`).join("")+"</div>";
  if(tab===2) html = '<div class="cardgrid">'+lesson.cards.map(([question],index)=>`<button class="flash" data-card="${index}" aria-expanded="false"><small>速记卡 · ${pad(index+1)}</small><strong>${mathText(question)}</strong><span>翻看答案 ↻</span></button>`).join("")+"</div>";
  if(tab===3) html = lesson.quiz.map(([question,choices,answer,explanation],level)=>{
    const cleared = complete(chapter,level);
    const options = choices.map((choice,index)=>`<button data-level="${level}" data-choice="${index}" class="${cleared&&index===answer?"correct":""}" aria-pressed="${cleared&&index===answer}">${mathText(choice)}</button>`).join("");
    return `<article class="quiz"><small>关卡 ${pad(level+1)} · ${["概念辨认","基本运算","综合应用"][level]} ${cleared?"✓ 已通过":""}</small><h3>${mathText(question)}</h3><div class="options">${options}</div><p class="feedback" role="status">${cleared?mathText(explanation):""}</p></article>`;
  }).join("");
  element("panel").innerHTML = html;
}
element("tabs").onclick = event => {
  const btn=event.target.closest("[data-tab]");
  if(btn){ tab=Number(btn.dataset.tab);renderPanel();element("tabs").children[tab].focus(); }
};
element("panel").onclick = event => {
  const btn = event.target.closest("button");
  if(!btn) return;
  const lesson=lessons[chapter];
  if(btn.hasAttribute("data-card")){
    const flipped=btn.getAttribute("aria-expanded")==="false";
    btn.setAttribute("aria-expanded",flipped);
    btn.querySelector("strong").innerHTML=mathText(lesson.cards[Number(btn.dataset.card)][Number(flipped)]);
    btn.querySelector("span").textContent=flipped?"返回题面 ↻":"翻看答案 ↻";
    return;
  }
  const level=Number(btn.dataset.level),choice=Number(btn.dataset.choice);
  const [, , answer,explanation]=lesson.quiz[level];
  const cleared=choice===answer;
  const box=btn.closest("article");
  for(const option of box.querySelectorAll("button")){
    option.classList.remove("correct","wrong");
    option.setAttribute("aria-pressed",option===btn);
  }
  btn.classList.add(cleared?"correct":"wrong");
  box.querySelector(".feedback").innerHTML=mathText(cleared?"答对了。"+explanation:"再想一想。"+explanation+" 请选择符合推导的选项。");
  if(cleared){
    passed[key(chapter,level)]=true;
    try {localStorage.setItem("calculus-atlas-progress",JSON.stringify(passed));} catch {}
    if(!box.querySelector("small").textContent.includes("已通过")) box.querySelector("small").textContent+=" ✓ 已通过";
    showProgress();
  }
};
const ranges=[
  [-5.6,5.6,-.4,1.35,1,.5],[-1,2.8,-1,7,1,2],[-.35,2.35,-.8,5,1,1],
  [-2.4,2.4,-2.7,6.4,1,2],[-.22,2.24,-.5,4.6,.5,1],[-.5,12.6,-.15,1.2,2,.25],[-2,1.35,-6.8,6.8,1,2]
];
function drawChart(){
  const lesson=lessons[chapter], value=Number(element("parameter").value);
  const [xmin,xmax,ymin,ymax,xstep,ystep]=ranges[chapter];
  const left=34,right=543,top=18,bottom=220;
  const px=x=>left+(x-xmin)/(xmax-xmin)*(right-left);
  const py=y=>bottom-(y-ymin)/(ymax-ymin)*(bottom-top);
  const point=(x,y)=>px(x).toFixed(2)+","+py(y).toFixed(2);
  const line=(x1,y1,x2,y2,color,dash="")=>`<path d="M${point(x1,y1)} L${point(x2,y2)}" fill="none" stroke="${color}" ${dash?'stroke-dasharray="'+dash+'"':""}/>`;
  const label=(x,y,value,anchor="middle")=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="#688074" font-family="Consolas,monospace" font-size="11">${value}</text>`;
  const path=(fn,start,end)=>Array.from({length:241},(_,index)=>{const x=start+(end-start)*index/240;return (index?"L":"M")+point(x,fn(x));}).join(" ");
  const green="#287963",gold="#b37829";
  const curve=(fn,start=xmin,end=xmax,color=green,dash="")=>`<path d="${path(fn,start,end)}" fill="none" stroke="${color}" stroke-width="${dash?1.8:2.8}" stroke-dasharray="${dash}"/>`;
  const dot=(x,y,open=false)=>`<circle cx="${px(x)}" cy="${py(y)}" r="${open?4.3:5}" fill="${open?"#fbfcf6":gold}" stroke="${open?green:"#fffefa"}" stroke-width="2"/>`;
  let grid="",labels="",graph="",measurement,observation;
  for(let x=Math.ceil(xmin/xstep)*xstep;x<=xmax;x+=xstep){
    grid+=line(x,ymin,x,ymax,x===0?"#8fa398":"#e0e7dc");
    labels+=label(px(x),py(0)+14,format(x));
  }
  for(let y=Math.ceil(ymin/ystep)*ystep;y<=ymax;y+=ystep){
    grid+=line(xmin,y,xmax,y,y===0?"#8fa398":"#e0e7dc");
    if(y!==0) labels+=label(left-5,py(y)+4,format(y),"end");
  }
  labels+=label(right+5,py(0)-5,"x")+label(px(0)+10,top,"y");
  const square=x=>x*x;
  if(chapter===0){
    const sinc=x=>x===0?1:Math.sin(x)/x;
    graph=line(xmin,1,xmax,1,"#a9b78b","5 4")+curve(sinc)+dot(0,1,true);
    if(value!==0) graph+=line(value,0,value,sinc(value),gold,"4 4")+dot(value,sinc(value));
    measurement=value===0?"未定义":format(sinc(value));
    observation=value===0?"空心点表示原式在 0 处没有取值。从两侧靠近时，函数值都趋于 1。":"取样点与高度 1 相差 "+format(1-sinc(value))+"。把 $x$ 换成相反数，比较两侧的结果。";
  } else if(chapter===1){
    const slope=2+value;
    graph=curve(square)+curve(x=>2*x-1,xmin,xmax,"#738c78","5 4")+curve(x=>1+slope*(x-1),xmin,xmax,gold)+dot(1,1)+dot(1+value,square(1+value));
    measurement=format(slope);
    observation=value===0?"两点重合，此时显示极限切线。原差商在 $h=0$ 处无定义，斜率的极限为 2。":"割线斜率为 $2+h$，虚线切线斜率为 2。两者相差 "+format(Math.abs(value))+"。";
  } else if(chapter===2){
    graph=curve(square,0,2)+curve(x=>2*x,0,2,"#698676","5 4")+curve(x=>2*value*x-value*value,xmin,xmax,gold)+dot(value,square(value));
    measurement=format(2*value);
    observation=value===1?"两条直线平行。$\\xi=1$ 处的瞬时变化率等于整段的平均变化率。":"弦的斜率是 2，切线斜率是 "+measurement+"。令 $2\\xi=2$ 可以找到中值点。";
  } else if(chapter===3){
    graph=curve(square,xmin,xmax,"#849989","5 4")+curve(x=>square(x)+value)+dot(0,value);
    measurement=format(value);
    observation="顶点的高度为 "+measurement+"。在 $x=1$ 处，无论 $C$ 如何变化，切线斜率始终为 2。";
  } else if(chapter===4){
    const width=2/value;
    let sum=0;
    for(let index=0;index<value;index++){
      const x=index*width,height=square(x);
      sum+=height*width;
      graph+=`<path d="M${point(x,0)}L${point(x,height)}L${point(x+width,height)}L${point(x+width,0)}Z" fill="#bdd8bd" stroke="#6e9a77" stroke-width=".9"/>`;
    }
    graph+=curve(square,0,2);
    measurement=format(sum);
    observation="曲线下的准确面积为 $\\frac{8}{3}$。当前矩形少算约 "+format(8/3-sum)+"，增加等分数可以缩小误差。";
  } else if(chapter===5){
    const inverse=x=>1/(x*x);
    graph=`<path d="${path(inverse,1,value)}L${point(value,0)}L${point(1,0)}Z" fill="#bfd8bc"/>`+curve(inverse,1,xmax)+dot(value,inverse(value));
    measurement=format(1-1/value);
    observation="从 $R$ 到无穷远的尾部面积为 $\\frac{1}{R}$，当前约为 "+format(1/value)+"。这部分随 $R$ 增大而趋于零。";
  } else {
    for(let x=-2;x<1.4;x+=.22) for(let y=-6;y<=6;y+=1){
      const half=.071/Math.hypot(1,y*(py(0)-py(1))/(px(1)-px(0)));
      graph+=line(x-half,y-y*half,x+half,y+y*half,"#9bb2a1");
    }
    graph+=curve(x=>value*Math.exp(x))+dot(0,value);
    measurement=format(value*Math.E);
    observation=value===0?"当 $c=0$ 时，$y=0$ 是常值解，横轴上的方向线全部水平。":"代入初值得 $y="+(value===1?"":value===-1?"-":format(value))+"e^x$。在 $x=1$ 处，函数值与切线斜率均约为 "+measurement+"。";
  }
  element("chart").innerHTML=`<title id="plotTitle">${lesson.model}</title><desc id="plotDesc">${lesson.model}，${lesson.metric.replaceAll("$","")}为 ${measurement}。详细说明见图下读图提示。</desc><defs><clipPath id="plotclip"><rect x="${left}" y="${top}" width="${right-left}" height="${bottom-top}"/></clipPath></defs>${grid}${labels}<g clip-path="url(#plotclip)">${graph}</g>`;
  textAt("paramValue",format(value));textAt("metricValue",measurement);
  element("observation").innerHTML="<b>读图提示　</b>"+mathText(observation);
}
function mesh(){
  const project=(u,v)=>{const radius=Math.hypot(u*.95,v);const height=radius<.001?1:Math.sin(radius*2.2)/(radius*2.2);return [(240+(u-v)*34).toFixed(1),(137+(u+v)*11-height*83).toFixed(1)].join(",");};
  let paths="";
  for(let index=0;index<=36;index++){
    const fixed=-3.5+7*index/36;
    for(const reverse of [false,true]){
      let shape="";
      for(let step=0;step<=70;step++){
        const variable=-3.5+7*step/70;
        shape+=(step?"L":"M")+(reverse?project(variable,fixed):project(fixed,variable));
      }
      paths+='<path d="'+shape+'"/>';
    }
  }
  document.querySelector(".wave").innerHTML='<svg viewBox="0 0 480 235" preserveAspectRatio="xMidYMid meet"><g fill="none" stroke="#c3dca0" stroke-width=".85" opacity=".8">'+paths+"</g></svg>";
}
function closeMenu(){document.body.classList.remove("menu");element("menu").setAttribute("aria-expanded","false");}
function renderChapter(){
  const route=location.hash.match(/^#chapter-([1-7])$/);
  chapter=route?Number(route[1])-1:0;
  const lesson=lessons[chapter];tab=0;closeMenu();showProgress();
  document.title=lesson.name+" · 高数图解";
  textAt("heroNumber","CHAPTER "+pad(chapter+1)+" / 07");textAt("chapterName",lesson.name);
  textAt("intro",lesson.intro);textAt("functionName",lesson.formula);textAt("model",lesson.model);textAt("instruct",lesson.instruction);
  const [caption,min,max,step,value]=lesson.slider;
  textAt("paramLabel",caption);textAt("low",min);textAt("high",max);textAt("metric",lesson.metric);
  Object.assign(element("parameter"),{min,max,step,value});
  element("sourceContent").innerHTML=`<a class="source" href="${encodeURI(decodeURI(bookPath))}#page=${lesson.page+13}" target="_blank" rel="noopener"><small>齐民友 主编 · 第二版 · 上册</small><strong>第 ${chapter+1} 章　${lesson.name} ↗</strong><br>教材第 ${lesson.page} 页起</a><a class="source" href="https://www.bilibili.com/video/BV1Eb411u7Fw/?p=${lesson.video[0]}" target="_blank" rel="noopener"><small>哔哩哔哩 · 宋浩老师《高等数学》</small><strong>P${lesson.video[0]}　${lesson.video[1]} ↗</strong></a>`;
  textAt("nextChapter",chapter===6?"回到第一章 ↑":"下一章 · "+lessons[chapter+1].name+" →");
  element("chapterPractice").href = "practice.html?chapter=" + (chapter + 1);
  drawChart();renderPanel();window.scrollTo({top:0,behavior:"instant"});
}
element("parameter").oninput=drawChart;
element("menu").onclick=()=>{const open=document.body.classList.toggle("menu");element("menu").setAttribute("aria-expanded",open);};
element("chapters").onclick=closeMenu;
document.addEventListener("keydown",event=>{if(event.key==="Escape")closeMenu();});
element("start").onclick=()=>{element("lab").scrollIntoView();element("parameter").focus({preventScroll:true});};
element("toQuiz").onclick=()=>{tab=3;renderPanel();element("review").scrollIntoView();element("tabs").children[3].focus({preventScroll:true});};
element("nextChapter").onclick=()=>{location.hash="chapter-"+((chapter+1)%lessons.length+1);};
element("references").onclick=()=>element("sources").showModal();
element("close").onclick=()=>element("sources").close();
window.addEventListener("hashchange",renderChapter);
mesh();renderChapter();
