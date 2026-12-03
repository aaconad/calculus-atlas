typedExams.push(...[
  {
    "id": "ex20-1",
    "paper": "ex20",
    "number": "1",
    "unit": "det",
    "part": 2,
    "level": 2,
    "title": "行差化出对角连乘",
    "page": 1,
    "prompt": "$n$ 阶矩阵第一行是 $(1,2,\\ldots,n)$，其余行与第一行相同，惟第 $i$ 个对角元换成 $a+1$（$i=2,\\ldots,n$）。求行列式。",
    "hint": "从第二行起减去第一行，观察新对角元与行号的关系。",
    "answer": "$\\prod_{k=1}^{n-1}(a-k)$。",
    "steps": [
      "做 $R_i\\gets R_i-R_1$ 后，第 $i$ 行只在第 $i$ 列可能非零，值为 $a+1-i$。",
      "上三角阵的首个对角元为 $1$，乘完其余对角元得到所求。"
    ]
  },
  {
    "id": "ex20-2",
    "paper": "ex20",
    "number": "2",
    "unit": "matrix",
    "part": 4,
    "level": 2,
    "title": "外积分解的矩阵幂",
    "page": 1,
    "prompt": "设 $A=\\begin{pmatrix}1&1/2&1/3\\\\2&1&2/3\\\\3&3/2&1\\end{pmatrix}$，$n$ 为正整数。求 $A^n$。",
    "hint": "第二、三行分别是第一行的几倍？把矩阵写成一列乘一行。",
    "answer": "$A^n=3^{n-1}A$。",
    "steps": [
      "设 $u=(1,2,3)^T,\\ v=(1,1/2,1/3)^T$，则 $A=uv^T$。",
      "由于 $v^Tu=3$，有 $A^2=u(v^Tu)v^T=3A$。不断递推，$n=1$ 也吻合。"
    ]
  },
  {
    "id": "ex20-3",
    "paper": "ex20",
    "number": "3",
    "unit": "matrix",
    "part": 3,
    "level": 2,
    "title": "从乘积方程中分离未知阵",
    "page": 1,
    "prompt": "已知 $A=\\begin{pmatrix}1&2&1\\\\3&4&2\\\\1&2&2\\end{pmatrix}$ 且 $AB=A+B$。求 $B$。",
    "hint": "将 $B$ 移到同一侧，系数为 $A-I$。把矩阵 $A$ 作为三个右端一起消元。",
    "answer": "$B=\\begin{pmatrix}0&0&1\\\\-1&0&3\\\\3&2&-5\\end{pmatrix}$。",
    "steps": [
      "由 $(A-I)B=A$，且 $\\det(A-I)=1$，可唯一解出 $B$。",
      "对 $(A-I\\mid A)$ 同步消元，或取 $(A-I)^{-1}=\\begin{pmatrix}-1&0&1\\\\-1&-1&3\\\\3&2&-6\\end{pmatrix}$ 左乘 $A$。乘回验证 $(A-I)B=A$。"
    ]
  },
  {
    "id": "ex20-4",
    "paper": "ex20",
    "number": "4",
    "unit": "rank",
    "part": 4,
    "level": 3,
    "title": "同一参数进入右端",
    "page": 1,
    "prompt": "三式为 $(1+\\lambda)x_1+x_2+x_3=0,\\ x_1+(1+\\lambda)x_2+x_3=3,\\ x_1+x_2+(1+\\lambda)x_3=\\lambda$。讨论解的个数，并求无穷多解时通解。",
    "hint": "行列式的两个零点是 $0$ 与 $-3$。分别把值直接代入方程。",
    "answer": "$\\lambda\\ne0,-3$ 时唯一解；$\\lambda=0$ 无解；$\\lambda=-3$ 时 $x=(-1+t,-2+t,t)^T$。",
    "steps": [
      "系数矩阵为 $\\lambda I+\\mathbf1\\mathbf1^T$，行列式 $\\lambda^2(\\lambda+3)$。在 $0$ 处，三式左边相同而右端不同。",
      "在 $-3$ 处令 $x_3=t$，前两式给 $x_1=t-1,x_2=t-2$；代入第三式恒成立。"
    ]
  },
  {
    "id": "ex20-5",
    "paper": "ex20",
    "number": "5",
    "unit": "vector",
    "part": 2,
    "level": 2,
    "title": "四维五列的冗余关系",
    "page": 1,
    "prompt": "$\\alpha_1=(1,0,2,1)^T,\\alpha_2=(1,2,0,1)^T,\\alpha_3=(2,1,3,0)^T,\\alpha_4=(2,5,-1,4)^T,\\alpha_5=(0,-3,3,-2)^T$。求极大无关组、秩并表示其余列。",
    "hint": "从前三列抽取一个非零子式，随后尝试用它们表示末两列。",
    "answer": "秩为 $3$。可取 $\\alpha_1,\\alpha_2,\\alpha_3$，且 $\\alpha_4=\\alpha_1+3\\alpha_2-\\alpha_3,\\ \\alpha_5=-2\\alpha_2+\\alpha_3$。",
    "steps": [
      "前三列取第 1、2、4 行的子式为 $-4$，故三列独立。",
      "将第四、五列分别置于增广列求系数，得到 $(1,3,-1)^T,(0,-2,1)^T$。逐分量代回可核对。"
    ]
  },
  {
    "id": "ex20-6",
    "paper": "ex20",
    "number": "6",
    "unit": "vector",
    "part": 3,
    "level": 3,
    "title": "借助方程分离齐次方向",
    "page": 1,
    "prompt": "$\\alpha_1,\\ldots,\\alpha_k$ 是 $Ax=0$ 的基础解系，$A\\gamma\\ne0$。证明 $\\gamma,\\alpha_1+\\gamma,\\ldots,\\alpha_k+\\gamma$ 线性无关。",
    "hint": "设线性组合为零后左乘 $A$。哪些项会全部消失？",
    "answer": "该组线性无关。",
    "steps": [
      "令 $c_0\\gamma+\\sum_{i=1}^kc_i(\\alpha_i+\\gamma)=0$。左乘 $A$ 得 $(c_0+\\sum_i c_i)A\\gamma=0$，故系数之和为零。",
      "代回原式剩 $\\sum_i c_i\\alpha_i=0$。基础解系独立，故 $c_1,\\ldots,c_k$ 均零，从而 $c_0=0$。"
    ]
  },
  {
    "id": "ex20-7",
    "paper": "ex20",
    "number": "7",
    "unit": "space",
    "part": 1,
    "level": 3,
    "title": "用两组非标准基读同一向量",
    "page": 1,
    "prompt": "令 $A=(\\alpha_j)=\\begin{pmatrix}1&1&0&1\\\\0&-1&-1&1\\\\0&0&1&1\\\\0&0&0&1\\end{pmatrix}$，$B=(\\beta_j)=\\begin{pmatrix}1&1&1&0\\\\0&1&1&1\\\\1&1&0&1\\\\1&0&1&1\\end{pmatrix}$。对 $\\gamma=(1,0,0,1)^T$ 求两组坐标及过渡矩阵。",
    "hint": "把所求量分别写成 $A^{-1}\\gamma,A^{-1}B,B^{-1}\\gamma$。",
    "answer": "$[\\gamma]_\\alpha=(-2,2,-1,1)^T$，$P=\\begin{pmatrix}-1&3&-1&-1\\\\1&-2&1&0\\\\0&1&-1&0\\\\1&0&1&1\\end{pmatrix}$，$[\\gamma]_\\beta=(2,-1,2,-1)^T/3$。",
    "steps": [
      "由 $Ac=\\gamma$ 自末行回代可得 $c$。将 $B$ 的各列依次作为右端解 $AP=B$，得所示 $P$。",
      "最后解 $Bd=\\gamma$。直接验证 $2\\beta_1-\\beta_2+2\\beta_3-\\beta_4=3\\gamma$，且 $Pd=c$。"
    ]
  },
  {
    "id": "ex20-8",
    "paper": "ex20",
    "number": "8",
    "unit": "eigen",
    "part": 4,
    "level": 2,
    "title": "由一个简单特征方向恢复矩阵",
    "page": 2,
    "prompt": "实对称三阶矩阵 $A$ 的特征值为 $-2,2,2$，且 $(1,1,1)^T$ 是 $-2$ 的特征向量。求 $A$。",
    "hint": "其余两个方向构成给定方向的正交补。先用 $2I$ 作用于整个空间，再修正一个方向。",
    "answer": "$A=\\frac23\\begin{pmatrix}1&-2&-2\\\\-2&1&-2\\\\-2&-2&1\\end{pmatrix}$。",
    "steps": [
      "记 $u=(1,1,1)^T/\\sqrt3$。正交投影 $uu^T$ 在 $u$ 上取恒等，在其正交补上取零。",
      "故 $A=2I-4uu^T$，展开即得；矩阵行和为 $-2$ 可直接核验。"
    ]
  },
  {
    "id": "ex20-9",
    "paper": "ex20",
    "number": "9",
    "unit": "quad",
    "part": 0,
    "level": 3,
    "title": "从含参对称矩阵读二次型",
    "page": 2,
    "prompt": "已知二次型的对称矩阵 $A=\\begin{pmatrix}3&4-a&2b-1\\\\a-2b&c&2-c\\\\c-1&0&2\\end{pmatrix}$。写出二次型，用正交变换化为标准形并给出正交阵。",
    "hint": "先由三个对称位置的元素相等确定参数，再计算特征空间。",
    "answer": "$a=3,b=1,c=2$。$f=3x_1^2+2x_2^2+2x_3^2+2x_1x_2+2x_1x_3$。$Q$ 的列为 $(-1,1,1)^T/\\sqrt3,\\ (0,-1,1)^T/\\sqrt2,\\ (2,1,1)^T/\\sqrt6$，标准形为 $y_1^2+2y_2^2+4y_3^2$。",
    "steps": [
      "从 $2-c=0$ 得 $c=2$，再解 $2b-1=c-1,\\ 4-a=a-2b$。",
      "代入后 $\\det(\\lambda I-A)=(\\lambda-1)(\\lambda-2)(\\lambda-4)$。计算并单位化三个特征向量，取 $x=Qy$ 即得。"
    ]
  }
]);
