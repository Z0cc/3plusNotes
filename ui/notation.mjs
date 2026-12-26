// Use the same rendered math in the normal reader and the no-script view.
export function readingTable(s,offline=false){
 if(!s.reading)return ''
 const [heading,...rows]=s.reading
 const cell=value=>Array.isArray(value)?value[0]+'<small>'+value[1]+'</small>':value
 return `<div class="readingTable${s.readingStyle==='variants'?' variants':''}${offline?'':' formula'}"><div><p>${s.readIntro}</p>
 <table aria-label="${s.name}的参数和计算对照"><thead><tr>${heading.map(t=>'<th scope="col">'+cell(t)+'</th>').join('')}</tr></thead>
 <tbody>${rows.map(([name,...values])=>'<tr><th scope="row">'+cell(name)+'</th>'+values.map(v=>'<td>'+cell(v)+'</td>').join('')+'</tr>').join('')}</tbody></table></div>
 ${offline?'':'<button data-reveal>点击查看对照表</button>'}</div>`
}
export function symbolNotes(s){
 if(!s.symbols)return ''
 return `<details class="symbolNotes"><summary>符号怎么读</summary><dl>${s.symbols.map(([label,text])=>'<dt>'+label+'</dt><dd>'+text+'</dd>').join('')}</dl></details>`
}
