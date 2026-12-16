import assert from 'node:assert/strict'
import chapter from '../content/powers.mjs'
import {powerPlot} from '../ui/powers.mjs'
const near=(x,y)=>assert(Math.abs(x-y)<1e-9)
const log=(a,b)=>Math.log(b)/Math.log(a)
const values=[Math.sqrt((-3)**2),Math.cbrt(-8),(2/3)**-2+5**0,27**(-2/3),(2**3)**2*2**4/2**7,Math.sqrt(8)*Math.sqrt(2),log(2,1/8),Math.log10(.01)+Math.log(Math.E**3),2**log(2,7)+log(3,3**-2),log(2,6)+log(2,4)-log(2,3),log(2,Math.sqrt(8)),log(4,8),log(2,3)*log(3,8),log(.5,8),3**2,log(2,4),4**(2.5-1),log(2,4)+log(2,4-2),2*log(3,6)-log(3,4)+log(4,2)]
const expected=[3,-2,13/4,1/9,8,4,-3,1,5,3,1.5,1.5,3,-3,9,2,8,3,2.5]
assert.equal(values.length,expected.length)
values.forEach((x,i)=>near(x,expected[i]))
assert(log(.5,3)>log(.5,5))
for(let i=-40;i<=40;i++){
 const x=i/10
 assert.equal(x>1&&x!==2,Number.isFinite(1/log(2,x-1))&&x!==1)
 assert.equal(x>1&&x<3,x>1&&log(.5,x-1)>-1)
 near(log(2,(2**x+3)-3),x)
}
for(const a of [.5,2,3]){
 const svg=powerPlot('both',a)
 for(const [,kind,points] of svg.matchAll(/data-curve="(log|exp)" points="([^"]+)"/g)){
  for(const pt of points.split(' ')){
   const [px,py]=pt.split(',').map(Number)
   let x=(px-140)/36,y=(180-py)/36
   if(kind==='log')[x,y]=[y,x]
   assert(Math.abs(a**x-y)<.000015)
  }
 }
}
assert.equal(chapter.sections.filter(x=>x.example).length,22)
console.log('Powers, logarithms, inverse, domains and SVG samples PASS')
