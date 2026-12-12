const sharp=require('sharp'),fs=require('fs');
(async()=>{let out={}
let cuts={46:[[0,353,773,1254],...[ [0,418,838,1254],[0,420,830,1254],[0,455,793,1254]]],47:[[0,414,802,1254],[0,418,816,1254],[0,392,854,1254],[0,351,794,1254]],48:[[0,418,832,1254],[0,390,862,1254],[0,392,813,1254],[0,406,827,1254]],49:[[0,362,795,1254],[0,408,844,1254],[0,418,810,1254],[0,391,820,1254]]}
cuts[52]=[[0,400,812,1254],[0,400,836,1254],[0,405,837,1254],[0,400,839,1254]]
cuts[59]=[[0,412,834,1254],[0,419,837,1254],[0,421,834,1254],[0,416,839,1254]]
cuts[60]=[[0,415,823,1254],[0,413,835,1254],[0,421,831,1254],[0,411,835,1254]]
for(let id of [46,47,48,49,52,59,60]){
let {data:r,info:{width:w,height:h}}=await sharp('work/'+id+'.webp').ensureAlpha().raw().toBuffer({resolveWithObject:true})
out[id]=[];let [yy,...xx]=cuts[id]
let trim=(p,a,dir,d)=>{let t=1e9,l=p;for(let n=p-d;n<=p+d;n++){let val=Math.abs(n-p)*.3;for(let m=a[0]+4;m<a[1]-4;m++)if(r[(dir?m+n*w:n+m*w)*4+3]>80)val+=2;if(val<t){t=val;l=n}}return l}
for(let k=1;k<3;k++)yy[k]=trim(yy[k],[0,h],true,36)
for(let row=0;row<3;row++){
 for(let k=1;k<3;k++)xx[row][k]=trim(xx[row][k],[yy[row],yy[row+1]],false,38)
 for(let col=0;col<3;col++){
 let X=1254,Y=1254,U=0,V=0
 for(let y=yy[row];y<yy[row+1];y++)for(let x=xx[row][col];x<xx[row][col+1];x++){
 if(r[4*(y*w+x)+3]<104)continue;X=Math.min(X,x);Y=Math.min(Y,y);U=Math.max(U,x);V=Math.max(V,y)}
 out[id].push([X,Y,U-X+1,V-Y+1])
 }}}
fs.writeFileSync('work/v6/grid6.js','const grid6='+JSON.stringify(out)+';\n');console.log(JSON.stringify(out))})()
