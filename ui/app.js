const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const paths={
 ledger:'M4 3h16v18H4zM8 3v18M11 8h6m-6 4h5',
 search:'M20 20l-5-5 M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0',
 star:'M6 4Q6 3 7 3H17Q18 3 18 4V21L12 17 6 21Z',
 arrow:'M4 12h16m-7-7 7 7-7 7',right:'M9 6l6 6-6 6',back:'M15 6l-6 6 6 6',
 moon:'M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M5 19l1-1M18 6l1-1',
 list:'M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5',
 close:'M6 6l12 12M6 18L18 6',
 book:'M12 6Q8 3 2 5V19Q8 17 12 20Q16 17 22 19V5Q16 3 12 6V20',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
 curve:'M3 4Q16 12 3 20M21 4Q8 12 21 20',
 eye:'M2 12Q12 -3 22 12Q12 27 2 12M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0'
}
const ico=n=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[n]}"/></svg>`
const pad=n=>String(n).padStart(2,'0')
const memory={}
function get(k,f){try{return JSON.parse(localStorage.getItem('3n:'+k))??memory[k]??f}catch{return memory[k]??f}}
function save(k,v){memory[k]=v;try{localStorage.setItem('3n:'+k,JSON.stringify(v))}catch{}}
let dark=get('dark',matchMedia('(prefers-color-scheme: dark)').matches),stars=get('stars',[]),mode='full',current=null,active=0,mask=false,track=false
const dialog=$('dialog'),main=$('main')
function theme(){
 document.documentElement.dataset.theme=dark?'dark':'light'
 $('meta[name="theme-color"]').content=dark?'#171819':'#fafaf9'
 $('#theme').innerHTML=ico(dark?'sun':'moon')
 $('#theme').setAttribute('aria-label',dark?'切换浅色':'切换深色')
}
function header(id){
 $('header').innerHTML=`<nav><a href="#home" class="logo" aria-label="3+Notes 首页"><svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true"><path fill="currentColor" d="M1 5q8 -1 14 4v20Q8 24 1 25ZM17 9q5-5 14-4v20q-8-1-14 4Z"/><path stroke="var(--bg)" stroke-width="2" d="M24 10v10m-5-5h10"/></svg>3+Notes</a>
 <div class="crumb">${id?`<a href="#home">学科首页</a>${ico('right')}<a href="#${id.id}">${id.title}</a>${current?ico('right')+current.module:''}`:''}</div>
 <button class="search" data-act="search" aria-label="搜索知识点">${ico('search')}<span>搜索知识点</span><kbd>⌘ K</kbd></button>
 <a class="ledger" href="#mistakes" aria-label="错题表">${ico('ledger')}<span>错题表</span></a>
 <button data-act="stars" aria-label="我的收藏">${ico('star')}<span>我的收藏</span></button><button id="theme" data-act="theme"></button></nav>`
 theme()
}
const entry=(c,i)=>`<a class="entry" href="#${c.id}/${i}"><i>${ico(c.module==='双曲线'?'curve':'book')}</i><div><b>${i===null?c.title:c.sections[i].name}</b><small>${catalog.find(x=>x.id===c.subject).title}　/　${c.module}　/　${c.code}${i===null?'':' · '+pad(c.sections[i].number??i+1)}</small></div>${ico('right')}</a>`.replace('/null"','"')
function home(){
 const c=chapters.find(x=>x.id===get('last',''))||chapters.find(x=>x.latest)||chapters.at(-1),last=get('last','')===c?.id
 return `<div class="home"><div class="intro"><div class="eyebrow">广东 3+证书高职高考</div><h1>学科知识库</h1><p>选择一门学科，按章节学习或快速查找知识点。</p></div>
 <div class="shelf">${catalog.map((s,i)=>`<a href="#${s.id}" class="cover ${s.id}"><div class="coverHead"><div><h2>${s.title}</h2><em>${s.en}</em></div>${ico('arrow')}</div>${cover(s.id)}</a>`).join('')}</div>
 ${c?`<h3 class="blockTitle">${ico(last?'clock':'book')}${last?'继续阅读':'最新笔记'}</h3>${entry(c,null)}`:''}
 <a class="logLink" href="#mistakes">${ico('ledger')}错题表 <small>仅存本机</small>${ico('right')}</a>
 <footer>3+Notes　/　广东 3+证书学习笔记 <span>V${version}</span></footer></div>`
}
function modules(s,sidebar=false){
 return s.groups.map(([theme,...ms])=>`<div class="group"><h3>${theme}</h3>${ms.map(m=>{
 const linked=chapters.find(c=>c.subject===s.id&&Object.hasOwn(c.aliases||{},m))
 if(linked)return `<a class="ready subchapter" href="#${linked.id}/${linked.aliases[m]}">${m}<small>${pad(linked.aliases[m]+1)} ${ico('right')}</small></a>`
 let cs=chapters.filter(c=>c.module===m&&c.subject===s.id)
 return cs.length?cs.map(c=>`<a class="ready" href="#${c.id}">${cs.length>1?c.title:m}<small>${c.code} ${ico('right')}</small></a>`).join(''):`<div class="pending">${m}<small>待整理</small></div>`
 }).join('')}</div>`).join('')
}
function subject(s){
 const available=chapters.filter(c=>c.subject===s.id)
 return `<div class="catalog"><a class="back" href="#home">${ico('back')}学科首页</a><h1>${s.title} <em>${s.en}</em></h1>${available.length?`<p>按知识模块浏览 · 已收录 ${available.length} 篇笔记</p>${modules(s)}`:`<p>本学科笔记待整理。</p><a class="back" href="#math">查看数学目录 ${ico('arrow')}</a>`}</div>`
}
function toc(c){return c.order.map(i=>{
 const s=c.sections[i]
 return (s.group?'<h4>'+s.group+'</h4>':'')+`<a href="#${c.id}/${i}" data-index="${i}"><span>${pad(s.number??i+1)}</span>${s.name}</a>`
}).join('')}
const eqs=a=>a.map(e=>`<div class="eq" tabindex="0">${e}</div>`).join('')
function section(s,i){
 const key=current.id+'/'+i
 if(current.subject!=='math')return `<section class="writing" id="s${i}">${s.group?`<div class="eyebrow">${s.group}</div>`:''}<div class="row"><h2><span>${!s.cn&&i<10?'DAY '+pad(i+1):pad(s.number??i+1)}</span>${s.name}</h2><button data-star="${key}" aria-label="收藏${s.name}" aria-pressed="${stars.includes(key)}">${ico('star')}</button></div>${writingContent(s,i,mode==='quick')}</section>`
 const guided=mode==='guide'&&s.pick
 const guide=s.pick&&mode!=='quick'?`<dl class="pick">${s.pick.map((x,j)=>`<dt>${['看到','条件','先做'][j]}</dt><dd>${x}</dd>`).join('')}</dl>`:''
 const separateLab=s.labLabel&&mode!=='full'
 const panel=separateLab?`<details class="labPanel"><summary>${s.labLabel}</summary>${lab(s.widget)}</details>`:''
 const inside=`  ${s.level? `<small class="priority">${'★'.repeat(s.level)}　${current.levels?.[s.level] || (s.level===3?'必须背诵':s.level===2?'熟悉应用':s.number>=22?'拓展 · 考试范围待核实':'理解即可')}</small>`:''}
 <p>${s.cue||''}</p>
 ${s.formulas?.length?`<div class="formula"><div>${eqs(s.formulas)}</div><button data-reveal>点击查看公式</button></div>`:''}
 ${guided?'':symbolNotes(s)}${mode==='quick'?panel:''}
 <p>${s.note||''}</p>
 ${mode!=='quick'?`${s.powerPlot?powerPlot(s.powerPlot):''}${s.figure?analyticView(s.figure):''}${s.widget&&!separateLab?lab(s.widget):''}${s.chart?diagram(s.chart):''}<p>${s.explain||''}</p>
 ${s.example?`<div class="example"><h4>例题 <span>解题步骤</span></h4><b>${s.example}</b><ol>${s.steps.map(x=>'<li>'+x+'</li>').join('')}</ol></div>`:''}
 ${s.extra?`<p>${s.extra}</p>`:''}
 ${s.derivation?`<details><summary>${s.proofTitle}</summary>${s.proofIntro.map(x=>'<p>'+x+'</p>').join('')}${eqs(s.derivation.slice(0,1))}<p>${s.proofStep}</p>${eqs(s.derivation.slice(1))}</details>`:''}`:''}
 ${s.table&&(mode!=='quick'||s.quickTable)?`<table>${s.table.map((r,j)=>'<tr>'+r.map(x=>j?'<td>'+x+'</td>':'<th>'+x+'</th>').join('')+'</tr>').join('')}</table>`:''}
 ${s.plot&&mode!=='quick'?sequencePlot():''}${s.drill?drillView(current):''}
 ${s.warn&&mode!=='quick'?`<p class="warn"><b>易错点</b>　${s.warn}</p>` :''}
 ${s.refs?`<div class="related">${s.refs.map(([id,j,label])=>`<a href="#${id}/${j}">↗ ${label}</a>`).join('')}</div>`:''}`
 return `<section id="s${i}">${s.group?`<div class="eyebrow">${s.group}</div>`:""}<div class="row"><h2><span>${pad(s.number??i+1)}</span>${s.name}</h2><button data-star="${key}" aria-label="收藏${s.name}" aria-pressed="${stars.includes(key)}">${ico('star')}</button></div>
${readingTable(s)}${guide}${guided?panel+symbolNotes(s):''}${guided?`<details class="pickMore"><summary>查看${s.formulas?.length?'公式':'说明'}${s.example?'与例题':''}${(s.powerPlot||s.figure||(s.widget&&!separateLab)||s.chart)?' · 含图解':''}</summary>${inside}</details>`:inside}</section>`
}
function article(c,s){
 return `<div class="reader"><aside class="left"><a class="back" href="#${s.id}">${ico('back')}${s.title}目录</a>${modules(s,true)}</aside>
 <article data-chapter="${c.id}"><div class="mobile row"><a class="back" href="#${s.id}">${ico('back')}${s.title}目录</a><button data-act="toc">${ico('list')} 本章目录</button></div>
 <div class="eyebrow">${c.code}　/　${c.module}</div><h1>${c.title}</h1>
 ${c.id==='hyperbola'?`<small>26 节知识点 · 3 份复习资料 · 星级仅表示复习建议</small><nav class="shortcuts"><a href="#hyperbola/7">渐近线</a><a href="#hyperbola/10">离心率</a><a href="#hyperbola/28">考前速记</a><a href="#hyperbola/5">读题路线</a></nav>`:''}
 ${c.links?`<small>${c.summary}${c.subject==='math'?' · 星级仅表示复习建议':''}</small><nav class="shortcuts">${c.links.map(([i,label])=>`<a href="#${c.id}/${i}">${label}</a>`).join('')}</nav>`:''}
 <p>${c.intro}</p>
 <div class="tools row ${c.subject==='math'?'mathModes':''}"><div class="switch">${(c.subject==='math'?[['guide','看题选法'],['full','完整笔记'],['quick','公式速查']]:[['full','完整笔记'],['quick','结构速查']]).map(([k,x])=>`<button aria-pressed="${mode===k}" data-mode="${k}">${x}</button>`).join('')}</div>${c.subject!=='math'?(mode==='full'?'<button data-samples>遮住样文</button>':''):mode==='guide'?'':`<button data-act="mask" aria-label="隐藏公式">${ico('eye')}<span>隐藏公式</span></button>`}</div>
 ${c.order.map(i=>section(c.sections[i],i)).join('')}<p class="source">${c.source}</p><a class="back" href="#${s.id}">${ico('back')}返回${s.title}目录</a></article>
 <aside class="right"><h3>本页目录</h3>${toc(c)}<button data-act="top">↑　回到顶部</button></aside></div>`
}
function mark(){
 if(!current||!track||dialog.open)return
 const list=all('section'),oldActive=active;let pos=Math.max(0,list.findLastIndex(e=>e.getBoundingClientRect().top<=190))
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-3)pos=list.length-1
 active=current.order[pos]
 if(oldActive!==active){const el=$(`.right [data-index="${active}"]`),bar=$('.right');if(el&&bar.clientHeight&&(el.offsetTop<bar.scrollTop||el.offsetTop+el.offsetHeight>bar.scrollTop+bar.clientHeight))bar.scrollTop=el.offsetTop-100}
 all('[data-index]').forEach(a=>a.classList.toggle('active',+a.dataset.index===active))
 save('position:'+current.id+mode,{i:active,y:scrollY,edition:2})
}
function jump(i){
 const section=$('#s'+i)
 const panel=section?.querySelector('.labPanel')
 if(panel)panel.open=true
 track=true;section?.scrollIntoView();mark()
}
function render(index,keep=false){
 track=false;dialog.close()
 const [id,n]=location.hash.slice(1).split('/'),old=current
 current=chapters.find(x=>x.id===id)
 const s=catalog.find(x=>x.id===(current?.subject||id))
 if(!keep&&current!==old)mode=current?.subject==='math'?get('mathMode:'+id,'guide'):'full'
 mask=false;header(s)
 if(id==='mistakes'){openLedger();return}
 document.title=(current?.title||s?.title||'学科知识库')+' · 3+Notes'
 main.innerHTML=current?article(current,s):s?subject(s):home()
 if(!current){scrollTo(0,0);return}
 if(current.subject!=='math')initWriting()
 initAnalytic();initProbability();initDrill(current);initDemo();initStudy();save('last',id)
 const pos=get('position:'+id+mode,{i:0,y:0}),target=index??(n===undefined?null:+n)
 if(index===-1){scrollTo(0,0);track=true;mark()}
 else if(target!==null&&current.sections[target])jump(target)
 else if(mode==='guide'&&pos.y>180&&current.sections[pos.i])jump(pos.i)
 else if(!pos.edition&&pos.y>180&&current.sections[pos.i])jump(pos.i)
 else{scrollTo(0,pos.y);track=true;mark()}
}
history.scrollRestoration='manual'
addEventListener('hashchange',()=>{const [id,n]=location.hash.slice(1).split('/');if(current?.id===id&&n!==undefined&&current.sections[+n])jump(+n);else render()})
addEventListener('scroll',mark,{passive:true})
// A phone keyboard may type full-width punctuation, superscripts or spaces.
function searchKey(value){
 return value.normalize('NFKC').toLowerCase().replace(/\s+/gu,'').replace(/\^(?=\d)/g,'').replaceAll('−','-')
}
const searchIndex=new WeakMap()
function matches(c,s,q){
 if(!searchIndex.has(s))searchIndex.set(s,searchKey(c.title+c.code+s.searchText))
 return searchIndex.get(s).includes(q)
}
function modal(type){
 const search=type==='search'
 dialog.innerHTML=`<div class="row"><b>${search?'搜索知识点':type==='stars'?'我的收藏':'本章目录'}</b><button data-act="close" aria-label="关闭">${ico('close')}</button></div>${search?'<input type="search" placeholder="输入关键词，如焦距、邀请信…" aria-label="搜索" autofocus>':''}<div class="results"></div>`
 const show=()=>{
 let q=searchKey($('dialog input')?.value||''),items=[]
 if(type==='toc')$('.results').innerHTML=toc(current)
 else{
 for(const c of chapters)c.order.forEach(i=>{const s=c.sections[i]
 if(type==='stars'?stars.includes(c.id+'/'+i):matches(c,s,q))items.push(entry(c,i))
 })
 $('.results').innerHTML=items.join('')||`<p>${search?'没有匹配的知识点，试试「焦距」。':'还没有收藏。点击知识点右侧的书签即可保存。'}</p>`
 }}
 if(search)$('dialog input').oninput=show
 show();dialog.showModal()
}
dialog.addEventListener('click',e=>{if(e.target===dialog && (e.clientX<dialog.getBoundingClientRect().left||e.clientX>dialog.getBoundingClientRect().right||e.clientY>dialog.getBoundingClientRect().bottom||e.clientY<dialog.getBoundingClientRect().top))dialog.close()})
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();modal('search')}
 if(e.key==='Enter'&&e.target.matches('dialog input'))$('.results a')?.click()
})
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(a){dialog.close();if(a.hash===location.hash){e.preventDefault();if(current&&a.hash.includes('/'))jump(+a.hash.split('/')[1]);else scrollTo(0,0)}return}
 const b=e.target.closest('button')
 if(!b)return
 if(b.dataset.base){
  const fig=b.closest('.powerFig')
  fig.innerHTML=new DOMParser().parseFromString(powerPlot(fig.dataset.kind,+b.dataset.base),'text/html').querySelector('figure').innerHTML
  fig.querySelector('[aria-pressed=true]').focus({preventScroll:true})
  return
 }
 const {act,mode:m,star}=b.dataset
 if(act==='theme'){dark=!dark;save('dark',dark);theme()}
 if(act==='close')dialog.close()
 if(['toc','search','stars'].includes(act))modal(act)
 if(act==='top')scrollTo(0,0)
 if(m&&m!==mode){
  mode=m
  if(current.subject==='math')save('mathMode:'+current.id,m)
  render(scrollY<150?-1:active,true)
 }
 if(star){stars=stars.includes(star)?stars.filter(x=>x!==star):stars.concat(star);save('stars',stars);b.setAttribute('aria-pressed',stars.includes(star))}
 if(act==='mask'){mask=!mask;if(mask){all('.task button[aria-expanded=true]').forEach(el=>el.click());all('.symbolNotes[open]').forEach(el=>el.open=false)}all('.formula').forEach(f=>f.classList.toggle('masked',mask));const label=mask?'显示公式':'隐藏公式';b.setAttribute('aria-label',label);b.innerHTML=ico('eye')+'<span>'+label+'</span>'}
 if(b.hasAttribute('data-reveal'))b.parentNode.classList.remove('masked')
})
render()
