// Shared by the interactive reader and the script-free edition.
export function writingContent(s,i,quick=false,offline=false){
 const esc=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 const flow=t=>esc(t).split(' → ').map(x=>`<span>${x}</span>`).join('<i aria-hidden="true">→</i>')
 const jump=(id,t)=>offline?esc(t):`<a href="#writing/${id}">${esc(t)}</a>`
 if(s.guide)return `<ul class="audience">${s.guide.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
 <h3 class="genreTitle">十种文体速查</h3><div class="genres">${s.directory.map(([n,t],j)=>`<div>${jump(j,n)}<div class="flow">${flow(t)}</div></div>`).join('')}</div>`
 if(s.pairs)return `<p class="pairHint">结合题意判断哪里需要改。${offline?'':'点开原句，核对参考写法和原因。'}</p>
 ${offline?'':'<button class="allPairs">展开本组</button>'}
 ${s.pairs.map(([from,to,why])=>`<details class="pair" ${offline?'open':''}><summary>${esc(from)}</summary><div><small>参考写法</small><div class="fixed" lang="en">${esc(to)}</div><p>${esc(why)}</p></div></details>`).join('')}`
 if(s.items)return `<div class="proofread">${offline?'':'<div class="row"><strong aria-live="polite">已检查 0 项</strong><button class="fresh">重新检查</button></div>'}
 ${s.items.map(t=>`<label><input type="checkbox">${esc(t)}</label>`).join('')}</div>`
 const openers=s.openers.map(([when,en,zh],j)=>`<div class="opener"><b>${j?'B':'A'}</b><div><small>${esc(when)}</small><div lang="en" class="phrase">${esc(en).replace(/【([^】]+)】/g,'<em>【$1】</em>')}</div>${quick?'':`<div class="meaning">${esc(zh)}</div>`}</div></div>`).join('')
 return `<p class="clue">${esc(s.clue)}</p><div class="flow">${flow(s.order)}</div><div class="openers">${openers}</div>
 ${quick?'':`<div class="assignment"><h4>练习题</h4><p>${esc(s.prompt)}</p></div>
 <details class="model" open><summary>原创样文 <small>正文 ${s.words} 词</small></summary>
 <div class="letter" lang="en"><div class="${s.heading.startsWith('Dear')?'greeting':'notice'}">${esc(s.heading)}</div><p>${esc(s.body)}</p><div class="signature">${s.closing.map(esc).join('<br>')}</div></div></details>
 <p class="warn"><b>换题时怎么改</b>　${esc(s.tip)}</p>`}`
}
export function initWriting(){
 const models=all('.model'),toggle=$('[data-samples]')
 const keepPosition=fn=>{
  const el=$('#s'+active)
  const top=el?.getBoundingClientRect().top
  fn()
  if(el&&top<220)scrollBy(0,el.getBoundingClientRect().top-top)
 }
 if(toggle){
  const sync=()=>{toggle.textContent=models.some(m=>m.open)?'遮住样文':'显示样文'}
  for(const m of models)m.ontoggle=sync
  toggle.onclick=()=>keepPosition(()=>{
   const open=!models.some(m=>m.open)
   models.forEach(m=>m.open=open)
   sync()
  })
 }
 for(const btn of all('.allPairs')){
  const items=[...btn.closest('section').querySelectorAll('.pair')]
  const full=()=>items.every(d=>d.open)
  btn.onclick=()=>{const open=!full();items.forEach(d=>d.open=open)}
  for(const d of items)d.ontoggle=()=>btn.textContent=full()?'收起本组':'展开本组'
 }
 const list=$('.proofread'),boxes=all('.proofread input')
 const refresh=()=>list.querySelector('strong').textContent='已检查 '+boxes.filter(x=>x.checked).length+' / '+boxes.length+' 项'
 boxes.forEach((box,i)=>box.checked=!!get('proofread',[])[i])
 list.onchange=()=>{save('proofread',boxes.map(x=>x.checked));refresh()}
 list.querySelector('.fresh').onclick=()=>{boxes.forEach(x=>x.checked=false);list.onchange()}
 refresh()
}
