// banner.js line1 line2 english out.png : hook banner (transparent 1080x1920) laid over a clip of an episode
const {chromium}=require('playwright'),fs=require('fs');const [a,b,e,o]=process.argv.slice(2);
const f=(p)=>'data:font/woff2;base64,'+fs.readFileSync(__dirname+'/node_modules/@fontsource/'+p+'.woff2').toString('base64');
(async()=>{const br=await chromium.launch(),p=await br.newPage({viewport:{width:1080,height:1920}});
await p.setContent(`<style>@font-face{font-family:B;src:url(${f('black-han-sans/files/black-han-sans-korean-400-normal')});unicode-range:U+AC00-D7A3}@font-face{font-family:B;src:url(${f('black-han-sans/files/black-han-sans-latin-400-normal')});unicode-range:U+0-FF,U+2000-206F}
@font-face{font-family:N;font-weight:800;src:url(${f('noto-sans-kr/files/noto-sans-kr-latin-800-normal')})}
*{margin:0}body{background:transparent}#x{position:absolute;left:40px;top:120px;width:1000px;text-align:center;background:#e3202b;border:10px solid #15121c;border-radius:44px;box-sizing:border-box;padding:26px 20px 22px;font-family:B;color:#fff;line-height:1.08;white-space:nowrap}#x div{transform-origin:50% 50%}
#b{color:#ffe14d}#e{font:800 36px N;margin-top:12px}</style><div id=x><div id=a>${a}</div><div id=b>${b}</div><div id=e>${e}</div></div>`);
await p.evaluate(async()=>{await document.fonts.load('20px B','가a');await document.fonts.load('800 20px N','a');for(const i of['a','b']){const d=document.getElementById(i);d.style.display='inline-block';let z=132;do{d.style.fontSize=z+'px';z-=2}while(d.offsetWidth>930);d.style.display='block'}});
await p.screenshot({path:o,omitBackground:true});await br.close()})();
