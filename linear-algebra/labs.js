"use strict";
const formatNum = value => String(Number(value.toFixed(2))).replace("-", "−");
const labColors = {green:"#176451", gold:"#98632b", ghost:"#809182"};
function renderLab(unit, value) {
  const geometry = {
    det:[207,160,43],matrix:[213,166,49],rank:[210,138,43],vector:[200,153,43],
    space:[207,168,41],eigen:[250,117,55],quad:[250,114,53]
  };
  const [originX, originY, scale] = geometry[unit.id];
  const xy = (horizontal, vertical) => [originX + horizontal*scale, originY - vertical*scale];
  const box = {left:-originX/scale,right:(500-originX)/scale,bottom:(originY-228)/scale,top:originY/scale};
  const parts = [];
  const defs = '<defs><clipPath id="plot-area"><rect width="500" height="228"/></clipPath>' +
    Object.entries(labColors).map(([name,color]) => '<marker id="arr-'+name+'" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 7 3.5 0 7Z" fill="'+color+'"/></marker>').join("") + '</defs>';
  function poly(points, fill, stroke="none", opacity=1, dashed=false) {
    parts.push('<polygon points="'+points.map(point=>xy(...point).join(",")).join(" ")+'" fill="'+fill+'" fill-opacity="'+opacity+'" stroke="'+stroke+'" stroke-width="1.3" '+(dashed?'stroke-dasharray="5 4"':'')+'/>');
  }
  function drawLine(start,end,color,width=2,dashed=false,marker="") {
    const [left,top] = xy(...start), [right,bottom] = xy(...end);
    parts.push('<line x1="'+left+'" y1="'+top+'" x2="'+right+'" y2="'+bottom+'" stroke="'+color+'" stroke-width="'+width+'" '+(dashed?'stroke-dasharray="5 5"':'')+(marker?' marker-end="url(#arr-'+marker+')"':'')+'/>');
  }
  function textAt(point,label,dx=6,dy=-7,color="#345648") {
    const [left,top] = xy(...point);
    parts.push('<text x="'+Math.min(462,Math.max(7,left+dx))+'" y="'+Math.min(218,Math.max(17,top+dy))+'" fill="'+color+'" font-size="14" font-family="Georgia,serif" font-style="italic">'+escapeText(label)+'</text>');
  }
  function dot(point,color) {
    const [left,top] = xy(...point);
    parts.push('<circle cx="'+left+'" cy="'+top+'" r="3.6" fill="'+color+'" stroke="#f3f5ea" stroke-width="1.2"/>');
  }
  function vector(point,color,label,dx,dy,start=[0,0]) {
    drawLine(start,point,labColors[color],2.8,false,color);
    if (label) textAt(point,label,dx,dy,labColors[color]);
  }
  function curve(points,color,width=2.5) {
    const line = points.map((point,index)=>(index?"L":"M")+xy(...point).map(coord=>coord.toFixed(2)).join(" ")).join("");
    parts.push('<path d="'+line+'" fill="none" stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="round"/>');
  }
  for (let horizontal=Math.ceil(box.left);horizontal<box.right;horizontal++) drawLine([horizontal,box.bottom],[horizontal,box.top],"#d9e1d3",0.8);
  for (let vertical=Math.ceil(box.bottom);vertical<box.top;vertical++) drawLine([box.left,vertical],[box.right,vertical],"#d9e1d3",0.8);
  drawLine([box.left,0],[box.right,0],"#a0b19b",1.1);
  drawLine([0,box.bottom],[0,box.top],"#a0b19b",1.1);
  textAt([box.right-.22,0],"x",-4,-7,"#72836f");
  textAt([0,box.top-.18],"y",7,6,"#72836f");
  textAt([0,0],"O",-16,16,"#72836f");
  let metric, status;
  switch(unit.id) {
    case "det": {
      const first=[2,1], second=[value,2], corner=[2+value,3], area=4-value;
      poly([[0,0],first,corner,second],"#5a986f",labColors.green,0.23);
      vector(first,"green","u",5,16);vector(second,"gold","v",4,-8);
      metric="det A = "+formatNum(area);
      status=area===0?"两列共线，平行四边形压成线段，有向面积为零。":(area>0?"从 u 到 v 逆时针，":"从 u 到 v 顺时针，")+"几何面积为 "+formatNum(Math.abs(area))+"。";
      break;
    }
    case "matrix": {
      poly([[0,0],[1,0],[1,1],[0,1]],"none","#859582",1,true);
      poly([[0,0],[1,0],[1+value,1],[value,1]],"#5a986f",labColors.green,0.25);
      vector([1,0],"green","e₁",5,17);vector([value,1],"gold","Ae₂",5,-7);dot([1+value,1],labColors.green);
      metric="det A = 1";
      status="右上顶点移到 ("+formatNum(1+value)+", 1)。底和高都为 1，面积保持不变。";
      break;
    }
    case "rank": {
      const limits=[box.bottom-.2,box.top+.2];
      drawLine([1-limits[0],limits[0]],[1-limits[1],limits[1]],labColors.green,2.5);
      drawLine([2-value*limits[0],limits[0]],[2-value*limits[1],limits[1]],labColors.gold,2.5,true);
      metric=value===1?"r(A) = 1 · r(A|b) = 2":"r(A) = r(A|b) = 2";
      status="实线 x+y=1，虚线 x+ty=2。";
      if(value===1) status+="两线平行，无解。";
      else { const vertical=1/(value-1),horizontal=1-vertical;dot([horizontal,vertical],labColors.green);status+="交点 ("+formatNum(horizontal)+", "+formatNum(vertical)+") 是唯一解。"; }
      break;
    }
    case "vector": {
      const first=[1,0.5],second=[2,1+value];
      poly([[0,0],first,[3,1.5+value],second],"#5a986f",labColors.green,0.22);
      if(value===0) drawLine([box.left,box.left/2],[box.right,box.right/2],"#88a397",1.6,true);
      vector(second,"gold","v",4,-7);vector(first,"green","u",5,17);
      metric="秩 = "+(value===0?1:2);
      status=value===0?"v = 2u，两列只能张成穿过原点的一条直线。":"偏移量非零，两列线性无关，可以张成整个平面。";
      break;
    }
    case "space": {
      const coef=2-2*value;
      vector([1,0],"green","b₁",3,18);vector([value,1],"gold","b₂",5,-5);
      drawLine([0,0],[coef,0],"#708777",1.4,true);
      drawLine([coef,0],[2,2],"#708777",1.4,true);
      dot([2,2],labColors.green);textAt([2,2],"v",7,-4);
      metric="[v] = ("+formatNum(coef)+", 2)";
      status="v 固定在 (2, 2)。用 "+formatNum(coef)+" 份 b₁ 和 2 份 b₂ 正好到达它。";
      break;
    }
    case "eigen": {
      const angle=value*Math.PI/180, horizontal=Math.cos(angle),vertical=Math.sin(angle);
      const circle=Array.from({length:97},(_,index)=>[Math.cos(index*Math.PI/48),Math.sin(index*Math.PI/48)]);
      curve(circle,"#a4b29e",1.2);
      vector([2*horizontal,vertical],"gold","Av",5,-7);vector([horizontal,vertical],"green","v",6,14);
      const aligned=value%90===0;
      metric=aligned?"特征方向":"一般方向";
      status=aligned?(value===90?"纵轴方向保持原长，对应特征值 1。":"横轴方向长度加倍，对应特征值 2。"):"横分量加倍，纵分量保持。像向量偏离原直线。";
      break;
    }
    case "quad": {
      if (value>0) {
        curve(Array.from({length:121},(_,index)=>{const angle=index*Math.PI/60;return [Math.cos(angle),Math.sin(angle)/Math.sqrt(value)];}),labColors.green);
      } else {
        for(const sign of [-1,1]) {
          const points=Array.from({length:101},(_,index)=>{const vertical=box.bottom+(box.top-box.bottom)*index/100;return [sign*Math.sqrt(1-value*vertical*vertical),vertical];});
          curve(points,labColors.green);
        }
      }
      metric=value>0?"正定":value<0?"不定":"半正定";
      status="等值线 x² + ky² = 1 "+(value>0?(value===1?"是单位圆。":"是椭圆，两个平方项均为正。"):value===0?"变成 x = ±1，纵向不再影响函数值。":"是双曲线，沿横轴为正，沿纵轴为负。");
      break;
    }
  }
  byId("metric").textContent=metric;
  byId("slider-value").textContent=formatNum(value)+(unit.id==="eigen"?"°":"");
  byId("lab-status").textContent=status;
  byId("plot").innerHTML='<title>'+escapeText(unit.lab)+'</title><desc>'+escapeText(unit.instruction+" "+status)+'</desc>'+defs+'<g clip-path="url(#plot-area)">'+parts.join("")+'</g>';
}
function startLab(unit) {
  const slider=byId("parameter");
  [slider.min,slider.max,slider.step,slider.value]=unit.range;
  byId("slider-label").textContent=unit.parameter;
  byId("lab-title").textContent=unit.lab;
  slider.oninput=()=>renderLab(unit,Number(slider.value));
  renderLab(unit,Number(slider.value));
}
