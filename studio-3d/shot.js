// shot.js sheet <ep> : 2 stills per shot | shot.js render <ep> <k> <n> | shot.js events <ep>
const{chromium}=require('playwright'),fs=require('fs');(async()=>{const[,,mode,ep,k,n]=process.argv;const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage();let bad=0;p.on('pageerror',e=>{bad=1;console.log('ERR',ep,e.message)});await p.goto('file://'+__dirname+'/build/index.html');await p.waitForFunction('window.ready',null,{timeout:90000});
const dur=await p.evaluate(([e,d])=>load(e,d),[ep,fs.existsSync('build/'+ep+'/dur.json')?JSON.parse(fs.readFileSync('build/'+ep+'/dur.json')):null]),d='build/'+ep;fs.mkdirSync(d+'/f',{recursive:true});fs.mkdirSync(d+'/s',{recursive:true});const sv=async(t,f)=>fs.writeFileSync(f,Buffer.from((await p.evaluate(t=>frame(t),t)).split(',')[1],'base64'));
if(fs.existsSync(d+'/lip.json'))await p.evaluate(o=>setLip(o),JSON.parse(fs.readFileSync(d+'/lip.json')));
const ev=await p.evaluate(()=>events());if(mode=='events')fs.writeFileSync(d+'/lines.json',JSON.stringify(await p.evaluate(()=>lines())));
if(mode=='events'){fs.writeFileSync(d+'/ev.json',JSON.stringify(ev));console.log(ep,'dur',dur.toFixed(1),'shots',ev.length)}
if(mode=='sheet'){let i=0;for(const s of ev)for(const r of[.42,.9]){if(i%(+n||1)!=(+k||0)){i++;continue}await sv(s.t+s.d*r,`${d}/s/${String(i++).padStart(2,'0')}.jpg`)}}
if(mode=='render')for(let i=+k;i<Math.round(dur*24);i+=+n){const f=`${d}/f/${String(i).padStart(4,'0')}.jpg`;if(!fs.existsSync(f))await sv(i/24,f)}
await b.close();process.exit(bad)})()
