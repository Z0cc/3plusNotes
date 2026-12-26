function choose(n,k){
 let c=1
 for(let i=1;i<=k;i++)c=c*(n-i+1)/i
 return c
}
function binomial(n,p,k){
 if(p===0||p===1)return +(k===n*p)
 return choose(n,k)*p**k*(1-p)**(n-k)
}
// Simpson integration on [0,z], reflected around zero.
function central(z){
 let total=0
 for(let i=0;i<=240;i++)total+=(i===0||i===240?1:i%2?4:2)*Math.exp(-.5*(i*z/240)**2)
 return 2*total*z/720/Math.sqrt(2*Math.PI)
}
function lab(kind){
 const range=(label,min,max,value,step=1)=>`<label><span>${label}</span><input type="range" aria-label="${label}" min="${min}" max="${max}" value="${value}" step="${step}"><output></output></label>`
 const frame=(title,controls)=>`<figure class="prob" data-lab="${kind}"><div class="row"><b>${title}</b><button>重置</button></div>${controls}<div class="result" aria-live="polite"></div></figure>`
 if(kind==='binomial')return frame('恰好成功几次',range('总次数 n',1,12,3)+range('成功率 p',0,100,80)+range('成功次数 k',0,3,2))
 if(kind==='normal')return frame('正态分布 N(60, 25)', '<p class="normalKey">均值 μ = 60，方差 σ² = 25<br>标准差 σ = <math><msqrt><mn>25</mn></msqrt></math> = 5</p>'+range('离中心多远',.5,3,1,.1))
 if(kind==='pascal')return frame('杨辉三角 · 选行查系数',range('指数 n',0,8,4))
 if(kind==='venn')return `<figure class="prob"><svg viewBox="0 0 320 116" role="img" aria-label="左图互斥，右图两事件重叠"><g fill="var(--blue)" fill-opacity=".2" stroke="var(--blue)">${[41,115,222,260].map(x=>`<circle cx="${x}" cy="45" r="34"/>`).join('')}</g>${[41,115,217,265].map((x,i)=>`<text x="${x}" y="50">${i%2?'B':'A'}</text>`).join('')}<text x="78" y="105">互斥 · 直接相加</text><text x="241" y="105">重叠 · 减一次交集</text></svg><figcaption>深色部分是交集。示意图不表示实际概率大小。</figcaption></figure>`
 return `<figure class="prob"><svg viewBox="0 0 320 180" role="img" aria-label="三组高度分别为 0.025、0.035、0.04，组距都是 10"><path d="M48 12V142H310" stroke="currentColor" fill="none"/>${[.025,.035,.04].map((v,i)=>`<rect x="${48+i*84}" width="84" y="${142-2800*v}" height="${2800*v}" fill="var(--blue)" opacity="${i===1?.76:.22}"/><text x="${90+i*84}" y="${135-2800*v}">${v}</text>`).join('')}${[0,10,20,30].map((v,i)=>`<text x="${48+i*84}" y="164">${v}</text>`).join('')}<text x="24" y="80" transform="rotate(-90 24 80)">频率密度</text></svg><figcaption>补充示例 · 三组面积分别为 0.25、0.35、0.40，合计 1。</figcaption></figure>`
}
function normalFigure(z,region=1){
 const x=t=>160+t*38,y=t=>123-106*Math.exp(-t*t/2)
 const path=(l,h)=>Array.from({length:101},(_,i)=>{const t=l+(h-l)*i/100;return 'L'+x(t)+' '+y(t)}).join(' ')
 const area=(l,h,i)=>`<path d="M${x(l)} 123${path(l,h)}L${x(h)} 123Z" fill="var(--${i===region?'blue':'sub'})" opacity="${i===region ? .38 : .1}"/>`
 const middle=central(z),tail=(1-middle)/2
 const percent=p=>(p*100).toFixed(3)+'%'
 const delta=+(z*5).toFixed(1),low=60-delta,high=60+delta
 const expressions=[`左尾面积表示 P(X &lt; ${low})`,`中间面积表示 P(${low} &lt; X &lt; ${high})`,`右尾面积表示 P(X &gt; ${high})`]
 const controls=['左尾','中间','右尾'].map((label,i)=>
  `<button type="button" data-region="${i}" aria-pressed="${i===region}">${label}<b>${percent(i===1?middle:tail)}</b></button>`).join('')
 return `<div class="distanceReadout">从 60 向两边各走 ${z} × 5 = ${delta}<br>左端 60 − ${delta} = ${low}，右端 60 + ${delta} = ${high}</div>
 <svg viewBox="0 0 320 158" role="img" aria-label="正态密度曲线，中心左右各 ${z} 个标准差">${area(-4,-z,0)+area(-z,z,1)+area(z,4,2)}<path d="M8 123H312" stroke="var(--sub)"/><path d="M8 ${y(-4)}${path(-4,4)}" fill="none" stroke="var(--blue)" stroke-width="2"/>${[-z,0,z].map(t=>`<path d="M${x(t)} ${y(t)}V123" stroke="var(--sub)" stroke-dasharray="3 3"/><text x="${x(t)+(t===0?0:Math.sign(t)*(z<1?12:4))}" y="144">${60+t*5}</text>`).join('')}</svg>
 <div class="interval">${expressions[region]}</div>
 <div class="metrics">${controls}</div><figcaption>点选区域，查看对应的不等式。图中横轴画到中心两侧各 4 个标准差。尾部概率包含图外区域，三项分别四舍五入。</figcaption>`
}
function initProbability(){
 for(const root of all('[data-lab]')){
  const inputs=[...root.querySelectorAll('input')],out=root.querySelector('.result')
  let region=1
  if(root.dataset.lab==='normal')out.onclick=event=>{
   const button=event.target.closest('[data-region]')
   if(!button)return
   region=+button.dataset.region
   update()
   out.querySelector('[aria-pressed=true]').focus({preventScroll:true})
  }
  function update(){
   if(inputs[2])inputs[2].max=inputs[0].value
   const [n,rate,k]=inputs.map((el,i)=>{
    el.nextElementSibling.textContent=el.value+(i===1?'%':root.dataset.lab==='normal'?'σ':'')
    if(root.dataset.lab==='normal')el.setAttribute('aria-valuetext',el.value+' 个标准差')
    return +el.value
   })
   if(root.dataset.lab==='normal'){out.innerHTML=normalFigure(n,region);return}
   if(root.dataset.lab==='pascal'){
    out.innerHTML=Array.from({length:9},(_,i)=>`<div class="pascal ${i===n?'selected':''}"><small>n=${i}</small><div>${Array.from({length:i+1},(_,j)=>`<span>${choose(i,j)}</span>`).join('')}</div></div>`).join('')+`<figcaption>选中行有 ${n+1} 项，系数和为 ${2**n}。每行两端是 1，中间的数由上一行相邻两数相加得到。</figcaption>`
    return
   }
   const p=rate/100,q=(100-rate)/100,val=binomial(n,p,k)
   const fmt=v=>v===0?'0':v<.000001?v.toExponential(4):String(+v.toPrecision(7))
   const line=p===0||p===1?`必然成功 ${p*n} 次`:`<math display="inline"><msubsup><mi>C</mi><mn>${n}</mn><mn>${k}</mn></msubsup><mo>×</mo><msup><mn>${p}</mn><mn>${k}</mn></msup><mo>×</mo><msup><mn>${q}</mn><mn>${n-k}</mn></msup></math>`
   const expected=+(n*p).toFixed(2),variance=+(n*p*q).toFixed(4),sd=Math.sqrt(variance)
   out.innerHTML=`<div>共试 ${n} 次，求恰好成功 ${k} 次的概率</div><div class="substitute">${line}</div><strong>P(X = ${k}) ${p===0||p===1?'=':'≈'} ${fmt(val)}</strong><div class="metrics"><span>期望 E(X)<b>${expected}</b>${n} × ${p}</span><span>方差 D(X)<b>${variance}</b>${expected} × ${q}</span></div><div class="sdResult">标准差 σ = <math><msqrt><mn>${variance}</mn></msqrt></math> ${Number.isInteger(sd*1000)?"=":"≈"} ${+sd.toFixed(3)}</div>`
  }
  root.oninput=update
  root.querySelector('button').onclick=()=>{region=1;inputs.forEach(el=>{el.value=el.defaultValue;update()})}
  update()
 }
}
