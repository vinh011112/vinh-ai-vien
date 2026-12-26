import{CTA}from'../cta.js';
const A={at:[-.9,-.05],sit:1},C={at:[.9,-.05],sit:1};
export default{id:'ep030',title:'소개팅에서 트림이 나왔다',shots:[
{d:3,set:'diner',cam:'cu:A',mood:'panic',cast:{A:{...A,pose:'cheeks',face:'strain'}},a:[[0,'rumble',2.8]],shake:.03,fx:[['lines']],cap:[[0,3,'소개팅 중인데\n올라온다!','On a blind date… and it’s COMING UP!',{y:240,size:130}]]},
{d:3.6,set:'diner',cam:'mid:A',mood:'jazz',cast:{A:{...A,pose:'cross',face:'smug'}},cap:[[0,3.6,'소개팅 날, 떨려서\n콜라를 세 잔 마셨다','Blind date. So nervous I drank 3 colas.']]},
{d:3.4,set:'diner',cam:'two:A,C',mood:'none',cast:{A:{...A,face:[[0,'calm'],[.8,'shock']],look:'C'},C:{...C,face:[[0,'calm'],[.8,'shock']],look:'A'}},a:[[0,'steps',2]],cap:[[.9,3.4,'상대가 미나 씨였다','My date was… Mina from work.']]},
{d:3.4,set:'diner',cam:'cu:C',mood:'none',cast:{C:{...C,pose:'think',face:'talk',look:-.4}},say:[[.3,3.4,'C','그냥 모른 척할까요?','Shall we pretend we’ve never met?']]},
{d:3.4,set:'diner',cam:'cu:A',mood:'none',cast:{A:{...A,pose:'table',face:'talk',look:.4}},say:[[.3,3.4,'A','네, 처음 뵙겠습니다','Yes. Nice to meet you.']]},
{d:3.6,set:'diner',cam:'cu:A',mood:'tense',cast:{A:{...A,pose:'belly',face:[[0,'calm'],[.6,'hold']]}},a:[[.6,'rumble',1.6]],cap:[[1,3.6,'콜라가 올라온다','The cola is coming back up.']]},
{d:3.2,set:'diner',cam:'cu:C',mood:'none',cast:{C:{...C,pose:'table',face:'talk',look:-.4}},say:[[.3,3.2,'C','취미가 뭐예요?','So, what are your hobbies?']]},
{d:3.6,set:'diner',cam:'cu:A',mood:'tense',cast:{A:{...A,pose:'cheeks',face:'strain'}},a:[[0,'heart',3.6]],cap:[[.2,3.6,'입을 열면 끝이다','If I open my mouth, it’s over.']]},
{d:3.4,set:'diner',cam:'cu:C',mood:'none',cast:{C:{...C,pose:'give',face:'talk',look:-.4}},say:[[.3,3.4,'C','콜라 한 잔 더 드실래요?','Another cola, perhaps?']]},
{d:3.6,set:'diner',cam:'cu:A',mood:'none',cast:{A:{...A,pose:[[0,'table'],[1,'nod']],face:'hold'}},a:[[1.2,'rumble',1.6]],cap:[[.3,3.6,'거절을 못 하는 남자','A man who can’t say no.']]},
{d:3.2,set:'diner',cam:'cu:C',mood:'none',cast:{C:{...C,pose:'cross',face:'sus',look:-.4}},say:[[.3,3.2,'C','왜 대답을 안 해요?','Why won’t you answer me?']]},
{d:3.6,set:'diner',cam:'cu:A',mood:'none',cast:{A:{...A,pose:'panic',face:[[0,'strain'],[.4,'scream']]}},a:[[.4,'burp',2.1]],shake:[[0,0],[.4,.05],[2.5,0]],fx:[['lines',.4,2.5]],pop:[[.4,3.4,'꺼어어어억!',540,1500,210,-.05,'#c7e65a']]},
{d:3.6,set:'diner',cam:'wide',mood:'none',cast:{A:{...A,face:'dead'},C:{...C,face:'dead'}},cap:[[.5,3.6,'식당이 조용해졌다','The whole restaurant went silent.']]},
{d:3.4,set:'diner',cam:'cu:A',mood:'sad',cast:{A:{...A,pose:'slump',face:'cry'}},say:[[.4,3.4,'A','이게… 제 취미예요','That’s… my hobby.']]},
{d:3.4,set:'diner',cam:'cu:C',mood:'none',cast:{C:{...C,pose:'think',face:'sus',look:-.4}},say:[[.4,3.4,'C','겨우 그 정도예요?','Is that all you’ve got?']]},
{d:3.2,set:'diner',cam:'cu:C',mood:'tense',cast:{C:{...C,pose:'table',face:[[0,'stare'],[1.2,'smug']],look:-.3}},cap:[[.5,3.2,'미나 씨가 콜라를\n원샷했다','Mina downed her cola in one go.']]},
{d:4,set:'diner',cam:'cu:C',mood:'none',cast:{C:{...C,pose:'stretch',face:[[0,'strain'],[.4,'scream']]}},a:[[.4,'burp',2.9]],shake:[[0,0],[.4,.07],[3.3,0]],fx:[['lines',.4,3.3]],pop:[[.4,3.9,'꺼어어어어어억!!!',540,1500,210,.05,'#ff9fbd']]},
{d:3.2,set:'diner',cam:'cu:A',mood:'party',cast:{A:{...A,pose:'cheeks',face:'love',look:.4}},a:[[0,'sparkle']],say:[[.3,3.2,'A','제가 졌습니다, 누님','I lose. You are the master.']]},
{d:3.8,set:'diner',cam:'mid:B',mood:'none',cast:{B:{at:[0,-.75],pose:'laugh',face:'talkBig'},A:{...A,face:'shock',look:.8},C:{...C,face:'shock',look:-.8}},a:[[0,'whoosh']],say:[[.4,3.8,'B','내가 소개해 준 보람이 있군!','I set you two up! Worth it!']]},
{d:5.4,set:'diner',cam:'wide',mood:'none',cast:{A:{...A,pose:'panic',face:[[0,'strain'],[.3,'scream'],[2.9,'grin']]},B:{at:[0,-.75],pose:'laugh',face:[[0,'strain'],[.9,'scream'],[2.9,'grin']]},C:{...C,pose:'cheeks',face:[[0,'strain'],[1.5,'scream'],[2.9,'grin']]}},a:[[.3,'burp',.6],[.9,'burp',.6],[1.5,'burp',1.2],[2.9,'tada']],shake:[[0,0],[.3,.03],[2.7,0]],pop:[[.3,.9,'꺽!',270,760,170,-.1,'#c7e65a'],[.9,1.5,'꺼억!',540,640,170,0,'#ffb347'],[1.5,2.8,'꺼어억!',800,760,170,.1,'#ff9fbd']],cap:[[2.8,5.4,'트림 삼중창\n다음 화에 계속','The burp trio. To be continued…']]},
...CTA[2]]};
