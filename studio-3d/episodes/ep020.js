const A={at:[.8,-.1]},B={at:[-.75,-.1]},O={at:[0,-.1]};
export default{id:'ep020',title:'부장님 가발이 바람에 날아갔다',shots:[
{d:3.8,set:'office',cam:'mid:B',mood:'party',props:['wigB'],cast:{B:{at:[1.28,-.75],pose:'cross',face:'smug'}},a:[[0,'tada']],cap:[[0,3.8,'부장님 머리가\n하룻밤 만에 자랐다','My boss’s hair grew back overnight.']]},
{d:3.4,set:'office',cam:'cu:A',mood:'none',cast:{A:{at:[0,-.05],sit:1,face:'hold'}},cap:[[.3,3.4,'보지 마… 웃지 마…','Don’t look. Don’t laugh.']]},
{d:3.4,set:'office',cam:'cu:B',mood:'none',props:['wigB'],cast:{B:{at:[1.28,-.75],pose:'think',face:'talk'}},say:[[.3,3.4,'B','나 뭐 달라진 거 없나?','Notice anything different?']]},
{d:3.4,set:'office',cam:'cu:A',mood:'none',cast:{A:{at:[0,-.05],sit:1,pose:'point',face:'talk'}},say:[[.3,3.4,'A','넥타이가… 멋지십니다!','Your tie… looks great, sir!']]},
{d:3.8,set:'roof',cam:'two:B,A',mood:'jazz',props:['wigB'],cast:{A:{...A,face:'calm',look:'B'},B:{...B,pose:'stretch',face:'grin'}},a:[[0,'wind',3.8]],say:[[.3,3.8,'B','옥상 바람 시원하구먼!','What a refreshing breeze!']]},
{d:3.4,set:'roof',cam:'cu:A',mood:'tense',cast:{A:{...O,face:[[0,'calm'],[.9,'shock']]}},a:[[0,'wind',3.4]],cap:[[1,3.4,'강풍 주의…?','Warning: strong wind…?']]},
{d:3.8,set:'roof',cam:'two:B,A',mood:'none',props:['wigFly'],cast:{A:{...A,face:'shock'},B:{...B,face:[[0,'grin'],[1.4,'stare']]}},a:[[0,'wind',3.8],[.1,'whoosh']],cap:[[.3,3.8,'날아간다!!!','THERE IT GOES!!!',{col:'#ffe14d',jit:6}]]},
{d:3.4,set:'roof',cam:'cu:B',mood:'none',cast:{B:{...O,face:'stare'}},a:[[0,'wind',3.4]],cap:[[.5,3.4,'(반짝)','(Shiny.)',{size:150,v:0}]]},
{d:3.8,set:'roof',cam:'cu:A',mood:'none',props:['wigA'],cast:{A:{...O,face:[[0,'stare'],[1.6,'smug']]}},a:[[.05,'thud']],cap:[[.6,3.8,'내 머리에 착륙했다','It landed on MY head.']]},
{d:3.8,set:'roof',cam:'two:B,A',mood:'none',props:['wigA'],cast:{A:{...A,pose:'cheeks',face:'worry',look:'B'},B:{...B,pose:'think',face:'talk',look:'A'}},say:[[.4,3.8,'B','자네… 머리숱이 많군','You have… a lot of hair.']]},
{d:3.6,set:'roof',cam:'cu:A',mood:'panic',props:['wigA'],cast:{A:{...O,pose:'cheeks',face:'talkBig'}},say:[[.2,3.6,'A','네! 방금 자랐습니다!','Yes, sir! It JUST grew!']]},
{d:3.4,set:'roof',cam:'cu:B',mood:'sad',cast:{B:{...O,pose:'cheeks',face:'cry'}},a:[[0,'wind',3.4]],say:[[.3,3.4,'B','비싼 거였는데…','It was so expensive…']]},
{d:4,set:'office',cam:'mid:C',mood:'jazz',props:['wigC'],cast:{C:{at:[1.28,-.75],pose:'cross',face:'flat'}},a:[[0,'tada']],cap:[[.3,4,'다음 날, 미나 씨','The next day: Mina.']]},
{d:5.4,set:'roof',cam:'wide',mood:'party',props:['wigA'],cast:{A:{at:[0,.1],pose:'bow',face:'cry'},B:{at:[-1.2,-.4],pose:'cross',face:'smug'},C:{at:[1.2,-.4],pose:'cross',face:'flat'}},cap:[[.4,5.4,'대머리가 제일 멋지다\n다음 화에 계속','Bald is beautiful. To be continued…']]}]};
