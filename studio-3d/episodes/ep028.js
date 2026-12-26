import{CTA}from'../cta.js';
const A={at:[-.55,0],sit:1},C={at:[.55,0],sit:1},T={at:[-1.02,-.5],sit:1};
export default{id:'ep028',title:'고속버스에서 배가 아프기 시작했다',shots:[
{d:3,set:'bus',cam:'cu:A',mood:'panic',cast:{A:{...A,pose:'panic',face:'scream'}},a:[[0,'rumble',2.6]],shake:.04,fx:[['lines']],cap:[[0,3,'이 버스에는\n화장실이 없다!','This bus has NO TOILET!',{y:240,size:130}]]},
{d:3.6,set:'bus',cam:'two:A,C',mood:'jazz',cast:{A:{...A,pose:'cross',face:'smug'},C:{...C,face:'calm'}},cap:[[0,3.6,'고속버스 출발!\n부산까지 네 시간','Express bus! Four hours to Busan.']]},
{d:3.2,set:'bus',cam:'cu:A',mood:'none',cast:{A:{...A,pose:[[0,'stand'],[.7,'belly']],face:[[0,'bliss'],[.7,'shock']]}},a:[[.7,'rumble',1.8]],pop:[[.7,3.1,'꾸르르륵',540,1500,190,-.05,'#c7e65a']]},
{d:3.8,set:'bus',cam:'cu:A',mood:'tense',cast:{A:{...A,pose:'belly',face:'hold'}},a:[[0,'heart',3.8]],cap:[[.3,3.8,'휴게소까지\n사십 분 남았다','40 minutes to the next rest stop.']]},
{d:3.4,set:'bus',cam:'cu:C',mood:'none',cast:{A:{...A,pose:'belly',face:'strain'},C:{...C,face:'worry',look:'A'}},say:[[.3,3.4,'C','대리님, 얼굴이 초록색이에요','Sir, your face is GREEN.']]},
{d:3.8,set:'bus',cam:'cu:C',mood:'none',cast:{C:{...C,pose:'give',face:'talk',look:-.5}},say:[[.3,3.8,'C','따끈한 호두과자 드실래요?','Want a hot walnut cake?']]},
{d:3.2,set:'bus',cam:'cu:A',mood:'panic',cast:{A:{...A,pose:'panic',face:'scream'}},shake:.03,cap:[[.1,3.2,'먹는 얘기 하지 마!','DON’T talk about food!',{jit:6}]]},
{d:3.8,set:'bus',cam:'cu:C',mood:'none',cast:{C:{...C,pose:'point',face:'talk',look:-.5}},say:[[.3,3.8,'C','손을 꾹 누르면 참아진대요','Pressing your palm helps you hold it.']]},
{d:3.4,set:'bus',cam:'cu:A',mood:'panic',cast:{A:{...A,pose:'belly',face:[[0,'calm'],[1,'scream']]}},a:[[.9,'rumble',2.2]],pop:[[1,3.4,'꾸르르르르륵!!',540,1500,180,.05,'#c7e65a']]},
{d:3.6,set:'bus',cam:'cu:C',mood:'none',cast:{C:{...C,pose:'phone',face:'flat'}},props:['phoneC'],say:[[.3,3.6,'C','아, 변비에 좋은 혈이래요','Oh. It’s the point that CURES constipation.']]},
{d:3.8,set:'bus',cam:'cu:A',mood:'sad',cast:{A:{...A,pose:'cheeks',face:'cry'}},cap:[[.3,3.8,'하늘이시여\n착하게 살겠습니다','Dear heaven: I’ll be a good person.']]},
{d:3.8,set:'bus',cam:'cu:A',mood:'none',cast:{A:{...A,pose:'belly',face:[[0,'hold'],[1.6,'dead']]}},a:[[0,'ding']],cap:[[.4,3.8,'“앞에 차가 많이 막힙니다”','“Heavy traffic ahead.”',{v:['M','앞에 차가 많이 막힙니다']}]]},
{d:3.6,set:'bus',cam:'mid:A',mood:'panic',cast:{A:{...A,pose:'reach',face:'cry'}},a:[[0,'rumble',1.4]],say:[[.3,3.6,'A','기사님! 제발 세워 주세요!','Driver! Please, STOP!']]},
{d:4,set:'bus',cam:'cu:A',mood:'none',cast:{A:{...A,pose:'belly',face:[[0,'cry'],[1.8,'shock']]}},cap:[[.4,4,'“손님… 저도 급합니다”','Driver: “Sir… so do I.”',{col:'#ff6b57',v:['G','손님, 저도 급합니다']}]]},
{d:4,set:'bus',cam:'wide',mood:'panic',cast:{A:{...A,pose:'panic',face:'scream'},C:{...C,pose:'cheeks',face:'scream'}},a:[[0,'wind',4],[.2,'whoosh'],[1.6,'whoosh']],shake:.06,fx:[['lines']],cap:[[.2,4,'버스가 날기 시작했다!','The bus began to FLY!',{jit:5}]]},
{d:3.6,set:'restroom',cam:'mid:A',mood:'jazz',cast:{A:{...T,face:'bliss'}},a:[[.1,'thud'],[.7,'fart',1.1],[2.1,'flush']],cap:[[1.6,3.6,'하… 살았다','Ahh… I’m alive.']]},
{d:3.6,set:'restroom',cam:'cu:A',mood:'none',cast:{A:{...T,face:[[0,'bliss'],[1.2,'shock']]}},cap:[[.4,3.6,'“대리님! 버스 떠나요!”','Mina: “Sir! The bus is leaving!”',{v:['C','대리님! 버스 떠나요!']}]]},
{d:4.2,set:'restroom',cam:'wide',mood:'none',cast:{A:{...T,face:[[0,'cry'],[1.6,'stare']],look:[[0,0],[1.4,.8]]}},a:[[.6,'thud']],pop:[[1.0,4.2,'옆 칸',810,900,120,.06,'#ffe14d']],cap:[[.9,4.2,'“못 떠나요, 제가 기사예요”','Next stall: “It can’t. I’m the driver.”',{v:['G','못 떠나요. 제가 기사예요']}]]},
{d:3,set:'restroom',cam:'cu:A',mood:'party',cast:{A:{...T,pose:'cheeks',face:'love'}},a:[[0,'sparkle']],say:[[.3,3,'A','기사님, 사랑합니다!','Driver, I love you!']]},
{d:5.2,set:'bus',cam:'two:A,C',mood:'jazz',cast:{A:{...A,pose:'eat',face:'bliss'},C:{...C,pose:'belly',face:[[0,'calm'],[2.2,'shock']]}},a:[[2.2,'rumble',2]],cap:[[.3,5.2,'호두과자는 맛있었다\n다음 화에 계속','The walnut cakes were great. To be continued…']]},
...CTA[3]]};
