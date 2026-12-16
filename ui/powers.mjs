// Sample the exponential once. Swap its coordinates to plot the logarithm.
export function powerPlot(kind,a=2,staticView=false){
 const X=x=>140+36*x,Y=y=>180-36*y
 const xy=(x,y)=>X(x).toFixed(3)+','+Y(y).toFixed(3)
 const line=(x,y,u,v,color,dash='')=>`<path d="M${xy(x,y)} L${xy(u,v)}" stroke="var(--${color})" stroke-dasharray="${dash}"/>`
 const label=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="var(--sub)" font-size="13" stroke="var(--box)" stroke-width="3" paint-order="stroke">${s}</text>`
 let grid='',ticks=''
 for(let i=-3;i<=4;i++){
  if(!i)continue
  grid+=line(i,-3.35,i,4.35,'line')+line(-3.35,i,4.35,i,'line')
  ticks+=label(X(i),Y(0)+16,i)+label(X(0)-14,Y(i)+4,i)
 }
 const both=kind==='both',exp=kind==='exp',pts=[]
 for(let i=-335;i<=435;i++){
  const u=i/100
  pts.push([u,a**u])
 }
 function curve(log){
  const col=log?'orange':'blue'
  const points=pts.map(([x,y])=>log?xy(y,x):xy(x,y)).join(' ')
  return `<polyline data-curve="${log?'log':'exp'}" points="${points}" stroke="var(--${col})" stroke-width="2.4" fill="none"/>`+
  [[0,1],[1,a]].map(([x,y])=>`<circle cx="${X(log?y:x)}" cy="${Y(log?x:y)}" r="4.4" fill="var(--${col})" stroke="var(--box)" stroke-width="1.3"/>`).join('')
 }
 const desc=both?'两条曲线关于虚线 y = x 对称':exp?'蓝线过 (0, 1)，靠近横轴':'橙线过 (1, 0)，靠近纵轴'
 const state=a>1?'递增':'递减'
 const caption=both?`蓝线上的 (1, ${a}) 对应橙线上的 (${a}, 1)。两条曲线都${state}。`:`底数为 ${a}，函数${state}。再看点 ${exp?'(1, '+a+')':'('+a+', 1)'}。`
 return `<figure class="powerFig" data-kind="${kind}">
 ${staticView?'':`<div class="switch" role="group" aria-label="切换底数">${[0.5,2,3].map(v=>`<button data-base="${v}" aria-pressed="${a===v}">a = ${v}</button>`).join('')}</div>`}
 <div class="plotTitle">${exp||both?`<span style="color:var(--blue)">y = ${a}<sup>x</sup></span>`:''}${!exp?`<span style="color:var(--orange)">y = log<sub>${a}</sub> x</span>`:''}</div>
 <svg viewBox="0 0 320 320" role="img" aria-label="${desc}。${caption}">
 ${grid}${both?line(-3.35,-3.35,4.35,4.35,'sub','5 4'):''}
 ${line(-3.45,0,4.75,0,'sub')}${line(0,-3.45,0,4.75,'sub')}
 <path d="M311 180 l-7 -4 v8 Z M140 9 l-4 7 h8 Z" fill="var(--sub)"/>
 ${ticks}${label(127,196,'0')}${label(307,168,'x')}${label(154,17,'y')}
 <svg x="19" y="23" width="278" height="278" viewBox="19 23 278 278" overflow="hidden">${exp||both?curve(false):''}${!exp?curve(true):''}</svg>
 </svg><figcaption aria-live="polite">${desc}。<br>${caption}</figcaption></figure>`
}
