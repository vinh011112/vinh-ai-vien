const A={at:[0,-.2]},M={at:[1.05,-.05],sit:1},B={at:[-1.05,-.05],sit:1};const h=(...t)=>t.map(x=>[x,'hic']);
export default{id:'ep018',title:'발표 중에 딸꾹질이 멈추지 않는다',shots:[
{d:3.6,set:'hall',cam:'mid:A',mood:'tense',cast:{A:{...A,pose:'cross',face:'calm'}},cap:[[0,3.6,'사장님 앞 발표\n5분 전이다','Presenting to the CEO in five minutes.']]},
{d:3.2,set:'hall',cam:'cu:A',mood:'none',cast:{A:{...A,face:[[0,'calm'],[.8,'shock']]}},a:h(.8,2.2),shake:[[0,0],[.8,.05],[1,0],[2.2,.05],[2.4,0]],pop:[[.8,1.8,'딸꾹',300,760,190,-.15,'#ffe14d'],[2.2,3.2,'딸꾹!',790,760,200,.12,'#ffe14d']]},
{d:3.6,set:'hall',cam:'cu:A',mood:'panic',cast:{A:{...A,pose:'cheeks',face:'strain'}},a:h(3),cap:[[.2,3.6,'숨을 참자','Hold my breath.']]},
{d:3.4,set:'hall',cam:'mid:C',mood:'none',cast:{C:{...A,pose:'think',face:'flat'}},say:[[.3,3.4,'C','놀라면 멈춘대요','They say a good scare stops it.']]},
{d:4.2,set:'hall',cam:'two:A,C',mood:'none',cast:{A:{at:[-.7,-.2],face:'worry',look:'C'},C:{at:[.8,-.2],pose:[[0,'stand'],[1,'point']],face:'talk',look:'A'}},a:[[2.6,'sting']],say:[[.8,4.2,'C','대리님, 연봉 깎였대요','Sir, your salary got cut.']]},
{d:3.4,set:'hall',cam:'cu:A',mood:'none',cast:{A:{...A,face:[[0,'dead'],[2,'shock']]}},a:h(2),shake:[[0,0],[2,.05],[2.2,0]],pop:[[2,3.4,'딸꾹!',540,1480,210,-.06,'#ffe14d']]},
{d:4.4,set:'meeting',cam:'wide',mood:'none',cast:{A:{...M,pose:'point',face:'talk'},B:{...B,pose:'table',face:'calm',look:'A'}},a:h(1.95,3.9),say:[[.2,1.9,'A','올해 매출은…','This year’s revenue is…']],pop:[[1.95,3,'딸꾹',780,1420,180,.1,'#ffe14d'],[3.9,4.4,'딸꾹',780,1420,180,-.1,'#ffe14d']]},
{d:4.2,set:'meeting',cam:'cu:A',mood:'panic',cast:{A:{...M,pose:'cheeks',face:'talk'}},a:h(1.5,3.3),pop:[[1.5,2.2,'딸꾹',300,760,170,-.1,'#ffe14d'],[3.3,4.2,'딸꾹',790,760,170,.1,'#ffe14d']],say:[[.1,1.45,'A','백억! 아니…','Ten billion! No, wait…'],[2.2,4.2,'A','오백억!','FIFTY billion!']]},
{d:3.4,set:'meeting',cam:'cu:B',mood:'none',cast:{A:M,B:{...B,pose:'cheeks',face:[[0,'shock'],[1.2,'love']]}},a:[[1.2,'sparkle']],say:[[.4,3.4,'B','오백억이라고?!','FIFTY BILLION?!']]},
{d:4.2,set:'meeting',cam:'cu:A',mood:'none',cast:{A:{...M,face:'stare'}},fx:[['chat',0,99,{title:'전 직원 단톡방',n:'87명',msgs:[{t:.4,who:'사장님',ko:'오백억! 전원 보너스!',en:'CEO: FIFTY BILLION! Bonus for all!'}]}]]},
{d:3.8,set:'meeting',cam:'cu:A',mood:'tense',cast:{A:{...M,pose:'think',face:'worry'}},a:[[0,'heart',3.8]],cap:[[.3,3.8,'사실은 오백만 원인데','It’s actually five MILLION.']]},
{d:3.6,set:'meeting',cam:'cu:A',mood:'none',cast:{A:{...M,face:[[0,'worry'],[1.4,'bliss']]}},cap:[[1.4,3.6,'딸꾹질이 멈췄다','The hiccups stopped.']]},
{d:3.4,set:'meeting',cam:'cu:B',mood:'none',cast:{A:M,B:{...B,face:[[0,'calm'],[.8,'shock']]}},a:h(.8,2.2),shake:[[0,0],[.8,.05],[1,0],[2.2,.05],[2.4,0]],pop:[[.8,1.8,'딸꾹',300,760,190,-.15,'#ffb347'],[2.2,3.4,'딸꾹!',790,760,200,.12,'#ffb347']]},
{d:5.2,set:'meeting',cam:'wide',mood:'sad',cast:{A:{...M,pose:'panic',face:'cry'},B:{...B,pose:'cheeks',face:'cry'}},a:[[.2,'trombone'],...h(3.6)],cap:[[.4,5.2,'부장님께 옮았다\n다음 화에 계속','The boss caught it. To be continued…']]}]};
