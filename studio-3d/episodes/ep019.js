const R={at:[0,-.55],sit:1},A={at:[0,-.2]};
export default{id:'ep019',title:'집들이 갔다가 변기를 막았다',shots:[
{d:3.6,set:'home',cam:'two:A,C',mood:'jazz',cast:{A:{at:[-.65,.75],face:'smug',look:'C'},C:{at:[.8,.75],face:'talk',look:'A'}},say:[[.3,3.6,'C','저희 집에 오신 걸 환영해요','Welcome to my new place.']]},
{d:3.4,set:'home',cam:'cu:A',mood:'none',cast:{A:{at:[0,.75],pose:'belly',face:[[0,'smug'],[.8,'strain']]}},a:[[.8,'rumble',2]],pop:[[.8,3.4,'꾸르르르륵',540,1500,180,-.05,'#c7e65a']]},
{d:3.6,set:'restroom',cam:'mid:A',mood:'jazz',cast:{A:{at:[-1.02,-.5],sit:1,pose:'stand',face:'bliss'}},a:[[.3,'toot'],[1.4,'flush']],cap:[[.2,3.6,'하… 천국이다','Ahh… heaven.']]},
{d:3.8,set:'restroom',cam:'mid:A',mood:'none',props:['water'],cast:{A:{at:[-1.02,-.4],face:[[0,'calm'],[1,'shock']]}},a:[[0,'flush'],[1.4,'sting']],cap:[[1.4,3.8,'물이… 올라온다?','The water… is rising?']]},
{d:3.4,set:'restroom',cam:'mid:A',mood:'panic',props:['water'],cast:{A:{at:[-1.02,-.4],pose:'panic',face:'scream'}},shake:.03,cap:[[.1,3.4,'멈춰! 제발 멈춰!','STOP! Please STOP!',{col:'#ff6b57',jit:7}]]},
{d:3.8,set:'home',cam:'cu:C',mood:'none',cast:{C:{at:[0,.75],pose:'think',face:'sus'}},a:[[0,'thud'],[.5,'thud']],say:[[.8,3.8,'C','대리님, 괜찮으세요?','Sir, are you okay in there?']]},
{d:3.6,set:'restroom',cam:'cu:A',mood:'none',cast:{A:{at:[-1.02,-.4],pose:'cheeks',face:'talk'}},say:[[.3,3.6,'A','네! 수영… 아니, 세수해요!','Yes! Just swimm— washing my face!']]},
{d:4.4,set:'restroom',cam:'cu:A',mood:'sneaky',cast:{A:{at:[-1.02,-.4],pose:'cheeks',face:'cry'}},fx:[['web',0,99,{title:'감자의 폰',bar:'긴급 검색',rows:[[.4,'변기 막힘 샴푸','unclog toilet with shampoo'],[1.7,'변기 막힘 이사','unclog toilet or just move away'],[3,'투명 인간 되는 법','how to become invisible']]}]]},
{d:3.8,set:'restroom',cam:'mid:A',mood:'panic',cast:{A:{at:[-1.02,-.4],pose:'squat',face:'strain'}},a:[[.3,'rattle',3]],cap:[[.2,3.8,'뚫려라! 뚫려라!','Unclog! UNCLOG!',{jit:6}]]},
{d:3.2,set:'restroom',cam:'cu:A',mood:'none',cast:{A:{at:[-1.02,-.4],pose:'cheeks',face:[[0,'strain'],[.7,'scream']]}},a:[[.6,'thud'],[.7,'flush']],shake:[[0,0],[.6,.08],[1.4,0]],fx:[['flash',.6,.9],['lines',.7,3]],pop:[[.7,3.2,'펑!!!',540,1480,290,-.07,'#6cc5ee']]},
{d:3.6,set:'home',cam:'two:A,C',mood:'none',cast:{A:{at:[-.65,.75],face:'stare',look:.0,sweat:1},C:{at:[.8,.75],pose:'cross',face:'dead',grey:0,look:'A'}},cap:[[.4,3.6,'(온몸이 젖어 있다)','(He is completely soaked.)']]},
{d:3.8,set:'home',cam:'cu:C',mood:'none',cast:{C:{at:[0,.75],pose:'cross',face:'flat'}},say:[[.4,3.8,'C','아래층에서 전화 왔어요','The downstairs neighbour called.']]},
{d:4,set:'home',cam:'cu:A',mood:'none',cast:{A:{at:[0,.75],face:[[0,'worry'],[2.2,'dead']]}},fx:[['chat',0,99,{title:'미나 아래층 주민',msgs:[{t:.5,who:'부장님',ko:'우리 집 천장에서 비가 오네',en:'Boss: It’s raining from my ceiling.'}]}]]},
{d:5.4,set:'restroom',cam:'mid:B',mood:'sad',props:['water'],cast:{B:{at:[-1.02,-.4],pose:'cross',face:[[0,'stare'],[2.4,'cry']]}},a:[[.2,'trombone']],cap:[[.5,5.4,'아래층은 부장님 집\n다음 화에 계속','The boss lives downstairs. To be continued…']]}]};
