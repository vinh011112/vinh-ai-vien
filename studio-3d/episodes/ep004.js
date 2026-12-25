const A={at:[-1.02,-.5],sit:1},B={at:[-1.05,-.05],sit:1},C={at:[1.05,-.05],sit:1},O={at:[0,-.05],sit:1};
export default{id:'ep004',title:'화상회의 중 마이크가 켜져 있었다',shots:[
{d:3.8,set:'restroom',cam:'mid:A',mood:'jazz',props:['phoneA'],cast:{A:{...A,pose:'phone',face:'smug'}},cap:[[0,3.8,'화상회의를\n화장실에서 듣는다','Joining the video call… from the toilet.']]},
{d:3.2,set:'meeting',cam:'wide',mood:'none',cast:{B:{...B,pose:'table',face:'talkBig'},C:{...C,pose:'type',face:'flat'}},say:[[.3,3.2,'B','이번 분기 실적은…',"This quarter's results…"]]},
{d:3.6,set:'restroom',cam:'cu:A',mood:'jazz',cast:{A:{...A,face:'smug'}},fx:[['mic',.2]],a:[[.2,'ding']],cap:[[1.2,3.6,'카메라 껐고~ 완벽해','Camera off. Perfect.',{y:1580}]]},
{d:5.2,set:'restroom',cam:'mid:A',mood:'none',cast:{A:{...A,pose:'sing',face:'sing'}},a:[[.2,'song',4.8]],cap:[[.2,2.7,'부장님은~','(singing) My boss iiis~',{col:'#ffe14d'}],[2.7,5.2,'대! 머! 리~!','BALD! BALD! BAAALD!',{size:160,col:'#ffe14d',jit:4}]]},
{d:4.4,set:'meeting',cam:[[0,'wide'],[2.2,'cu:B']],mood:'none',cast:{B:{...B,pose:'table',face:[[0,'stare'],[2.2,'stare']]},C:{...C,pose:'type',face:'hold',look:-.2}},cap:[[.5,2.2,'(정적)','(Silence)',{size:140}],[2.4,4.4,'(다 들린다)','(They can hear everything.)',{v:'C'}]]},
{d:4.2,set:'restroom',cam:'mid:A',mood:'none',cast:{A:{...A,pose:[[0,'belly'],[2.6,'stand']],face:[[0,'strain'],[2.6,'bliss']]}},a:[[.4,'fart',2]],shake:[[0,0],[.4,.04],[2.4,0]],pop:[[.4,2.5,'뿌우우웅',540,1480,200,-.06,'#c7e65a']],cap:[[2.7,4.2,'아~ 시원하다','Ahh~ so refreshing.']]},
{d:3.4,set:'meeting',cam:'cu:C',mood:'none',cast:{B:{...B,face:'dead'},C:{...C,pose:'type',face:'hold'}},a:[[0,'type',3]],cap:[[.3,3.4,'웃으면 해고다','If I laugh, I get fired.',{v:'C'}]]},
{d:3.8,set:'restroom',cam:'cu:A',mood:'none',props:['phoneA'],cast:{A:{...A,pose:'phone',face:[[0,'bliss'],[1.9,'shock']]}},fx:[['chat',.2,99,{title:'미나',msgs:[{t:.6,who:'미나',ko:'마이크 켜져 있어요',en:'Your mic is ON.'}]}]]},
{d:2.6,set:'restroom',cam:'mid:A',mood:'panic',cast:{A:{...A,pose:'panic',face:'scream'}},shake:.05,fx:[['lines']],cap:[[.1,2.6,'으아아아악!!!','AAAAAAAAAH!!!',{size:150,col:'#ff6b57',jit:8}]]},
{d:3.8,set:'restroom',cam:'cu:A',mood:'none',props:['phoneA'],cast:{A:{...A,pose:'phone',face:[[0,'worry'],[.7,'talk']]}},say:[[.7,3.8,'A','방금 그건… 고양이입니다','That was… my cat, sir.']]},
{d:3.4,set:'meeting',cam:'cu:B',mood:'none',cast:{B:{...B,pose:'think',face:'talk'},C},say:[[.3,3.4,'B','고양이가 노래를 해?','Your cat… sings?']]},
{d:3.2,set:'restroom',cam:'cu:A',mood:'none',props:['phoneA'],cast:{A:{...A,pose:'phone',face:[[0,'stare'],[1.2,'talk']]}},a:[[1.3,'meow']],say:[[1.2,3.2,'A','…야옹?','…Meow?']]},
{d:3.6,set:'meeting',cam:'wide',mood:'none',cast:{B:{...B,pose:'point',face:'smug'},C:{...C,pose:'type',face:'hold'}},say:[[.3,3.6,'B','내일 고양이도 출근시켜','Bring the cat to work tomorrow.']]},
{d:7,set:'office',cam:[[0,'mid:A'],[3.4,'two:A,B']],mood:'sad',props:['catEars'],cast:{A:{...O,pose:'type',face:[[0,'dead'],[3.4,'cry']],grey:0},B:{at:[1.28,-.75],pose:'cross',face:'grin',look:'A'}},a:[[2.2,'meow'],[4.4,'meow']],cap:[[.3,3.2,'다음 날','The next day.',{size:140}],[4.6,7,'감자 대리\n다음 화에 계속','To be continued…']],say:[[3.4,4.6,'A','야옹…','Meow…']]}]};
