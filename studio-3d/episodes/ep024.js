const O={at:[0,.2]},A={at:[-.7,.2]},C={at:[.8,.2]};
export default{id:'ep024',title:'뒷담화하는데 바로 뒤에 있었다',shots:[
{d:3.6,set:'pantry',cam:'two:A,C',mood:'jazz',cast:{A:{...A,pose:'cross',face:'talk',look:'C'},C:{...C,face:'flat',look:'A'}},say:[[.3,3.6,'A','부장님 노래 들어봤어요?','Have you heard the boss sing?']]},
{d:3.6,set:'pantry',cam:'cu:A',mood:'jazz',cast:{A:{...O,pose:'laugh',face:'talkBig'}},say:[[.2,3.6,'A','염소가 우는 줄 알았어요!','I thought a goat was crying!']]},
{d:3.8,set:'pantry',cam:'wide',mood:'none',cast:{A:{at:[0,.45],pose:'point',face:'grin'},B:{at:[-1.2,-.3],to:[-.95,-.1],go:[.3,1.6],face:'stare',look:'A'},C:{at:[1.15,.2],face:[[0,'flat'],[1.4,'shock']]}},a:[[.2,'steps',4]],cap:[[1.8,3.8,'(뒤에 부장님)','(Boss. Right behind.)',{v:0}]]},
{d:3.4,set:'pantry',cam:'cu:C',mood:'tense',cast:{C:{...O,pose:'point',face:'hold',look:-.4}},a:[[0,'heart',3.4]],say:[[.4,3.4,'C','대리님… 뒤… 뒤…','Sir… behind… behind…']]},
{d:3.6,set:'pantry',cam:'cu:A',mood:'jazz',cast:{A:{...O,pose:'laugh',face:'talk'}},say:[[.2,3.6,'A','뒤태요? 뒤태도 염소죠!','His behind? Also goat-like!']]},
{d:3.4,set:'pantry',cam:'cu:B',mood:'none',cast:{B:{...O,pose:'cross',face:'angry'}},say:[[.6,3.4,'B','음메에…','Baaaah…',{size:110}]]},
{d:3.4,set:'pantry',cam:'cu:A',mood:'none',cast:{A:{...O,face:[[0,'grin'],[.8,'dead']]}},a:[[.8,'sting']],cap:[[1,3.4,'염소가… 여기 있다','The goat… is HERE.']]},
{d:4,set:'pantry',cam:'two:B,A',mood:'panic',cast:{B:{...A,pose:'cross',face:'angry',look:'A'},A:{...C,pose:'panic',face:'talkBig',look:'B'}},say:[[.2,4,'A','염소는 최고의 가수입니다!','Goats are the FINEST singers, sir!']]},
{d:3.4,set:'pantry',cam:'cu:B',mood:'none',cast:{B:{...O,pose:'think',face:[[0,'sus'],[1.2,'love']]}},a:[[1.2,'sparkle']],say:[[1.2,3.4,'B','…그런가?','…Are they?',{size:110}]]},
{d:4.4,set:'office',cam:'cu:A',mood:'none',cast:{A:{at:[0,-.05],sit:1,face:[[0,'worry'],[1.6,'stare']]}},fx:[['chat',0,99,{title:'전 직원 단톡방',n:'87명',msgs:[{t:.5,who:'부장님',ko:'오늘 밤 전원 노래방!',en:'Boss: KARAOKE TONIGHT. Everyone!'}]}]]},
{d:4.8,set:'karaoke',cam:'mid:B',mood:'none',dark:.25,cast:{B:{...O,at:[0,-.2],pose:'sing',face:'sing'}},a:[[0,'trot',4.8]],say:[[.4,4.8,'B','음메에~ 음메에~!','Baaah~ baaaaah~!',{size:110}]]},
{d:3.4,set:'karaoke',cam:'two:A,C',mood:'none',dark:.25,cast:{A:{at:[-.7,-.2],pose:'cheeks',face:'cry'},C:{at:[.8,-.2],pose:'cheeks',face:'dead',look:'A'}},a:[[0,'trot',3.4]],say:[[.3,3.4,'C','벌써 다섯 시간째예요','It’s been five hours.']]},
{d:3.6,set:'karaoke',cam:'cu:A',mood:'none',dark:.25,cast:{A:{...O,at:[0,-.2],pose:'slump',face:'cry'}},cap:[[.3,3.6,'염소에게 미안하다','I owe goats an apology.']]},
{d:5.2,set:'pantry',cam:'wide',mood:'party',cast:{A:{at:[0,.45],face:'worry',look:[[0,0],[1.4,-.8],[2.6,.8]]},B:{at:[-1.15,-.1],pose:'cross',face:'smug'},C:{at:[1.15,.1],pose:'cross',face:'flat'}},cap:[[.4,5.2,'항상 뒤를 확인하자\n다음 화에 계속','Always check behind you. To be continued…']]}]};
