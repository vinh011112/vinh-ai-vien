const A={at:[0,-.05],sit:1},B={at:[1.28,-.75]};
export default{id:'ep009',title:'부장님을 엄마라고 불렀다',shots:[
{d:3.6,set:'office',cam:'mid:A',mood:'jazz',cast:{A:{...A,pose:'type',face:'dead',grey:0}},a:[[0,'type',3.5]],cap:[[0,3.6,'야근 3일째\n정신이 나갔다','Day 3 of overtime. Brain: gone.']]},
{d:3.4,set:'office',cam:'two:A,B',mood:'none',cast:{A:{...A,pose:'type',face:'dead',grey:0},B:{...B,face:'talk',look:'A'}},say:[[.3,3.4,'B','보고서 다 됐나?','Is the report done?']]},
{d:3.4,set:'office',cam:'cu:A',mood:'none',cast:{A:{...A,face:'talk'}},say:[[.4,3.4,'A','네, 엄마','Yes, Mom.',{size:110}]]},
{d:3.4,set:'office',cam:'two:A,B',mood:'none',cast:{A:{...A,face:[[0,'calm'],[1.4,'shock']]},B:{...B,face:'stare'}},a:[[.2,'scratch']],cap:[[.5,3.4,'……','',{size:200}]]},
{d:3.4,set:'office',cam:'cu:B',mood:'none',cast:{A,B:{...B,face:[[0,'stare'],[.8,'talk']],look:-.3}},say:[[.8,3.4,'B','…엄마?','…Mom?',{size:110}]]},
{d:4,set:'office',cam:'cu:A',mood:'panic',cast:{A:{...A,pose:'panic',face:'scream'}},shake:.03,say:[[.2,4,'A','엄… 엄청! 다 됐습니다!','M… MOSTLY! Mostly done, sir!']]},
{d:4,set:'office',cam:'cu:B',mood:'sad',cast:{A,B:{...B,pose:'cheeks',face:[[0,'stare'],[1.4,'love']]}},a:[[1.4,'sparkle']],cap:[[1.5,4,'(심쿵)','(His heart melts.)',{col:'#ff9ec4',size:150}]]},
{d:3.4,set:'office',cam:'cu:A',mood:'tense',cast:{A:{...A,pose:'think',face:'worry'}},cap:[[.2,3.4,'왜 웃으시지…?','Why is he smiling…?']]},
{d:4.6,set:'office',cam:'two:A,B',mood:'party',props:['apronB','lunch'],cast:{A:{...A,face:'shock'},B:{...B,pose:'cheeks',face:'love',look:'A'}},a:[[0,'tada']],cap:[[.1,1.6,'다음 날','The next day.',{size:140}]],say:[[1.7,4.6,'B','우리 감자, 밥은 먹었니?','My little Potato, have you eaten?']]},
{d:4,set:'office',cam:'two:A,B',mood:'party',props:['apronB','lunch','chopA'],cast:{A:{...A,pose:'eat',face:'cry'},B:{...B,pose:'give',face:'love',look:'A'}},say:[[.3,4,'B','꼭꼭 씹어 먹어야지~','Chew it properly, sweetie~']]},
{d:3.6,set:'office',cam:'cu:A',mood:'none',cast:{A:{...A,pose:'cheeks',face:'stare'}},fx:[['chat',0,99,{title:'부장님 엄마',msgs:[{t:.4,who:'부장님',ko:'양말 신었니?',en:'Are you wearing socks?'},{t:1.6,who:'부장님',ko:'일찍 자렴 ♥',en:'Go to bed early ♥'}]}]]},
{d:3.4,set:'office',cam:'cu:A',mood:'none',props:['phoneA'],cast:{A:{...A,pose:'phone',face:[[0,'calm'],[1.4,'talk']]}},a:[[0,'ring']],cap:[[.1,1.3,'진짜 엄마 전화','A call from REAL mom.']],say:[[1.4,3.4,'A','네, 부장님','Yes, boss.',{size:110}]]},
{d:3.4,set:'office',cam:'cu:A',mood:'none',props:['phoneA'],cast:{A:{...A,pose:'phone',face:[[0,'calm'],[.9,'shock']]}},cap:[[1,3.4,'……아.','…Oh no.',{size:190,col:'#ff6b57'}]]},
{d:5.2,set:'office',cam:'two:A,B',mood:'sad',props:['apronB'],cast:{A:{...A,pose:'cheeks',face:'cry'},B:{...B,pose:'cheeks',face:'cry',look:'A'}},a:[[.3,'trombone']],cap:[[.6,5.2,'두 엄마를 잃었다\n다음 화에 계속','Lost both moms. To be continued…']]}]};
