import{CTA}from'../cta.js';
const O={at:[0,-.05],sit:1},S={at:[0,-.35]},B2={at:[0,-.05],sit:1};
export default{id:'ep036',title:'일이 끝났는데 아무도 퇴근을 안 한다',shots:[
{d:3,set:'office',cam:'cu:A',mood:'panic',cast:{A:{...O,pose:'panic',face:'scream'}},shake:.03,fx:[['lines']],cap:[[0,3,'일이 끝났는데\n집에 못 간다!','Work is DONE. But I can’t go home!',{y:240,size:130}]]},
{d:3.6,set:'office',cam:'cu:A',mood:'jazz',cast:{A:{...O,face:'grin'}},a:[[.2,'ding']],cap:[[.2,3.6,'저녁 여섯 시 일 분\n오늘 할 일 끝','6:01 p.m. Everything is done.']]},
{d:3.4,set:'office',cam:'cu:A',mood:'tense',cast:{A:{...O,face:[[0,'grin'],[1,'sus']],look:[[0,0],[1,.8]]}},cap:[[.4,3.4,'왜 아무도\n안 일어나지?','Why is nobody getting up?']]},
{d:3.4,set:'office',cam:'cu:C',mood:'none',cast:{C:{...O,pose:'type',face:'flat'}},a:[[0,'type',3]],cap:[[.3,3.4,'미나 씨는 메모장에\nㅋ만 치고 있다','Mina is just typing “lol lol lol”.']]},
{d:3.6,set:'office',cam:'cu:B',mood:'none',cast:{B:{...B2,pose:'type',face:'stare'}},cap:[[.3,3.6,'부장님은 꺼진\n모니터를 보고 있다','The boss is staring at a black screen.']]},
{d:3.6,set:'office',cam:'cu:A',mood:'sneaky',cast:{A:{...O,pose:'stretch',face:'sus'}},say:[[.4,3.6,'A','아이고, 벌써 여섯 시네?','Oh my, six o’clock already?']]},
{d:3,set:'office',cam:'cu:B',mood:'none',cast:{B:{...B2,face:'flat'}},pop:[[.6,3,'조용…',540,1450,170,0,'#c9d3dc']]},
{d:4,set:'office',cam:'mid:A',mood:'sneaky',cast:{A:{...S,pose:'reach',face:'hold'}},a:[[.3,'steps',.5],[1.6,'rattle',.4]],cap:[[.3,4,'가방을 들었다가\n그냥 다시 놓았다','I picked up my bag. Then put it back.']]},
{d:3.4,set:'office',cam:'cu:A',mood:'jazz',cast:{A:{...O,pose:'belly',face:'worry'}},a:[[.4,'rumble',1.4]],cap:[[.3,3.4,'저녁 여덟 시\n배가 먼저 퇴근했다','8 p.m. My stomach clocked out first.']]},
{d:3.4,set:'office',cam:'cu:C',mood:'none',cast:{C:{...O,pose:'slump',face:'sleep'}},a:[[.3,'snore',2]],cap:[[.3,3.4,'저녁 아홉 시\n미나 씨가 꺼졌다','9 p.m. Mina has shut down.']]},
{d:3.4,set:'office',cam:'mid:A',mood:'panic',cast:{A:{...S,pose:'panic',face:'talkBig'}},say:[[.3,3.4,'A','부장님! 왜 퇴근 안 하세요?','Sir! WHY aren’t you going home?']]},
{d:3.4,set:'office',cam:'cu:B',mood:'none',cast:{B:{...B2,face:[[0,'shock'],[.6,'talk']]}},say:[[.6,3.4,'B','너희가 일하는데 어떻게 가?','How can I leave when you’re all working?']]},
{d:3,set:'office',cam:'cu:A',mood:'none',cast:{A:{...S,face:'stare'}},say:[[.8,3,'A','저희는 부장님 기다렸는데요','We were waiting for YOU.']]},
{d:4.2,set:'office',cam:'cu:B',mood:'sad',cast:{B:{...B2,pose:'slump',face:'worry'}},say:[[.5,4.2,'B','나 먼저 가면 다들 싫어할까 봐','I thought you’d all hate me if I left first.']]},
{d:4,set:'office',cam:'cu:B',mood:'sad',cast:{B:{...B2,pose:'slump',face:'cry'}},say:[[.4,4,'B','우리 딸은 벌써 자겠다','My daughter must be asleep by now.']]},
{d:4,set:'office',cam:'cu:A',mood:'sad',cast:{A:{...S,face:'cry'}},cap:[[.3,4,'우리는 삼 년 동안\n서로를 기다렸다','For three years, we’d waited for each other.']]},
{d:3.4,set:'office',cam:'mid:B',mood:'party',cast:{B:{...S,pose:'point',face:'talkBig'}},say:[[.3,3.4,'B','내일부터 여섯 시에 다 나가!','From tomorrow, EVERYONE out at six!']]},
{d:4,set:'hall',cam:'wide',mood:'party',cast:{A:{at:[1.0,-.35],pose:'stretch',face:'bliss'},B:{at:[-1.0,-.35],pose:'wave',face:'grin'},C:{at:[0,-.55],pose:'stretch',face:'bliss'}},a:[[0,'tada']],cap:[[.3,4,'다음 날 여섯 시\n모두 함께 퇴근했다','Next day, six sharp. We all left together.']]},
{d:3.4,set:'hall',cam:'cu:B',mood:'none',cast:{B:{...S,pose:'think',face:'talk'}},say:[[.4,3.4,'B','일찍 끝났으니 회식 갈까?','We’re out early… team dinner?']]},
{d:4.2,set:'hall',cam:'cu:A',mood:'none',cast:{A:{...S,face:[[0,'bliss'],[.5,'dead']]}},a:[[.5,'trombone']],cap:[[.7,4.2,'새벽 두 시에 집에 갔다\n다음 화에 계속','I got home at 2 a.m. To be continued…']]},
...CTA[0]]};
