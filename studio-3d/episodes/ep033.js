import{CTA}from'../cta.js';
const S={at:[0,-.35]},O={at:[0,-.05],sit:1},M={A:{at:[1.05,-.05],sit:1},B:{at:[-1.05,-.05],sit:1},C:{at:[0,-.35]}};
export default{id:'ep033',title:'회사 간식을 다 털어 갔다가 걸렸다',shots:[
{d:3,set:'pantry',cam:'cu:A',mood:'panic',cast:{A:{...S,pose:'panic',face:'scream'}},shake:.03,fx:[['lines']],cap:[[0,3,'회사 간식을\n싹 털어 갔다!','I took ALL the office snacks!',{y:240,size:130}]]},
{d:3.6,set:'office',cam:'cu:A',mood:'sad',props:['phoneA'],cast:{A:{...O,pose:'phone',face:'worry'}},cap:[[.2,3.6,'월말이다\n통장에 삼천 원 있다','End of the month. $2 in my account.']]},
{d:3.4,set:'pantry',cam:'mid:A',mood:'sneaky',cast:{A:{...S,pose:'think',face:'sus',look:.6}},say:[[.4,3.4,'A','하나쯤은 괜찮겠지?','Just one can’t hurt… right?']]},
{d:4.2,set:'pantry',cam:'mid:A',mood:'sneaky',cast:{A:{...S,pose:'search',face:[[0,'sus'],[2.6,'bliss']]}},a:[[.3,'rattle',.6],[1.4,'rattle',.6],[2.6,'rattle',1.2]],pop:[[.3,1.3,'쓱',270,900,150,-.1,'#ffb347'],[1.4,2.5,'쓱쓱',810,900,160,.1,'#c7e65a'],[2.6,4.2,'싹!',540,820,220,0,'#ff9fbd']],cap:[[.2,2.5,'하나만, 둘만','Just one. Just two.'],[2.6,4.2,'열두 개만','Just twelve.']]},
{d:3.6,set:'hall',cam:'mid:C',mood:'none',cast:{C:{...S,pose:'cross',face:'sus'}},a:[[0,'rattle',.8]],say:[[.4,3.6,'C','대리님 가방에서 소리 나요','Sir, your bag is… crunching.']]},
{d:3.2,set:'hall',cam:'cu:A',mood:'none',cast:{A:{...S,pose:'cover',face:[[0,'shock'],[.4,'talk']]}},say:[[.4,3.2,'A','제 무릎 소리예요','That’s just my knees.']]},
{d:3.4,set:'meeting',cam:'cu:B',mood:'tense',cast:{B:{...M.B,pose:'cross',face:'talk'}},say:[[.3,3.4,'B','간식 누가 다 가져갔어?','Okay. WHO took all the snacks?']]},
{d:3.4,set:'meeting',cam:'cu:A',mood:'tense',cast:{A:{...M.A,pose:'table',face:'hold'}},a:[[0,'heart',3.4]],cap:[[.2,3.4,'숨도 쉬지 말자','Do NOT breathe.']]},
{d:3.2,set:'meeting',cam:'cu:C',mood:'none',cast:{C:{...M.C,pose:'think',face:'flat'}},say:[[.3,3.2,'C','카메라 돌려 볼까요?','Shall we check the cameras?']]},
{d:3.2,set:'meeting',cam:'mid:A',mood:'panic',cast:{A:{at:[1.05,-.3],pose:'panic',face:'talkBig'}},shake:.03,say:[[.2,3.2,'A','접니다! 제가 그랬습니다!','It was ME! I did it!']]},
{d:3.2,set:'meeting',cam:'cu:B',mood:'none',cast:{B:{...M.B,face:[[0,'shock'],[.7,'talk']]}},say:[[.7,3.2,'B','그걸 다 먹었어?','You ate ALL of it?']]},
{d:3.4,set:'meeting',cam:'cu:A',mood:'sad',cast:{A:{...M.A,pose:'slump',face:'worry'}},say:[[.6,3.4,'A','그게… 제 저녁이었어요','It was… my dinner.']]},
{d:4.2,set:'home',cam:'mid:A',mood:'sad',cast:{A:{...O,pose:'eat',face:'dead'}},cap:[[.3,4.2,'우리 집 냉장고에는\n물하고 고추장뿐이다','My fridge: water and chili paste. That’s it.']]},
{d:3.6,set:'meeting',cam:'two:A,B',mood:'sad',cast:{A:{at:[.6,-.05],sit:1,pose:'slump',face:'cry'},B:{at:[-.6,-.05],sit:1,face:'worry',look:'A'}},cap:[[.4,3.6,'아무도 말을 못 했다','Nobody knew what to say.']]},
{d:3.8,set:'office',cam:'cu:A',mood:'jazz',cast:{A:{...O,face:[[0,'calm'],[1,'shock']]}},a:[[.9,'thud']],cap:[[.3,3.8,'다음 날, 책상 위에\n봉지가 하나 있었다','Next day. A bag was on my desk.']]},
{d:3.4,set:'office',cam:'cu:A',mood:'jazz',cast:{A:{...O,pose:'cheeks',face:'love'}},a:[[0,'sparkle']],cap:[[.2,3.4,'김치, 쌀밥, 참치','Kimchi. Rice. Tuna.']]},
{d:3.4,set:'office',cam:'cu:B',mood:'sad',cast:{B:{...S,pose:'cross',face:'talk',look:.6}},say:[[.4,3.4,'B','과자 말고 밥을 먹어','Eat real food. Not snacks.']]},
{d:3.2,set:'office',cam:'cu:A',mood:'sad',cast:{A:{...O,pose:'cheeks',face:'cry'}},say:[[.4,3.2,'A','부장님… 엄마 같아요','Sir… you’re like my mom.']]},
{d:3.4,set:'office',cam:'cu:C',mood:'none',cast:{C:{...S,pose:'cross',face:'flat'}},say:[[.3,3.4,'C','제 푸딩은 왜 가져갔어요?','And why did you take MY pudding?']]},
{d:4.2,set:'office',cam:'cu:A',mood:'none',cast:{A:{...O,face:[[0,'cry'],[.5,'dead'],[2.2,'smug']]}},a:[[.5,'sting']],cap:[[.7,4.2,'그건 맛있어 보여서\n다음 화에 계속','That one just looked good. To be continued…']]},
...CTA[0]]};
