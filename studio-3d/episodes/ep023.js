const A={at:[0,-.05],sit:1},C={at:[1.05,-.05],sit:1},B={at:[-1.05,-.05],sit:1},O={at:[0,-.2]};
export default{id:'ep023',title:'맛있게 드세요, 사장님도요!',shots:[
{d:3.8,set:'bbq',cam:'two:A,C',mood:'jazz',cast:{A:{...A,face:'calm'},C:{...C,pose:'table',face:'flat'}},say:[[.4,2.2,'A','잘 먹겠습니다!','Thanks for the food!']],cap:[[2.3,3.8,'“맛있게 드세요~”','Waiter: “Enjoy your meal~”',{v:'G'}]]},
{d:3.4,set:'bbq',cam:'cu:A',mood:'none',cast:{A:{...A,face:'grin'},C},say:[[.2,3.4,'A','네! 사장님도요!','Thanks! YOU TOO!']]},
{d:3.4,set:'bbq',cam:'cu:A',mood:'none',cast:{A:{...A,face:[[0,'calm'],[.8,'stare']]},C},a:[[.7,'scratch']],cap:[[1,3.4,'저분은… 안 드시는데','He’s… not eating.']]},
{d:3.2,set:'bbq',cam:'cu:C',mood:'none',cast:{A,C:{...C,pose:'cross',face:'flat',look:-.4}},say:[[.3,3.2,'C','같이 드시자고요?','Did you just invite him?']]},
{d:3.8,set:'hall',cam:'cu:A',mood:'sneaky',cast:{A:{...O,pose:'think',face:'sus'}},cap:[[.2,3.8,'이제 조심하자\n생각하고 말하자','Careful now. Think before I speak.']]},
{d:3.8,set:'hall',cam:'two:A,C',mood:'none',cast:{A:{at:[-.7,-.2],face:'calm',look:'C'},C:{at:[.8,-.2],pose:'cheeks',face:'talk',look:'A'}},say:[[.2,2,'C','저 오늘 생일이에요','It’s my birthday today.'],[2.2,3.8,'A','저도요!','Me too!']]},
{d:3.2,set:'hall',cam:'cu:A',mood:'panic',cast:{A:{...O,pose:'cheeks',face:'shock'}},cap:[[.2,3.2,'아니야! 난 아니야!','NO! It’s not!',{jit:5}]]},
{d:4,set:'restroom',cam:'two:A,B',mood:'none',cast:{A:{at:[-1.02,-.5],sit:1,face:'calm',look:.7},B:{at:[1.02,-.5],sit:1,face:'talk',look:-.7}},say:[[.2,2,'B','나 지금 큰일 보네','I’m doing number two.'],[2.2,4,'A','맛있게 드세요!','Enjoy your meal!']]},
{d:3.4,set:'restroom',cam:'cu:B',mood:'none',cast:{B:{at:[1.02,-.5],sit:1,face:'dead'}},cap:[[.5,3.4,'(정적)','(Silence)',{size:140}]]},
{d:3.6,set:'restroom',cam:'cu:A',mood:'panic',cast:{A:{at:[-1.02,-.5],sit:1,pose:'cheeks',face:'scream'}},cap:[[.1,3.6,'입이 고장 났다!!!','MY MOUTH IS BROKEN!!!',{col:'#ff6b57',jit:7}]]},
{d:4,set:'meeting',cam:'wide',mood:'tense',cast:{A:{at:[1.05,-.05],sit:1,face:'worry'},B:{at:[-1.05,-.05],sit:1,pose:'point',face:'angry',look:'A'}},say:[[.3,4,'B','자네, 이번 달 감봉일세!','I’m cutting your salary this month!']]},
{d:3.4,set:'meeting',cam:'cu:A',mood:'none',cast:{A:{at:[1.05,-.05],sit:1,face:[[0,'stare'],[.6,'grin']]}},say:[[.6,3.4,'A','네! 부장님도요!','Thanks! YOU TOO!']]},
{d:4.4,set:'meeting',cam:'cu:B',mood:'none',cast:{B:{at:[-1.05,-.05],sit:1,face:[[0,'angry'],[1.8,'shock']]}},fx:[['chat',0,99,{title:'사장님',msgs:[{t:1.2,who:'사장님',ko:'부장, 자네도 감봉이네',en:'CEO: Your salary is cut, too.'}]}]]},
{d:5,set:'bbq',cam:'wide',mood:'sad',cast:{A:{...A,pose:'cheeks',face:'cry'},B:{...B,pose:'cheeks',face:'cry'},C:{...C,pose:'cross',face:'flat'}},a:[[.1,'trombone']],cap:[[.4,5,'맛있게 드세요\n다음 화에 계속','Enjoy your meal. To be continued…',{v:['C','맛있게 드세요. 다음 화에 계속.']}]]}]};
