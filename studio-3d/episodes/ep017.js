const A={at:[0,-.2]},B={at:[-1.0,-.4]},C={at:[1.05,-.4]};
export default{id:'ep017',title:'결혼식장에서 벨소리가 울렸다',shots:[
{d:4.2,set:'wedding',cam:'wide',mood:'none',cast:{A:{...A,face:'smug'},B:{...B,face:'cry'},C:{...C,face:'calm'}},a:[[0,'march']],cap:[[0,4.2,'부장님 딸 결혼식\n아주 엄숙하다','The boss’s daughter’s wedding. Very solemn.']]},
{d:3.4,set:'wedding',cam:'cu:C',mood:'none',cast:{C:{...C,face:'talk',look:-.4},A},say:[[.3,3.4,'C','대리님, 무음 하셨죠?','Sir, is your phone on silent?']]},
{d:3.2,set:'wedding',cam:'cu:A',mood:'none',cast:{A:{...A,pose:'cross',face:'talk'}},say:[[.3,3.2,'A','저 프로입니다','I’m a professional.']]},
{d:3.6,set:'wedding',cam:'cu:B',mood:'sad',cast:{B:{...B,at:[0,-.4],pose:'cheeks',face:'cry'}},say:[[.4,3.6,'B','내 딸… 행복해라…','My girl… be happy…']]},
{d:4.2,set:'wedding',cam:[[0,'wide'],[2,'cu:A']],mood:'none',cast:{A:{...A,face:[[0,'calm'],[.6,'shock']]},B:{...B,face:[[0,'cry'],[.8,'stare']],look:'A'},C:{...C,face:[[0,'calm'],[.8,'dead']],look:'A',grey:0}},a:[[.4,'trot',3.8]],pop:[[.4,4.2,'뽕짝♪뽕짝♪'.replace(/♪/g,' '),540,1500,170,-.05,'#ffe14d']]},
{d:3.6,set:'wedding',cam:'mid:A',mood:'none',cast:{A:{...A,pose:'search',face:'scream'}},a:[[0,'trot',3.6]],shake:.03,cap:[[.2,3.6,'어디 있어! 어디!','WHERE IS IT?!',{jit:6}]]},
{d:3.4,set:'wedding',cam:'cu:A',mood:'none',props:['phoneA'],cast:{A:{...A,pose:'tap',face:'scream'}},a:[[0,'trot',3.4]],cap:[[.2,3.4,'볼륨이 커졌다!!!','I turned it UP!!!',{col:'#ff6b57',jit:7}]]},
{d:4,set:'wedding',cam:'cu:B',mood:'none',cast:{B:{...B,at:[0,-.4],pose:[[0,'stand'],[1.8,'wave']],face:[[0,'stare'],[1.8,'grin']]}},a:[[0,'trot',4]],cap:[[1.9,4,'어깨가 들썩','(His shoulders begin to move.)']]},
{d:4.4,set:'wedding',cam:'wide',mood:'none',cast:{A:{...A,pose:'cheeks',face:'shock'},B:{...B,pose:'stretch',face:'grin'},C:{...C,pose:'cross',face:'stare',look:'B'}},a:[[0,'trot',4.4]],say:[[.4,4.4,'B','내 애창곡이야! 다 같이!','My favourite song! EVERYBODY!']]},
{d:4.6,set:'wedding',cam:'wide',mood:'none',cast:{A:{...A,pose:'squat',face:'grin'},B:{...B,pose:'stretch',face:'grin'},C:{...C,pose:'wave',face:'dead',grey:0}},a:[[0,'trot',4.6]],cap:[[.3,4.6,'하객 200명이 춤췄다','200 guests danced.']]},
{d:3.4,set:'wedding',cam:'cu:C',mood:'none',cast:{C:{...C,pose:'think',face:'flat'}},say:[[.3,3.4,'C','근데 누구 전화였어요?','So who was calling?']]},
{d:3.8,set:'wedding',cam:'cu:A',mood:'none',cast:{A:{...A,face:[[0,'calm'],[1.6,'dead']]}},fx:[['chat',0,99,{title:'부재중 전화 1통',msgs:[{t:.6,who:'신랑',ko:'저 신랑인데 늦잠 잤어요',en:'Groom: I overslept. It’s my wedding.'}]}]]},
{d:3.2,set:'wedding',cam:'cu:B',mood:'none',cast:{B:{...B,at:[0,-.4],pose:'cross',face:'angry'}},say:[[.3,3.2,'B','신랑… 어디 있나?','WHERE. Is the groom?']]},
{d:5,set:'wedding',cam:'two:B,A',mood:'sad',cast:{A:{at:[.75,-.2],pose:'panic',face:'cry'},B:{at:[-.7,-.3],pose:'point',face:'talk',look:'A'}},a:[[.2,'trombone']],cap:[[.4,5,'내가 대신 설 뻔했다\n다음 화에 계속','I almost had to stand in. To be continued…']]}]};
