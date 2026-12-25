const A={at:[-1.02,-.5],sit:1},B={at:[1.02,-.5],sit:1};
export default{id:'ep003',title:'회사 화장실에 휴지가 없다',shots:[
{d:3.6,set:'restroom',cam:'mid:A',mood:'jazz',cast:{A:{...A,pose:'belly',face:'bliss'}},cap:[[0,3.6,'회사 화장실은\n유일한 휴식처다','The office toilet: my only safe place.']]},
{d:3.4,set:'restroom',cam:'cu:A',mood:'none',cast:{A:{...A,face:[[0,'bliss'],[.9,'calm'],[1.5,'shock']],look:[[0,0],[.8,.8]]}},a:[[.8,'whoosh']],cap:[[1.6,3.4,'휴지가 없다','There is no toilet paper.',{size:140,col:'#ff6b57'}]]},
{d:4.2,set:'restroom',cam:'mid:A',mood:'panic',cast:{A:{...A,pose:'search',face:'worry'}},cap:[[.1,2.2,'주머니! 주머니!','Pockets! Check the pockets!',{jit:4}],[2.3,4.2,'영수증 한 장','One (1) receipt.',{size:140}]]},
{d:3.6,set:'restroom',cam:'cu:A',mood:'tense',cast:{A:{...A,pose:'think',face:'worry'}},cap:[[.3,3.6,'앞면… 뒷면…\n두 번은 되나?','Front… back… that is two uses, right?']],a:[[.2,'heart',3]]},
{d:3.8,set:'restroom',cam:'wide',mood:'none',cast:{A:{...A,face:[[0,'worry'],[1.8,'stare']],look:[[0,0],[1.5,.9]]},B:{...B,rise:[1.5,1.9],face:'flat'}},a:[[.1,'steps',4],[1.7,'thud']],cap:[[2,3.8,'옆 칸에 사람이 왔다!','Someone is in the next stall!']]},
{d:3.6,set:'restroom',cam:'cu:A',mood:'sneaky',cast:{A:{...A,pose:'reach',face:'talk',look:.6}},say:[[.3,3.6,'A','저기요… 휴지 좀…','Excuse me… some paper, please?']]},
{d:3.8,set:'restroom',cam:'cu:B',mood:'none',cast:{A,B:{...B,pose:'think',face:[[0,'sus'],[1,'talk']],look:-.5}},say:[[.9,3.8,'B','그 목소리… 감자 대리?','That voice… Mr. Potato?']]},
{d:3.8,set:'restroom',cam:'cu:A',mood:'none',cast:{A:{...A,pose:'cheeks',face:[[0,'shock'],[1.3,'strain']]}},say:[[1.3,3.8,'A','아닌데요~? 호호~',"(high voice) Noo~ it isn't~ hoho~"]],a:[[0,'sting']]},
{d:4,set:'restroom',cam:'wide',mood:'sneaky',props:['rollB'],cast:{A:{...A,face:'worry',look:.8},B:{...B,pose:'give',face:'smug',look:-.7}},say:[[.4,4,'B','보고서 1장에 휴지 1칸','One report page = one square.']]},
{d:4.8,set:'restroom',cam:'mid:A',mood:'panic',props:['phoneA'],cast:{A:{...A,pose:'tap',face:'cry'}},a:[[0,'type',4.8]],cap:[[.2,4.8,'변기 위에서\n40페이지를 썼다','I wrote 40 pages on that toilet.']]},
{d:3.4,set:'restroom',cam:'cu:A',mood:'party',props:['rollA'],cast:{A:{...A,pose:'give',face:'grin'}},a:[[0,'tada']],cap:[[.2,3.4,'휴지 획득!','Toilet paper: ACQUIRED!',{size:140}]]},
{d:4.2,set:'restroom',cam:'cu:B',mood:'none',cast:{A,B:{...B,pose:[[0,'stand'],[1.8,'search']],face:[[0,'bliss'],[.9,'calm'],[1.8,'shock']],look:[[0,0],[.9,.7],[1.8,0]]}},cap:[[2,4.2,'다 줘버렸다','(He gave it all away.)',{size:140,col:'#ff6b57'}]]},
{d:3.6,set:'restroom',cam:'wide',mood:'none',props:['rollA'],cast:{A:{...A,pose:'give',face:[[0,'stare'],[1.4,'smug']],look:[[0,.8]]},B:{...B,pose:'reach',face:'talk',look:-.8}},say:[[.3,3.6,'B','감자 대리… 한 칸만…','Mr. Potato… just one square…']]},
{d:6.4,set:'restroom',cam:[[0,'cu:A'],[3.2,'wide']],mood:'party',props:['rollA'],cast:{A:{...A,pose:[[0,'cross'],[3.2,'give']],face:'smug',look:.4},B:{...B,pose:'cheeks',face:'cry'}},say:[[.3,3.2,'A','휴가 3일입니다, 부장님','That will be three days off, sir.']],a:[[3.2,'tada'],[5.2,'flush']],cap:[[3.7,6.4,'감자 대리\n다음 화에 계속','To be continued…']]}]};
