import sharp from 'sharp'; import fs from 'fs';
const [dir,outp,cols,w]=[process.argv[2],process.argv[3],+process.argv[4]||3,+process.argv[5]||640];
const files=fs.readdirSync(dir).filter(f=>f.startsWith(process.argv[6]||'')&&f.endsWith('.png'));
const h=Math.round(w*9/16);
const comps=await Promise.all(files.map(async(f,i)=>({input:await sharp(dir+'/'+f).resize(w,h,{fit:'cover'}).toBuffer(),left:(i%cols)*w,top:Math.floor(i/cols)*h})));
await sharp({create:{width:cols*w,height:Math.ceil(files.length/cols)*h,channels:3,background:'#888'}}).composite(comps).png().toFile(outp);
console.log(files.map((f,i)=>i+':'+f).join(' '));
