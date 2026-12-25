const A={at:[0,-.35],sit:1};const chat=(m,n)=>[['chat',0,99,{title:n||'전 여친 사진첩',msgs:m}]];
export default{id:'ep011',title:'전 여친 3년 전 사진에 좋아요를 눌렀다',shots:[
{d:3.8,set:'home',cam:'mid:A',mood:'jazz',props:['phoneA'],cast:{A:{...A,pose:'phone',face:'calm'}},cap:[[0,3.8,'새벽 2시\n전 여친 사진을 본다','2 a.m. Looking at my ex’s photos.']]},
{d:3.6,set:'home',cam:'cu:A',mood:'sneaky',props:['phoneA'],cast:{A:{...A,pose:'tap',face:'smug'}},cap:[[.2,3.6,'그냥 보기만 할 거야','I’m only going to look.']]},
{d:3.4,set:'home',cam:'cu:A',mood:'sneaky',props:['phoneA'],cast:{A:{...A,pose:'tap',face:'sus'}},cap:[[.2,3.4,'벌써 3년 전 사진이네','I’ve scrolled back three years.']]},
{d:3.4,set:'home',cam:'cu:A',mood:'none',props:['phoneA'],cast:{A:{...A,pose:'tap',face:[[0,'sus'],[1,'shock']]}},a:[[.6,'ding']],pop:[[.6,3.4,'좋아요 ♥',540,1480,170,-.06,'#ff6b8b']]},
{d:3,set:'home',cam:'mid:A',mood:'panic',cast:{A:{...A,pose:'panic',face:'scream'}},shake:.04,fx:[['lines']],cap:[[.1,3,'안 돼애애!!!','NOOOOO!!!',{size:170,col:'#ff6b57',jit:7}]]},
{d:4,set:'home',cam:'cu:A',mood:'panic',props:['phoneA'],cast:{A:{...A,pose:'tap',face:'scream'}},a:[[2.2,'ding']],cap:[[.1,2,'취소! 취소! 취소!','UNLIKE! UNLIKE!',{jit:5}],[2.2,4,'또 눌렀다','I liked it AGAIN.',{col:'#ff6b8b'}]]},
{d:3.6,set:'home',cam:'cu:A',mood:'tense',props:['phoneA'],cast:{A:{...A,pose:'phone',face:'worry'}},a:[[0,'heart',3.6]],cap:[[.3,3.6,'자고 있겠지?\n제발 자고 있어라','She’s asleep, right? Please be asleep.']]},
{d:4.4,set:'home',cam:'cu:A',mood:'none',cast:{A:{...A,face:[[0,'worry'],[2.6,'shock']]}},fx:chat([{t:.8,who:'전 여친',ko:'감자야, 자니?',en:'Ex: You up, Potato?'}],'전 여친')},
{d:4,set:'home',cam:'cu:A',mood:'sad',props:['phoneA'],cast:{A:{...A,pose:'phone',face:'love'}},a:[[0,'sparkle']],cap:[[.3,4,'설마… 아직 나를?','Could it be… she still likes me?',{col:'#ff9ec4'}]]},
{d:4.8,set:'home',cam:'cu:A',mood:'none',cast:{A:{...A,face:[[0,'love'],[1.8,'stare']]}},a:[[1.8,'scratch']],fx:chat([{t:.6,who:'전 여친',ko:'빌려 간 5만 원 갚아',en:'Pay back the 50,000 won.'},{t:2.7,who:'전 여친',ko:'3년 이자까지',en:'Plus three years of interest.'}],'전 여친')},
{d:3.4,set:'home',cam:'cu:A',mood:'none',props:['phoneA'],cast:{A:{...A,pose:'tap',face:'dead'}},cap:[[.4,3.4,'송금 완료','Money sent.',{size:150}]]},
{d:4,set:'office',cam:'two:A,C',mood:'jazz',cast:{A:{at:[0,-.05],sit:1,pose:'type',face:'dead'},C:{at:[1.28,-.75],face:'talk',look:'A'}},say:[[.4,4,'C','대리님, 제 사진에도 눌렀던데요','You liked my photo, too.']]},
{d:3.6,set:'office',cam:'cu:C',mood:'none',cast:{A:{at:[0,-.05],sit:1},C:{at:[1.28,-.75],pose:'cross',face:'flat',look:-.3}},say:[[.3,3.6,'C','할머니 팔순 잔치 사진이요','It was my grandma’s 80th birthday.']]},
{d:5.2,set:'office',cam:'cu:A',mood:'sad',cast:{A:{at:[0,-.05],sit:1,pose:'slump',face:'cry'}},a:[[.2,'trombone']],cap:[[.5,5.2,'계정을 삭제했다\n다음 화에 계속','Account deleted. To be continued…']]}]};
