function analyticView(kind){
 if(kind==='asym')return `<figure>${studyPlot('slope',3,4,true)}<figcaption>蓝线为上下开口的双曲线。橙色虚线经过辅助矩形的对角，向右 4、向上 3。</figcaption></figure>`
 const labels={circle:['弦心距 d',0,6,3,.1],ellipse:['短半轴 b',1,4,3,1],area:['顶点横坐标',-2,3,0,1]}
 const opts=labels[kind]
 const controls=opts?`<label>${opts[0]}<input aria-label="${opts[0]}" type="range" min="${opts[1]}" max="${opts[2]}" value="${opts[3]}" step="${opts[4]}"><output></output></label>`:
 `<div class="switch">${['右','左','上','下'].map((d,i)=>`<button data-dir="${i}" aria-pressed="${i===3}">向${d}</button>`).join('')}</div>`
 return `<figure class="analyticFig" data-shape="${kind}">${controls}<div class="drawing"></div><figcaption aria-live="polite"></figcaption></figure>`
}
function analyticDraw(kind,v){
 const X=x=>165+20*x,Y=y=>135-20*y
 const xy=(a,b)=>X(a)+' '+Y(b)
 const line=(a,b,c,d,col='sub',width=1,dash='')=>`<path d="M${xy(a,b)}L${xy(c,d)}" stroke="var(--${col})" stroke-width="${width}" stroke-dasharray="${dash}" fill="none"/>`
 const point=(x,y,t,col='red',dx=0,dy=-10)=>`<circle cx="${X(x)}" cy="${Y(y)}" r="4" fill="var(--${col})"/><text x="${X(x)+dx}" y="${Y(y)+dy}" fill="var(--${col})">${t}</text>`
 const triangle=(a,b,c)=>`<polygon points="${xy(...a)} ${xy(...b)} ${xy(...c)}" fill="var(--blue)" fill-opacity=".09" stroke="var(--blue)" stroke-width="1.5"/>`
 const round=x=>String(+x.toFixed(2))
 let g='',caption=''
 for(let i=-8;i<=8;i++)g+=line(i,-7,i,7,'line',.6)+line(-9,i,9,i,'line',.6)
 g+=line(-9,0,9,0)+line(0,-7,0,7)+'<path d="M322 131l8 4-8 4M161 8l4-8 4 8" fill="var(--sub)"/><text x="317" y="124">x</text><text x="178" y="16">y</text>'
 if(kind==='circle'){
  g+='<circle cx="165" cy="135" r="100" stroke="var(--blue)" stroke-width="2" fill="none"/>'
  if(v<5){
   const h=Math.sqrt(25-v*v)
   g+=triangle([-h,v],[h,v],[0,0])
   if(v>.6)g+=line(.4,v,.4,v-.4,'green')+line(.4,v-.4,0,v-.4,'green')
   g+=point(-h,v,'A','red',-12,0)+point(h,v,'B','red',12,0)
   caption=`半径 5 · 半弦 ≈ ${round(h)} · 整弦 ≈ ${round(2*h)} · 面积 ≈ ${round(v*h)}`
  }else caption=v===5?'相切，唯一切点 (0,5)，没有两端不同的弦。':'相离，圆心到直线的距离大于半径。'
  g+=line(-8,v,8,v,'orange',2)+line(0,0,0,v,'green',3)+point(0,0,'O','sub',-12,17)
  if(v>0)g+=point(0,v,v===5?'T':'H','green',12,-5)
 }else if(kind==='ellipse'){
  const c=Math.sqrt(25-v*v)
  g+=`<ellipse cx="165" cy="135" rx="100" ry="${20*v}" fill="none" stroke="var(--blue)" stroke-width="2.4"/>`
  g+=triangle([-c,0],[c,0],[0,v])+line(0,0,0,v,'green',2)
  for(const k of [-1,1])g+=point(k*c,0,k<0?'F₁':'F₂','red',0,20)+point(k*5,0,k<0?'A₁':'A₂','blue',k*16,-8)
  g+=point(0,v,'P','blue',12,-6)+point(0,-v,'B','blue',12,14)+point(0,0,'O','sub',-12,18)
  caption=`长轴 10 · 短轴 ${2*v} · 焦距 ≈ ${round(2*c)} · 离心率 ≈ ${round(c/5)}。两条焦半径各为 5。`
 }else if(kind==='para'){
  const sign=v%2?-1:1,vertical=v>=2
  const swap=(a,b)=>vertical?[b,sign*a]:[sign*a,b]
  g+=line(...swap(-2,-8),...swap(-2,8),'orange',2,'6 4')
  g+=`<path d="M${xy(...swap(8,-8))}Q${xy(...swap(-8,0))} ${xy(...swap(8,8))}" stroke="var(--blue)" stroke-width="2.4" fill="none"/>`
  g+=point(...swap(2,0),'F','red',12,-8)+point(0,0,'O','sub',-12,18)
  caption=['y²＝8x，焦点 (2,0)，准线 x＝−2','y²＝−8x，焦点 (−2,0)，准线 x＝2','x²＝8y，焦点 (0,2)，准线 y＝−2','x²＝−8y，焦点 (0,−2)，准线 y＝2'][v]+'。红点为焦点，橙色虚线为准线。'
 }else{
  g+='<path d="M345 255Q-15 135 345 15" fill="none" stroke="var(--blue)" stroke-width="2.3"/>'
  g+=triangle([v,0],[4,4],[4,-4])+line(4,-6,4,6,'orange',2)+line(v,0,4,0,'green',3)+line(3.6,0,3.6,.4,'green')+line(3.6,.4,4,.4,'green')
  g+=point(v,0,v===0?'O':'P','green',-10,19)+point(4,4,'A','red',14,0)+point(4,-4,'B','red',14,6)+point(4,0,'H','green',12,17)
  caption=`竖直底 AB＝8，水平高＝${4-v}，面积＝${4*(4-v)}。拖动第三个顶点，观察高的变化。`
 }
 return [`<svg viewBox="0 0 330 270" role="img" aria-label="${caption}">${g}</svg>`,caption]
}
function initAnalytic(){
 for(const el of all('[data-shape]')){
  const slider=el.querySelector('input')
  function update(v){
   const [svg,note]=analyticDraw(el.dataset.shape,v)
   el.querySelector('.drawing').innerHTML=svg
   el.querySelector('figcaption').textContent=note
   if(slider)el.querySelector('output').textContent=v
   else el.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.dir)===v))
  }
  if(slider){slider.oninput=()=>update(+slider.value);update(+slider.value)}
  else{el.querySelectorAll('button').forEach(b=>b.onclick=()=>update(+b.dataset.dir));update(3)}
 }
}
