const A={at:[0,-.2]},B={at:[-1.0,-.2]},C={at:[1.05,-.2]},Ao={at:[.75,-.2]};
export default{id:'ep006',title:'하루 종일 지퍼가 열려 있었다',shots:[
{d:3.6,set:'hall',cam:'mid:A',mood:'party',cast:{A:{...A,pose:'cross',face:'smug'}},cap:[[0,3.6,'오늘따라 다들\n나만 쳐다본다','Everyone is staring at me today.']]},
{d:3.8,set:'hall',cam:'two:A,C',mood:'party',cast:{A:{at:[-.65,-.2],pose:'wave',face:'grin'},C:{at:[.8,-.2],pose:'cheeks',face:[[0,'flat'],[.8,'shock']],look:'A'}},cap:[[1.2,3.8,'(역시 잘생겨서…)',"(It's because I'm handsome.)"]]},
{d:3.4,set:'hall',cam:'two:B,A',mood:'none',cast:{A:{...Ao,face:'calm',look:'B'},B:{at:[-.7,-.2],pose:'think',face:'talk',look:'A'}},say:[[.3,3.4,'B','자네… 남대문 열렸네','Your south gate is open.']]},
{d:4,set:'hall',cam:'cu:A',mood:'none',cast:{A:{...A,pose:'think',face:[[0,'calm'],[1.3,'talk']]}},say:[[1.2,4,'A','아! 관광 가시게요?','Oh! Going sightseeing, sir?']]},
{d:3.2,set:'hall',cam:'cu:B',mood:'none',cast:{B:{at:[0,-.2],face:'dead'}},cap:[[.3,3.2,'(말문이 막힘)','(Speechless.)']]},
{d:4,set:'office',cam:'wide',mood:'sneaky',cast:{A:{at:[0,-.6],pose:'point',face:'talkBig'},B:{at:[-1.3,-.7],pose:'cheeks',face:'stare',look:'A'},C:{at:[1.3,-.7],pose:'cross',face:'hold',look:'A'}},cap:[[.2,4,'발표도 했다\n아주 당당하게','I even gave a speech. Proudly.']]},
{d:4,set:'office',cam:'cu:A',mood:'party',cast:{A:{...A,pose:'cheeks',face:'love'}},a:[[0,'tada']],cap:[[.3,4,'다들 고개를 못 든다\n감동했나?','Nobody can look up. Were they moved?']]},
{d:4,set:'hall',cam:'cu:A',mood:'none',props:['phoneA'],cast:{A:{...A,pose:'phone',face:[[0,'smug'],[2.2,'stare']]}},fx:[['chat',0,99,{title:'미나',msgs:[{t:.5,who:'미나',ko:'대리님, 지퍼요',en:'Sir. Your zipper.'}]}]]},
{d:3.4,set:'hall',cam:'mid:A',mood:'none',cast:{A:{...A,pose:[[0,'slump'],[1,'cover']],face:[[0,'stare'],[1,'shock']]}},a:[[2.4,'zip']],cap:[[1.1,3.4,'으악!!!','AAARGH!!!',{size:190,col:'#ff6b57',jit:7}]]},
{d:3.6,set:'hall',cam:'cu:A',mood:'tense',cast:{A:{...A,pose:'cover',face:'worry'}},a:[[0,'heart',3.6]],cap:[[.2,3.6,'언제부터 열려 있었지?','Since WHEN was it open?']]},
{d:4.4,set:'office',cam:'cu:A',mood:'sad',cast:{A:{...A,pose:'cheeks',face:'cry'}},fx:[['chat',0,99,{title:'전 직원 단톡방',n:'87명',msgs:[{t:.5,who:'사장님',ko:'아침 7시부터 봤네',en:'CEO: I saw it at 7 a.m.'},{t:2,who:'경비 아저씨',ko:'어제부터였어요',en:'Security: Since yesterday.'}]}]]},
{d:4,set:'hall',cam:'two:B,A',mood:'none',cast:{A:{...Ao,pose:'bow',face:'cry'},B:{at:[-.7,-.2],pose:'cross',face:'smug',look:'A'}},say:[[.4,4,'B','자, 이제 회의 가지','Now, off to the meeting.']]},
{d:3.4,set:'hall',cam:'cu:A',mood:'none',cast:{A:{...A,face:[[0,'cry'],[1,'stare'],[1.8,'smug']]}},cap:[[.6,3.4,'어? 부장님도…?','Wait… him too?',{col:'#ffe14d'}]]},
{d:3.4,set:'hall',cam:'cu:B',mood:'none',cast:{B:{at:[0,-.2],pose:[[0,'cross'],[1.5,'cover']],face:[[0,'smug'],[1.5,'shock']]}},cap:[[.1,1.5,'남대문이요!','“South gate, sir!”',{size:150,col:'#ffe14d'}]],a:[[2.4,'zip']]},
{d:4.6,set:'hall',cam:'two:B,A',mood:'party',cast:{A:{...Ao,pose:'laugh',face:'grin',look:'B'},B:{at:[-.7,-.2],pose:'cover',face:'cry'}},cap:[[.4,4.6,'오늘 남대문 휴무\n다음 화에 계속','Gates now closed. To be continued…']]}]};
