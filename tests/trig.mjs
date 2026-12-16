import assert from 'node:assert/strict'
import chapter from '../content/trig.mjs'
const {sin,cos,tan,PI,sqrt}=Math,rad=d=>d*PI/180
const near=(x,y)=>assert(Math.abs(x-y)<1e-9,x+' ≠ '+y)
const s=chapter.sections
assert.equal(s.length,30)
for(const [i,row] of s[12].table.slice(1).entries()){
 for(const deg of [17,36,71,134,221,339]){
  const a=rad(deg),t=rad([0,90,90,180,180,270,270,360,360][i]+(i%2||i===0?-deg:deg))
  row.slice(1).forEach((cell,j)=>{
   const [,sign,fn]=cell.match(/(-?)\\(sin|cos|tan|cot)/)
   near([sin,cos,tan][j](t),(sign?-1:1)*({sin,cos,tan,cot:x=>cos(x)/sin(x)})[fn](a))
  })
 }
}
for(const [d,r,...values] of s[16].table.slice(1)){
 const a=rad(parseInt(d.slice(1)))
 const parse=t=>{const z=t.replaceAll('$','').replace('\\dfrac','').replace(/[{}]/g,'')
 if(!t.includes('dfrac'))return z.replace('\\pi','')==='0'?0:(z==='\\pi'?PI:z==='2\\pi'?2*PI:z==='\\sqrt3'?sqrt(3):z==='-\\sqrt3'?-sqrt(3):Number(z))
 const n=z.slice(0,-1).replace('-','')
 return (z.startsWith('-')?-1:1)*({'\\pi':PI,'2\\pi':2*PI,'3\\pi':3*PI,'5\\pi':5*PI,'\\sqrt2':sqrt(2),'\\sqrt3':sqrt(3),'1':1}[n])/Number(z.at(-1))}
 near(parse(r),a)
 values.forEach((v,j)=>v==='不存在'?assert(j===2&&Math.abs(cos(a))<1e-10):near(parse(v),[sin,cos,tan][j](a)))
}
near(sin(rad(75)),(sqrt(6)+sqrt(2))/4)
near(2*sin(rad(15))*cos(rad(15)),0.5)
near(3/sin(rad(30)),6)
near(3**2+4**2-24*cos(rad(60)),13)
near(12*sin(rad(30)),6)
near(cos(rad(45)),1/sqrt(2))
near(Math.hypot(3,4),5)
for(const x of [-2,-1,0,1,2]){
 near(sin(2*x)+sqrt(3)*cos(2*x),2*sin(2*x+PI/3))
 near(2*sin(x)**2,1-cos(2*x))
 for(const [a,b] of [[1,1],[1,-1],[1,sqrt(3)],[sqrt(3),1],[sqrt(3),-1],[1,-sqrt(3)]]){
 near(a*sin(x)+b*cos(x),Math.hypot(a,b)*sin(x+Math.atan2(b,a)))
 }
}
console.log('Induction, special angles, examples and auxiliary angles PASS')
