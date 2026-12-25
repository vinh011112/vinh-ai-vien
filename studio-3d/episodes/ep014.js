const A={at:[0,-.05],sit:1},B={at:[-1.05,-.05],sit:1},C={at:[1.05,-.05],sit:1};
export default{id:'ep014',title:'신발 벗는 식당, 양말에 구멍이 났다',shots:[
{d:3.6,set:'hall',cam:'two:B,A',mood:'jazz',cast:{A:{at:[.75,-.2],face:'smug',look:'B'},B:{at:[-.7,-.2],pose:'point',face:'talk',look:'A'}},say:[[.2,3.6,'B','오늘은 좌식 식당일세!','Tonight: a shoes-off restaurant!']]},
{d:3.4,set:'hall',cam:'cu:A',mood:'none',cast:{A:{at:[0,-.2],face:[[0,'smug'],[.9,'shock']]}},cap:[[1,3.4,'신발을… 벗는다고?','Shoes… off?']]},
{d:4,set:'bbq',cam:'cu:A',mood:'none',props:['sock'],dy:-260,cast:{A:{...A,face:'dead',grey:0}},a:[[.3,'sting']],cap:[[.5,4,'엄지가 인사한다','My big toe says hello.',{y:1640}]]},
{d:3.8,set:'bbq',cam:'mid:A',mood:'panic',cast:{A:{...A,pose:'cover',face:'worry'}},cap:[[.2,3.8,'발가락을 접자\n꽉 접자','Curl the toes. Curl them HARD.']]},
{d:3.4,set:'bbq',cam:'wide',mood:'sneaky',cast:{A:{...A,pose:'table',face:'strain'},B:{...B,pose:'eat',face:'calm'},C:{...C,pose:'think',face:'sus',look:'A'}},a:[[0,'sizzle',3.4]],say:[[.4,3.4,'C','대리님, 쥐 났어요?','Sir, do you have a cramp?']]},
{d:3.4,set:'bbq',cam:'cu:A',mood:'sneaky',cast:{A:{...A,face:'strain'},B,C},say:[[.3,3.4,'A','아뇨, 명상 중입니다','No, I’m meditating.']]},
{d:3.8,set:'bbq',cam:'cu:A',mood:'panic',cast:{A:{...A,pose:'panic',face:'scream'},B,C},shake:.03,cap:[[.2,3.8,'쥐 났다!!!','CRAMP!!!',{size:190,col:'#ff6b57',jit:8}]]},
{d:4,set:'bbq',cam:'cu:A',mood:'none',props:['sock'],dy:-260,cast:{A:{...A,face:'cry'}},a:[[0,'thud']],cap:[[.4,4,'모두가 봤다','Everyone saw it.',{y:1640}]]},
{d:3.4,set:'bbq',cam:'cu:C',mood:'none',cast:{A,B,C:{...C,pose:'think',face:'flat',look:-.4}},say:[[.3,3.4,'C','감자에 싹이 났네요','The potato has sprouted.']]},
{d:3.6,set:'bbq',cam:'cu:B',mood:'none',cast:{A,B:{...B,pose:'cross',face:[[0,'sus'],[1.6,'talk']],look:.4}},say:[[.5,3.6,'B','자네, 그게 뭔가?','What on earth is that?']]},
{d:3.4,set:'bbq',cam:'cu:A',mood:'none',cast:{A:{...A,pose:'point',face:'talk'},B,C},say:[[.2,3.4,'A','통풍 양말입니다!','Ventilated socks, sir!']]},
{d:4,set:'bbq',cam:'cu:B',mood:'party',cast:{A,B:{...B,pose:'cheeks',face:'love',look:.4}},a:[[0,'sparkle']],say:[[.4,4,'B','신제품이군! 천 켤레 주문하게','A new product! Order a thousand pairs!']]},
{d:4,set:'office',cam:'cu:A',mood:'none',cast:{A:{at:[0,-.05],sit:1,face:'stare'}},fx:[['chat',0,99,{title:'전 직원 단톡방',n:'87명',msgs:[{t:.5,who:'사장님',ko:'구멍 양말, 대박 났네!',en:'CEO: The hole socks SOLD OUT!'}]}]]},
{d:5.2,set:'bbq',cam:'wide',mood:'party',props:['sock'],cast:{A:{...A,pose:'cheeks',face:'cry'},B:{...B,pose:'laugh',face:'grin'},C:{...C,pose:'cross',face:'flat'}},cap:[[.4,5.2,'오늘의 영웅: 엄지\n다음 화에 계속','Hero of the day: the toe. To be continued…']]}]};
