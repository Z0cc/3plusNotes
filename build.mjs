import {readingTable,symbolNotes} from './ui/notation.mjs'
import {powerPlot} from './ui/powers.mjs'
import {writingContent,initWriting} from './ui/writing.mjs'
import {fallback} from './ui/fallback.mjs'
import fs from 'node:fs'
import katex from 'katex'
const read=p=>fs.readFileSync(p,'utf8')
const version=JSON.parse(read('package.json')).version
// Match by title, so an inserted lesson cannot silently shift the prompts.
function applyGuides(ch){
 if(ch.subject!=='math')return
 const path='content/guides/'+ch.id+'.txt'
 if(!fs.existsSync(path))return
 const rows=read(path).trim().split('\n')
 const analytic=chapters.find(c=>c.id==='analytic')
 for(const row of rows){
  const [title,...cells]=row.split('｜')
  const lesson=ch.sections.find(s=>s.name===title)
  const guide=cells[0].startsWith('@')?analytic?.sections[Number(cells[0].slice(1))]?.pick:cells
  if(!lesson||lesson.pick||guide?.length!==3||!guide.every(Boolean))throw Error('检查题型提示 '+row)
  lesson.pick=guide
 }
 for(const lesson of ch.sections)if(lesson.formulas?.length&&!lesson.pick)throw Error('遗漏题型提示 '+lesson.name)
}
const catalog=JSON.parse(read('content/catalog.json')),chapters=[]
const render=(tex,displayMode=true)=>katex.renderToString(tex,{displayMode,throwOnError:true,strict:(code)=>code==='unicodeTextInMathMode'?'ignore':'error',trust:false})
function inline(text){
 if(Array.isArray(text))return text.map(inline)
 if(typeof text!=='string')return text
 const result=text.replace(/\$([^$\n]+)\$/gu,(_,tex)=>'<span class="inline-math">'+render(tex,false)+'</span>')
 if(/[²³0-9]\s*[\/／]\s*[a-z0-9]/i.test(text))throw Error('请将斜杠分式改为 LaTeX 分式：'+text)
 return result
}
const fracParts={}
for(const v of ['x','y']){
 fracParts[v]={}
 for(let i=1;i<=5;i++)fracParts[v][i]=inline('$\\dfrac{'+v+'^2}{'+(i*i)+'}$')
}
const ratios={}
for(let i=2;i<=5;i++){
 ratios[i]={}
 for(let j=2;j<=5;j++)ratios[i][j]=inline('$\\dfrac{'+i+'}{'+j+'}$')
}
for(const file of fs.readdirSync('content').filter(x=>x.endsWith('.mjs')).sort()){
 const ch=(await import('./content/'+file)).default
 if(!catalog.find(s=>s.id===ch.subject)?.groups.some(g=>g.slice(1).includes(ch.module))||chapters.some(c=>c.id===ch.id))throw Error('检查目录或章节 ID')
 applyGuides(ch)
 for(const item of ch.sections)for(const key of ['formulas','derivation'])if(item[key]){
 item.keys=(item.keys||'')+' '+item[key].join(' ')
 item[key]=item[key].map(tex=>render(tex))
 }
 for(const item of ch.sections){
  item.searchText=JSON.stringify({...item,formulas:null,derivation:null})
  for(const k of ['symbols','reading','readIntro','cue','note','explain','steps','warn','extra','example','table','proofIntro','proofStep'])if(item[k])item[k]=inline(item[k])
 }
 ch.order??=ch.sections.map((_,i)=>i)
 if(ch.cards)ch.cards=ch.cards.map(([tex,label])=>[render(tex),inline(label)])
 chapters.push(ch)
}
const dir='node_modules/katex/dist/'
let css=read(dir+'katex.min.css').replace(/src:url\((fonts\/[^)]+\.woff2)\)[^;}]+/g,(_,p)=>'src:url(data:font/woff2;base64,'+fs.readFileSync(dir+p).toString('base64')+') format("woff2")')
if(css.includes('url(fonts/'))throw Error('字体未内嵌')
let html=`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="theme-color" content="#fafaf9"><title>3+Notes</title><style>${css}\n${read('ui/base.css')}</style></head><body><header></header><main><noscript>${fallback(chapters)}</noscript></main><dialog></dialog><script>
const version=${JSON.stringify(version)}
const {catalog,chapters,fracParts,ratios}=${JSON.stringify({catalog,chapters,fracParts,ratios}).replaceAll('<','\\u003c')}
${readingTable.toString()}
${symbolNotes.toString()}
${powerPlot.toString()}
${writingContent.toString()}
${initWriting.toString()}
${['art','geometry','review','analytic','probability','mistakes','app'].map(x=>read('ui/'+x+'.js')).join('\n')}
</script><!-- KaTeX license
${read('node_modules/katex/LICENSE')} --></body></html>`
fs.mkdirSync('docs',{recursive:true})
fs.writeFileSync('docs/index.html',html)
console.log(chapters.length+' chapter(s), '+Buffer.byteLength(html)+' bytes')
