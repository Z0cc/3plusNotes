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
