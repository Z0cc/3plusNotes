function model(a,b,t,branch=1){
 const c=Math.hypot(a,b),x=branch*a*Math.cosh(t),y=b*Math.sinh(t)
 return {x,y,c,d1:Math.hypot(x+c,y),d2:Math.hypot(x-c,y)}
}
function graph(mode,a=3,b=4,t=0,side=1){
 const vertical=mode==='vertical',move=mode==='distance',axes=mode==='axes'
 const {x,y,c,d1,d2}=model(a,b,t,side)
 const S=148/Math.max(6.5,c+1.25),H=vertical||mode==='horizontal'?173:129
 const blue='var(--blue)',red='var(--red)',orange='var(--orange)',sub='var(--sub)',grid='var(--line)'
 const xy=(u,v)=>vertical?[180+S*v,H-S*u]:[180+S*u,H-S*v]
 const line=(p,q,l,m,col,w=1.5,d='')=>`<line x1="${p}" y1="${q}" x2="${l}" y2="${m}" stroke="${col}" stroke-width="${w}" stroke-dasharray="${d}"/>`
 const seg=(u,v,h,k,...r)=>line(...xy(u,v),...xy(h,k),...r)
 let labels=''
 const label=(p,q,l,col=sub)=>{
 if(l)labels+=`<span aria-hidden="true" style="left:${p/3.6}%;top:${(q-4)*50/H}%;color:${col}">${l}</span>`
 return ''
 }
 const point=(u,v,r,col,l='',dx=0,dy=-12)=>{let [p,q]=xy(u,v);return `<circle cx="${p}" cy="${q}" r="${r}" fill="${col}" stroke="var(--bg)" stroke-width="1.5"/>`+label(p+dx,q+dy,l,col)}
 let g=''
 for(let i=-10;i<=10;i++)if(i)g+=line(180+i*S,0,180+i*S,2*H,grid,.55)+line(0,H+i*S,360,H+i*S,grid,.55)
 g+=line(6,H,352,H,sub,1)+line(180,2*H-6,180,6,sub,1)+`<path d="M344 ${H-3}l8 3 -8 3M177 14l3 -8 3 8" fill="${sub}"/>`+label(347,H-10,'x')+label(193,16,'y')+label(168,H+17,'O')
 if(axes){
 for(let sign of [-1,1])g+=seg(sign*a,-b,sign*a,b,sub,1,'4 4')+seg(-a,sign*b,a,sign*b,sub,1,'4 4')
 g+=seg(-a,0,a,0,blue,3)+seg(0,-b,0,b,orange,3)+seg(0,0,a,b,red,1.5,'4 3')+label(180+a*S/2,H+19,'a',blue)+label(166,H-b*S/2,'b',orange)+label(194+a*S/2,H-b*S/2,'c',red)
 }
 for(let k of [-1,1]){
 let D=''
 for(let i=-105;i<=105;i++){let v=i*H/S/100,u=k*a*Math.sqrt(1+(v/b)**2);D+=(D?'L':'M')+xy(u,v).join(' ')}
 g+=`<path d="${D}" stroke="${blue}" stroke-width="2.4" fill="none"/>`
 }
 if(move)g+=seg(-c,0,x,y,red,2.5)+seg(c,0,x,y,orange,2.5)
 for(let k of [-1,1]){
 const n=k>0?'₂':'₁'
 g+=point(k*c,0,4.8,red,'F'+n,vertical?-18:k*9,vertical?4:20)
 if(!move)g+=point(k*a,0,4,blue,'A'+n,vertical?24:k*19,vertical?4+k*14:-12)
 if(axes)g+=point(0,k*b,4,orange,'B'+n,-18,4)
 }
 if(move){
 const [px,py]=xy(x,y)
 g+=`<circle cx="${px}" cy="${py}" r="7" stroke="${blue}" stroke-width="3" fill="none"/>`+label(px-side*15,py+(y<-.5?16:-12),'P',blue)
 }
 return `<div class="geo"><svg role="img" aria-label="${vertical?'上下':'左右'}开口，实半轴 ${a}，虚半轴 ${b}，半焦距 ${c.toFixed(2)}" viewBox="0 0 360 ${H*2}">${g}</svg>${labels}</div>`
}
function equation(a,b,vertical=false){
 const [u,v]=vertical?['y','x']:['x','y']
 return `<span class="live-equation">${fracParts[u][a]} − ${fracParts[v][b]} ＝ 1</span>`
}
function diagram(m){
 if(['slope','ecc','chord','conics'].includes(m))return studyFigure(m)
 if(m==='compare')return `<div class="compare">${['horizontal','vertical'].map((q,i)=>`<figure>${graph(q)}<figcaption>${i?'上下开口':'左右开口'}<br>${equation(3,4,!!i)}</figcaption></figure>`).join('')}</div><small>两图同尺度。蓝点为顶点，红点为焦点。</small>`
 if(m==='axes')return `<figure>${graph(m)}<figcaption>蓝色为实轴，橙色为虚轴，红色虚线长为 c。每格 1 个单位。</figcaption></figure>`
 return `<figure class="demo"><div class="row"><strong>拖动点 P</strong><button id="side">切到左支</button></div><div id="plot"></div><output id="readout"></output><div class="sliders">${[['P 的位置','t',-68,68,0],['实半轴 a','a',1,5,3],['虚半轴 b','b',1,5,4]].map(([l,k,min,max,v])=>`<label>${l}<input aria-label="${l}" id="${k}" type="range" min="${min}" max="${max}" value="${v}"><b id="v${k}"></b></label>`).join('')}</div><div class="row"><small>横纵同尺度 · 距离保留两位小数</small><button id="reset">重置</button></div></figure>`
}
function initDemo(){
 const el=id=>document.getElementById(id),plot=el('plot')
 if(!plot)return
 let side=1,grab=false
 function update(){
 const a=+el('a').value,b=+el('b').value,t=el('t').value/100,{x,y,c,d1,d2}=model(a,b,t,side)
 plot.innerHTML=graph('distance',a,b,t,side)
 el('readout').innerHTML=`<div>${equation(a,b)}　 c ≈ ${c.toFixed(2)}</div><div>PF₁ <b>${d1.toFixed(2)}</b>　 PF₂ <b>${d2.toFixed(2)}</b></div><strong>差的绝对值 ＝ 2a ＝ ${2*a}</strong>`
 el('vt').textContent='('+x.toFixed(2)+', '+y.toFixed(2)+')'
 el('va').textContent=a;el('vb').textContent=b
 el('side').textContent=side===1?'切到左支':'切到右支'
 }
 el('side').onclick=()=>{side=-side;update()}
 el('reset').onclick=()=>{side=1;el('a').value=3;el('b').value=4;el('t').value=0;update()}
 document.querySelectorAll('.demo input').forEach(e=>e.oninput=update)
 function drag(e){
 const r=plot.querySelector('svg').getBoundingClientRect(),a=+el('a').value,b=+el('b').value
 const y=(.5-(e.clientY-r.top)/r.height)*258*Math.max(6.5,Math.hypot(a,b)+1.25)/148
 el('t').value=100*Math.asinh(y/b);update()
 }
 plot.onpointerdown=e=>{grab=true;plot.setPointerCapture(e.pointerId);drag(e)}
 plot.onpointermove=e=>{if(grab)drag(e)}
 plot.onlostpointercapture=()=>grab=false
 update()
}

