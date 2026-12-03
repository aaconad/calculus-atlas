"use strict";
const calculus = (() => {
  const ids = ["limit", "derivative", "mean", "primitive", "integral", "improper", "ode"];
  const extraNotes = [
    [["等价无穷小与高阶展开", "$\\sin x=x-x^3/6+o(x^3)$", "先看相减后最低几次幂会抵消，把各项展开到第一项不再抵消的阶数。同阶替换用在乘除因子上。"]],
    [["隐函数与参数曲线", "$\\dfrac{dy}{dx}=\\dfrac{dy/dt}{dx/dt}$", "参数曲线上先分别对参数求导，使用比值时检查横坐标的导数。隐函数则把每个含未知函数的项按链式法则求导。"],
     ["高阶导数", "$(e^{ax})^{(n)}=a^n e^{ax}$", "先写出前几阶的系数与符号，寻找周期或递推规律，再用归纳或熟悉的函数求导公式核对。"]],
    [["凹凸、拐点与曲率", "$\\kappa=\\dfrac{|y''|}{(1+(y')^2)^{3/2}}$", "用二阶导数在两侧的符号判断凹凸变化。曲率还受斜率影响，非零曲率的倒数是曲率半径。"],
     ["渐近线与洛必达法则", "$k=\\lim_{x\\to+\\infty}f(x)/x,\\quad b=\\lim_{x\\to+\\infty}(f(x)-kx)$", "两项极限都有限时可得到该方向的渐近直线。用洛必达法则前先验证商为相应未定式，并检查去心邻域内的可导性和分母导数。"]],
    [["有理式分解与三角换元", "$\\dfrac1{x(x+1)}=\\dfrac1x-\\dfrac1{x+1}$", "先比较分子分母的次数，再分解分母。平方和型分母适合配方，形如根号平方差的项可用三角代换。"]],
    [["定积分换元与分部积分", "$\\int_a^b u\\,dv=[uv]_a^b-\\int_a^b v\\,du$", "先检查对称性和端点。换元后一起改写积分限，做分部积分时把两端的边界项单独列出。"],
     ["旋转体与弧长", "$V=\\pi\\int_a^b (R^2-r^2)\\,dx,\\quad L=\\int_a^b\\sqrt{1+(y')^2}\\,dx$", "先画出一条代表性切片。垂直旋转轴的截面给出圆盘或圆环，曲线长度则由微小切线段累积。"]],
    [],
    [["非齐次项与共振", "$y=y_h+y_p$", "先求齐次解，再按右端的多项式、指数或三角结构选试探特解。遇到特征根时按重数补乘自变量的幂。"]]
  ];
  const hints = [
    ["先写清自变量趋向哪里，再挑选可直接比较的基本极限。","分别从左右靠近，注意绝对值和分段公式在哪一侧改变。","把点值、左极限和右极限分别列出。","试着确定单调性、上下界或两个合适的夹逼数列。","先找会消掉的最低次幂，再决定要展开到哪一阶。"],
    ["写出该点的差商，找出分子里对应的函数增量。","从最外层开始，保留每一层内函数的导数。","把一阶线性变化写成导数乘自变量的增量。","对同一个参数求导，或对含未知函数的等式两边同时求导。","先求前两三阶，比较系数、符号和周期。"],
    ["在草稿上标记两个端点，先核对连续和可导条件。","找一个在两端取相同值的辅助函数。","把驻点、不可导点和端点列全，再比较符号或函数值。","先确定展开中心与题目需要的最低保留阶数。","先求导并找候选点，再检查两侧的凹凸和曲线定义。","分开考察每个趋近方向，并先辨认极限的类型。"],
    ["用求导检查原函数，注意复合自变量和常数项。","试着圈出一个内层表达式，再找与它的微分成比例的因子。","选择求导后更简单的因子，并单独写出乘积项。","先因式分解或配方，看看能否拆为标准积分。"],
    ["把求和写成函数值乘小区间宽度，或在区间内给出上下界。","标出变动的积分限，再决定使用求导还是先分段。","画出边界并确定交点，再按上下或左右关系切片。","先看对称性和端点，再决定换元或分部积分。","画出切片和旋转轴，标注半径或写出弧长微元。"],
    ["先把无穷端点换成有限截断值，最后再取极限。","标出所有瑕点，分别从合法的一侧取极限。","找一个已知敛散性的比较函数，检查符号和主导阶数。"],
    ["把初始条件写在旁边，求通解之后逐一代入。","想想哪些常值解会在除法时漏掉，再分离变量。","整理为一阶线性标准式，找能凑成乘积导数的因子。","先写特征方程，标出实根、重根和共轭复根。","先看右端的形式和特征根是否重合，再设特解。"]
  ];
  const units = lessons.map((lesson, index) => ({
    id: ids[index], name: lesson.name, start: lesson.page, lead: lesson.intro,
    book: "第" + "一二三四五六七"[index] + "章", lesson
  }));
  const papers = {};
  const paperTypes = {"期末 A 卷":"a", "期末 180 学时 A 卷":"180a", "期末 180 学时卷":"180", "期末 216 学时 B 卷":"216b"};
  const exercises = examProblems.map(problem => {
    const term = problem.paper || "期末 A 卷";
    const paper = problem.year.slice(0, 4) + "-" + (paperTypes[term] || term);
    papers[paper] = {year:problem.year, term};
    return {
      id:paper + "-" + problem.number.normalize("NFKC"), paper, number:problem.number,
      unit:ids[problem.chapter - 1], part:problem.part - 1, level:problem.rank,
      title:problem.topic, prompt:problem.question, answer:problem.answer, steps:problem.steps,
      hint:hints[problem.chapter - 1][problem.part - 1], legacyDraft:"calculus-draft-" + problem.year + "-" + problem.number
    };
  });
  const notes = Object.fromEntries(units.map((unit, chapter) => {
    const entries = [...unit.lesson.notes, ...extraNotes[chapter]];
    return [unit.id, entries.map(([title, formula, opening], index) => {
      const examples = exercises.filter(item => item.unit === unit.id && item.part === index);
      const example = examples.reduce((first, item) => item.level < first.level ? item : first);
      return {title, formula, opening, example:example.prompt, steps:example.steps, answer:example.answer,
        exampleSource:papers[example.paper].year+" 学年 · 第 "+example.number+" 题", hint:hints[chapter][index]};
    })];
  }));
  const quizzes = Object.fromEntries(units.map(unit => [unit.id, unit.lesson.quiz]));
  return {units, notes, quizzes, papers, exercises};
})();
