const{chromium}=require('playwright'),fs=require('fs');(async()=>{const[,,mode,...a]=process.argv;const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+__dirname+'/index.html');await p.waitForFunction('window.ready',null,{timeout:90000});
const sv=async(t,f)=>fs.writeFileSync(f,Buffer.from((await p.evaluate(t=>frame(t),t)).split(',')[1],'base64'));
if(mode=='s'){const d=a.shift();for(const x of a)await sv(+x.split(':')[1],`s/${x.split(':')[0]}.jpg`)}
else if(mode=='r'){fs.mkdirSync('f',{recursive:true});const k=+a[0],n=+a[1];for(let i=k;i<1440;i+=n){const f=`f/${String(i).padStart(4,'0')}.jpg`;if(!fs.existsSync(f))await sv(i/24,f)}}
else for(const k of a)fs.writeFileSync(k+'.glb',Buffer.from(await p.evaluate(k=>glb(k),k),'base64'));
await b.close()})()
