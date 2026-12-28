import{CTA}from'../cta.js';
const O={at:[0,-.05],sit:1},S={at:[0,-.35]},P=['phoneA'],K=(title,msgs,n)=>[['chat',0,99,{title,msgs,still:1,n}]],m=(t,who,ko,en)=>({t,who,ko,en});
export default{id:'ep037',title:'엄마 카톡에도 “넵, 확인했습니다”라고 보냈다',shots:[
{d:3.2,set:'office',cam:'cu:A',mood:'panic',cast:{A:{...O,pose:'panic',face:'scream'}},shake:.03,fx:[['lines']],cap:[[0,3.2,'엄마한테\n“넵”이라고 보냈다!','I texted my MOM “Yes, noted, sir”!',{y:240,size:130,v:['A','엄마한테 넵이라고 보냈다!']}]]},
{d:3.6,set:'office',cam:'cu:A',mood:'jazz',props:P,cast:{A:{...O,pose:'phone',face:'flat'}},cap:[[.2,3.6,'나는 병이 있다\n무조건 “넵” 하는 병','I have a disease. I say “Yes sir” to everything.',{v:['A','나는 병이 있다. 무조건 넵 하는 병']}]]},
{d:4.4,set:'office',cam:'cu:A',mood:'jazz',props:P,cast:{A:{...O,pose:'phone',face:'smug'}},a:[[.3,'ding'],[1.4,'ding']],fx:K('부장님',[m(.2,'부장님','이거 오늘까지 돼?','Can you finish this today?'),m(1.3,'me','넵!','Yes sir!'),m(2.4,'부장님','하나 더 있는데','There’s one more'),m(3.2,'me','넵넵!','Yes yes sir!')]),cap:[[.2,2.2,'하나면 알겠습니다','One “yes” means OK.',{y:1560}],[2.4,4.4,'두 개면 살려 주세요','Two means “help me”.',{y:1560}]]},
{d:3.4,set:'office',cam:'cu:C',mood:'none',cast:{C:{...S,pose:'cross',face:'sus'}},say:[[.4,3.4,'C','대리님, 로봇이세요?','Sir, are you a robot?']]},
{d:2.8,set:'office',cam:'cu:A',mood:'none',cast:{A:{...S,face:'stare'}},say:[[.5,2.8,'A','넵, 아닙니다','Yes sir. I am not.']]},
{d:3.6,set:'cafe',cam:'mid:A',mood:'jazz',cast:{A:{...S,pose:'bow',face:'calm'}},cap:[[.2,3.6,'카페에서도\n허리가 먼저 나간다','Even at a café, my back bows by itself.']]},
{d:3.8,set:'home',cam:'cu:A',mood:'sad',props:P,cast:{A:{...O,pose:'phone',face:'dead'}},a:[[.6,'ding']],cap:[[.3,3.8,'밤 열한 시\n카톡이 왔다','11 p.m. My phone buzzed.']]},
{d:4.6,set:'home',cam:'cu:A',mood:'none',props:P,cast:{A:{...O,pose:'phone',face:'flat'}},a:[[.3,'ding'],[2,'ding']],fx:K('엄마',[m(.2,'엄마','아들, 밥은 먹었어?','Son, did you eat?'),m(1.9,'me','넵, 확인했습니다','Yes, noted.')]),cap:[[.3,1.9,'아들, 밥은 먹었어?','Mom: “Son, did you eat?”',{y:1560,col:'#ff9fbd',v:['E','아들, 밥은 먹었어?']}],[2.1,4.6,'넵, 확인했습니다','“Yes, noted.”',{y:1560}]]},
{d:3,set:'home',cam:'cu:A',mood:'panic',props:P,cast:{A:{...O,pose:'phone',face:'shock'}},a:[[0,'sting']],cap:[[.4,3,'엄마한테\n결재를 올렸다','I just filed a report to my mom.']]},
{d:4.4,set:'home',cam:'cu:A',mood:'sad',props:P,cast:{A:{...O,pose:'phone',face:'worry'}},a:[[.4,'ding']],fx:K('엄마',[m(0,'엄마','아들, 밥은 먹었어?','Son, did you eat?'),m(0,'me','넵, 확인했습니다','Yes, noted.'),m(.4,'엄마','바쁘구나. 미안해','You’re busy. I’m sorry.')]),cap:[[.6,4.4,'바쁘구나. 미안해','Mom: “You must be busy. Sorry.”',{y:1560,col:'#ff9fbd',v:['E','바쁘구나. 미안해.']}]]},
{d:4,set:'home',cam:'cu:A',mood:'sad',cast:{A:{...O,pose:'slump',face:'cry'}},cap:[[.4,4,'엄마가 왜\n나한테 미안하지?','Why is SHE apologizing to ME?']]},
{d:4.2,set:'home',cam:'mid:A',mood:'sad',cast:{A:{...O,pose:'slump',face:'cry'}},cap:[[.3,4.2,'부장님한테는 일 초\n엄마한테는 사흘 걸렸다','My boss gets a reply in 1 second. Mom waits 3 days.']]},
{d:3.4,set:'home',cam:'cu:A',mood:'sad',props:P,cast:{A:{...O,pose:'phone',face:'talk'}},a:[[0,'ring',.5]],say:[[.8,3.4,'A','엄마, 나 밥 먹었어','Mom. I ate. I’m okay.']]},
{d:4,set:'home',cam:'cu:A',mood:'sad',props:P,cast:{A:{...O,pose:'phone',face:[[0,'calm'],[2,'love']]}},cap:[[.3,4,'“목소리 들으니까 좋다”','Mom: “It’s so good to hear your voice.”',{col:'#ff9fbd',v:['E','목소리 들으니까 좋다.']}]]},
{d:4.2,set:'home',cam:'cu:A',mood:'party',props:P,cast:{A:{...O,pose:'phone',face:'grin'}},cap:[[.3,4.2,'“주말에 와서\n김장 좀 도와줘”','Mom: “So come make kimchi this weekend.”',{col:'#ff9fbd',v:['E','그럼 주말에 와서 김장 좀 도와줘.']}]]},
{d:2.8,set:'home',cam:'cu:A',mood:'none',props:P,cast:{A:{...O,pose:'phone',face:'stare'}},say:[[.7,2.8,'A','넵!','Yes sir!']]},
{d:3.6,set:'home',cam:'mid:A',mood:'panic',cast:{A:{...S,pose:'slump',face:'dead'}},cap:[[.2,3.6,'배추가\n이백 포기였다','There were TWO HUNDRED cabbages.']]},
{d:3.4,set:'office',cam:'cu:B',mood:'none',cast:{B:{...S,pose:'think',face:'talk'}},say:[[.3,3.4,'B','감자야, 주말에 뭐 했어?','Hey Potato, how was your weekend?']]},
{d:4.2,set:'office',cam:'cu:A',mood:'sad',cast:{A:{...O,pose:'slump',face:'dead'}},a:[[1.2,'trombone']],cap:[[.4,4.2,'넵… 살려 주세요\n다음 화에 계속','Yes sir… please help me. To be continued…']]},
...CTA[3]]};
