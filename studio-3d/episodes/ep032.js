import{CTA}from'../cta.js';
const A={at:[-1.05,-.05],sit:1},O={at:[0,-.05],sit:1},S={at:[0,-.35]},T={A:{at:[1.0,-.35]},B:{at:[-1.0,-.35]},C:{at:[0,-.55]}},W=(r,t)=>[['web',0,99,{title:'새 메일',bar:t,rows:r}]];
export default{id:'ep032',title:'점심 먹자는 메일을 전 직원 186명에게 보냈다',shots:[
{d:3,set:'office',cam:'cu:A',mood:'panic',cast:{A:{...O,pose:'panic',face:'scream'}},shake:.04,fx:[['lines']],cap:[[0,3,'점심 먹자고\n전 직원에게 보냈다!','I invited the ENTIRE company to lunch!',{y:240,size:130}]]},
{d:3.8,set:'pantry',cam:'mid:A',mood:'sad',cast:{A:{...S,pose:'slump',face:'worry'}},cap:[[.2,3.8,'신입 시절, 첫 주\n점심은 늘 혼자였다','My first week at work. Always lunch alone.']]},
{d:3.4,set:'office',cam:'cu:A',mood:'jazz',cast:{A:{...O,pose:'type',face:'smug'}},a:[[0,'type',1.4]],say:[[.4,3.4,'A','동기한테만 살짝 보내 볼까?','Maybe I’ll ask just ONE coworker.']]},
{d:4.2,set:'office',cam:'cu:A',mood:'jazz',cast:{A:{...O,pose:'type',face:[[0,'calm'],[2.4,'bliss']]}},a:[[.3,'type',1.6],[2.4,'ding']],fx:W([[.5,'점심 같이 드실 분?','Anyone want to have lunch with me?']],'받는 사람: ㅈ…'),pop:[[2.4,4.2,'전송!',540,1480,190,-.06,'#c7e65a']]},
{d:3.4,set:'office',cam:'cu:C',mood:'none',cast:{C:{...S,pose:'phone',face:'flat'}},props:['phoneC'],say:[[.3,3.4,'C','저한테도 왔는데요?','Um… I got it too.']]},
{d:4,set:'office',cam:'cu:A',mood:'none',cast:{A:{...O,face:[[0,'calm'],[1.3,'shock']]}},a:[[1.3,'sting']],fx:W([[.2,'점심 같이 드실 분?','Anyone want to have lunch with me?'],[1.3,'전 직원 186명','Recipients: ALL STAFF (186)']],'받는 사람: 전 직원'),cap:[[1.6,4,'전 직원이었다','To: EVERYONE.',{y:1600}]]},
{d:3.2,set:'office',cam:'cu:A',mood:'panic',cast:{A:{...O,pose:'cheeks',face:'dead'}},cap:[[.3,3.2,'사장님도\n전 직원이다','The CEO… is also “everyone”.']]},
{d:3,set:'office',cam:'mid:B',mood:'tense',cast:{B:{...S,pose:'point',face:'talkBig'}},a:[[0,'steps',.6]],say:[[.4,3,'B','야, 신입! 메일 봤다!','Hey, rookie! I saw your email!']]},
{d:3.4,set:'office',cam:'mid:A',mood:'panic',cast:{A:{...S,pose:'bow',face:'cry'}},say:[[.2,3.4,'A','죄송합니다! 실수였습니다!','I’m SO sorry! It was a mistake!']]},
{d:3.4,set:'office',cam:'cu:B',mood:'none',cast:{B:{...S,pose:'think',face:[[0,'stare'],[.6,'talk']]}},say:[[.7,3.4,'B','그래서 몇 시에 가는데?','So… what time are we going?']]},
{d:2.6,set:'office',cam:'cu:A',mood:'none',cast:{A:{...S,face:'stare'}},say:[[.7,2.6,'A','네?','Huh?']]},
{d:4,set:'hall',cam:'wide',mood:'none',cast:{A:{...T.A,face:'shock',look:'B'},B:{...T.B,face:'grin',pose:'wave'},C:{...T.C,face:'calm',pose:'wave'}},a:[[0,'steps',2],[.6,'crowd',3]],cap:[[.3,4,'열두 시\n복도가 꽉 찼다','Noon. The hallway was PACKED.']]},
{d:3.6,set:'hall',cam:'cu:C',mood:'sad',cast:{C:{...S,pose:'stand',face:'talk'}},say:[[.4,3.6,'C','저도 매일 혼자 먹었거든요','I’ve been eating alone every day too.']]},
{d:4,set:'hall',cam:'cu:B',mood:'sad',cast:{B:{...S,pose:'slump',face:[[0,'talk'],[2.4,'cry']]}},say:[[.4,4,'B','나도야. 다들 나만 피하더라','Me too. Everybody avoids me.']]},
{d:4,set:'hall',cam:'cu:A',mood:'sad',cast:{A:{...S,pose:'cheeks',face:'cry'}},cap:[[.3,4,'백팔십육 명이\n다 혼자 먹고 있었다','186 people. All eating alone.']]},
{d:4,set:'bbq',cam:'wide',mood:'party',cast:{A:{...T.A,at:[1.0,-.05],sit:1,face:'grin',pose:'eat'},B:{at:[-1.0,-.05],sit:1,face:'grin',pose:'laugh'},C:{at:[0,-.05],sit:1,face:'bliss',pose:'eat'}},a:[[0,'sizzle',3]],cap:[[.2,4,'그날 점심이\n제일 시끄러웠다','The loudest lunch of my life.']]},
{d:3.4,set:'bbq',cam:'cu:B',mood:'none',cast:{B:{at:[0,-.05],sit:1,pose:'think',face:'talk'}},say:[[.4,3.4,'B','근데 이거 누가 계산하냐?','By the way… who’s paying?']]},
{d:3.4,set:'bbq',cam:'wide',mood:'none',cast:{A:{at:[0,-.05],sit:1,face:[[0,'grin'],[.8,'dead']]},B:{at:[-1.0,-.05],sit:1,face:'stare',look:'A'},C:{at:[1.0,-.05],sit:1,face:'stare',look:'A'}},a:[[.8,'sting']],cap:[[.9,3.4,'다들 나를 봤다','Everyone looked at me.']]},
{d:3,set:'bbq',cam:'cu:C',mood:'none',cast:{C:{at:[0,-.05],sit:1,pose:'cross',face:'flat'}},say:[[.3,3,'C','초대한 사람이 내야죠','The host pays, obviously.']]},
{d:4.4,set:'bbq',cam:'cu:A',mood:'sad',cast:{A:{at:[0,-.05],sit:1,pose:'cheeks',face:[[0,'dead'],[1.4,'cry']]}},a:[[1.3,'trombone']],cap:[[.3,4.4,'첫 월급이 사라졌다\n다음 화에 계속','There goes my first paycheck. To be continued…']]},
...CTA[3]]};