// Diagrams use the same scale in x and y. All curves are sampled in model coordinates.
function studyPlot(kind,a,b,vertical=false){
 const c=Math.hypot(a,b),s=kind==='ecc'?17:kind==='chord'?15:20
 const x=u=>180+s*u,y=v=>130-s*v
 const blue='var(--blue)',red='var(--red)',orange='var(--orange)',grey='var(--sub)',green='var(--green)'
 const line=(u,v,h,k,color=grey,w=1,dash='')=>`<line x1="${x(u)}" y1="${y(v)}" x2="${x(h)}" y2="${y(k)}" stroke="${color}" stroke-width="${w}" stroke-dasharray="${dash}"/>`
 let g='',labels=''
 function label(u,v,name,col=grey,dx=0,dy=0){labels+=`<span style="left:${(x(u)+dx)/3.6}%;top:${(y(v)+dy)/2.6}%;color:${col}">${name}</span>`}
 function dot(u,v,col=red){g+=`<circle cx="${x(u)}" cy="${y(v)}" r="4" fill="${col}"/>`}
 for(let i=-12;i<=12;i++)g+=line(i,-10,i,10,'var(--line)',.6)+line(-12,i,12,i,'var(--line)',.6)
 g+=line(-12,0,12,0)+line(0,-10,0,10)+'<path d="M350 126l9 4-9 4M176 10l4-9 4 9" fill="var(--sub)"/>'
 label(0,0,'O',grey,-15,10);label(0,0,'x',grey,166,-12);label(0,0,'y',grey,13,-117)
 const path=pts=>pts.map(([u,v])=>x(u)+','+y(v)).join(' ')
 if(kind==='slope'){
  let h=vertical?b:a,v=vertical?a:b
  for(const k of [-1,1])g+=line(k*h,-v,k*h,v,blue,1,'3 3')+line(-h,k*v,h,k*v,blue,1,'3 3')+line(-10,-k*10*v/h,10,k*10*v/h,orange,2,'6 4')
  g+=`<polygon points="${path([[0,0],[h,0],[h,v]])}" fill="${green}" fill-opacity=".15" stroke="${green}" stroke-width="1.8"/>`
  label(h/2,0,h,green,0,14);label(h,v/2,v,green,-11,1)
 }else if(kind==='chord'){
  g+=`<polygon points="${path([[0,0],[4,6],[4,-6]])}" fill="${green}" fill-opacity=".14" stroke="${green}" stroke-width="1.6"/>`+line(4,-9,4,9,orange,2)+line(0,0,4,0,green,2.5)+line(3.5,0,3.5,.5,green)+line(3.5,.5,4,.5,green)
  for(let k of [-1,1]){dot(4,6*k);label(4,6*k,k===1?'A (4, 6)':'B (4, −6)',red,46,0)}
  label(1.18,0,'4',green,0,16);label(4,0,'12',orange,16,14)
 }else if(kind==='ecc'){for(let k of [-1,1]){dot(k*c,0);label(k*c,0,k<0?'F₁':'F₂',red,10*k,16)}}
 if(kind==='ellipse'){
  g+=`<ellipse cx="180" cy="130" rx="${5*s}" ry="${4*s}" stroke="${blue}" fill="none" stroke-width="2.3"/>`;dot(-3,0);dot(3,0)
 }else if(kind==='parabola'){
  g+=line(-2,-9,-2,9,orange,1.5,'5 4')+`<path d="M${path(Array.from({length:201},(_,i)=>{const u=(i-100)*.07;return [u*u/8,u]}))}" stroke="${blue}" stroke-width="2.4" fill="none"/>`;dot(2,0)
 }else{
  if(kind==='hyper'){dot(-5,0);dot(5,0)}
  for(let k of [-1,1])g+=`<polyline points="${path(Array.from({length:361},(_,i)=>{let v=(i-180)/15,u=k*a*Math.hypot(1,v/b);return vertical?[v,u]:[u,v]}))}" stroke="${blue}" stroke-width="2.4" fill="none"/>`
 }
 return `<div class="geo"><svg viewBox="0 0 360 260" role="img" aria-label="${kind==='chord'?'竖直弦及三角形':kind==='parabola'?'向右抛物线':kind==='ellipse'?'横向椭圆':vertical?'上下开口双曲线':'左右开口双曲线'}">${g}</svg>${labels}</div>`
}
function studyFigure(kind){
 if(kind==='chord')return `<figure>${studyPlot(kind,2,Math.sqrt(12))}<figcaption>橙线 x＝4，弦长 12。绿色水平线段是高，长 4。</figcaption></figure>`
 if(kind==='conics')return `<div class="conics">${['ellipse','hyper','parabola'].map((m,i)=>`<figure>${studyPlot(m,3,4)}<figcaption>${['椭圆 · a＝5，b＝4','双曲线 · a＝3，b＝4','抛物线 · y²＝8x'][i]}</figcaption></figure>`).join('')}</div><small>红点是焦点。抛物线左侧虚线为准线 x＝−2。</small>`
 const sl=kind==='slope'
 return `<figure class="demo" data-study="${kind}"><div class="row"><strong>${sl?'渐近线与斜率':'固定 a＝3'}</strong><button data-zero>重置</button></div>${sl?'<div class="switch"><button data-v="0">左右开口</button><button data-v="1">上下开口</button></div>':''}<div class="picture"></div><output></output><div class="sliders">${(sl?[['a',3,2,5,1],['b',4,2,5,1]]:[['e',1.5,1.1,2.4,.05]]).map(([k,v,min,max,step])=>`<label>${k}<input aria-label="调整 ${k}" type="range" min="${min}" max="${max}" step="${step}" value="${v}"><b></b></label>`).join('')}</div><figcaption>${sl?'橙色虚线为渐近线。绿色三角形的竖边长除以横边长，就是正斜率。':'红点为焦点。比例尺固定，b 和 c 显示到小数点后两位。'}</figcaption></figure>`
}
function initStudy(){
 document.querySelectorAll('[data-study]').forEach(el=>{
  const kind=el.dataset.study,inputs=[...el.querySelectorAll('input')],buttons=[...el.querySelectorAll('[data-v]')]
  let v=false
  const update=()=>{
   const vals=inputs.map(input=>{input.nextElementSibling.textContent=input.value;return Number(input.value)})
   const [a,b]=kind==='slope'?vals:[3,3*Math.sqrt(vals[0]**2-1)]
   buttons.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===Number(v))))
   el.querySelector('.picture').innerHTML=studyPlot(kind,a,b,v)
   el.querySelector('output').innerHTML=kind==='slope'?equation(a,b,v)+`<div>渐近线　y ＝ ± ${ratios[v?a:b][v?b:a]} x</div>`:`b ≈ ${b.toFixed(2)}　 c ≈ ${(3*vals[0]).toFixed(2)}`
  }
  inputs.forEach(i=>i.oninput=update)
  buttons.forEach((btn,i)=>btn.onclick=()=>{v=!!i;update()})
  el.querySelector('[data-zero]').onclick=()=>{v=false;inputs.forEach(i=>i.value=i.defaultValue);update()}
  update()
 })
}

