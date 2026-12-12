let f=require('fs'),art=Array.from({length:61},(_,i)=>'data:image/webp;base64,'+f.readFileSync('work/'+(i==19?25:i==25?19:i)+'.webp').toString('base64'))
let js=f.readFileSync('work/game.js','utf8');new Function(js);
f.mkdirSync('outputs',{recursive:true});f.writeFileSync('outputs/松果邮局.html',f.readFileSync('work/base.html','utf8').replace('__ART__',JSON.stringify(art))+js+'\n</script></body></html>')
