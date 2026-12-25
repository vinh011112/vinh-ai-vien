const A={at:[1.05,-.05],sit:1},B={at:[-1.05,-.05],sit:1};
export default{id:'ep007',title:'조용한 회의실, 내 배가 말을 한다',shots:[
{d:3.6,set:'meeting',cam:'wide',mood:'none',cast:{A:{...A,pose:'table',face:'stare'},B:{...B,pose:'type',face:'flat'}},cap:[[0,3.6,'세상에서 제일\n조용한 회의실','The quietest meeting room on Earth.']]},
{d:3,set:'meeting',cam:'cu:A',mood:'none',cast:{A:{...A,pose:'belly',face:[[0,'stare'],[.6,'shock']]}},a:[[.6,'rumble',1.6]],pop:[[.6,2.6,'꾸르르륵',540,1500,190,-.05,'#c7e65a']]},
{d:3.4,set:'meeting',cam:'cu:B',mood:'none',cast:{A,B:{...B,face:'sus',look:.6}},say:[[.5,3.4,'B','…방금 뭐였지?','…What was that?']]},
{d:3.4,set:'meeting',cam:'cu:A',mood:'none',cast:{A:{...A,pose:'point',face:'talk'}},say:[[.3,3.4,'A','의자… 의자 소리입니다','The chair… it was the chair.']]},
{d:4.2,set:'meeting',cam:'mid:A',mood:'panic',cast:{A:{...A,pose:'belly',face:'strain'}},a:[[.3,'rumble',1],[1.7,'rumble',1.8]],shake:.02,pop:[[.3,1.5,'꾸륵',300,760,150,-.15,'#c7e65a'],[1.7,3.8,'꾸르르르르륵',540,1500,170,.04,'#c7e65a']]},
{d:3.6,set:'meeting',cam:'cu:A',mood:'panic',cast:{A:{...A,pose:'cheeks',face:'talkBig'}},cap:[[.1,3.6,'콜록! 콜록! 에취!','(fake) Cough! Cough! Achoo!',{jit:6}]]},
{d:3.6,set:'meeting',cam:'cu:B',mood:'none',cast:{A,B:{...B,pose:'think',face:'talk',look:.5}},say:[[.4,3.6,'B','건물에 고래가 사나?','Is there a whale in this building?']]},
{d:4,set:'meeting',cam:'cu:A',mood:'tense',cast:{A:{...A,pose:'belly',face:'cry'}},a:[[0,'heart',4]],cap:[[.2,4,'배야, 제발\n10분만 참아줘','Dear stomach: ten more minutes. Please.']]},
{d:3.6,set:'meeting',cam:[[0,'wide'],[1.6,'cu:B']],mood:'none',cast:{A:{...A,face:'stare',look:[[0,0],[1,'B']]},B:{...B,pose:'belly',face:[[0,'flat'],[1.6,'shock']]}},a:[[.6,'rumble',2.2]],pop:[[.6,3,'꾸르르르륵!!',540,1500,180,-.05,'#ffb347']]},
{d:3.4,set:'meeting',cam:'cu:A',mood:'none',cast:{A:{...A,pose:'cross',face:[[0,'stare'],[1,'smug']],look:-.4}},cap:[[1,3.4,'부장님 고래네요','That whale is yours, sir.']]},
{d:4.8,set:'meeting',cam:'wide',mood:'party',cast:{A:{...A,pose:'belly',face:'strain'},B:{...B,pose:'belly',face:'strain'}},a:[[0,'rumble',.7],[.8,'rumble',.7],[1.6,'rumble',.7],[2.4,'rumble',.7],[3.2,'rumble',1.3]],pop:[[.0,.8,'꾸륵',270,1420,140,-.1,'#ffb347'],[.8,1.6,'꾸륵!',810,1420,140,.1,'#c7e65a'],[1.6,2.4,'꾸르륵',270,1420,150,-.1,'#ffb347'],[2.4,3.2,'꾸르륵!',810,1420,150,.1,'#c7e65a'],[3.2,4.8,'환상의 듀엣',540,1480,170,0,'#ffe14d']]},
{d:3.8,set:'meeting',cam:'cu:B',mood:'none',cast:{A,B:{...B,pose:'table',face:'talk',look:.4}},say:[[.5,3.8,'B','…라면 먹고 갈까?','…Shall we go get ramen?']]},
{d:3.4,set:'meeting',cam:'cu:A',mood:'party',cast:{A:{...A,pose:'cheeks',face:'love'}},a:[[0,'sparkle']],say:[[.4,3.4,'A','사랑합니다, 부장님','I love you, sir.']]},
{d:5.4,set:'meeting',cam:'wide',mood:'jazz',props:['ramen','chopA','chopB'],cast:{A:{at:[.62,-.05],sit:1,pose:'eat',face:'bliss'},B:{at:[-.62,-.05],sit:1,pose:'eat',face:'bliss'}},cap:[[.4,5.4,'회의 결론: 라면\n다음 화에 계속','Meeting result: ramen. To be continued…']]}]};
