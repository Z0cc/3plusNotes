import {readingTable,symbolNotes} from './notation.mjs'
import {powerPlot} from './powers.mjs'
import {writingContent} from './writing.mjs'
// Read-only version for embedded viewers with scripting disabled.
function prompts(s){
 if(!s.pick)return ''
 return '<dl class="pick">'+s.pick.map((text,i)=>'<dt>'+['看到','条件','先做'][i]+'</dt><dd>'+text+'</dd>').join('')+'</dl>'
}
export function fallback(chapters){
 return '<div style="max-width:720px;margin:30px auto"><b>3+Notes · 只读版</b><p>当前预览未运行脚本。请在浏览器中打开完整版使用目录、互动图和收藏。</p>'+
 chapters.map(c=>`<article data-chapter="${c.id}"><h1>${c.title}</h1><p>${c.intro}</p>${c.order.map(i=>c.sections[i]).map(s=>c.subject!=='math'?`<section class="writing"><h2>${s.name}</h2>${writingContent(s,c.sections.indexOf(s),false,true)}</section>`:`<section><h2>${s.name}</h2>${readingTable(s,true)}${prompts(s)}${symbolNotes(s)}<p>${s.cue||''}</p>${(s.formulas||[]).map(x=>'<div class="eq">'+x+'</div>').join('')}<p>${s.note||''}</p>${s.powerPlot?powerPlot(s.powerPlot,2,true):''}<p>${s.explain||''}</p>${s.example?`<b>${s.example}</b><ol>${s.steps.map(text=>'<li>'+text+'</li>').join('')}</ol>`:''}<p>${s.extra||''}</p>${s.table?'<table>'+s.table.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</table>':''}<p>${s.warn||''}</p></section>`).join('')}<p>${c.source}</p></article>`).join('')+'</div>'
}
