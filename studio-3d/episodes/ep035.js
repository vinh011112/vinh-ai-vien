import{CTA}from'../cta.js';
const O={at:[0,-.05],sit:1},S={at:[0,-.35]};
export default{id:'ep035',title:'아프다고 병가 내고 노래방 갔는데 부장님을 만났다',shots:[
{d:3,set:'karaoke',cam:'cu:A',mood:'panic',cast:{A:{...S,pose:'panic',face:'scream'}},shake:.04,fx:[['lines']],cap:[[0,3,'병가 내고 왔는데\n부장님이 있다!','I called in sick… and my BOSS is here!',{y:240,size:130}]]},
{d:3.6,set:'home',cam:'mid:A',mood:'sad',props:['phoneA'],cast:{A:{...O,pose:'phone',face:'flat'}},cap:[[.2,3.6,'세 시간 전\n출근이 너무 싫었다','Three hours ago. I just couldn’t face work.']]},
{d:4,set:'home',cam:'cu:A',mood:'sneaky',props:['phoneA'],cast:{A:{...O,pose:'phone',face:'hold'}},say:[[.4,4,'A','콜록, 부장님, 몸이 너무 아파요','*cough* Sir… I’m so sick today.']]},
{d:3.8,set:'office',cam:'cu:B',mood:'none',props:['phoneB'],cast:{B:{...O,pose:'phone',face:'talk'}},say:[[.4,3.8,'B','콜록, 그래? 푹 쉬어','*cough* Really? Get some rest.']]},
{d:3.2,set:'home',cam:'mid:A',mood:'party',cast:{A:{...S,pose:'stretch',face:'bliss'}},a:[[0,'sparkle']],say:[[.4,3.2,'A','자유다! 노래방 가자!','FREEDOM! Karaoke time!']]},
{d:4,set:'karaoke',cam:'mid:A',mood:'party',cast:{A:{...S,pose:'sing',face:'sing'}},cap:[[.2,4,'평일 낮 노래방\n나 혼자 전세 냈다','Karaoke on a weekday. All mine.']]},
{d:3.6,set:'karaoke',cam:'cu:A',mood:'none',cast:{A:{...S,face:[[0,'bliss'],[1.2,'sus']],look:.7}},cap:[[.4,3.6,'그런데 옆방 목소리가\n너무 익숙하다','But that voice next door… I know it.']]},
{d:3.6,set:'karaoke',cam:'mid:B',mood:'party',cast:{B:{...S,pose:'sing',face:'sing'}},cap:[[.2,3.6,'옆방\n넥타이를 푼 남자','Next room: a man who has let go.']]},
{d:3.8,set:'hall',cam:'two:A,B',mood:'tense',cast:{A:{at:[.7,-.35],face:[[0,'calm'],[.8,'shock']],look:'B'},B:{at:[-.7,-.35],face:[[0,'calm'],[.8,'shock']],look:'A'}},a:[[.8,'sting']],cap:[[1,3.8,'화장실 앞에서\n딱 마주쳤다','We met right outside the restroom.']]},
{d:3,set:'hall',cam:'cu:A',mood:'none',cast:{A:{...S,pose:'cover',face:'hold'}},say:[[.4,3,'A','콜록! 여기가 병원이죠?','*cough* This is the hospital, right?']]},
{d:3.2,set:'hall',cam:'cu:B',mood:'none',cast:{B:{...S,pose:'cover',face:'talk'}},say:[[.4,3.2,'B','콜록! 나도 진료 받으러 왔어','*cough* I’m here to see the doctor too.']]},
{d:3.4,set:'hall',cam:'two:A,B',mood:'none',cast:{A:{at:[.7,-.35],face:'stare',look:'B'},B:{at:[-.7,-.35],face:'stare',look:'A'}},cap:[[.6,3.4,'둘 다 기침을\n까먹었다','We both forgot to keep coughing.']]},
{d:3.8,set:'karaoke',cam:'cu:B',mood:'sad',cast:{B:{...O,pose:'slump',face:'worry'}},say:[[.5,3.8,'B','나도 회사 가기 싫었어','I didn’t want to go to work either.']]},
{d:4.2,set:'karaoke',cam:'cu:B',mood:'sad',cast:{B:{...O,pose:'slump',face:'cry'}},say:[[.4,4.2,'B','이십 년 동안 매일 아침 그랬어','Every single morning. For twenty years.']]},
{d:3.8,set:'karaoke',cam:'cu:A',mood:'sad',cast:{A:{...O,face:'cry'}},cap:[[.3,3.8,'부장님도\n그냥 참고 있던 거였다','He’d just been holding on. Like me.']]},
{d:4,set:'karaoke',cam:'two:A,B',mood:'party',cast:{A:{at:[.65,-.3],pose:'sing',face:'sing'},B:{at:[-.65,-.3],pose:'sing',face:'sing'}},cap:[[.2,4,'그날 우리는\n목이 쉬도록 불렀다','We sang until our voices broke.']]},
{d:3.4,set:'office',cam:'mid:C',mood:'none',cast:{C:{...S,pose:'cross',face:'sus'}},say:[[.4,3.4,'C','두 분 다 목소리가 왜 그래요?','Why do you BOTH sound like that?']]},
{d:3.2,set:'office',cam:'cu:B',mood:'none',cast:{B:{...S,face:'talk',pose:'cover'}},say:[[.4,3.2,'B','독감이야. 아주 심했어','The flu. A really bad one.']]},
{d:3.4,set:'office',cam:'cu:C',mood:'none',props:['phoneC'],cast:{C:{...S,pose:'phone',face:'flat'}},say:[[.3,3.4,'C','노래방 사장님이 우리 이모예요','The karaoke owner is my aunt.']]},
{d:4.2,set:'office',cam:'cu:A',mood:'panic',cast:{A:{...S,pose:'cheeks',face:'dead'}},a:[[.2,'sting']],cap:[[.4,4.2,'영상도 있다고 했다\n다음 화에 계속','She said there’s a video. To be continued…']]},
...CTA[1]]};
