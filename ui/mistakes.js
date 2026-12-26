// The page contains no preloaded mistakes. Only explicitly saved entries persist.
function openLedger(){
 const key='mistakes-v1'
 document.title='错题表 · 3+Notes'
 main.innerHTML=`<div class="catalog journal">
 <a class="back" href="#home">${ico('back')}学科首页</a>
 <div class="row"><h1>错题表</h1><button class="primary" id="recordNew">＋ 记一道错题</button></div>
 <p>仅保存在当前浏览器，不会上传。清除网站数据会删除记录。</p>
 <div class="row journalTools"><select aria-label="筛选学科" id="onlySubject"><option value="">全部学科</option>${catalog.map(c=>`<option>${c.title}</option>`).join('')}</select><small aria-live="polite" id="recordCount"></small></div>
 <div class="bookHead"><span>学科</span><span>题目与错因</span><span>复测</span></div>
 <div id="records"></div><p id="ledgerError" role="alert"></p></div>`
 scrollTo(0,0)
 const message=$('#ledgerError')
 let rows
 try{
  rows=JSON.parse(localStorage.getItem('3n:'+key)||'[]')
  if(!Array.isArray(rows)||rows.some(r=>!r||['subject','question','why','fix','status'].some(k=>typeof r[k]!=='string')))throw Error()
 }catch{
  message.textContent='暂时无法读取本机记录。请检查浏览器的网站存储设置。'
  $('#recordNew').disabled=true
  return
 }
 function persist(next){
  try{
   const saved=localStorage.getItem('3n:'+key)
   if((saved||'[]')!==JSON.stringify(rows))return '其他页面已更新记录，请刷新后再试。'
   localStorage.setItem('3n:'+key,JSON.stringify(next))
   rows=next
   return ''
  }catch{return '没有保存成功，请检查浏览器可用空间和网站存储权限。'}
 }
 function paint(){
  const selected=$('#onlySubject').value
  const list=$('#records')
  list.replaceChildren()
  rows.forEach((r,index)=>{
   if(selected&&r.subject!==selected)return
   const line=document.createElement('button')
   line.className='bookRow'
   line.innerHTML='<span></span><span><strong></strong><small></small></span><span></span>'
   line.firstChild.textContent=r.subject
   line.querySelector('strong').textContent=r.question
   line.querySelector('small').textContent=r.why
   line.lastChild.textContent=r.status
   line.onclick=()=>edit(index)
   list.append(line)
  })
  $('#recordCount').textContent=list.childElementCount+' 道'
  if(!list.childElementCount)list.innerHTML='<div class="emptyBook">'+ico('ledger')+'<b>暂无错题</b><small>保存后，点一条记录即可修改或标记复测。</small></div>'
 }
 function edit(index){
  const r=rows[index]
  dialog.innerHTML=`<form class="editBook"><div class="row"><b>${r?'编辑错题':'记一道错题'}</b><button type="button" data-act="close" aria-label="关闭">${ico('close')}</button></div>
   <div class="fields"><label>学科<select name="subject">${catalog.map(c=>'<option>'+c.title+'</option>').join('')}</select></label>
   <label>复测状态<select name="status"><option>待复测</option><option>再练习</option><option>已掌握</option></select></label></div>
   <label>题目或题号<textarea maxlength="3000" rows="2" required name="question"></textarea></label>
   <label>错在哪里<textarea maxlength="2000" rows="2" name="why"></textarea></label>
   <label>下次第一步怎么做<textarea maxlength="2000" rows="2" name="fix"></textarea></label>
   <small role="alert"></small><div class="row">${r?'<button type="button" class="remove">删除</button>':'<span></span>'}<button type="submit" class="primary">保存</button></div></form>`
  const f=dialog.querySelector('form'),err=f.querySelector('[role=alert]')
  if(r)for(const k of ['subject','status','question','why','fix'])f.elements[k].value=r[k]
  else f.elements.subject.value=$('#onlySubject').value||'数学'
  function finish(next){
   const issue=persist(next)
   if(issue){err.textContent=issue;return}
   dialog.close()
   $('#onlySubject').value=''
   paint()
  }
  if(r)f.querySelector('.remove').onclick=()=>{
   if(confirm('要删除这道错题吗？删除后无法恢复。'))finish(rows.filter((_,i)=>i!==index))
  }
  f.onsubmit=e=>{
   e.preventDefault()
   const data=Object.fromEntries(new FormData(f))
   data.question=data.question.trim()
   if(!data.question){err.textContent='请写下题目或题号。';return}
   finish(r?rows.map((v,i)=>i===index?data:v):[data,...rows])
  }
  dialog.showModal()
 }
 $('#recordNew').onclick=()=>edit(-1)
 $('#onlySubject').onchange=paint
 paint()
}
