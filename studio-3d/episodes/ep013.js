const A={at:[1.05,-.05],sit:1},B={at:[-1.05,-.05],sit:1};
export default{id:'ep013',title:'면접장에서 겨드랑이가 폭발했다',shots:[
{d:3.6,set:'hall',cam:'mid:A',mood:'tense',cast:{A:{at:[0,-.2],pose:'cheeks',face:'worry'}},cap:[[0,3.6,'5년 전, 면접 날\n너무 떨린다','Five years ago. Job interview. So nervous.']]},
{d:3.4,set:'meeting',cam:'wide',mood:'none',cast:{A:{...A,pose:'table',face:'stare'},B:{...B,pose:'type',face:'flat'}},say:[[.4,3.4,'B','자기소개 해보세요','Introduce yourself.']]},
{d:4.2,set:'hall',cam:'mid:A',mood:'none',props:['sweatA'],cast:{A:{at:[0,-.2],pose:'stretch',face:[[0,'talkBig'],[2.4,'shock']]}},say:[[.2,2.3,'A','열정! 열정입니다!','PASSION! I am passion!']],cap:[[2.5,4.2,'어? 축축하다','Huh? Something’s… wet.',{y:1560}]]},
{d:3.6,set:'hall',cam:'mid:A',mood:'panic',props:['sweatA'],cast:{A:{at:[0,-.2],pose:'cross',face:'worry'}},cap:[[.2,3.6,'겨드랑이에\n호수가 생겼다','There are two lakes in my armpits.']]},
{d:3.6,set:'meeting',cam:'cu:B',mood:'none',cast:{A,B:{...B,pose:'think',face:'talk',look:.5}},say:[[.3,3.6,'B','왜 팔을 안 들죠?','Why won’t you raise your arms?']]},
{d:3.6,set:'meeting',cam:'cu:A',mood:'none',cast:{A:{...A,pose:'cross',face:'talk'},B},say:[[.3,3.6,'A','저는… 겸손합니다','I am… a humble man.']]},
{d:3.6,set:'meeting',cam:'cu:B',mood:'none',cast:{A,B:{...B,pose:'point',face:'talkBig',look:.5}},say:[[.3,3.6,'B','그럼 만세 삼창 해보세요!','Then give me three cheers! Arms UP!']]},
{d:3.4,set:'meeting',cam:'cu:A',mood:'tense',cast:{A:{...A,pose:'cross',face:'shock'},B},a:[[0,'heart',3.4]],cap:[[.4,3.4,'하필 만세라니','Of ALL things. Arms up.']]},
{d:4.6,set:'hall',cam:'mid:A',mood:'party',props:['sweatA'],cast:{A:{at:[0,-.2],pose:'stretch',face:'cry'}},a:[[0,'tada']],cap:[[.2,4.6,'만세! 만세! 만세!','HOORAY! HOORAY! HOORAY!',{size:130,col:'#ffe14d',y:1560}]]},
{d:3.6,set:'meeting',cam:'cu:B',mood:'none',cast:{A,B:{...B,face:[[0,'stare'],[1.2,'cry']]}},cap:[[1.3,3.6,'(부장님이 운다)','(The boss is crying.)']]},
{d:4.2,set:'hall',cam:'mid:B',mood:'sad',props:['sweatB'],cast:{B:{at:[0,-.2],pose:[[0,'cross'],[1.6,'stretch']],face:'cry'}},a:[[1.6,'sparkle']],say:[[.2,4.2,'B','동지여! 나도 그렇다네!','Comrade! I have them too!']]},
{d:3.4,set:'meeting',cam:'cu:B',mood:'party',cast:{A,B:{...B,pose:'point',face:'grin',look:.4}},say:[[.3,3.4,'B','합격!','YOU’RE HIRED!',{size:120}]]},
{d:3.6,set:'hall',cam:'mid:C',mood:'none',cast:{C:{at:[0,-.2],pose:'cross',face:'flat'}},cap:[[.3,3.6,'그래서 저희 회사가\n이 모양이에요','And that’s why our company is like this.',{v:'C'}]]},
{d:5.2,set:'hall',cam:'two:B,A',mood:'party',props:['sweatA','sweatB'],cast:{A:{at:[.8,-.2],pose:'stretch',face:'love'},B:{at:[-.8,-.2],pose:'stretch',face:'love'}},cap:[[.4,5.2,'땀으로 맺은 인연\n다음 화에 계속','Bonded by sweat. To be continued…',{y:1560}]]}]};
