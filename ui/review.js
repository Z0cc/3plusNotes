function sequencePlot(){
 const values=[1,2,4,8,16]
 return `<figure class="seqPlot"><svg viewBox="0 0 320 180" role="img" aria-label="序号从一到五，项值依次为一、二、四、八、十六">
 <path d="M28 8V148H310" fill="none" stroke="currentColor"/>
 <text x="5" y="14">aₙ</text><text x="305" y="168">n</text>
 ${values.map((v,i)=>`<path d="M28 ${148-v*8}H${58+i*54}V148" fill="none" stroke="var(--line)" stroke-dasharray="3 3"/><circle cx="${58+i*54}" cy="${148-v*8}" r="4" fill="var(--blue)"/><text x="${58+i*54}" y="${138-v*8}">${v}</text><text x="${58+i*54}" y="166">${i+1}</text>`).join('')}</svg>
 <figcaption>首项 1，公比 2。横轴只取正整数，点与点之间不连线。</figcaption></figure>`
}
function drillView(c){
 return `<div class="drill"><small class="flips" aria-live="polite">已翻开 0 / ${c.drill.length}</small><div class="row"><strong aria-live="polite"></strong><button data-show>显示公式</button></div>
 <progress max="${c.drill.length}" value="0" aria-label="默写进度"></progress>
 ${c.drill.map(([id,name,other],i)=>`<div class="task"><div class="row"><label><input type="checkbox" value="${id}">${pad(i+1)}　${name}</label><button aria-expanded="false" aria-label="核对${name}">核对</button></div>
 <div hidden class="answer">${eqs(c.cards?.[i]?[c.cards[i][0]]:[id,other].filter(x=>x!=null).flatMap(x=>c.sections[x].formulas))}<p>${c.cards?.[i]?.[1]??(c.cards?c.sections[id].cue:c.sections[id].note)}</p>${c.id==='sequences'&&id===26?'<p>展开 → 乘公比 → 对齐同次幂 → 相减求和 → 除以左边的系数。</p>':''}<a href="#${c.id}/${id}">回看例题 →</a></div></div>`).join('')}
 <div class="row"><button data-reset>重新开始抽查</button><button data-copy>复制打卡结果</button></div><small role="status"></small><textarea hidden readonly aria-label="打卡结果"></textarea></div>`
}
function initDrill(c){
 const box=$('.drill')
 if(!box)return
 const key='check:'+c.id,checks=all('.task input'),buttons=all('.task button'),status=box.querySelector('[role=status]'),area=box.querySelector('textarea')
 const saved=get(key,[])
 checks.forEach(x=>x.checked=saved.includes(x.value))
 function sync(){
  const ids=checks.filter(x=>x.checked).map(x=>x.value)
  box.querySelector('progress').value=ids.length
  box.querySelector('strong').textContent=ids.length+' / '+checks.length+'　'+Math.round(ids.length*100/checks.length)+'%'
  save(key,ids);area.hidden=true;status.textContent=''
 }
 const set=(b,open)=>{
  b.parentElement.nextElementSibling.hidden=!open;b.setAttribute('aria-expanded',open);b.textContent=open?'收起':'核对'
  box.querySelector('.flips').textContent='已翻开 '+buttons.filter(x=>x.getAttribute('aria-expanded')==='true').length+' / '+buttons.length
  box.querySelector('[data-show]').textContent=buttons.every(x=>x.getAttribute('aria-expanded')==='true')?'全部隐藏':'显示公式'
 }
 sync()
 box.onchange=sync
 buttons.forEach(b=>b.onclick=()=>set(b,b.getAttribute('aria-expanded')!=='true'))
 box.querySelector('[data-show]').onclick=()=>{
  const open=buttons.some(x=>x.getAttribute('aria-expanded')!=='true')
  buttons.forEach(b=>set(b,open))
 }
 box.querySelector('[data-reset]').onclick=()=>{
  if(checks.some(x=>x.checked)&&!confirm('清空本章默写进度，重新抽查？'))return
  checks.forEach(x=>x.checked=false);buttons.forEach(b=>set(b,false));sync()
 }
 box.querySelector('[data-copy]').onclick=async()=>{
  const result=[c.code+' 默写打卡 '+box.querySelector('strong').textContent,...checks.map((x,i)=>(x.checked?'✓ ':'□ ')+c.drill[i][1])].join('\n')
  try{await navigator.clipboard.writeText(result);status.textContent='已复制打卡结果'}
  catch{status.textContent='请长按下方文字复制';area.hidden=false;area.value=result;area.select()}
 }
}
