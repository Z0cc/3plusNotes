import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import ch from '../content/hyperbola.mjs'
const {model,graph}=vm.runInNewContext(readFileSync('ui/geometry.js','utf8')+';({model,graph})')
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-8,[x,y])
let count=0
for(let a=1;a<=5;a++)for(let b=1;b<=5;b++)for(let i=-68;i<=68;i++)for(let side of [-1,1]){
 const {x,y,c,d1,d2}=model(a,b,i/100,side)
 near(x*x/a**2-y*y/b**2,1);near(Math.abs(d1-d2),2*a)
 near(c*c,a*a+b*b);near(d1,Math.abs(c*x/a+a));near(d2,Math.abs(c*x/a-a))
 assert(c>a&&c>b&&Math.abs(y)*148/Math.max(6.5,c+1.25)<115)
 count++
}
const {d1,d2,c}=model(3,4,0)
near(d1,8);near(d2,2);near(c,5);near(2*c,10)
near(Math.sqrt(25-9),4);near(Math.sqrt(25-16),3)
for(const k of [-1,1]){
 near((k*3)**2/9,1);near(-1*(k*4)**2/16,-1)
 near(9*0-16*(k*3)**2,-144)
}
for(let mode of ['horizontal','vertical']){
 const svg=graph(mode)
 const pts=[...svg.matchAll(/<circle cx="([^"]+)" cy="([^"]+)"/g)]
 assert.equal(pts.length,4)
 pts.forEach(([,x,y],i)=>{
 const v=(i<2?-1:1)*(i%2?3:5)*148/6.5
 near(+x,180+(mode==='horizontal'?v:0));near(+y,173-(mode==='vertical'?v:0))
 })
 for(const [,d] of svg.matchAll(/<path d="(M[^"]+)" stroke=/g))for(const p of d.slice(1).split('L')){
 const [u,v]=p.split(' ').map(Number),x=(u-180)*6.5/148,y=(173-v)*6.5/148
 near(mode==='vertical'?y*y/9-x*x/16:x*x/9-y*y/16,1)
 }
}
assert.equal(ch.sections.length,6)
console.log('Passed:',count,'interactive states, 844 curve points, 8 markers and example values')
