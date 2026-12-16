// 每行按标题、公式（分号分行）、识别提示、条件、易错点排列。
const groups={0:'两角和与差',5:'同角关系',7:'二倍角',10:'降幂',11:'诱导公式',13:'合并与图像',16:'特殊角',17:'解三角形',21:'平面向量',27:'复数',28:'考场速查'}
const raw=String.raw`
正弦和角｜\sin(\alpha+\beta)=\sin\alpha\cos\beta+\cos\alpha\sin\beta｜正弦交叉，同号。遇到 75°、105°，试着拆成两个特殊角的和。｜两个角可任取。｜不能把和角直接拆成两个正弦相加。
正弦差角｜\sin(\alpha-\beta)=\sin\alpha\cos\beta-\cos\alpha\sin\beta｜把 15° 拆成 45° 减 30°。｜先写第一个角的正弦，两个乘积之间用减号。｜交换两角后结果变号。
余弦和角｜\cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta｜余弦同类相乘，符号相反。｜先余弦乘余弦，再减正弦乘正弦。｜括号里加，展开后减。
余弦差角｜\cos(\alpha-\beta)=\cos\alpha\cos\beta+\sin\alpha\sin\beta｜看到两个余弦相乘加两个正弦相乘，可反向合并。｜括号里减，展开后加。｜交换两角结果不变，和正弦差角不同。
正切和差｜\tan(\alpha+\beta)=\frac{\tan\alpha+\tan\beta}{1-\tan\alpha\tan\beta};\tan(\alpha-\beta)=\frac{\tan\alpha-\tan\beta}{1+\tan\alpha\tan\beta}｜分子同号，分母反号。｜各正切值须存在，分母不能为零。｜两个 45° 相加得到 90°，正切不存在。
平方关系与开方｜\sin^2\alpha+\cos^2\alpha=1;\sin^2\alpha=1-\cos^2\alpha;\cos^2\alpha=1-\sin^2\alpha;\sin\alpha=\pm\sqrt{1-\cos^2\alpha};\cos\alpha=\pm\sqrt{1-\sin^2\alpha}｜已知正弦求余弦，或反过来求。｜先算平方，再按角的范围定符号。｜未给象限时，可能有两个答案。
商数关系｜\tan\alpha=\frac{\sin\alpha}{\cos\alpha};\sin\alpha=\tan\alpha\cos\alpha;\cos\alpha=\frac{\sin\alpha}{\tan\alpha}｜正切等于正弦除以余弦。｜三式都要求 $\cos\alpha\ne0$，最后一式还要求 $\tan\alpha\ne0$。｜不能用最后一式求 0° 的余弦。
正弦二倍角｜\sin 2\alpha=2\sin\alpha\cos\alpha;\sin\alpha\cos\alpha=\frac12\sin 2\alpha｜同一个角的正弦和余弦相乘，找前面的 2。｜没有 2 就先乘 2 再除以 2。｜角必须相同。
余弦二倍角｜\cos 2\alpha=\cos^2\alpha-\sin^2\alpha;\cos 2\alpha=2\cos^2\alpha-1;\cos 2\alpha=1-2\sin^2\alpha｜两种值都给用第一式，只给余弦用第二式，只给正弦用第三式。｜用平方关系替换其中一项，就能得到另外两式。｜余弦平方在前减 1，正弦平方在后被 1 减。
正切二倍角｜\tan 2\alpha=\frac{2\tan\alpha}{1-\tan^2\alpha}｜在正切和角公式中令两个角相等。｜$\tan\alpha$ 必须存在，且 $\tan^2\alpha\ne1$。｜分母为零时不能代入。
降幂去平方｜\sin^2\alpha=\frac{1-\cos 2\alpha}{2};\cos^2\alpha=\frac{1+\cos 2\alpha}{2}｜遇到平方，先降幂再化简、求周期或合并。｜从余弦二倍角公式移项，正弦平方用减，余弦平方用加。｜角度翻倍，整个分子除以 2。
象限正负｜｜一全正、二正弦、三正切、四余弦。｜先加减整圈，把角化到一圈内。｜坐标轴上的角不属于任何象限，直接查特殊角表。
奇变偶不变｜\cot\alpha=\frac{\cos\alpha}{\sin\alpha}｜90° 的奇数倍换名，偶数倍不换。正弦与余弦互换，正切与余切互换。｜90°、270° 换名，180°、360° 不换。只在两边都有定义时使用，余切要求 $\sin\alpha\ne0$。｜定符号时暂把基准角当锐角，看原函数在目标象限的符号。
辅助角合并｜a\sin x+b\cos x=A\sin(x+\varphi);A=\sqrt{a^2+b^2};\cos\varphi=\frac aA,\quad\sin\varphi=\frac bA;\tan\varphi=\frac ba\quad(a\ne0)｜同角正弦与余弦相加，先把两个系数平方相加再开根。｜$a,b$ 依次是正弦、余弦系数，不能同时为零。$A$ 是振幅，$\varphi$ 是辅助角。把两处 $x$ 同时换为 $\omega x$ 也成立。｜展开和角式核对系数。正弦前的数对应辅助角的余弦。只看正切不能定象限。
最小正周期｜u=\omega x+\varphi;T_{\sin u}=T_{\cos u}=\frac{2\pi}{|\omega|};T_{\tan u}=T_{\sin^2 u}=T_{\cos^2 u}=\frac{\pi}{|\omega|};T_{|\sin u|}=T_{|\cos u|}=\frac{\pi}{|\omega|}｜先看函数形式，再找括号展开后乘在 $x$ 前的数 $\omega$。｜按弧度制，$\omega\ne0$，在自然定义域上讨论非常数函数。外乘非零常数、加常数和平移均不改变周期。｜平方或绝对值必须作用在整个正弦或余弦值上。绝对值里还有平移常数时不能直接套用。
最大值、最小值与值域｜y=A\sin(\omega x+\varphi)+B;y=A\cos(\omega x+\varphi)+B;y_{\max}=B+|A|,\quad y_{\min}=B-|A|;y\in[B-|A|,B+|A|]｜先找中线高度 $B$，再向上、向下各走一个振幅 $|A|$。｜$x$ 取全体实数且 $\omega\ne0$。同角合并后，$a\sin x+b\cos x$ 的最大、最小值分别为 $\sqrt{a^2+b^2}$ 和 $-\sqrt{a^2+b^2}$。｜若限制区间，先算内角范围，再检查峰、谷和端点能否取到。
特殊角与弧度｜180^\circ=\pi\,\mathrm{rad};\frac{\sqrt0}{2},\ \frac{\sqrt1}{2},\ \frac{\sqrt2}{2},\ \frac{\sqrt3}{2},\ \frac{\sqrt4}{2}｜按 0°、30°、45°、60°、90° 排列，上面五个数正着读是正弦，倒着读是余弦。｜正切用正弦除以余弦。第二象限只有正弦为正。｜90° 和 270° 的余弦为零，正切不存在。
正弦定理｜\frac a{\sin A}=\frac b{\sin B}=\frac c{\sin C}｜已知一组对应边角，再求另一条边或另一个角。｜三角形中 $a,b,c$ 分别是角 $A,B,C$ 的对边。｜反求角时，互补角正弦相同，还要看内角和及边角大小。
余弦定理｜a^2=b^2+c^2-2bc\cos A;b^2=a^2+c^2-2ac\cos B;c^2=a^2+b^2-2ab\cos C｜已知两边及其夹角，求对边。｜两邻边的平方和减去两倍邻边乘积乘夹角余弦。｜算出来的是边长平方，求边长要取正平方根。
三边反求角｜\cos A=\frac{b^2+c^2-a^2}{2bc}｜要找哪个角，先圈出它的对边。｜分子用两邻边平方和减去对边平方，分母用两倍邻边乘积。三边须能组成三角形。｜求角度还需从余弦值确定内角，余弦为负对应钝角。
两边与夹角求面积｜S=\frac12ab\sin C;S=\frac12bc\sin A;S=\frac12ac\sin B｜两边乘积乘夹角正弦，再除以 2。｜以一条边为底，另一条边乘夹角正弦就是高。｜求面积用正弦，求第三边用余弦定理。
向量数量积｜\vec a=(x_1,y_1),\quad\vec b=(x_2,y_2);\vec a\cdot\vec b=x_1x_2+y_1y_2｜给了坐标，横乘横加纵乘纵。｜在平面直角坐标系中使用。｜结果是一个数，不写成坐标。
模长与夹角求数量积｜\vec a\cdot\vec b=|\vec a||\vec b|\cos\theta｜给两个模长与夹角，直接相乘。｜两向量非零，$\theta$ 是起点重合后的夹角，范围从 0° 到 180°。｜钝角的数量积为负。
反求向量夹角｜\cos\theta=\frac{\vec a\cdot\vec b}{|\vec a||\vec b|}｜先算数量积，再分别算两个模长。｜两向量都不能是零向量。｜分母是模长的乘积，不能把两个模长相加。
向量模长｜|\vec a|=\sqrt{x_1^2+y_1^2}｜求向量长度，横纵坐标分别平方，相加后开根。｜长度总是非负。｜坐标是负数时，先加括号再平方。
垂直与共线｜\vec a\perp\vec b\iff x_1x_2+y_1y_2=0;\vec a\parallel\vec b\iff x_1y_2-x_2y_1=0｜垂直对应乘相加，共线交叉乘相减。｜这里用两个非零向量判断方向关系。交叉乘积之差为零也适用于含零向量的共线判定。｜有零坐标时别用坐标相除。
向量和差的模长展开｜|\vec a+\vec b|^2=|\vec a|^2+2\vec a\cdot\vec b+|\vec b|^2;|\vec a-\vec b|^2=|\vec a|^2-2\vec a\cdot\vec b+|\vec b|^2｜像完全平方一样展开，中间用数量积。｜先求模的平方，最后按题意决定是否开根。｜两个向量的和的长度通常不等于两个长度之和。
共轭复数与象限｜z=a+bi,\quad\overline z=a-bi;|z|=\sqrt{a^2+b^2};z\overline z=a^2+b^2=|z|^2;i^2=-1,\quad i^3=-i,\quad i^4=1｜$a,b$ 均为实数。实部 $a$ 决定左右，虚部 $b$ 决定上下，对应点为 $(a,b)$。｜共轭只把虚部变号，相当于关于实轴对称。｜虚部包括正负号，不带 $i$。任一坐标为零时，点在轴上，不属于四个象限。
`
const sections=raw.trim().split('\n').map((line,i)=>{
 const [name,f,cue,note,warn]=line.split('｜')
 if(!warn)throw Error(name)
 return {name,group:groups[i],level:[4,9].includes(i)?2:3,cue,note,warn,formulas:f?f.split(';'):[],quickTable:true}
})

