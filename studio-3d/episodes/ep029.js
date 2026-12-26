import{CTA}from'../cta.js';
const A={at:[1.05,-.05],sit:1},B={at:[-1.05,-.05],sit:1},C={at:[0,-.35]};
export default{id:'ep029',title:'의자가 방귀 소리를 냈는데 아무도 안 믿는다',shots:[
{d:3,set:'meeting',cam:'cu:A',mood:'panic',cast:{A:{...A,pose:'panic',face:'scream'}},a:[[0,'fart',.9]],shake:.04,fx:[['lines']],pop:[[0,3,'뿌우우웅!',540,1650,170,-.05,'#c7e65a']],cap:[[0,3,'방귀 범인으로\n몰렸다!','They think I FARTED!',{y:240,size:130}]]},
{d:3.6,set:'meeting',cam:'mid:A',mood:'none',cast:{A:{...A,pose:'table',face:[[0,'smug'],[1.3,'shock']]}},a:[[1.3,'fart',1.1]],shake:[[0,0],[1.3,.02],[2.4,0]],cap:[[0,1.3,'조용히 앉았는데','I sat down quietly, but…']],pop:[[1.3,3.5,'뿌우우웅',540,1500,190,-.05,'#c7e65a']]},
{d:3.2,set:'meeting',cam:'cu:B',mood:'none',cast:{B:{...B,face:'sus',look:.6}},say:[[.4,3.2,'B','감자 대리… 자네인가?','Potato… was that you?']]},
{d:3.4,set:'meeting',cam:'cu:A',mood:'none',cast:{A:{...A,pose:'panic',face:'talkBig'}},say:[[.2,3.4,'A','아닙니다! 의자입니다!','No! It was the CHAIR!']]},
{d:3.4,set:'meeting',cam:'cu:C',mood:'none',cast:{C:{...C,pose:'cross',face:'flat',look:.4}},say:[[.3,3.4,'C','다들 그렇게 말하죠','That’s what they all say.']]},
{d:4,set:'meeting',cam:'mid:A',mood:'panic',cast:{A:{...A,pose:'search',face:'strain'}},a:[[.2,'rattle',3.4]],shake:.03,cap:[[.2,4,'다시 소리 나라!\n제발!','Do it AGAIN, chair! Please!',{jit:5}]]},
{d:3.4,set:'meeting',cam:'cu:A',mood:'none',cast:{A:{...A,face:[[0,'worry'],[1,'dead']]}},cap:[[.6,3.4,'의자가 배신했다','The chair betrayed me.']]},
{d:3.4,set:'meeting',cam:'two:A,B',mood:'none',cast:{A:{...A,pose:'slump',face:'cry'},B:{...B,pose:'cover',face:'talk',look:.5}},say:[[.3,3.4,'B','창문 좀 열게','Someone open a window.']]},
{d:4,set:'meeting',cam:'cu:A',mood:'tense',cast:{A:{...A,pose:'think',face:'sus'}},a:[[0,'heart',4]],cap:[[.3,4,'진짜로 뀌어서\n비교해 주자','Fine. I’ll do a REAL one to compare.']]},
{d:3.4,set:'meeting',cam:'mid:A',mood:'none',cast:{A:{...A,pose:'belly',face:[[0,'strain'],[1.9,'bliss']]}},a:[[.7,'fart',1.3]],shake:[[0,0],[.7,.035],[2,0]],pop:[[.7,3.3,'뽀오오옹!',540,1500,200,.05,'#ffb347']]},
{d:3.8,set:'meeting',cam:'cu:A',mood:'party',cast:{A:{...A,pose:'point',face:'talkBig'}},say:[[.2,3.8,'A','보세요! 소리가 다르죠?','See? Totally different sound!']]},
{d:3.6,set:'meeting',cam:'cu:C',mood:'none',cast:{C:{...C,pose:'cover',face:[[0,'flat'],[.6,'shock']],look:.4}},say:[[.7,3.6,'C','방금 건 진짜잖아요!','THAT one was real!']]},
{d:3.4,set:'meeting',cam:'cu:A',mood:'sad',cast:{A:{...A,face:[[0,'grin'],[.8,'dead']]}},cap:[[.9,3.4,'이기고도 졌다','I won. And I lost.']]},
{d:3.4,set:'meeting',cam:'cu:B',mood:'none',cast:{B:{...B,pose:'point',face:'talkBig'}},say:[[.3,3.4,'B','그럼 실험을 하겠네!','Then we shall run an EXPERIMENT!']]},
{d:4.2,set:'meeting',cam:'wide',mood:'party',cast:{A:{...A,pose:'squat',face:'strain'},B:{...B,pose:'squat',face:'strain'},C:{...C,pose:'squat',face:'flat'}},a:[[.6,'toot'],[1.5,'toot'],[2.3,'toot'],[3,'fart',.8]],pop:[[.6,1.4,'뽕',250,700,150,-.1,'#c7e65a'],[1.5,2.2,'뽕!',820,700,150,.1,'#ffb347'],[2.3,4.2,'뽕뽕뽕',540,640,160,0,'#ff9fbd']],cap:[[.2,4.2,'다 같이 앉았다 일어났다','Everyone: sit! stand! sit!']]},
{d:3.6,set:'meeting',cam:'mid:C',mood:'none',cast:{C:{...A,pose:'table',face:'stare'}},cap:[[.4,3.6,'미나 씨 의자만\n조용했다','Only Mina’s chair was silent.']]},
{d:3.6,set:'meeting',cam:'two:A,B',mood:'panic',cast:{A:{at:[.6,-.3],pose:'cover',face:'talkBig'},B:{at:[-.6,-.3],pose:'cover',face:'cry'}},shake:.02,say:[[.2,3.6,'A','조용한 게 제일 독해요!','The silent ones are the DEADLIEST!']]},
{d:3.2,set:'meeting',cam:'cu:C',mood:'none',cast:{C:{...A,pose:'cross',face:'flat'}},say:[[.5,3.2,'C','저도… 의자예요','Mine was… also the chair.']]},
{d:4.4,set:'meeting',cam:'mid:B',mood:'none',cast:{B:{...B,pose:[[0,'stand'],[2.2,'cross']],face:[[0,'flat'],[.6,'shock'],[2.2,'stare']]}},a:[[.6,'fart',1.3]],shake:[[0,0],[.6,.03],[1.9,0]],pop:[[.6,2.1,'뿌우우웅',540,1500,180,-.05,'#c7e65a']],say:[[2.3,4.4,'B','이건 의자일세','This one… is the chair.']]},
{d:5.4,set:'meeting',cam:'wide',mood:'jazz',cast:{A:{...A,pose:'cross',face:'smug',look:'B'},B:{...B,face:'worry'},C:{...C,pose:'cover',face:'flat'}},a:[[2.4,'toot']],cap:[[.4,5.4,'회의 결론: 의자 교체\n다음 화에 계속','Meeting result: new chairs. To be continued…']]},
...CTA[0]]};
