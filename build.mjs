import {fallback} from './ui/fallback.mjs'
import fs from 'node:fs'
import katex from 'katex'
const read=p=>fs.readFileSync(p,'utf8')
const catalog=JSON.parse(read('content/catalog.json')),chapters=[]
const render=tex=>katex.renderToString(tex,{displayMode:true,throwOnError:true,strict:(code)=>code==='unicodeTextInMathMode'?'ignore':'error',trust:false})
for(const file of fs.readdirSync('content').filter(x=>x.endsWith('.mjs'))){
 const ch=(await import('./content/'+file)).default
 if(!catalog.find(s=>s.id===ch.subject)?.groups.some(g=>g.slice(1).includes(ch.module))||chapters.some(c=>c.id===ch.id))throw Error('检查目录或章节 ID')
 for(const item of ch.sections)for(const key of ['formulas','derivation'])if(item[key]){
 item.keys=(item.keys||'')+' '+item[key].join(' ')
 item[key]=item[key].map(render)
 }
 chapters.push(ch)
}
const dir='node_modules/katex/dist/'
let css=read(dir+'katex.min.css').replace(/src:url\((fonts\/[^)]+\.woff2)\)[^;}]+/g,(_,p)=>'src:url(data:font/woff2;base64,'+fs.readFileSync(dir+p).toString('base64')+') format("woff2")')
if(css.includes('url(fonts/'))throw Error('字体未内嵌')
let html=`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="theme-color" content="#fafaf9"><title>3+Notes</title><style>${css}\n${read('ui/base.css')}</style></head><body><header></header><main><noscript>${fallback(chapters)}</noscript></main><dialog></dialog><script>
const {catalog,chapters}=${JSON.stringify({catalog,chapters}).replaceAll('<','\\u003c')}
${['art','geometry','app'].map(x=>read('ui/'+x+'.js')).join('\n')}
</script><!-- KaTeX license
${read('node_modules/katex/LICENSE')} --></body></html>`
fs.mkdirSync('docs',{recursive:true})
fs.writeFileSync('docs/index.html',html)
console.log(chapters.length+' chapter(s), '+Buffer.byteLength(html)+' bytes')