const math=x=>'$'+x+'$'
function grid(index,head,rows){
 sections[index].table=[head.split(' '),...rows.trim().split('\n').map(r=>r.split(' ').map(x=>x.startsWith(':')?x.slice(1):math(x)))]
}
grid(11,'象限 角度 sin cos tan',String.raw`
:一 0^\circ<\alpha<90^\circ + + +
:二 90^\circ<\alpha<180^\circ + - -
:三 180^\circ<\alpha<270^\circ - - +
:四 270^\circ<\alpha<360^\circ - + -`)
grid(12,'角 sin cos tan',String.raw`
-\alpha -\sin\alpha \cos\alpha -\tan\alpha
90^\circ-\alpha \cos\alpha \sin\alpha \cot\alpha
90^\circ+\alpha \cos\alpha -\sin\alpha -\cot\alpha
180^\circ-\alpha \sin\alpha -\cos\alpha -\tan\alpha
180^\circ+\alpha -\sin\alpha -\cos\alpha \tan\alpha
270^\circ-\alpha -\cos\alpha -\sin\alpha \cot\alpha
270^\circ+\alpha -\cos\alpha \sin\alpha -\cot\alpha
360^\circ-\alpha -\sin\alpha \cos\alpha -\tan\alpha
360^\circ+\alpha \sin\alpha \cos\alpha \tan\alpha`)
grid(13,'原式 合并结果',String.raw`
\sin{x}+\cos{x} \sqrt2\sin(x+\dfrac\pi4)
\sin{x}-\cos{x} \sqrt2\sin(x-\dfrac\pi4)
\sin{x}+\sqrt3\cos{x} 2\sin(x+\dfrac\pi3)
\sqrt3\sin{x}+\cos{x} 2\sin(x+\dfrac\pi6)
\sqrt3\sin{x}-\cos{x} 2\sin(x-\dfrac\pi6)
\sin{x}-\sqrt3\cos{x} 2\sin(x-\dfrac\pi3)`)
grid(14,'函数 最小正周期',String.raw`
\sin(2x) \dfrac{2\pi}2=\pi
\sin^2(2x) \dfrac{\pi}2
2\sin{x} 2\pi
a\sin(\omega{x})+b\cos(\omega{x}) \dfrac{2\pi}{|\omega|}`)
sections[14].explain='最后一行要求两个外部系数不同时为零。先用辅助角合并，振幅不会改变周期。'
grid(16,'角度 弧度 sin cos tan',String.raw`
0^\circ 0 0 1 0
30^\circ \dfrac\pi6 \dfrac12 \dfrac{\sqrt3}2 \dfrac{\sqrt3}3
45^\circ \dfrac\pi4 \dfrac{\sqrt2}2 \dfrac{\sqrt2}2 1
60^\circ \dfrac\pi3 \dfrac{\sqrt3}2 \dfrac12 \sqrt3
90^\circ \dfrac\pi2 1 0 :不存在
120^\circ \dfrac{2\pi}3 \dfrac{\sqrt3}2 -\dfrac12 -\sqrt3
135^\circ \dfrac{3\pi}4 \dfrac{\sqrt2}2 -\dfrac{\sqrt2}2 -1
150^\circ \dfrac{5\pi}6 \dfrac12 -\dfrac{\sqrt3}2 -\dfrac{\sqrt3}3
180^\circ \pi 0 -1 0
270^\circ \dfrac{3\pi}2 -1 0 :不存在
360^\circ 2\pi 0 1 0`)
grid(27,'实部 虚部 原象限 共轭后',`
+ + :第一 :第四
- + :第二 :第三
- - :第三 :第二
+ - :第四 :第一`)
for(const line of String.raw`
0｜求 $\sin75^\circ$。｜拆成 $45^\circ+30^\circ$，正弦和角取加号。｜$\sin45^\circ\cos30^\circ+\cos45^\circ\sin30^\circ$｜$=\dfrac{\sqrt2}2\cdot\dfrac{\sqrt3}2+\dfrac{\sqrt2}2\cdot\dfrac12$｜通分得 $\dfrac{\sqrt6+\sqrt2}4$。
5｜已知 $\sin\alpha=\dfrac35$，求余弦。｜$\cos^2\alpha=1-\dfrac9{25}=\dfrac{16}{25}$。｜$\cos\alpha=\pm\dfrac45$。第一象限取正，第二象限取负。
7｜化简 $2\sin15^\circ\cos15^\circ$。｜两个角相同，前面有 2，合成 $\sin30^\circ$。｜查表得 $\dfrac12$。
10｜求 $y=2\sin^2x$ 的最小正周期。｜$y=2\cdot\dfrac{1-\cos2x}2=1-\cos2x$。｜内角系数是 2，所以 $T=\dfrac{2\pi}2=\pi$。
12｜化简 $\cos(90^\circ+\alpha)$。｜90° 是奇数倍，余弦换成正弦。｜暂把 $\alpha$ 当锐角，目标角在第二象限，原函数余弦为负。｜结果为 $-\sin\alpha$。
13｜合并 $y=\sin2x+\sqrt3\cos2x$。｜读出 $a=1,\ b=\sqrt3,\ \omega=2$。｜振幅 $A=\sqrt{1^2+(\sqrt3)^2}=2$。｜$\cos\varphi=\dfrac12$，$\sin\varphi=\dfrac{\sqrt3}2$，两者都正，取 $\varphi=\dfrac\pi3$。｜$y=2\sin(2x+\dfrac\pi3)$。｜再求周期，$T=\dfrac{2\pi}2=\pi$。
15｜求 $y=3\sin2x+5$ 在实数范围的值域。｜正弦从 −1 到 1，乘 3 后从 −3 到 3。｜最大值 $5+3=8$，最小值 $5-3=2$，值域 $[2,8]$。
17｜$a=3,\ A=30^\circ,\ B=90^\circ$，求 $b$。｜$\dfrac3{\sin30^\circ}=\dfrac b{\sin90^\circ}$。｜$b=3\times1\div\dfrac12=6$。
18｜$b=3,\ c=4,\ A=60^\circ$，求 $a$。｜$a^2=9+16-2\cdot3\cdot4\cdot\dfrac12=13$。｜边长取正，$a=\sqrt{13}$。
19｜$a=5,\ b=3,\ c=4$，求角 $A$。｜$\cos A=\dfrac{9+16-25}{2\cdot3\cdot4}=0$。｜三角形内角中只有 $90^\circ$ 的余弦为零。
20｜两边为 4 和 6，夹角 30°，求面积。｜取底 4，高为 $6\sin30^\circ=3$。｜$S=\dfrac12\cdot4\cdot6\cdot\dfrac12=6$。
23｜向量 $(1,0)$ 和 $(1,1)$ 的夹角是多少？｜数量积为 $1\cdot1+0\cdot1=1$。｜两个模长分别为 $1$ 和 $\sqrt2$。｜$\cos\theta=\dfrac1{\sqrt2}=\dfrac{\sqrt2}2$，所以夹角为 45°。
27｜求 $z=-3+4i$ 的共轭及模。｜虚部 4 变为 −4，得到 $-3-4i$，从第二象限到第三象限。｜模为 $\sqrt{9+16}=5$。验算 $z\overline z=25$。
`.trim().split('\n')){
 const [i,example,...steps]=line.split('｜')
 Object.assign(sections[i],{example,steps})
}
const routes=[
 ['正弦里两角相加',0,'交叉相乘再相加'],['余弦里两角相减',3,'同类相乘再相加'],['15°、75°、105°',0,'拆为特殊角的差或和'],
 ['正弦求余弦',5,'先平方，再看象限'],['正弦、余弦求正切',6,'正弦除以余弦'],['两倍正弦乘余弦',7,'合成正弦二倍角'],
 ['余弦平方减正弦平方',8,'合成余弦二倍角'],['正弦或余弦的平方',10,'降幂，角度翻倍'],['90° 加角、180° 减角',12,'先换名，再定号'],
 ['同角正弦与余弦相加',13,'用辅助角合并'],['最大值、最小值',15,'找振幅，检查范围'],['最小正周期',14,'看形式和内角系数'],
 ['两边及夹角求第三边',18,'用余弦定理'],['三边求角',19,'先求余弦'],['两边及夹角求面积',20,'两边乘夹角正弦再除以 2'],
 ['已有对应边和角',17,'用正弦定理'],['向量夹角',23,'数量积除以模长乘积'],['向量垂直',25,'数量积等于零'],['向量共线',25,'交叉乘相减等于零'],['共轭复数',27,'虚部变号']
]
sections.push({name:'题目条件与第一步',group:groups[28],quickTable:true,table:[['看到什么','先做什么'],...routes.map(([cue,i,t])=>[cue,'<a href="#trig/'+i+'">'+t+'</a>'])]},
 {name:'考前六句口诀',quickTable:true,table:[['考点','记法'],['和差','正弦交叉同号，余弦相同反号。'],['诱导','奇变偶不变，看原函数在目标象限的符号。'],['正负','一全正、二正弦、三正切、四余弦。'],['降幂','正弦减、余弦加，角度翻倍整体除以二。'],['辅助角','两个外部系数平方相加再开根，得到振幅。'],['周期','普通正弦、余弦用 $2\\pi$，正切以及正弦、余弦的平方或绝对值用 $\\pi$，再除以内角系数的绝对值。']]})
for(const [i,...ids] of [[0,16,1],[5,11],[12,11,16],[13,14,15],[14,10,13],[20,18,19],[23,21,24,16],[25,21]]){
 sections[i].refs=ids.map(j=>['trig',j,sections[j].name])
}
export default {id:'trig',subject:'math',module:'三角函数',code:'M04–06',latest:true,title:'三角函数公式速记',
 aliases:{解三角形:17,平面向量:21,复数:27,考场公式选择:28},sections,
 levels:{3:'核心必背',2:'常规应用',1:'理解即可'},
 summary:'28 个知识点 · 20 条选式提示 · 6 句口诀',
 intro:'先找题目给的条件。碰到 15°、75° 先拆角，看到同角的正弦和余弦相加，先合并再求周期或最值。',
 links:[[28,'选公式'],[16,'特殊角'],[12,'诱导'],[13,'辅助角'],[14,'周期'],[17,'解三角形'],[21,'向量'],[27,'复数'],[29,'口诀']],
 source:'按复习资料整理。补充了三边求角、余弦定理、向量夹角和共轭复数的演算示例。例题仅供理解，未标作历年真题。'}
