const O={at:[0,.2]},A={at:[-.7,.2]},C={at:[.8,.2]},B={at:[.8,.2]};
export default{id:'ep021',title:'회사 냉장고 푸딩을 훔쳐 먹었다',shots:[
{d:3.8,set:'pantry',cam:'mid:A',mood:'sneaky',cast:{A:{...O,pose:'search',face:'sus'}},cap:[[0,3.8,'야근 중 배고프다\n냉장고를 연다','Overtime. Starving. I open the fridge.']]},
{d:3.6,set:'pantry',cam:'cu:A',mood:'party',props:['puddingA'],cast:{A:{...O,pose:'stand',face:'love'}},a:[[0,'sparkle']],cap:[[.2,3.6,'푸딩이다! 이름이 없다!','PUDDING! No name on it!',{y:1680}]]},
{d:3.6,set:'pantry',cam:'cu:A',mood:'jazz',props:['creamA'],cast:{A:{...O,pose:'belly',face:'bliss'}},cap:[[.2,3.6,'세 입 만에 끝냈다','Gone in three bites.']]},
{d:4.4,set:'office',cam:'cu:A',mood:'none',cast:{A:{at:[0,-.05],sit:1,face:[[0,'smug'],[1.8,'shock']]}},fx:[['chat',0,99,{title:'전 직원 단톡방',n:'87명',msgs:[{t:.5,who:'부장님',ko:'누가 내 푸딩 먹었나?',en:'Boss: WHO ate my pudding?'},{t:2.6,who:'부장님',ko:'돌아가신 할머니 레시피일세',en:'It was my late grandma’s recipe.'}]}]]},
{d:3.4,set:'pantry',cam:'cu:C',mood:'tense',cast:{C:{...O,pose:'think',face:'sus'}},say:[[.3,3.4,'C','지금부터 범인을 찾겠습니다','I will now find the culprit.']]},
{d:4,set:'pantry',cam:'two:A,C',mood:'tense',props:['creamA'],cast:{A:{...A,pose:'cross',face:'worry',look:'C'},C:{...C,pose:'point',face:'talk',look:'A'}},a:[[0,'heart',4]],say:[[.3,4,'C','대리님, 입에 뭐 묻었어요','Sir, there’s something on your mouth.']]},
{d:3.6,set:'pantry',cam:'cu:A',mood:'none',props:['creamA'],cast:{A:{...O,pose:'cheeks',face:'talk'}},say:[[.3,3.6,'A','이건… 선크림입니다','This is… sunscreen.']]},
{d:3.4,set:'pantry',cam:'cu:C',mood:'none',cast:{C:{...O,pose:'cross',face:'flat'}},say:[[.3,3.4,'C','지금 밤 열한 시예요','It’s 11 p.m.']]},
{d:3.6,set:'pantry',cam:'mid:A',mood:'sad',cast:{A:{...O,pose:'bow',face:'cry'}},say:[[.3,3.6,'A','제가 먹었습니다! 죄송합니다!','It was me! I’m sorry!']]},
{d:3.8,set:'pantry',cam:'cu:B',mood:'none',cast:{B:{...O,pose:'cross',face:[[0,'stare'],[1.4,'talk']]}},say:[[1.2,3.8,'B','…그거 언제 만든 건지 아나?','…Do you know when that was made?']]},
{d:3.4,set:'pantry',cam:'cu:B',mood:'none',cast:{B:{...O,pose:'point',face:'talk'}},a:[[2,'sting']],say:[[.3,3.4,'B','할머니가 직접… 십 년 전에','By grandma herself… ten years ago.']]},
{d:3.4,set:'pantry',cam:'cu:A',mood:'none',cast:{A:{...O,pose:[[0,'stand'],[1.2,'belly']],face:[[0,'stare'],[1.2,'strain']]}},a:[[1.2,'rumble',2]],pop:[[1.2,3.4,'꾸르르르륵',540,1500,180,-.05,'#c7e65a']]},
{d:3.4,set:'restroom',cam:'mid:A',mood:'panic',cast:{A:{at:[-1.02,-.5],sit:1,pose:'belly',face:'cry'}},a:[[.2,'fart',2.4]],cap:[[.3,3.4,'할머니, 살려주세요!','Grandma, HELP!']]},
{d:5.4,set:'pantry',cam:'two:B,C',mood:'party',props:['puddingB'],cast:{B:{at:[-.7,.2],face:'grin'},C:{...C,pose:'cross',face:'flat',look:'B'}},a:[[0,'tada']],cap:[[.4,5.4,'사실 어제 산 푸딩\n다음 화에 계속','He bought it yesterday. To be continued…',{y:1600,v:['B','사실 어제 산 거라네. 다음 화에 계속!']}]]}]};
