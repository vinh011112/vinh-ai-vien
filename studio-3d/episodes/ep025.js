const L={at:[-1.02,-.5]},R={at:[1.02,-.5]},O={at:[0,-.2]};
export default{id:'ep025',title:'급해서 들어갔는데 여자 화장실이었다',shots:[
{d:3.4,set:'hall',cam:'mid:A',mood:'panic',cast:{A:{...O,pose:'belly',face:'strain'}},a:[[0,'steps',8],[.4,'rumble',2]],shake:.02,cap:[[0,3.4,'급하다! 아무 데나!','EMERGENCY! Any door will do!',{jit:4}]]},
{d:3.6,set:'ladies',cam:'mid:A',mood:'jazz',cast:{A:{...L,sit:1,face:'bliss'}},a:[[.2,'thud'],[1,'toot']],cap:[[.3,3.6,'하… 살았다','Ahh… saved.']]},
{d:3.6,set:'ladies',cam:'cu:A',mood:'none',cast:{A:{...L,sit:1,face:[[0,'bliss'],[1,'sus']]}},cap:[[1,3.6,'벽이… 왜 분홍색이지?','Why are the walls… pink?']]},
{d:3.4,set:'ladies',cam:'wide',mood:'none',cast:{A:{...L,sit:1,face:[[0,'sus'],[.6,'shock']]}},a:[[.6,'sting']],cap:[[.8,3.4,'여자 화장실이다','This is the LADIES’ room.',{col:'#ff6b57'}]]},
{d:3.8,set:'ladies',cam:'cu:A',mood:'tense',cast:{A:{...L,sit:1,pose:'cheeks',face:'hold',look:.5}},a:[[0,'steps',5],[2,'heart',1.8]],cap:[[.4,3.8,'누가 들어왔다!\n숨도 쉬지 말자','Someone’s coming! Don’t even breathe!',{v:['A','누가 들어왔다. 숨도 쉬지 말자']}]]},
{d:3.6,set:'hall',cam:'cu:C',mood:'none',cast:{C:{...O,pose:'think',face:'sus'}},say:[[.3,3.6,'C','안에 누구 계세요?','Is somebody in there?']]},
{d:3.8,set:'ladies',cam:'cu:A',mood:'none',cast:{A:{...L,sit:1,pose:'cheeks',face:'talk'}},say:[[.3,3.8,'A','호호~ 청소 아줌마예요~','(high voice) Hoho~ just the cleaning lady~']]},
{d:3.6,set:'hall',cam:'cu:C',mood:'none',cast:{C:{...O,pose:'cross',face:'flat'}},say:[[.3,3.6,'C','감자 대리님 구두 보여요','I can see Mr. Potato’s shoes.']]},
{d:3.4,set:'ladies',cam:'mid:A',mood:'panic',cast:{A:{...L,sit:1,pose:'panic',face:'scream'}},shake:.03,cap:[[.1,3.4,'망했다!!!','I’M DOOMED!!!',{size:190,col:'#ff6b57',jit:7}]]},
{d:4,set:'ladies',cam:'wide',mood:'none',cast:{A:{...L,sit:1,face:[[0,'cry'],[1.6,'stare']],look:[[0,0],[1.5,.8]]},B:{...R,sit:1,rise:[.9,1.6],face:'worry',look:-.7}},a:[[1,'whoosh']],say:[[1.8,4,'B','쉿! 조용히 하게!','Shh! Keep it down!']]},
{d:3.4,set:'ladies',cam:'cu:A',mood:'none',cast:{A:{...L,sit:1,face:'shock',look:.6}},say:[[.3,3.4,'A','부장님이 왜 거기서…?','Boss? What are YOU doing here?']]},
{d:3.8,set:'ladies',cam:'cu:B',mood:'sad',cast:{B:{...R,sit:1,pose:'cheeks',face:'cry'}},say:[[.3,3.8,'B','나는 어제부터 못 나갔네','I’ve been stuck since YESTERDAY.']]},
{d:4.4,set:'hall',cam:'two:B,A',mood:'none',cast:{A:{at:[.75,-.2],pose:'bow',face:'cry'},B:{at:[-.7,-.2],pose:'bow',face:'cry'}},cap:[[.3,4.4,'둘이서 사과문을 썼다','We both wrote apology letters.']]},
{d:5.2,set:'hall',cam:'mid:C',mood:'party',cast:{C:{...O,pose:'cross',face:'flat'}},cap:[[.4,5.2,'문 앞의 그림을 봅시다\n다음 화에 계속','Look at the sign. To be continued…',{v:['C','문 앞의 그림을 봅시다. 다음 화에 계속.']}]]}]};
