const B={at:[-1.05,-.05],sit:1},C={at:[1.05,-.05],sit:1},A={at:[0,-.05],sit:1};const M={at:[1.05,-.05],sit:1};
export default{id:'ep016',title:'화면 공유 중에 검색 기록이 떴다',shots:[
{d:3.6,set:'meeting',cam:'wide',mood:'jazz',cast:{A:{...M,pose:'point',face:'smug'},B:{...B,pose:'table',face:'calm'}},cap:[[0,3.6,'오늘은 내가 발표한다\n완벽하게 준비했다','My presentation. I am fully prepared.']]},
{d:3.2,set:'meeting',cam:'cu:A',mood:'jazz',cast:{A:{...M,face:'talk'}},say:[[.3,3.2,'A','화면 공유하겠습니다','Let me share my screen.']]},
{d:3.6,set:'meeting',cam:'cu:A',mood:'none',cast:{A:{...M,pose:'type',face:'smug'}},a:[[0,'type',1.4],[1.5,'ding']],fx:[['web',.8,99,{rows:[[.7,'부장님 가발 추천','best wig for my bald boss']]}]]},
{d:3.4,set:'meeting',cam:'cu:B',mood:'none',cast:{A:M,B:{...B,face:[[0,'calm'],[1,'stare']]}},a:[[1,'scratch']],say:[[1.3,3.4,'B','…가발?','…Wig?',{size:110}]]},
{d:4.8,set:'meeting',cam:'cu:A',mood:'panic',cast:{A:{...M,pose:'type',face:'shock'}},a:[[0,'type',4.6]],fx:[['web',0,99,{rows:[[0,'부장님 가발 추천','best wig for my bald boss'],[.8,'회사에서 몰래 자는 법','how to nap secretly at work','C'],[2.7,'방귀 소리 의자 탓','how to blame a chair for a fart','C']]}]]},
{d:3.4,set:'meeting',cam:'cu:C',mood:'none',cast:{A,C:{...C,pose:'type',face:'flat'}},say:[[.3,3.4,'C','저 읽기만 했어요','I’m only reading it out.']]},
{d:3.4,set:'meeting',cam:'mid:A',mood:'panic',cast:{A:{...M,pose:'panic',face:'scream'}},shake:.035,cap:[[.1,3.4,'왜 안 꺼져!!!','WHY WON’T IT CLOSE?!',{size:150,col:'#ff6b57',jit:7}]]},
{d:4.6,set:'meeting',cam:'cu:A',mood:'panic',cast:{A:{...M,pose:'cheeks',face:'scream'}},a:[[.5,'ding'],[2.4,'ding']],fx:[['web',0,99,{rows:[[.5,'감자 대리 잘생김','mr potato handsome','C'],[2.4,'감자 대리 잘생김 결과 없음','mr potato handsome: no results','C']]}]]},
{d:3.8,set:'meeting',cam:'cu:A',mood:'sad',cast:{A:{...M,pose:'slump',face:'cry'}},cap:[[.3,3.8,'차라리 해고해 주세요','Please just fire me.']]},
{d:3.6,set:'meeting',cam:'cu:B',mood:'none',cast:{A:M,B:{...B,pose:'cross',face:'talk'}},say:[[.3,3.6,'B','자, 다들 내 화면 보게','Everyone, look at MY screen.']]},
{d:5,set:'meeting',cam:'cu:B',mood:'none',cast:{A:M,B:{...B,pose:'type',face:[[0,'calm'],[1.2,'shock']]}},a:[[.7,'ding'],[2.7,'ding']],fx:[['web',0,99,{rows:[[.7,'감자 대리 해고하는 법','how to fire mr potato','C'],[2.7,'감자 대리 없으면 외로움','lonely without mr potato','C']]}]]},
{d:3.6,set:'meeting',cam:'cu:A',mood:'party',cast:{A:{...M,pose:'cheeks',face:'love'}},a:[[0,'sparkle']],say:[[.3,3.6,'A','부장님… 외로우세요?','Boss… you’d be lonely?']]},
{d:3.4,set:'meeting',cam:'cu:B',mood:'none',cast:{A:M,B:{...B,pose:'panic',face:'scream'}},shake:.03,say:[[.2,3.4,'B','왜 안 꺼져!!!','WHY WON’T IT CLOSE?!']]},
{d:5,set:'meeting',cam:'wide',mood:'party',cast:{A:{...M,pose:'laugh',face:'grin'},B:{...B,pose:'cheeks',face:'cry'}},cap:[[.4,5,'검색 기록을 지웁시다\n다음 화에 계속','Clear your history. To be continued…']]}]};
