const A={at:[.52,-.1],sit:1},B={at:[-.62,-.1],sit:1},tr=d=>[[0,'train',d]];
export default{id:'ep010',title:'지하철에서 옆사람 어깨에 기대 잤다',shots:[
{d:3.6,set:'subway',cam:'mid:A',mood:'none',cast:{A:{...A,pose:'nod',face:'sleep'}},a:tr(3.6),cap:[[0,3.6,'퇴근길 지하철\n눈꺼풀이 천근만근','Subway home. My eyelids weigh a ton.']]},
{d:3.6,set:'subway',cam:'cu:A',mood:'sad',cast:{A:{...A,pose:[[0,'nod'],[1.6,'sleep']],face:'sleep'}},a:[[0,'train',3.6],[1.6,'snore',2]],cap:[[1.7,3.6,'툭…','Thump…',{size:160}]]},
{d:3.8,set:'subway',cam:'cu:A',mood:'jazz',cast:{A:{...A,pose:'sleep',face:'sleep'}},a:[[0,'snore',3.6]],cap:[[.2,3.8,'따뜻하다…\n푹신하다…','So warm… so soft…']]},
{d:4.2,set:'subway',cam:'two:A,B',mood:'tense',cast:{A:{...A,pose:'sleep',face:'sleep'},B:{...B,pose:'stand',face:'stare'}},a:tr(4.2),cap:[[.6,4.2,'부장님 어깨였다','It was my BOSS’s shoulder.',{col:'#ff6b57'}]]},
{d:3.8,set:'subway',cam:'cu:B',mood:'none',props:['drool'],cast:{A:{...A,pose:'sleep',face:'sleep'},B:{...B,face:[[0,'stare'],[1.4,'shock']]}},a:[[0,'snore',3]],cap:[[1.5,3.8,'침까지 흘렸다','I even drooled on him.']]},
{d:3.8,set:'subway',cam:'two:A,B',mood:'none',cast:{A:{...A,pose:'sleep',face:'talk',f:{oL:.03,oR:.03}},B:{...B,face:'sus',look:'A'}},say:[[.4,3.8,'A','부장님… 대머리…','(sleep-talking) Boss… baldy…']]},
{d:3,set:'subway',cam:'cu:B',mood:'tense',cast:{A:{...A,pose:'sleep',face:'sleep'},B:{...B,face:'angry'}},shake:.02,cap:[[.2,3,'(부들부들)','(Trembling with rage.)',{jit:6}]]},
{d:4,set:'subway',cam:'two:A,B',mood:'none',cast:{A:{...A,pose:'sleep',face:'talk',f:{oL:.03,oR:.03}},B:{...B,face:[[0,'angry'],[1.8,'love']],look:'A'}},a:[[1.8,'sparkle']],say:[[.4,4,'A','…그래도 존경합니다…','…but I still respect him…']]},
{d:4,set:'subway',cam:'two:A,B',mood:'sad',cast:{A:{...A,pose:'sleep',face:'sleep'},B:{...B,face:'bliss'}},a:tr(4),cap:[[.3,4,'부장님은 내릴 역을\n지나쳤다','He let his own stop go by.']]},
{d:3.6,set:'subway',cam:'cu:A',mood:'none',cast:{A:{...A,pose:[[0,'sleep'],[.9,'stand']],face:[[0,'sleep'],[.9,'calm'],[1.7,'shock']],look:[[0,0],[1.4,-.6]]}},cap:[[1.9,3.6,'부, 부장님?!','B-b-boss?!',{size:150,jit:5}]]},
{d:3.6,set:'subway',cam:'two:A,B',mood:'jazz',cast:{A:{...A,pose:'bow',face:'cry'},B:{at:[-.62,-.1],sit:1,pose:'nod',face:'sleep'}},a:[[0,'snore',3.4]],cap:[[.4,3.6,'이번엔 부장님이 잔다','Now HE is asleep.']]},
{d:3.8,set:'subway',cam:'cu:A',mood:'tense',cast:{A:{...A,pose:'think',face:'worry'}},a:[[0,'ding']],cap:[[.4,3.8,'“종점입니다”','“Final stop. All passengers off.”',{size:140,v:['M','이번 역은 종점입니다'],vd:.75}]]},
{d:3.6,set:'subway',cam:'two:A,B',mood:'none',cast:{A:{...A,pose:'cheeks',face:'scream'},B:{...B,pose:'cheeks',face:'scream'}},shake:.04,fx:[['lines']],cap:[[.2,3.6,'막차였다','That was the last train.',{size:160,col:'#ff6b57'}]]},
{d:5.4,set:'subway',cam:'two:A,B',mood:'sad',dark:.7,cast:{A:{...A,pose:'sleep',face:'sleep'},B:{...B,pose:'stand',face:'sleep'}},a:[[0,'snore',5]],cap:[[.5,5.4,'둘이 역에서 밤을 새웠다\n다음 화에 계속','We spent the night at the station. To be continued…']]}]};
