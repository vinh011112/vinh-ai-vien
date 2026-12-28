import{CTA}from'../cta.js';
const H={at:[0,-.05],sit:1},S={at:[0,-.35]},P=['phoneB'],B={...H,pose:'phone'},E=(a,b,ko,v,en)=>[a,b,'“'+ko+'”',en,{col:'#ff9fbd',v:['E',v]}];
export default{id:'ep034',title:'엄마가 회사에 전화해서 부장님이 받았다',shots:[
{d:3,set:'home',cam:'cu:A',mood:'panic',cast:{A:{...H,pose:'panic',face:'scream'}},shake:.04,fx:[['lines']],cap:[[0,3,'엄마가 회사에\n전화했다!','My MOM called my office!',{y:240,size:130}]]},
{d:3.6,set:'home',cam:'mid:A',mood:'sad',cast:{A:{...H,pose:'slump',face:'hold'}},cap:[[.2,3.6,'월요일 아침\n열이 펄펄 난다','Monday morning. Burning up with fever.']]},
{d:3,set:'home',cam:'cu:A',mood:'none',cast:{A:{...H,pose:'cheeks',face:'worry'}},say:[[.3,3,'A','오늘 하루만 쉴까…','Maybe I’ll take one day off…']]},
{d:3.6,set:'home',cam:'cu:A',mood:'none',cast:{A:{...H,face:[[0,'worry'],[1.6,'shock']],look:.6}},cap:[E(.3,3.6,'엄마가 전화해 줄게','엄마가 전화해 줄게!','Mom: “I’ll call them for you!”')]},
{d:3.4,set:'office',cam:'cu:B',mood:'none',props:P,cast:{B:{...B,face:'talk'}},a:[[0,'ring',.6]],say:[[.8,3.4,'B','네, 영업팀입니다','Sales team, hello.']]},
{d:3.6,set:'office',cam:'cu:B',mood:'none',props:P,cast:{B:{...B,face:'stare'}},cap:[E(.3,3.6,'우리 애기가 아파서요','우리 애기가 아파서요','Mom: “My baby is sick today.”')]},
{d:3.2,set:'office',cam:'cu:C',mood:'none',cast:{C:{...S,pose:'cross',face:'flat'}},say:[[.4,3.2,'C','서른두 살 애기요?','A thirty-two-year-old baby?']]},
{d:3.8,set:'office',cam:'cu:B',mood:'none',props:P,cast:{B:{...B,face:[[0,'flat'],[1.8,'shock']]}},cap:[E(.3,3.8,'부장님은 밥 드셨어요?','부장님은 밥 드셨어요?','Mom: “And you? Have you eaten?”')]},
{d:3,set:'office',cam:'cu:B',mood:'none',props:P,cast:{B:{...B,face:'talk'}},say:[[.4,3,'B','네? 아니요, 아직…','Me? No… not yet.']]},
{d:3.6,set:'office',cam:'mid:B',mood:'none',props:P,cast:{B:{...B,face:'worry'}},cap:[E(.2,3.6,'아침은 꼭 드셔야죠!','아침은 꼭 드셔야죠!','Mom: “You MUST eat breakfast!”')]},
{d:3.6,set:'office',cam:'mid:B',mood:'jazz',props:P,cast:{B:{...B,face:'calm'}},cap:[[.2,3.6,'통화는 사십 분\n이어졌다','The call lasted forty minutes.']]},
{d:4,set:'office',cam:'cu:B',mood:'sad',props:P,cast:{B:{...B,face:[[0,'talk'],[2.6,'cry']]}},say:[[.5,4,'B','저희 어머니도 그러셨는데…','My mother used to say that too…']]},
{d:3.8,set:'office',cam:'cu:C',mood:'sad',cast:{C:{...S,face:'worry'}},cap:[[.3,3.8,'부장님 어머니는\n작년에 돌아가셨다','His mother passed away last year.']]},
{d:4.2,set:'office',cam:'cu:B',mood:'sad',props:P,cast:{B:{...B,face:[[0,'cry'],[2.2,'love']]}},cap:[E(.5,4.2,'그럼 우리 집에 와요','그럼 우리 집에 와요. 밥 먹게.','Mom: “Then come to our house. Come eat.”')]},
{d:3.8,set:'home',cam:'two:A,B',mood:'party',cast:{A:{at:[.65,-.05],sit:1,face:'shock',look:'B'},B:{at:[-.65,-.05],sit:1,pose:'eat',face:'bliss'}},props:['chopB'],a:[[.4,'slurp'],[1.8,'slurp']],cap:[[.2,3.8,'그날 저녁\n부장님이 진짜 왔다','That evening… he actually came.']]},
{d:3.4,set:'home',cam:'cu:B',mood:'party',cast:{B:{...H,pose:'point',face:'talkBig'}},say:[[.2,3.4,'B','어머니! 국물이 최고예요!','Ma’am! This soup is the BEST!']]},
{d:3.4,set:'home',cam:'cu:B',mood:'party',cast:{B:{...H,pose:'cheeks',face:'love'}},cap:[E(.2,3.4,'우리 큰아들, 더 먹어!','우리 큰아들, 더 먹어!','Mom: “Eat more, my eldest son!”')]},
{d:3.4,set:'home',cam:'cu:A',mood:'none',cast:{A:{...H,face:[[0,'dead'],[.4,'talk']]}},say:[[.5,3.4,'A','엄마, 저 아직 아파요','Mom. I’m still sick.']]},
{d:3.2,set:'home',cam:'cu:B',mood:'none',cast:{B:{...H,pose:'cross',face:'talk',look:.5}},say:[[.3,3.2,'B','동생, 내일은 출근해라','Little brother. Work tomorrow.']]},
{d:4.2,set:'home',cam:'cu:A',mood:'sad',cast:{A:{...H,pose:'slump',face:'dead'}},a:[[1,'trombone']],cap:[[.4,4.2,'부장님이 형이 됐다\n다음 화에 계속','My boss is now my brother. To be continued…']]},
...CTA[2]]};
