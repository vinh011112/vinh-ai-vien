const A={at:[0,-.05],sit:1},B={at:[-1.05,-.05],sit:1},C={at:[1.05,-.05],sit:1};
export default{id:'ep012',title:'부장님 얼굴에 재채기했다',shots:[
{d:3.6,set:'bbq',cam:'wide',mood:'jazz',props:['chopA','chopB'],cast:{A:{...A,pose:'eat',face:'bliss'},B:{...B,pose:'eat',face:'calm'},C:{...C,pose:'table',face:'flat'}},a:[[0,'sizzle',3.6]],cap:[[0,3.6,'부장님이 쏘는 날\n밥을 세 그릇 먹었다','Boss is paying. I had three bowls of rice.']]},
{d:3.6,set:'bbq',cam:'cu:B',mood:'jazz',cast:{A,B:{...B,pose:'think',face:'talk',look:.4}},say:[[.3,3.6,'B','감자 대리, 승진 얘기인데','Mr. Potato, about your promotion…']]},
{d:3.4,set:'bbq',cam:'cu:A',mood:'party',props:['chopA'],cast:{A:{...A,pose:'eat',face:'love'},B,C},a:[[0,'sparkle']],cap:[[.3,3.4,'드디어 승진이다!','Finally! A promotion!',{col:'#ffe14d',v:0}]]},
{d:4,set:'bbq',cam:'cu:A',mood:'tense',cast:{A:{...A,pose:'cheeks',face:[[0,'love'],[.8,'strain']]},B,C},a:[[.6,'heart',3.2]],cap:[[.9,4,'코가… 간지럽다','My nose… it tickles.']]},
{d:3.4,set:'bbq',cam:'two:A,B',mood:'tense',cast:{A:{...A,pose:'cheeks',face:'strain',look:'B'},B:{...B,face:'talk',look:'A'}},say:[[.3,3.4,'B','자네를 과장으로…','I’d like to make you a manag—']]},
{d:3,set:'bbq',cam:'cu:A',mood:'none',cast:{A:{...A,pose:'cheeks',face:[[0,'strain'],[.9,'scream']]},B,C},a:[[.5,'sneeze']],shake:[[0,0],[1,.07],[1.6,0]],fx:[['flash',1,1.25],['lines',1,3]],cap:[[1,3,'에이취!!!','ACHOOO!!!',{size:200,col:'#ffe14d',jit:8}]]},
{d:4,set:'bbq',cam:'cu:B',mood:'none',props:['riceB'],cast:{A,B:{...B,face:'stare'}},cap:[[.8,4,'(정적)','(Silence)',{size:140,y:1600}]]},
{d:3.6,set:'bbq',cam:'cu:A',mood:'panic',cast:{A:{...A,pose:'panic',face:'shock'},B,C},cap:[[.3,3.6,'밥알이 스물여섯 개','Twenty-six grains of rice.']]},
{d:4.2,set:'bbq',cam:'two:A,B',mood:'panic',props:['riceB'],cast:{A:{...A,pose:'reach',face:'talkBig',look:'B'},B:{...B,face:'dead',grey:0,look:.3}},say:[[.2,4.2,'A','제가 떼어 드리겠습니다!','Let me pick those off, sir!']]},
{d:3.6,set:'bbq',cam:'cu:B',mood:'none',props:['riceB'],cast:{A,B:{...B,face:[[0,'stare'],[1,'talk']]}},say:[[1,3.6,'B','…간이 딱 맞네','…Perfectly seasoned.']]},
{d:3.4,set:'bbq',cam:'cu:C',mood:'none',cast:{A,B,C:{...C,pose:'cross',face:'dead',grey:0}},cap:[[.4,3.4,'저걸 먹네','He’s eating it.',{v:'C'}]]},
{d:4,set:'bbq',cam:'two:A,B',mood:'tense',props:['riceB'],cast:{A:{...A,pose:'cheeks',face:'worry',look:'B'},B:{...B,pose:'cheeks',face:'strain',look:'A'}},a:[[0,'heart',4]],say:[[.4,4,'B','나도… 코가…','Now MY nose…']]},
{d:3,set:'bbq',cam:'two:A,B',mood:'none',props:['riceB'],cast:{A:{...A,pose:'panic',face:'shock'},B:{...B,pose:'cheeks',face:[[0,'strain'],[.9,'scream']],look:'A'}},a:[[.5,'sneeze']],shake:[[0,0],[1,.08],[1.6,0]],fx:[['flash',1,1.25],['lines',1,3]],cap:[[1,3,'에이취!!!','ACHOOO!!!',{size:200,col:'#ff6b57',jit:8,v:'B'}]]},
{d:5.6,set:'bbq',cam:'wide',mood:'sad',props:['riceA','riceB'],cast:{A:{...A,face:'cry'},B:{...B,face:'cry'},C:{...C,pose:'cross',face:'flat'}},a:[[.2,'trombone']],cap:[[.5,5.6,'승진은 날아갔다\n다음 화에 계속','My promotion flew away. To be continued…']]}]};
