// Original two-ink book cover illustrations in a common coordinate system
function cover(id){
 let seed=353
 const rnd=()=> (seed=seed*16807%2147483647)/2147483647
 const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const path=(d,fill='none',op=1,width=.9)=>`<path d="${d}" fill="${fill}" opacity="${op}" stroke-width="${width}"/>`
 const line=(x,y,a,b,w,o=1)=>path('M'+x+' '+y+'L'+a+' '+b,'none',o,w)
 const dot=(x,y,r,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor" opacity="${o}" stroke="none"/>`
 const ink='currentColor',paper='var(--paper)'
 const birds=(x,y)=>many(4,i=>path(`M${x+i*15} ${y+rnd()*15}q5 0 6 3q2 -5 7 -5`,'none',.8,1.25))
 let s=''
 if(id=='cn'){
 s+=dot(263,58,28,.65)+birds(130,45)
 function hill(k,h,op){
 const H=x=>h+Math.sin(.027*x+k)*19+Math.sin(.068*x+k)*5+Math.cos(x*.013+k)*21+Math.sin(x*.114)*2
 let D=many(201,i=>(i?'L':'M')+2*i+' '+(H(i*2)+rnd()*3).toFixed(1))
 s+=`<g opacity="${op}">`+path(D+'V220H0Z',paper)+path(D+'V220H0Z',ink,.32)+many(95,i=>{let x=i*4;return path(`M${x} ${H(x)+3}q-4 9 -18 ${8+rnd()*30}`,'none',.5,.6)})+'</g>'
 }
 hill(1,116,.45);hill(3,132,.64)
 s+=path('M0 170Q110 145 201 168T400 157V220H0Z',paper)+many(65,i=>{let x=rnd()*400,y=169+rnd()*42;return line(x,y,x+rnd()*48,y,.55,.4)})
 function tree(x,y,h){return `<g transform="translate(${x} ${y}) scale(${h/50})">`+line(0,0,0,-50,2)+many(22,i=>{let w=(i+3)*.51;return path(`M0 ${i*1.8-48}l${-w} ${rnd()*6+3}l${w} -3l${w} 2Z`,ink)})+'</g>'}
 s+=path('M-5 175Q62 142 115 172L146 185L0 206Z',ink,.9)+many(20,i=>tree(i*5,169+rnd()*9,15+rnd()*41))
 s+=path('M208 206L244 189L277 185L318 164L404 139V222H198Z',ink)
 s+=many(18,i=>tree(304+i*6,179-i*1.35,17+rnd()*55))
 s+=line(291,84,291,170,1.6)+dot(291,90,2)+many(5,i=>{let w=13+3*i,y=96+i*15;return path(`M291 ${y}q${w*.85} 11 ${w} 7q-2 6 -9 6h${-2*w+18}q-7 0 -9 -6q3 4 ${w} -7`,ink)+line(291-w*.54,y+12,291+w*.54,y+12,7)+many(5,j=>line(291+(j-2)*w*.18,y+10,291+(j-2)*w*.18,y+14,1.6).replace('path ','path stroke="'+paper+'" '))})
 s+=path('M160 181h33l-6 4h-22Z',ink)+line(174,180,174,159,1)+path('M172 161l-9 17h9Z',ink)
 }else if(id=='math'){
 s+=many(20,i=>line(i*24,0,i*24,210,.45,.2))+many(10,i=>line(0,i*24,400,i*24,.45,.2))
 s+=`<g stroke-dasharray="4 5">`+line(51,150,351,44,1)+line(136,-5,268,221,1)+line(48,50,348,164,.9)+'</g>'
 // Rotated torus with back-face occlusion
 let faces=[]
 function pt(i,j){
 let a=i*Math.PI/19,b=j*Math.PI/12,r=96+36*Math.cos(b),x=r*Math.cos(a),y=r*Math.sin(a),z=36*Math.sin(b),v=y*.52+z*.854
 return [200+x*.924+v*.383,106-x*.383+v*.924,z*.52-y*.854]}
 for(let i=0;i<38;i++)for(let j=0;j<24;j++)faces.push([pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1)])
 let depth=f=>f.reduce((s,p)=>s+p[2],0)
 s+=faces.sort((a,b)=>depth(a)-depth(b)).map(f=>path('M'+f.map(([x,y])=>x.toFixed(1)+' '+y.toFixed(1)).join('L')+'Z',paper,1,1)).join('')
 s+=dot(71,143,4)+dot(337,49,4)+dot(154,26,3)
 }else{
 s+=dot(132,79,43,.25)+birds(57,43)+birds(297,57)
 const rect=(x,y,w,h,c=paper)=>path(`M${x} ${y}h${w}v${h}h-${w}Z`,c)
 s+=`<g opacity=".45">`+many(32,i=>{let x=i*13,h=rnd()*42+16;return rect(x,176-h,14,h)+line(x+4,176-h,x+4,168-h,2)+many(6,j=>line(x+j*2,177-h,x+j*2,177,.6,.7))})+'</g>'
 s+=rect(57,135,265,46)+many(33,i=>path(`M${58+i*8} 174v-38l3 -6l3 6v38`,ink,.72))+many(6,i=>{let x=63+39*i,y=97+rnd()*21;return rect(x,y,13,68)+path(`M${x-1} ${y}l2 -14l2 14h7l2 -14l2 14Z`,ink)+many(4,j=>line(x+2+j*3,y+3,x+2+j*3,168,1.35))})
 s+=rect(221,71,37,112)+rect(218,63,43,10,ink)+path('M220 62L228 44V37L239 14L250 37V44L258 62Z',ink)+line(239,15,239,4,1.5)+rect(226,39,26,5)+many(12,i=>line(223+i*3,114,223+i*3,172,1.65))+rect(218,73,43,39,ink)+'<circle cx="239" cy="92" r="16" fill="var(--paper)"/>'+many(12,i=>line(239+12*Math.sin(i*.524),92+12*Math.cos(i*.524),239+14*Math.sin(i*.524),92+14*Math.cos(i*.524),1.5))+path('M229 86L239 92L245 83',ink,1,1.6)+many(6,i=>line(224+i*6,65,224+i*6,71,2).replace('path ','path stroke="'+paper+'" '))
 s+=rect(0,173,400,40)+many(70,i=>line(i*6,166,i*6,175,1.5))+line(0,166,400,166,2)+line(0,172,400,172,2)+many(6,i=>path(`M${i*85-16} 177h85v36h-6q-34 -52 -73 0h-6Z`,ink))+many(45,i=>{let x=rnd()*400;return line(x,200+rnd()*10,x+rnd()*45,206,.65,.52)})
 }
 return `<svg class="art" viewBox="0 0 400 210" aria-hidden="true" stroke="currentColor" stroke-linejoin="round" fill="none">${s}</svg>`
}
