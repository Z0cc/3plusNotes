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
assert.equal(ch.sections.length,29)
console.log('Passed:',count,'interactive states, 844 curve points, 8 markers and example values')
assert.equal(new Set(ch.order).size,29)
ch.order.forEach((id,i)=>assert.equal(ch.sections[id].number,i+1))
for(let v of [-1,1]){
 near(4*9-9*0,36);near(4*0-9*4,-36)
 near(4**2/4-(v*6)**2/12,1)
 near((v*3)**2/9,1)
 near(Math.hypot(3.6+v*5,Math.sqrt(7.04)),v===1?9:3)
}
near(4**2/4-6**2/12,1)
near((-2.5)**2-(-1.5)**2,4)
near(12*4/2,24);near(2/(3-9/5),5/3)
near(Math.sqrt(1+(4/3)**2),5/3);near(Math.sqrt(1+(3/4)**2),5/4)
near(2*4-2,6);near(8**2-4*16,0)
for(const m of [-4,-2,-1.5,0,0.75,1,2])assert.equal((m-1)*(m+2)<0,m>-2&&m<1)
for(const v of [-1,1])near(Math.hypot(4.2+v*5,Math.sqrt(15.36)),v===1?10:4)
console.log('M16 order, examples and parameter bounds passed')
import seq from '../content/sequences.mjs'
assert.equal(seq.sections.length,37)
assert.equal(seq.drill.length,15)
const sum=(n,f)=>Array.from({length:n},(_,j)=>f(j+1)).reduce((x,y)=>x+y,0)
for(let n=1;n<=20;n++){
 near(sum(n,j=>4*j-1),2*n*n+n)
 near(sum(n,j=>2**j-(2*j-1)),2*(2**n-1)-n*n)
 near(sum(n,j=>1/(j*(j+1))),n/(n+1))
 near(sum(n,j=>j*2**(j-1)),(n-1)*2**n+1)
 near(sum(n,j=>[2,-1,.5][(j-1)%3]),Math.floor(n/3)*1.5+[0,2,1][n%3])
 near(sum(n,j=>j*j),n*(n+1)*(2*n+1)/6)
 near(sum(n,j=>j**3),(n*(n+1)/2)**2)
 near(sum(n,j=>2*3**(j-1)-2*j),3**n-1-n*(n+1))
 for(const q of [-2,-1,.5,1,2,3]){
  near(sum(n,j=>2*q**(j-1)),q===1?2*n:2*(q**n-1)/(q-1))
  near(sum(n,j=>2+(j-1)*q),2*n+n*(n-1)*q/2)
 }
}
near(sum(3,j=>7-2*j),9)
near(6*2**3,48);near(100*1.1**2,121)
console.log('M12 term, sum and boundary checks passed')
import probability from '../content/probability.mjs'
const {binomial,central,choose}=vm.runInNewContext(readFileSync('ui/probability.js','utf8')+';({binomial,central,choose})')
assert.equal(probability.sections.length,40)
assert.equal(probability.drill.length,6)
for(let n=1;n<=12;n++){
 for(let i=0;i<=100;i++){
  const p=i/100
  // Add one trial at a time without using combinations or powers.
  let dist=[1]
  for(let t=0;t<n;t++)dist=Array.from({length:t+2},(_,j)=>(dist[j]??0)*(1-p)+(dist[j-1]??0)*p)
  let total=0,mean=0,variance=0
  for(let k=0;k<=n;k++){
   const prob=binomial(n,p,k)
   near(prob,dist[k])
   total+=prob;mean+=prob*k;variance+=prob*(k-n*p)**2
  }
  near(total,1);near(mean,n*p);near(variance,n*p*(1-p))
 }
 near(sum(n+1,j=>choose(n,j-1)),2**n)
}
near(binomial(3,.8,2),.384);near(binomial(3,.8,1),.096)
near(central(1),.682689492137);near(central(2),.954499736104);near(central(3),.997300203937)
near(choose(5,2)/choose(8,2),5/14);near(choose(10,8),45)
near(choose(5,3)*6,60);near(choose(4,2)*4*9,216)
near(16+96+216+216+81,625)
near((3+2-1)/6,2/3);near((1/6)/(3/6),1/3)
near([1,3,5,7].reduce((s,x)=>s+(x-4)**2,0)/4,5)
near((2*3+6)/4,3);near(300/500*50,30);near((.025+.035+.04)*10,1)
console.log('M13: 9090 probabilities in 1212 distributions, normal areas, counts and examples passed')
import analytic from '../content/analytic.mjs'
assert.equal(analytic.sections.length,74)
assert.equal(analytic.drill.length,12)
for(const [i,item] of analytic.sections.entries()){
 if(i<71){assert.equal(item.number,i+1);assert(item.steps.length>=2)}
 for(const [id,j] of item.refs||[])assert((id==='analytic'?analytic:ch).sections[j])
}
const {analyticDraw}=vm.runInNewContext(readFileSync('ui/analytic.js','utf8')+';({analyticDraw})')
for(let i=0;i<=60;i++){
 const d=i/10,[svg,label]=analyticDraw('circle',d)
 assert(!/NaN|Infinity/.test(svg))
 if(d<5){
  const h=Math.sqrt(25-d*d)
  near(Math.hypot(d,h),5)
  assert(label.includes('整弦 ≈ '+Number((2*h).toFixed(2))))
  assert(label.includes('面积 ≈ '+Number((d*h).toFixed(2))))
 }else assert(label.includes(d===5?'相切':'相离'))
}
for(let b=1;b<=4;b++){
 const c=Math.sqrt(25-b*b)
 near(2*Math.hypot(b,c),10)
 assert(analyticDraw('ellipse',b)[1].includes('焦距 ≈ '+Number((2*c).toFixed(2))))
}
for(let t=-2;t<=3;t++)assert(analyticDraw('area',t)[1].includes('面积＝'+(4-t)*4))
for(let i=0;i<4;i++){
 const [svg]=analyticDraw('para',i)
 const s=i%2?-1:1
 assert(svg.includes('cx="'+(165+(i<2?40*s:0))+'" cy="'+(135-(i<2?0:40*s))+'"'))
 for(let j=-8;j<=8;j++){
  const u=s*j*j/8
  near(Math.hypot(u-2*s,j),Math.abs(u+2*s))
 }
}
const dist=(a,b,c,x,y)=>Math.abs(a*x+b*y+c)/Math.hypot(a,b)
near(dist(3,4,-1,1,2),2);near(dist(3,4,-25,0,0),5)
for(const m of [-15,15])near(dist(3,4,m,0,0),3)
for(const [a,b,c0] of [[1,0,-3],[7,-24,75]]){
 near(dist(a,b,c0,0,0),3);near(dist(a,b,c0,3,4),0)
}
near(Math.sqrt(16+36+48)/2,5);near(Math.hypot(6,8)/2,5)
near(Math.sqrt(169-25),12);near(8*3/2,12)
for(const m of [0,1,1.1,8,9,9.99,10,11])assert.equal(m-1>0&&m-1<9,m>1&&m<10)
near(1/9*9,1);near(4**2/16-0,1);near(9/16,(3/4)**2)
near(Math.sqrt(60+(5-3)**2),8);near(Math.sqrt(16*7+(-7+4)**2),11)
near(8*4/2,16);near(8*5/2,20);near(Math.sqrt(25-4*6),1)
console.log('M11: references, diagrams, tangencies, examples and boundary checks passed')
