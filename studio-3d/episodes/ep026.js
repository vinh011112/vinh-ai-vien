import{CTA}from'../cta.js';
const D={at:[0,-.05],sit:1},A={at:[-.7,-.1]},B={at:[.7,-.1]},W=(r)=>['web',0,99,{title:'메일',bar:'받는 사람: 부장님',rows:r}];
export default{id:'ep026',title:'부장님을 부장놈이라고 보냈다',shots:[
{d:3,set:'office',cam:'cu:A',mood:'panic',cast:{A:{...D,pose:'panic',face:'scream'}},a:[[0,'sting']],shake:.04,fx:[['lines']],cap:[[0,3,'부장님한테\n부장놈이라고 보냈다!','I emailed my boss “Dear JERK”!',{y:240,size:130}]]},
{d:3.4,set:'office',cam:'cu:B',mood:'jazz',cast:{B:{at:[0,-.2],pose:'point',face:'talk'}},say:[[.2,3.4,'B','보고서 메일로 보내고 퇴근해','Email me the report, then go home.']]},
{d:3.2,set:'office',cam:'cu:A',mood:'jazz',cast:{A:{...D,pose:'type',face:'smug'}},a:[[0,'type',3]],say:[[.2,3.2,'A','아싸, 오늘은 칼퇴다','Yes! Out on time today!']]},
{d:4.2,set:'office',cam:'cu:A',mood:'jazz',cast:{A:{...D,pose:'type',face:'grin'}},a:[[0,'type',2.2],[2.8,'whoosh']],fx:[W([[.4,'제목: 보고서 수정본','Subject: revised report'],[1.4,'부장놈, 확인 부탁드립니다','“Dear jerk, please check this.”']])],cap:[[2.8,4.2,'전송!','SENT!']]},
{d:3.4,set:'office',cam:'cu:C',mood:'none',cast:{C:{at:[0,-.2],pose:'think',face:'worry'}},say:[[.3,3.4,'C','대리님… 부장놈이 누구예요?','Um… who is “jerk”?']]},
{d:3.6,set:'office',cam:'cu:A',mood:'none',cast:{A:{...D,pose:'table',face:[[0,'grin'],[1.3,'shock']]}},a:[[1.3,'scratch']],say:[[.3,3.6,'A','누구긴요, 부장… 놈?','What do you mean, it’s the boss… JERK?']]},
{d:3.4,set:'office',cam:'cu:A',mood:'panic',cast:{A:{...D,pose:'type',face:'scream'}},a:[[0,'type',3.2]],shake:.03,cap:[[.1,3.4,'발송 취소! 발송 취소!','UNSEND! UNSEND!',{jit:6,col:'#ff6b57'}]]},
{d:3.4,set:'office',cam:'cu:A',mood:'none',cast:{A:{...D,pose:'cheeks',face:'dead'}},a:[[.5,'ding']],fx:[W([[.5,'읽음  오후 6:01','Read at 6:01 PM']])],cap:[[1,3.4,'벌써 읽었다','He already read it.']]},
{d:3.8,set:'office',cam:'two:A,B',mood:'tense',cast:{A:{...A,pose:'stand',face:'hold'},B:{...B,rise:[.5,1.2],face:'stare',look:'A'}},a:[[0,'heart',3.8]],say:[[1.6,3.8,'B','어이, 대리놈','Hey. Assistant JERK.']]},
{d:3.6,set:'office',cam:'cu:A',mood:'none',cast:{A:{at:[0,-.1],pose:'bow',face:'cry'}},say:[[.2,3.6,'A','죄송합니다 부장놈! 아니, 부장님!','I’m so sorry, Mr. JERK! I mean, SIR!']]},
{d:3,set:'office',cam:'cu:C',mood:'none',cast:{C:{at:[0,-.2],pose:'cover',face:'hold'}},cap:[[.2,3,'미나 씨는 웃다가\n죽을 뻔했다','Mina nearly died holding it in.']]},
{d:3.2,set:'pantry',cam:'two:A,B',mood:'party',cast:{A:{...A,pose:'slump',face:'flat'},B:{...B,pose:'point',face:'talkBig',look:'A'}},cap:[[0,1.1,'그날부터','From that day on…',{y:240}]],say:[[1.1,3.2,'B','대리놈! 밥은 먹었어?','JERK! Had lunch yet?']]},
{d:3.2,set:'hall',cam:'two:A,B',mood:'party',cast:{A:{...A,pose:'slump',face:'flat'},B:{...B,pose:'wave',face:'talkBig',look:'A'}},say:[[.1,3.2,'B','대리놈! 비 온다, 우산 챙겨!','JERK! It’s raining, take an umbrella!']]},
{d:3.6,set:'office',cam:'mid:A',mood:'sad',cast:{A:{...D,pose:'table',face:'worry'}},cap:[[.2,3.6,'그리고 연말\n책상에 봉투가 있었다','Year-end. An envelope on my desk.']]},
{d:3.4,set:'office',cam:'cu:A',mood:'sad',cast:{A:{...D,pose:'cheeks',face:'hold'}},cap:[[.2,3.4,'설마… 해고?','Am I… FIRED?']]},
{d:5,set:'office',cam:'cu:A',mood:'sad',cast:{A:{...D,pose:'table',face:[[0,'worry'],[2.4,'cry']]}},cap:[[.2,5,'“대리놈, 올해 고생했다\n부장놈이”','“You worked hard this year, jerk. — Jerk Boss”',{v:['B','대리놈, 올해 고생했다. 부장놈이']}]]},
{d:3.6,set:'office',cam:'two:A,B',mood:'sad',cast:{A:{...A,pose:'cheeks',face:'cry',look:'B'},B:{...B,pose:'cross',face:'flat'}},say:[[.2,3.6,'A','부장님… 저 평생 충성할게요','Sir… I’ll be loyal forever.']]},
{d:4,set:'office',cam:'cu:B',mood:'none',cast:{B:{at:[0,-.2],pose:'point',face:'talk'}},a:[[2.6,'trombone']],say:[[.3,4,'B','그럼 이 보고서, 오늘까지다','Great. Then finish this report TODAY.']]},
{d:3.4,set:'office',cam:'cu:A',mood:'none',cast:{A:{...D,pose:'slump',face:'dead'}},cap:[[.5,3.4,'역시 부장놈이다','…Still a jerk.']]},
...CTA[0]]};
