const drills = [
  {
    "id": "train-det-1",
    "unit": "det",
    "part": 0,
    "level": 1,
    "title": "由有向面积找未知列",
    "prompt": "已知 $u=(2,1)^T,\\ v=(t,3)^T$，且以 $u,v$ 为列的行列式为 $4$。求 $t$。",
    "hint": "先用二阶公式写出关于 $t$ 的一次式。",
    "answer": "$t=2$。",
    "steps": [
      "按列组成 $\\begin{pmatrix}2&t\\\\1&3\\end{pmatrix}$，行列式等于 $6-t$。",
      "令 $6-t=4$，得 $t=2$，正号说明从第一列到第二列为正向。"
    ]
  },
  {
    "id": "train-det-2",
    "unit": "det",
    "part": 1,
    "level": 1,
    "title": "四阶展开项的符号",
    "prompt": "判断四阶行列式中 $a_{24}a_{31}a_{12}a_{43}$ 这一项的符号。",
    "hint": "先按行号重排，再数列号的逆序。",
    "answer": "负号。",
    "steps": [
      "按行号所得列排列为 $2,4,1,3$。逆序对为 $(2,1),(4,1),(4,3)$。",
      "三个逆序给符号 $(-1)^3=-1$。"
    ]
  },
  {
    "id": "train-det-3",
    "unit": "det",
    "part": 1,
    "level": 2,
    "title": "循环轮换行的符号",
    "prompt": "将五阶行列式的五行同时按顺序改成 $R_3,R_4,R_5,R_1,R_2$，求新旧行列式的倍数。",
    "hint": "观察前面的三行与后面的两行形成多少个逆序。",
    "answer": "倍数为 $1$。",
    "steps": [
      "新顺序 $3,4,5,1,2$ 共有 $3\\cdot2=6$ 个逆序。",
      "符号 $(-1)^6=1$，因此新行列式与旧值相同。"
    ]
  },
  {
    "id": "train-det-4",
    "unit": "det",
    "part": 2,
    "level": 2,
    "title": "只用倍加做三角化",
    "prompt": "求 $\\det\\begin{pmatrix}1&2&1\\\\2&5&4\\\\3&8&9\\end{pmatrix}$。",
    "hint": "先消去第一列的 $2$ 和 $3$。",
    "answer": "$2$。",
    "steps": [
      "后两行减去第一行的 $2,3$ 倍，变成 $(0,1,2),(0,2,6)$。",
      "第三行再减第二行的两倍，得到对角元 $1,1,2$。"
    ]
  },
  {
    "id": "train-det-5",
    "unit": "det",
    "part": 3,
    "level": 1,
    "title": "带符号的二阶余子式",
    "prompt": "设 $A=\\begin{pmatrix}1&2&0\\\\0&3&4\\\\2&1&5\\end{pmatrix}$，求 $C_{23}$。",
    "hint": "删去第二行第三列后，检查棋盘格符号。",
    "answer": "$C_{23}=3$。",
    "steps": [
      "余子式 $M_{23}=\\det\\begin{pmatrix}1&2\\\\2&1\\end{pmatrix}=-3$。",
      "因为 $2+3$ 为奇数，代数余子式等于 $-M_{23}=3$。"
    ]
  },
  {
    "id": "train-det-6",
    "unit": "det",
    "part": 3,
    "level": 2,
    "title": "把余子式求和化为展开",
    "prompt": "某三阶矩阵的第二、三行为 $(1,0,2),(0,3,1)$。求 $C_{11}+C_{12}+C_{13}$。",
    "hint": "保持第二、三行，构造新的第一行。",
    "answer": "$-4$。",
    "steps": [
      "第一行换成 $(1,1,1)$ 不改变这三个余子式，所以所求为新行列式。",
      "沿新第一行展开得 $-6-1+3=-4$。"
    ]
  },
  {
    "id": "train-det-7",
    "unit": "det",
    "part": 2,
    "level": 3,
    "title": "三对角行列式的递推",
    "prompt": "主对角元全为 $2$、相邻两条副对角线全为 $1$，其余为零。求该 $n$ 阶行列式。",
    "hint": "沿最后一行展开，得到含 $D_{n-1}$ 和 $D_{n-2}$ 的递推。",
    "answer": "$D_n=n+1$。",
    "steps": [
      "二项展开给 $D_n=2D_{n-1}-D_{n-2}$，初值 $D_0=1,D_1=2$。",
      "相邻差恒为 $1$，递推出闭式，并有 $D_2=3$。"
    ]
  },
  {
    "id": "train-det-8",
    "unit": "det",
    "part": 4,
    "level": 1,
    "title": "只求一个未知量",
    "prompt": "用克拉默法则求 $3x+y=7,\\ x+2y=4$ 中的 $x$。",
    "hint": "把第一列换成常数列，其余列保留。",
    "answer": "$x=2$。",
    "steps": [
      "系数行列式为 $6-1=5$。替换之后行列式为 $14-4=10$。",
      "比值为 $2$，代回得到 $y=1$，第二式成立。"
    ]
  },
  {
    "id": "train-det-9",
    "unit": "det",
    "part": 4,
    "level": 2,
    "title": "退化值下的克拉默判据",
    "prompt": "$ax+y=2,\\ 2x+2y=4$ 何时唯一？其余情形的解是什么？",
    "hint": "先求系数行列式，再代回退化值。",
    "answer": "$a\\ne1$ 时唯一解 $(0,2)$；$a=1$ 时 $(t,2-t)$。",
    "steps": [
      "行列式为 $2(a-1)$。原两式相减可得 $(a-1)x=0$。",
      "在 $a=1$ 处，两式等价于 $x+y=2$，用一个自由参数表示即可。"
    ]
  },
  {
    "id": "train-matrix-1",
    "unit": "matrix",
    "part": 0,
    "level": 1,
    "title": "复合变换先做哪一步",
    "prompt": "先做 $(x,y)\\mapsto(x+y,y)$，再交换两个坐标。求复合变换矩阵。",
    "hint": "依次看两个标准基向量最终落在哪里。",
    "answer": "$\\begin{pmatrix}0&1\\\\1&1\\end{pmatrix}$。",
    "steps": [
      "第一步矩阵为 $S=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$，第二步为 $P=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$。",
      "依次作用的总矩阵为 $PS$。核验 $(2,3)$ 的像为 $(3,5)$。"
    ]
  },
  {
    "id": "train-matrix-2",
    "unit": "matrix",
    "part": 0,
    "level": 2,
    "title": "非零矩阵的零乘积",
    "prompt": "构造两个非零二阶方阵 $A,B$，使 $AB=0$ 且 $BA\\ne0$。",
    "hint": "让 $B$ 的列落在 $A$ 的零空间，但不要让 $A$ 的列也落入 $B$ 的零空间。",
    "answer": "可取 $A=\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}, B=\\begin{pmatrix}0&0\\\\1&0\\end{pmatrix}$。",
    "steps": [
      "$B$ 的每一列都在 $e_2$ 方向上，$A$ 将此方向送到零。",
      "反向乘积的第一列为 $Be_1=e_2$，故 $BA=B\\ne0$。"
    ]
  },
  {
    "id": "train-matrix-3",
    "unit": "matrix",
    "part": 1,
    "level": 1,
    "title": "复矩阵的共轭转置",
    "prompt": "对 $A=\\begin{pmatrix}i&2-i\\\\1+i&0\\end{pmatrix}$ 求 $A^H$，并检查它是否等于 $A$。",
    "hint": "交换行列，再逐项把 $i$ 换成 $-i$。",
    "answer": "$A^H=\\begin{pmatrix}-i&1-i\\\\2+i&0\\end{pmatrix}\\ne A$。",
    "steps": [
      "原第二行转为第二列，原第二列转为第二行。",
      "对角位置 $i$ 变为 $-i$，单由此处即可判断原阵非厄米。"
    ]
  },
  {
    "id": "train-matrix-4",
    "unit": "matrix",
    "part": 2,
    "level": 1,
    "title": "用伴随恒等式验算",
    "prompt": "求 $A=\\begin{pmatrix}3&1\\\\2&1\\end{pmatrix}$ 的伴随并检查 $AA^*$。",
    "hint": "二阶方阵交换主对角元、改变其余两元符号。",
    "answer": "$A^*=\\begin{pmatrix}1&-1\\\\-2&3\\end{pmatrix}$，$AA^*=I$。",
    "steps": [
      "$\\det A=3-2=1$，代数余子式转置得到所给伴随。",
      "直接乘积两条对角元是 $1$，两个非对角元均为零。"
    ]
  },
  {
    "id": "train-matrix-5",
    "unit": "matrix",
    "part": 2,
    "level": 2,
    "title": "奇异矩阵的伴随",
    "prompt": "$A=\\operatorname{diag}(2,3,0)$。求 $A^*$ 的秩及其列空间。",
    "hint": "求三个对角位置的代数余子式。",
    "answer": "$A^*=\\operatorname{diag}(0,0,6)$，秩为 $1$，列空间为 $\\operatorname{span}(e_3)$。",
    "steps": [
      "前两个对角余子式含零因子，第三个等于 $2\\cdot3$。其他余子式均零。",
      "列空间恰是原矩阵的核，验证了 $AA^*=0$。"
    ]
  },
  {
    "id": "train-matrix-6",
    "unit": "matrix",
    "part": 3,
    "level": 2,
    "title": "双侧系数的矩阵方程",
    "prompt": "求 $AXB=I$ 的解，$A=\\operatorname{diag}(2,1)$，$B=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$。",
    "hint": "先左乘 $A^{-1}$，再右乘 $B^{-1}$。",
    "answer": "$X=\\begin{pmatrix}1/2&-1/2\\\\0&1\\end{pmatrix}$。",
    "steps": [
      "$X=A^{-1}B^{-1}$，其中 $B^{-1}$ 的右上角为 $-1$。",
      "乘回后 $AX=B^{-1}$，再乘 $B$ 就回到 $I$。"
    ]
  },
  {
    "id": "train-matrix-7",
    "unit": "matrix",
    "part": 4,
    "level": 2,
    "title": "分块三角阵的逆",
    "prompt": "若 $B,D$ 可逆，求 $M=\\begin{pmatrix}B&C\\\\0&D\\end{pmatrix}$ 的逆。",
    "hint": "设逆也为上三角分块，先从对角块解起。",
    "answer": "$M^{-1}=\\begin{pmatrix}B^{-1}&-B^{-1}CD^{-1}\\\\0&D^{-1}\\end{pmatrix}$。",
    "steps": [
      "对角块乘积应为单位阵，故逆的对角块如上。",
      "右上块满足 $BX+CD^{-1}=0$，左乘 $B^{-1}$ 解得。"
    ]
  },
  {
    "id": "train-matrix-8",
    "unit": "matrix",
    "part": 4,
    "level": 2,
    "title": "幂零矩阵的有限级数",
    "prompt": "若 $N^3=0$，证明 $I+N$ 可逆并写出逆。",
    "hint": "仿照标量恒等式 $(1+t)(1-t+t^2)=1+t^3$。",
    "answer": "$(I+N)^{-1}=I-N+N^2$。",
    "steps": [
      "相乘得 $I+N^3=I$。",
      "同一矩阵的多项式相互可交换，反向乘积也为 $I$。"
    ]
  },
  {
    "id": "train-rank-1",
    "unit": "rank",
    "part": 0,
    "level": 1,
    "title": "还原连续行变换",
    "prompt": "先做 $R_2\\gets R_2+3R_1$，再交换两行。如何恢复原矩阵？",
    "hint": "撤销最后发生的操作。",
    "answer": "先交换两行，再做 $R_2\\gets R_2-3R_1$。",
    "steps": [
      "第一次撤销让两行回到倍加完成后的排列。",
      "第二步将新添的三倍第一行减掉即可。初等矩阵的逆以反序出现。"
    ]
  },
  {
    "id": "train-rank-2",
    "unit": "rank",
    "part": 1,
    "level": 1,
    "title": "一个参数控制矩阵秩",
    "prompt": "求 $A=\\begin{pmatrix}1&1&0\\\\0&t&0\\\\0&0&1\\end{pmatrix}$ 随 $t$ 的秩。",
    "hint": "满秩看行列式；在零点另找非零二阶子式。",
    "answer": "$t\\ne0$ 时秩为 $3$；$t=0$ 时秩为 $2$。",
    "steps": [
      "行列式等于 $t$。",
      "在 $t=0$ 处第二行全零，而取第一、三行与第一、三列的子式为 $1$。"
    ]
  },
  {
    "id": "train-rank-3",
    "unit": "rank",
    "part": 1,
    "level": 2,
    "title": "乘积的秩为什么下降",
    "prompt": "$A=\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}$，$B=\\begin{pmatrix}0&0\\\\0&1\\end{pmatrix}$。比较 $r(AB),r(A),r(B)$ 并解释。",
    "hint": "追踪 $B$ 的像是否被 $A$ 消去。",
    "answer": "$r(AB)=0$，另两秩均为 $1$。",
    "steps": [
      "$B$ 只留下第二个坐标，而 $A$ 把第二个坐标送到零。",
      "一般地，乘积的像为 $A(\\operatorname{im}B)$，维数不会超过两个因子的秩。"
    ]
  },
  {
    "id": "train-rank-4",
    "unit": "rank",
    "part": 2,
    "level": 1,
    "title": "同步消元求逆",
    "prompt": "求 $A=\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}$ 的逆。",
    "hint": "交换两行先取得一个单位主元。",
    "answer": "$A^{-1}=\\begin{pmatrix}1&-1\\\\-1&2\\end{pmatrix}$。",
    "steps": [
      "对 $(A\\mid I)$ 交换两行，再做 $R_2\\gets R_2-2R_1$，左下元变为零。",
      "第二行乘 $-1$，第一行减第二行，右边得到所列矩阵。"
    ]
  },
  {
    "id": "train-rank-5",
    "unit": "rank",
    "part": 3,
    "level": 1,
    "title": "一个额外方程是否相容",
    "prompt": "判断 $x+y=2,\\ 2x+2y=4,\\ x-y=0$ 的解型并求解。",
    "hint": "第二条是第一条的倍数，保留第一、三条。",
    "answer": "唯一解 $x=y=1$。",
    "steps": [
      "第一、三式相加给 $2x=2$，回代得 $y=1$。",
      "两独立条件约束两个未知数，第二式也得到满足。"
    ]
  },
  {
    "id": "train-rank-6",
    "unit": "rank",
    "part": 3,
    "level": 2,
    "title": "从秩直接数自由变量",
    "prompt": "四元系统的系数秩为 $2$。若增广秩分别为 $2$ 和 $3$，各对应什么解型？",
    "hint": "先比较两个秩，再数没有主元的未知数。",
    "answer": "两秩相等时有两个自由参数；增广秩为 $3$ 时无解。",
    "steps": [
      "相等时未知数个数减去秩为 $4-2=2$。",
      "增广列增加一秩代表末行出现 $0=c\\ne0$。"
    ]
  },
  {
    "id": "train-rank-7",
    "unit": "rank",
    "part": 4,
    "level": 2,
    "title": "退化时右端也变化",
    "prompt": "讨论 $x+y=1,\\ x+ty=t$ 的全部解。",
    "hint": "相减后保留 $(t-1)$ 这个因子。",
    "answer": "$t\\ne1$ 时 $(0,1)$ 唯一；$t=1$ 时 $(1-s,s)$。",
    "steps": [
      "第二式减第一式得到 $(t-1)y=t-1$。",
      "分界处两方程相同；其余情形先得 $y=1$ 再得 $x=0$。"
    ]
  },
  {
    "id": "train-rank-8",
    "unit": "rank",
    "part": 1,
    "level": 3,
    "title": "像和核给出的秩不等式",
    "prompt": "$A$ 有 $n$ 列，$B$ 有 $n$ 行，且 $AB=0$。证明 $r(A)+r(B)\\le n$。",
    "hint": "观察 $B$ 的列空间与哪个零空间有关。",
    "answer": "由 $\\operatorname{im}B\\subseteq\\ker A$ 得证。",
    "steps": [
      "任取向量 $Bx$，有 $A(Bx)=0$，所以每个像向量都在 $\\ker A$ 中。",
      "两边取维数得 $r(B)\\le n-r(A)$，整理即可。"
    ]
  }
];
drills.push(...[
  {
    "id": "train-vector-1",
    "unit": "vector",
    "part": 0,
    "level": 1,
    "title": "第三个坐标带来的约束",
    "prompt": "$u=(1,2,0)^T,v=(0,1,1)^T$。求 $(2,5,t)^T$ 可由 $u,v$ 表示时的 $t$。",
    "hint": "先解前两行的系数，再核对第三分量。",
    "answer": "$t=1$。",
    "steps": [
      "从 $su+rv$ 的第一分量得 $s=2$，第二分量给 $4+r=5$。",
      "于是 $r=1$，第三分量为 $1$。"
    ]
  },
  {
    "id": "train-vector-2",
    "unit": "vector",
    "part": 1,
    "level": 1,
    "title": "两两独立能代替整组独立吗",
    "prompt": "用具体向量说明三根向量两两独立，整体仍可相关。",
    "hint": "在一个二维平面里取两个基向量及它们的和。",
    "answer": "可取 $(1,0),(0,1),(1,1)$。",
    "steps": [
      "任取两根均不成比例，所以对应二元组独立。",
      "第三根减第一、二根得到零，给出整组的一条非平凡关系。"
    ]
  },
  {
    "id": "train-vector-3",
    "unit": "vector",
    "part": 1,
    "level": 2,
    "title": "不改变无关性的替换",
    "prompt": "设 $u,v,w$ 无关，证明 $u+v,v+w,w$ 无关。",
    "hint": "将新组的一条关系展开为原组的关系。",
    "answer": "这三个新向量无关。",
    "steps": [
      "由 $a(u+v)+b(v+w)+cw=0$，原组的系数依次为 $a,a+b,b+c$。",
      "三者同时为零推出 $a=b=c=0$。"
    ]
  },
  {
    "id": "train-vector-4",
    "unit": "vector",
    "part": 2,
    "level": 2,
    "title": "能否只比较秩判断等价",
    "prompt": "给出两个秩都为 $1$、却不等价的二维向量组，并解释。",
    "hint": "在平面内选择两条不同的过原点直线。",
    "answer": "例如 $\\{(1,0)\\}$ 与 $\\{(0,1)\\}$。",
    "steps": [
      "每组恰由一个非零向量组成，秩都为 $1$。",
      "两个张成空间分别为横轴和纵轴，没有相互表示关系。"
    ]
  },
  {
    "id": "train-vector-5",
    "unit": "vector",
    "part": 3,
    "level": 1,
    "title": "由两个约束读基础解系",
    "prompt": "求 $x_1+x_2=0,\\ x_2-x_3+x_4=0$ 的基础解系。",
    "hint": "把 $x_3,x_4$ 作为自由未知数。",
    "answer": "可取 $(-1,1,1,0)^T,\\ (1,-1,0,1)^T$。",
    "steps": [
      "设 $x_3=s,x_4=t$，则 $x_2=s-t,x_1=-s+t$。",
      "对 $s,t$ 分别取标准单位参数得到所列两向量；两行独立，解空间维数为二。"
    ]
  },
  {
    "id": "train-vector-6",
    "unit": "vector",
    "part": 3,
    "level": 2,
    "title": "从基础解系反推秩",
    "prompt": "某六元齐次系统的基础解系含三根向量。若删去一条冗余方程，系数秩和零空间维数各是多少？",
    "hint": "冗余方程可以由别的方程推出，删去它不改变解集。",
    "answer": "秩为 $3$，零空间维数为 $3$。",
    "steps": [
      "原秩由 $6-r=3$ 得 $r=3$。",
      "删除冗余行不改变行空间，维数两个数均保持。"
    ]
  },
  {
    "id": "train-vector-7",
    "unit": "vector",
    "part": 4,
    "level": 2,
    "title": "哪些仿射组合还是特解",
    "prompt": "$Au=Av=b\\ne0$。判断 $2u-v,u+v,u-v$ 哪些是原系统特解，哪些是齐次解。",
    "hint": "分别计算三个组合在 $A$ 下的像。",
    "answer": "$2u-v$ 是特解，$u-v$ 是齐次解，$u+v$ 两者都不是。",
    "steps": [
      "三个像依次为 $b,2b,0$。",
      "$b\\ne0$ 排除了 $2b$ 与前后两种像相等的可能。"
    ]
  },
  {
    "id": "train-vector-8",
    "unit": "vector",
    "part": 4,
    "level": 3,
    "title": "已知三个特解能否写通解",
    "prompt": "五元系统系数秩为 $3$，有特解 $u,v,w$，且 $v-u,w-u$ 独立。写出通解并说明充分性。",
    "hint": "比较两个差向量的个数与零空间维数。",
    "answer": "$x=u+s(v-u)+t(w-u)$，$s,t\\in\\mathbb R$。",
    "steps": [
      "两个差均为齐次解，且由题设独立。",
      "零空间维数恰为二，因此它们已经构成基础解系。"
    ]
  },
  {
    "id": "train-space-1",
    "unit": "space",
    "part": 0,
    "level": 1,
    "title": "齐次条件定义的维数",
    "prompt": "求 $W=\\{(x,y,z):x-2y+z=0\\}$ 的一组基及维数。",
    "hint": "用两个自由未知数分别取单位值。",
    "answer": "基可取 $(2,1,0)^T,(-1,0,1)^T$，维数为 $2$。",
    "steps": [
      "置 $y=s,z=t$，则 $x=2s-t$。",
      "每个向量唯一写成这两个给定向量的线性组合。"
    ]
  },
  {
    "id": "train-space-2",
    "unit": "space",
    "part": 0,
    "level": 2,
    "title": "多项式子空间的基",
    "prompt": "求次数不超过三且满足 $p(1)=0$ 的实多项式空间的一组基。",
    "hint": "把每个多项式拆出因式 $t-1$。",
    "answer": "可取 $t-1,\\ t(t-1),\\ t^2(t-1)$。",
    "steps": [
      "每个这样的多项式都是 $(t-1)(a+bt+ct^2)$。",
      "三项次数各不相同，因此独立并张成该空间，维数为三。"
    ]
  },
  {
    "id": "train-space-3",
    "unit": "space",
    "part": 1,
    "level": 1,
    "title": "从标准坐标切换到斜基",
    "prompt": "新基为 $u=(1,1)^T,v=(1,-1)^T$。求 $(4,2)^T$ 的新坐标。",
    "hint": "写成 $su+tv$ 后相加、相减两个分量方程。",
    "answer": "$(3,1)^T$。",
    "steps": [
      "$s+t=4,\\ s-t=2$，相加得 $s=3$。",
      "于是 $t=1$。直接由 $3u+v$ 恢复 $(4,2)^T$。"
    ]
  },
  {
    "id": "train-space-4",
    "unit": "space",
    "part": 1,
    "level": 2,
    "title": "过渡矩阵的逆向读取",
    "prompt": "若 $B_{\\rm new}=B_{\\rm old}\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}$，某向量旧坐标为 $(5,2)^T$，求新坐标。",
    "hint": "新矩阵的列是在旧基下的坐标，先写旧坐标等于什么。",
    "answer": "新坐标为 $(1,2)^T$。",
    "steps": [
      "设新坐标 $(s,t)^T$，其旧坐标是 $(s+2t,t)^T$。",
      "对照 $t=2$，得 $s=5-4=1$。"
    ]
  },
  {
    "id": "train-space-5",
    "unit": "space",
    "part": 2,
    "level": 1,
    "title": "投影后的垂直误差",
    "prompt": "求 $v=(2,1,0)^T$ 在 $u=(1,1,1)^T$ 上的正交投影，以及残差。",
    "hint": "用 $u^Tv$ 除以 $u^Tu$。",
    "answer": "投影为 $(1,1,1)^T$，残差为 $(1,0,-1)^T$。",
    "steps": [
      "两个内积均为 $3$，投影系数为 $1$。",
      "残差与 $u$ 的内积 $1+0-1=0$，可作复核。"
    ]
  },
  {
    "id": "train-space-6",
    "unit": "space",
    "part": 2,
    "level": 2,
    "title": "正交基与标准化",
    "prompt": "将 $(1,0,1)^T,(1,1,1)^T$ 经施密特法标准正交化。",
    "hint": "从第二根向量中减去第一根方向上的投影。",
    "answer": "得到 $(1,0,1)^T/\\sqrt2,\\ (0,1,0)^T$。",
    "steps": [
      "第二根在第一根上的投影系数为 $2/2=1$，余量为 $(0,1,0)^T$。",
      "第一根的长度为 $\\sqrt2$，余量长度为一，分别单位化即可。"
    ]
  },
  {
    "id": "train-space-7",
    "unit": "space",
    "part": 3,
    "level": 2,
    "title": "矩阵的迹作为线性映射",
    "prompt": "令 $T$ 将每个实二阶矩阵映为它的迹。求像与核的维数。",
    "hint": "用一个迹为 $1$ 的矩阵说明像空间的大小。",
    "answer": "像维数为 $1$，核维数为 $3$。",
    "steps": [
      "任意实数 $t$ 都能由 $\\operatorname{diag}(t,0)$ 达到，故像为 $\\mathbb R$。",
      "核由形如 $\\begin{pmatrix}a&b\\\\c&-a\\end{pmatrix}$ 的矩阵组成，恰有三个自由参数。"
    ]
  },
  {
    "id": "train-space-8",
    "unit": "space",
    "part": 0,
    "level": 2,
    "title": "和与交的维数检查",
    "prompt": "在五维空间中 $\\dim U=3,\\dim V=4$。求 $\\dim(U\\cap V)$ 的最小及最大可能值。",
    "hint": "和空间维数不能超过五，交也不能超过较小空间。",
    "answer": "最小为 $2$，最大为 $3$。",
    "steps": [
      "由维数公式，交至少 $3+4-5=2$，当和张满全空间时达到。",
      "若让 $U$ 包含于 $V$，则交为 $U$，维数 $3$ 可以达到。"
    ]
  },
  {
    "id": "train-space-9",
    "unit": "space",
    "part": 4,
    "level": 2,
    "title": "求平移算子的矩阵表示",
    "prompt": "在基 $(1,t,t^2)$ 下求 $T(p)(t)=p(t+1)$ 的矩阵。",
    "hint": "依次将三个基多项式代入，再按列写坐标。",
    "answer": "$\\begin{pmatrix}1&1&1\\\\0&1&2\\\\0&0&1\\end{pmatrix}$。",
    "steps": [
      "三个像分别为 $1,\\ 1+t,\\ 1+2t+t^2$。",
      "三列取相应系数，乘 $(a,b,c)^T$ 即给出 $p(t+1)$ 的系数。"
    ]
  },
  {
    "id": "train-eigen-1",
    "unit": "eigen",
    "part": 0,
    "level": 1,
    "title": "某个向量是特征向量吗",
    "prompt": "对 $A=\\begin{pmatrix}1&2\\\\2&1\\end{pmatrix}$，检查 $(1,-1)^T$ 与 $(1,0)^T$。",
    "hint": "分别乘 $A$，再判断是否为原向量的标量倍。",
    "answer": "第一根对应特征值 $-1$，第二根不是特征向量。",
    "steps": [
      "前者的像为 $(-1,1)^T$。",
      "后者的像为 $(1,2)^T$，不能由 $(1,0)^T$ 乘任何标量得到。"
    ]
  },
  {
    "id": "train-eigen-2",
    "unit": "eigen",
    "part": 0,
    "level": 2,
    "title": "零特征值的几何重数",
    "prompt": "某四阶方阵秩为 $2$。求零特征值的特征空间维数，能否据此确定代数重数？",
    "hint": "零特征空间就是零空间；代数重数从特征多项式读取。",
    "answer": "几何重数为 $2$，代数重数至少为 $2$，不能仅据秩唯一确定。",
    "steps": [
      "零空间维数由 $4-2=2$ 得到。",
      "例如 $\\operatorname{diag}(0,0,1,1)$ 的零代数重数为二，而两个二阶幂零块作对角分块仍秩二，零代数重数为四。"
    ]
  },
  {
    "id": "train-eigen-3",
    "unit": "eigen",
    "part": 1,
    "level": 1,
    "title": "逆矩阵的迹",
    "prompt": "三阶可逆矩阵的特征值为 $1,2,-4$，求其逆矩阵的迹。",
    "hint": "对逆矩阵用特征值倒数再求和。",
    "answer": "$5/4$。",
    "steps": [
      "逆矩阵的特征值为 $1,1/2,-1/4$。",
      "相加得 $1+1/2-1/4=5/4$，迹计入全部代数重数。"
    ]
  },
  {
    "id": "train-eigen-4",
    "unit": "eigen",
    "part": 1,
    "level": 2,
    "title": "平方造成特征值合并",
    "prompt": "$A=\\operatorname{diag}(2,-2,3)$。求 $A^2$ 中特征值 $4$ 的特征空间。",
    "hint": "平方后哪些坐标方向得到相同的伸缩系数？",
    "answer": "$\\operatorname{span}(e_1,e_2)$。",
    "steps": [
      "$A^2=\\operatorname{diag}(4,4,9)$。",
      "解 $(A^2-4I)v=0$ 只要求第三个分量为零。"
    ]
  },
  {
    "id": "train-eigen-5",
    "unit": "eigen",
    "part": 2,
    "level": 2,
    "title": "同谱不一定相似",
    "prompt": "$A=\\begin{pmatrix}2&1\\\\0&2\\end{pmatrix}$ 是否与 $2I$ 相似？说明理由。",
    "hint": "考察 $\\lambda=2$ 的特征空间，或直接计算标量阵的相似变换。",
    "answer": "二者不相似。",
    "steps": [
      "任一可逆 $P$ 都有 $P^{-1}(2I)P=2I$，不可能得到 $A$。",
      "也可比较两者特征空间维数，前者为一，后者为二。"
    ]
  },
  {
    "id": "train-eigen-6",
    "unit": "eigen",
    "part": 2,
    "level": 2,
    "title": "重根也可能可对角化",
    "prompt": "三阶方阵的特征多项式为 $(t-1)^2(t-3)$，且 $r(A-I)=1$。判断是否可对角化。",
    "hint": "先算 $1$ 的特征空间维数，再计入简单根。",
    "answer": "可以对角化。",
    "steps": [
      "$A-I$ 零空间维数为 $3-1=2$。",
      "再取一个特征值 $3$ 的特征向量，两空间独立，总共有三个独立特征向量。"
    ]
  },
  {
    "id": "train-eigen-7",
    "unit": "eigen",
    "part": 3,
    "level": 2,
    "title": "对角化作用在单个向量上",
    "prompt": "若 $Au=2u,\\ Av=-v$，求 $A^5(3u+2v)$。",
    "hint": "直接用线性性分别对两个方向作五次变换。",
    "answer": "$96u-2v$。",
    "steps": [
      "$A^5u=2^5u$，$A^5v=(-1)^5v$。",
      "将两个系数分别乘 $3$ 和 $2$ 后相加即可。"
    ]
  },
  {
    "id": "train-eigen-8",
    "unit": "eigen",
    "part": 4,
    "level": 3,
    "title": "由一个投影重建矩阵",
    "prompt": "实对称二阶矩阵在 $(1,1)^T$ 方向伸缩 $5$ 倍，在垂直方向伸缩 $1$ 倍。求矩阵。",
    "hint": "先对所有方向作用单位阵，再沿特殊方向补上其余伸缩。",
    "answer": "$A=\\begin{pmatrix}3&2\\\\2&3\\end{pmatrix}$。",
    "steps": [
      "令 $u=(1,1)^T/\\sqrt2$，投影阵为 $uu^T$。",
      "$A=I+4uu^T$，展开得所示矩阵。行和为 $5$ 可立即核对。"
    ]
  },
  {
    "id": "train-quad-1",
    "unit": "quad",
    "part": 0,
    "level": 1,
    "title": "从对称矩阵展开多项式",
    "prompt": "写出 $A=\\begin{pmatrix}2&-1&0\\\\-1&0&3\\\\0&3&4\\end{pmatrix}$ 的二次型。",
    "hint": "每个非对角元在展开中出现两次。",
    "answer": "$2x_1^2-2x_1x_2+6x_2x_3+4x_3^2$。",
    "steps": [
      "对角给出 $2x_1^2$ 与 $4x_3^2$。",
      "两对非零对称元给出 $-2x_1x_2$ 和 $6x_2x_3$。"
    ]
  },
  {
    "id": "train-quad-2",
    "unit": "quad",
    "part": 0,
    "level": 2,
    "title": "非对称矩阵的二次表达式",
    "prompt": "设 $B=\\begin{pmatrix}1&4\\\\0&1\\end{pmatrix}$，找实对称 $A$ 使所有实向量上 $x^TBx=x^TAx$。",
    "hint": "把 $B$ 分解为对称部分与反对称部分。",
    "answer": "$A=(B+B^T)/2=\\begin{pmatrix}1&2\\\\2&1\\end{pmatrix}$。",
    "steps": [
      "对反对称 $K$，标量 $x^TKx$ 的转置等于它的相反数，所以为零。",
      "也可直接展开，两矩阵都给出 $x_1^2+4x_1x_2+x_2^2$。"
    ]
  },
  {
    "id": "train-quad-3",
    "unit": "quad",
    "part": 1,
    "level": 1,
    "title": "处理只有交叉项的二次型",
    "prompt": "用可逆变换把 $4xy$ 化为两个平方之差。",
    "hint": "利用 $(x+y)^2-(x-y)^2$。",
    "answer": "令 $u=x+y,v=x-y$，则 $4xy=u^2-v^2$。",
    "steps": [
      "展开两个平方，相减得到 $4xy$。",
      "反变换 $x=(u+v)/2,\\ y=(u-v)/2$ 存在，故变换有效。"
    ]
  },
  {
    "id": "train-quad-4",
    "unit": "quad",
    "part": 1,
    "level": 2,
    "title": "配方判断退化方向",
    "prompt": "化简 $x^2+2xy+y^2+z^2$，写出零点组成的非零方向。",
    "hint": "先把前面三项合成一个平方。",
    "answer": "标准形为 $(x+y)^2+z^2$。零方向由 $(1,-1,0)^T$ 张成。",
    "steps": [
      "要使两个平方之和为零，必须同时 $x+y=0,z=0$。",
      "以 $u=x+y,v=z,w=y$ 作可逆替换，标准形为 $u^2+v^2$，有一维零空间。"
    ]
  },
  {
    "id": "train-quad-5",
    "unit": "quad",
    "part": 2,
    "level": 2,
    "title": "单位圆上寻找最值",
    "prompt": "求 $3x^2-2xy+3y^2$ 在 $x^2+y^2=1$ 上的最大值和取值方向。",
    "hint": "先写出对称矩阵，对其取最大特征值。",
    "answer": "最大值为 $4$，在 $\\pm(1,-1)^T/\\sqrt2$ 达到。",
    "steps": [
      "对应矩阵为 $\\begin{pmatrix}3&-1\\\\-1&3\\end{pmatrix}$，特征值为 $2,4$。",
      "在标准正交特征基下，二次型是特征值的加权平均。等于 $4$ 时向量全在最大特征空间内。"
    ]
  },
  {
    "id": "train-quad-6",
    "unit": "quad",
    "part": 3,
    "level": 1,
    "title": "规范形中的三个指数",
    "prompt": "给定 $f=9s^2-4t^2-16u^2$，共有四个变量，第四变量不出现。求正、负惯性指数及秩。",
    "hint": "先数正负平方项，再检查零项。",
    "answer": "正惯性指数 $1$，负惯性指数 $2$，秩 $3$。",
    "steps": [
      "通过 $3s,2t,4u$ 的缩放可得到一个正平方和两个负平方。",
      "第四变量给出一维零方向，所以秩也等于 $4-1$。"
    ]
  },
  {
    "id": "train-quad-7",
    "unit": "quad",
    "part": 3,
    "level": 2,
    "title": "合同与相似的区别",
    "prompt": "$\\operatorname{diag}(1,4)$ 与 $I_2$ 是否合同、是否相似？",
    "hint": "比较惯性指数，再比较特征值。",
    "answer": "合同，二者不相似。",
    "steps": [
      "取 $C=\\operatorname{diag}(1,1/2)$ 得 $C^T\\operatorname{diag}(1,4)C=I$。",
      "特征值分别是 $1,4$ 和 $1,1$，不可能相似。"
    ]
  },
  {
    "id": "train-quad-8",
    "unit": "quad",
    "part": 4,
    "level": 2,
    "title": "三阶正定矩阵的参数区间",
    "prompt": "求 $\\begin{pmatrix}2&0&t\\\\0&1&0\\\\t&0&3\\end{pmatrix}$ 正定的 $t$。",
    "hint": "按阶数计算三个顺序主子式。",
    "answer": "$-\\sqrt6<t<\\sqrt6$。",
    "steps": [
      "顺序主子式依次为 $2,2,6-t^2$。",
      "前两者恒正，第三者严格为正给出范围；端点矩阵奇异。"
    ]
  },
  {
    "id": "train-quad-9",
    "unit": "quad",
    "part": 4,
    "level": 3,
    "title": "顺序主子式非负的反例",
    "prompt": "找一个二阶实对称矩阵，它的所有顺序主子式均非负，却不是半正定。",
    "hint": "尝试让第一项和行列式都等于零，同时保留负的平方项。",
    "answer": "可取 $A=\\operatorname{diag}(0,-1)$。",
    "steps": [
      "它的两个顺序主子式均为零，满足非负。",
      "取 $x=(0,1)^T$ 却有 $x^TAx=-1$。半正定须检查所有主子式或使用特征值。"
    ]
  }
]);
