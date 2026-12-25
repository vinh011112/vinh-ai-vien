const A={at:[.45,-.75]},F={at:[0,.1]};
export default{id:'ep015',title:'당기세요, 라고 써 있었다',shots:[
{d:3.6,set:'cafe',cam:'mid:A',mood:'jazz',cast:{A:{...F,pose:'cross',face:'smug'}},cap:[[0,3.6,'소개팅 날\n멋지게 입장한다','Blind date. Time for a cool entrance.']]},
{d:3.6,set:'cafe',cam:'mid:A',mood:'none',cast:{A:{...A,ry:3.14,pose:'reach',face:'calm'}},a:[[.6,'rattle',1.6]],shake:[[0,0],[.6,.02],[2.2,0]],pop:[[.6,2.4,'덜컹덜컹',540,1480,170,-.05,'#fff']]},
{d:3.4,set:'cafe',cam:'cu:A',mood:'none',cast:{A:{...F,pose:'think',face:'sus'}},cap:[[.3,3.4,'문이 잠겼나?','Is it locked?']]},
{d:4,set:'cafe',cam:'mid:A',mood:'panic',cast:{A:{...A,ry:3.14,pose:'panic',face:'strain'}},a:[[.2,'rattle',3.4]],shake:.035,cap:[[.2,4,'으라차차!!!','HNNNNGH!!!',{size:170,jit:7}]]},
{d:3.8,set:'cafe',cam:'two:A,C',mood:'none',cast:{A:{at:[-.65,-.1],pose:'stand',face:'worry',look:'C'},C:{at:[.8,-.1],face:'flat',look:'A'}},a:[[0,'steps',3]],say:[[.8,3.8,'C','대리님, 뭐 하세요?','Sir, what are you doing?']]},
{d:3.4,set:'cafe',cam:'cu:A',mood:'none',cast:{A:{...F,pose:'cross',face:'talk'}},say:[[.2,3.4,'A','카페가 망했나 봐요','I think this cafe went bankrupt.']]},
{d:3.6,set:'cafe',cam:'cu:C',mood:'none',cast:{C:{at:[0,.1],pose:'point',face:'flat'}},say:[[.4,3.6,'C','당기세요','PULL.',{size:120}]]},
{d:3.6,set:'cafe',cam:'cu:A',mood:'none',cast:{A:{...F,face:[[0,'calm'],[.8,'shock']],look:[[0,0],[.5,.6]]}},cap:[[1,3.6,'한글을 못 읽었다','I forgot how to read.']]},
{d:3.4,set:'cafe',cam:'mid:C',mood:'sneaky',cast:{C:{...A,ry:3.14,pose:'tap',face:'flat'}},a:[[.8,'ding']],cap:[[.8,3.4,'스르륵…','(It opens smoothly.)',{size:130,v:0}]]},
{d:4.2,set:'cafe',cam:'cu:A',mood:'sad',cast:{A:{...F,pose:'cheeks',face:'cry'}},cap:[[.3,4.2,'안에서 다 보고 있었다','Everyone inside was watching.']],a:[[.2,'crowd',4]]},
{d:4.6,set:'cafe',cam:'cu:A',mood:'none',cast:{A:{...F,face:[[0,'cry'],[3,'dead']]}},fx:[['chat',0,99,{title:'소개팅녀',msgs:[{t:.5,who:'소개팅녀',ko:'혹시 문이랑 싸우신 분?',en:'Date: Are you the one fighting the door?'},{t:2.8,who:'소개팅녀',ko:'저 뒷문으로 갈게요',en:'I’m leaving by the back.'}]}]]},
{d:3.8,set:'cafe',cam:'mid:B',mood:'none',cast:{B:{...A,ry:3.14,pose:'panic',face:'strain'}},a:[[0,'rattle',3.6]],shake:.035,cap:[[.3,3.8,'문이 왜 이래!!!','What’s WRONG with this door?!',{jit:6,v:'B'}]]},
{d:3.6,set:'cafe',cam:'two:A,C',mood:'none',cast:{A:{at:[-.65,-.1],pose:'cross',face:'smug',look:'C'},C:{at:[.8,-.1],pose:'cross',face:'flat',look:'A'}},say:[[.3,3.6,'C','회사 전통인가 봐요','Must be a company tradition.']]},
{d:5.2,set:'cafe',cam:'wide',mood:'party',cast:{A:{at:[0,.1],pose:'bow',face:'cry'},B:{at:[-1.2,-.4],pose:'bow',face:'cry'},C:{at:[1.2,-.4],pose:'cross',face:'flat'}},cap:[[.4,5.2,'인생도 당기세요\n다음 화에 계속','In life, too: PULL. To be continued…']]}]};
