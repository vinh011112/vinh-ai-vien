// closing "subscribe" gags, two shots each. Use ...CTA[n] at the end of an episode; ep901-904 render them alone for older episodes
const O={at:[0,-.3]},L={at:[-.72,-.2]},R={at:[.72,-.2]},K=(t)=>[['sub',.2,99,{t}]];
export const CTA=[
[{d:3.2,set:'plain',cam:'mid:A',mood:'sneaky',cast:{A:{...O,pose:'think',face:'sus'}},cap:[[.2,3.2,'구독 안 하면…','If you don’t subscribe…']]},
 {d:4.4,set:'plain',cam:'two:A,B',mood:'party',cast:{A:{...R,pose:'panic',face:'scream',look:'B'},B:{...L,rise:[0,.35],pose:'point',face:'talkBig'}},a:[[0,'whoosh'],[1.9,'ding']],fx:K(1.7),say:[[.4,4.4,'B','내가 찾아가겠네!','…I WILL FIND YOU!']]}],
[{d:3.2,set:'plain',cam:'mid:C',mood:'sad',cast:{C:{...O,pose:'phone',face:'flat'}},props:['phoneC'],say:[[.2,3.2,'C','대리님, 구독자가 없대요','Sir, we have no subscribers.']]},
 {d:4.4,set:'plain',cam:'mid:A',mood:'party',cast:{A:{...O,pose:[[0,'cheeks'],[1.6,'point']],face:'cry'}},a:[[1.9,'ding']],fx:K(1.7),say:[[.2,4.4,'A','제발 구독 눌러 주세요!','PLEASE hit subscribe!']]}],
[{d:3.4,set:'plain',cam:'mid:B',mood:'jazz',cast:{B:{...O,pose:'cross',face:'talk'}},say:[[.2,3.4,'B','구독은 결재가 필요 없네','No approval needed to subscribe.']]},
 {d:4.2,set:'plain',cam:'two:A,B',mood:'party',cast:{A:{...R,pose:'point',face:'talkBig'},B:{...L,pose:'laugh',face:'grin'}},a:[[1.9,'ding']],fx:K(1.7),say:[[.2,4.2,'A','지금 바로 눌러 주세요!','Hit it right now!']]}],
[{d:3.4,set:'plain',cam:'mid:A',mood:'tense',cast:{A:{...O,pose:'belly',face:'hold'}},a:[[0,'rumble',2]],cap:[[.2,3.4,'구독을 눌러야\n시원해진다…','I can’t let go until you subscribe…']]},
 {d:4.2,set:'plain',cam:'mid:A',mood:'party',cast:{A:{...O,pose:[[0,'belly'],[1.7,'stretch']],face:[[0,'strain'],[1.7,'bliss']]}},a:[[1.7,'fart',1],[2.7,'sparkle']],shake:[[0,0],[1.7,.03],[2.7,0]],fx:K(1.6),cap:[[2,4.2,'구독 감사합니다!','Thank you for subscribing!']]}]];
