import{CTA}from'../cta.js';
const A={at:[.62,-.05],sit:1},B={at:[-.62,-.05],sit:1},R=['ramen','chopA','chopB'],R1=['ramenA','chopA'];
export default{id:'ep027',title:'컵라면 먹는데 부장님이 옆에 앉았다',shots:[
{d:3.2,set:'meeting',cam:'two:A,B',mood:'tense',props:R,cast:{A:{...A,pose:'eat',face:'hold'},B:{...B,pose:'eat',face:'stare',look:'A'}},a:[[0,'slurp'],[1.4,'slurp']],cap:[[0,3.2,'부장님이 말없이\n옆에 앉았다!','My boss sat down. And said NOTHING.',{y:240,size:130}]]},
{d:3.8,set:'meeting',cam:'mid:A',mood:'jazz',props:R1,cast:{A:{...A,pose:'eat',face:'bliss'}},a:[[1.8,'slurp']],cap:[[.2,3.8,'월급날까지 일주일\n점심은 컵라면','A week until payday. Lunch: cup noodles.']]},
{d:3.4,set:'meeting',cam:'two:A,B',mood:'none',props:R1,cast:{A:{...A,pose:'eat',face:'shock',look:'B'},B:{at:[-.62,-.05],rise:[0,.5],face:'stare',look:'A'}},a:[[0,'steps',.6]],say:[[.9,3.4,'B','그거 맛있냐?','Is that any good?']]},
{d:2.6,set:'meeting',cam:'cu:A',mood:'none',props:['chopA'],cast:{A:{...A,pose:'eat',face:'worry',look:-.4}},say:[[.3,2.6,'A','네? 아, 네…','Huh? Oh, yes…']]},
{d:4.6,set:'meeting',cam:'two:A,B',mood:'none',props:R,cast:{A:{...A,pose:'eat',face:'hold'},B:{...B,pose:'eat',face:'flat'}},a:[[.3,'slurp'],[1.5,'slurp'],[2.5,'slurp'],[3.5,'slurp']],pop:[[.3,1.4,'후루룩',280,560,120,-.1,'#ffb347'],[1.5,2.4,'후루룩',800,560,120,.1,'#c7e65a'],[2.5,4.6,'후루루룩',540,520,150,0,'#ff9fbd']],cap:[[.2,4.6,'대화는 없었다','Not one word was spoken.']]},
{d:3.2,set:'meeting',cam:'cu:B',mood:'none',props:['chopB'],cast:{B:{...B,pose:'cross',face:'talk',look:.4}},say:[[.3,3.2,'B','내일도 이 시간?','Same time tomorrow?']]},
{d:3,set:'meeting',cam:'cu:A',mood:'none',cast:{A:{...A,pose:'nod',face:'dead'}},cap:[[.3,3,'약속이 생겨 버렸다','And just like that, I had a date.']]},
{d:3.8,set:'meeting',cam:'two:A,B',mood:'party',props:R,cast:{A:{...A,pose:'eat',face:'bliss'},B:{...B,pose:'eat',face:'bliss'}},a:[[.2,'slurp'],[1.6,'slurp'],[2.8,'slurp']],cap:[[0,1.9,'화요일, 매운맛','Tuesday: spicy.'],[1.9,3.8,'수요일, 짜장맛','Wednesday: black bean.']]},
{d:3.4,set:'meeting',cam:'cu:C',mood:'none',cast:{C:{at:[0,-.35],pose:'think',face:'sus'}},say:[[.3,3.4,'C','두 분… 혹시 사귀세요?','Are you two… dating?']]},
{d:3,set:'meeting',cam:'two:A,B',mood:'panic',props:R,cast:{A:{...A,pose:'panic',face:'scream'},B:{...B,pose:'panic',face:'scream'}},shake:.03,cap:[[.1,3,'아니야!!!','NO!!!',{jit:6,size:170}]]},
{d:3.6,set:'meeting',cam:'mid:A',mood:'sad',props:R1,cast:{A:{...A,pose:'table',face:'worry',look:-.5}},cap:[[.2,3.6,'그런데 목요일\n부장님이 안 왔다','But on Thursday… he didn’t come.']]},
{d:3.2,set:'meeting',cam:'cu:A',mood:'sad',cast:{A:{...A,pose:'cheeks',face:'worry'}},cap:[[.2,3.2,'왜 섭섭하지?','Wait. Why am I… sad?']]},
{d:3.6,set:'meeting',cam:'two:A,B',mood:'none',props:R1,cast:{A:{...A,pose:'stand',face:'love',look:'B'},B:{...B,rise:[0,.5],pose:'give',face:'grin',look:'A'}},a:[[0,'tada']],say:[[.6,3.6,'B','야, 계란 사 왔다!','Hey! I bought EGGS!']]},
{d:3.4,set:'meeting',cam:'cu:A',mood:'sad',props:['chopA'],cast:{A:{...A,pose:'table',face:'talk',look:-.4}},say:[[.3,3.4,'A','부장님은 왜 컵라면 드세요?','Sir, why do YOU eat cup noodles?']]},
{d:4.2,set:'meeting',cam:'cu:B',mood:'sad',cast:{B:{...B,pose:'table',face:[[0,'flat'],[1.4,'talk']]}},say:[[.7,4.2,'B','우리 딸 학원비가 좀 비싸네','My daughter’s academy fees… aren’t cheap.']]},
{d:3.4,set:'meeting',cam:'cu:A',mood:'sad',cast:{A:{...A,pose:'cheeks',face:'cry'}},cap:[[.4,3.4,'국물이 짰다\n눈물 때문인가','The soup was salty. Or was it tears?']]},
{d:3.4,set:'meeting',cam:'cu:A',mood:'party',cast:{A:{...A,pose:'point',face:'talkBig',look:-.4}},say:[[.2,3.4,'A','월급날엔 제가 쏠게요!','On payday, it’s MY treat!']]},
{d:5,set:'meeting',cam:'two:A,B',mood:'jazz',props:R,cast:{A:{...A,pose:'eat',face:'grin'},B:{...B,pose:'eat',face:[[0,'love'],[1.6,'stare']],look:[[0,0],[1.6,.4]]}},a:[[2.8,'slurp'],[3.6,'slurp']],cap:[[0,1.6,'월급날','Payday.'],[1.6,5,'컵라면 큰 사발로 샀다','I bought the LARGE cup noodles.']]},
...CTA[1]]};
