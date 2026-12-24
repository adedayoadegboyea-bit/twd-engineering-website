import {TWD_LOGO_BASE64} from '../assets/twd-logo-data.mjs';
import {chapters,references} from './chapters.mjs';
const W=595.28,H=841.89,M=42,CW=W-2*M;
const navy='#102f50',blue='#17618d',gold='#c39b40',ink='#203449',muted='#52677b',pale='#edf3f8',steel='#326a98',soil='#d5b890',concrete='#b6c4ce',wood='#b17d45',white='#ffffff';
const clean=s=>String(s??'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/[–—]/g,'-').replace(/×/g,'x').replace(/[²³]/g,m=>m==='²'?'2':'3').replace(/[^ -~]/g,'?');
const esc=s=>clean(s).replace(/[\\()]/g,'\\$&');
const n=v=>Number(v.toFixed(2));
const rgb=h=>[1,3,5].map(i=>n(parseInt(h.slice(i,i+2),16)/255)).join(' ');
function measure(s,size,bold=false){return [...clean(s)].reduce((a,c)=>a+(/[ilI1.,:;!|' ]/.test(c)?.29:/[MW@%]/.test(c)?.89:/[A-Z0-9]/.test(c)?.64:.54),0)*size*(bold?1.035:1);}
function wrap(s,width,size,bold=false){
 const out=[];let line='';
 for(const word of clean(s).split(/\s+/)){
  if(!word)continue;
  if(measure(word,size,bold)>width){
   if(line){out.push(line);line='';}
   let piece='';for(const c of word){if(piece&&measure(piece+c,size,bold)>width){out.push(piece);piece=c}else piece+=c;}line=piece;continue;
  }
  const test=line?line+' '+word:word;
  if(line&&measure(test,size,bold)>width){out.push(line);line=word;}else line=test;
 }
 if(line)out.push(line);return out;
}
class Page{
 constructor(){this.ops=[];}
 logo(x,y,w,h){this.ops.push('q '+n(w)+' 0 0 '+n(h)+' '+n(x)+' '+n(H-y-h)+' cm /TwdLogo Do Q');}
 rect(x,y,w,h,fill,stroke=null,lw=.7){this.ops.push((fill?rgb(fill)+' rg ':'')+(stroke?rgb(stroke)+' RG '+lw+' w ':'')+n(x)+' '+n(H-y-h)+' '+n(w)+' '+n(h)+' re '+(fill&&stroke?'B':fill?'f':'S'));}
 line(x,y,x2,y2,color=ink,lw=1){this.ops.push(rgb(color)+' RG '+lw+' w '+n(x)+' '+n(H-y)+' m '+n(x2)+' '+n(H-y2)+' l S');}
 poly(points,fill=null,stroke=ink,lw=1,close=true){this.ops.push((fill?rgb(fill)+' rg ':'')+rgb(stroke)+' RG '+lw+' w '+points.map(([x,y],i)=>n(x)+' '+n(H-y)+' '+(i?'l':'m')).join(' ')+(close?' h':'')+' '+(fill?'B':'S'));}
 circle(x,y,r,fill,stroke=ink){const k=.55228475,yy=H-y;this.ops.push((fill?rgb(fill)+' rg ':'')+rgb(stroke)+' RG .8 w '+[n(x+r),n(yy),'m',n(x+r),n(yy+k*r),n(x+k*r),n(yy+r),n(x),n(yy+r),'c',n(x-k*r),n(yy+r),n(x-r),n(yy+k*r),n(x-r),n(yy),'c',n(x-r),n(yy-k*r),n(x-k*r),n(yy-r),n(x),n(yy-r),'c',n(x+k*r),n(yy-r),n(x+r),n(yy-k*r),n(x+r),n(yy),'c',fill?'B':'S'].join(' '));}
 text(x,y,s,size=10,color=ink,bold=false){this.ops.push('BT /'+(bold?'F2':'F1')+' '+size+' Tf '+rgb(color)+' rg 1 0 0 1 '+n(x)+' '+n(H-y-size)+' Tm ('+esc(s)+') Tj ET');}
 block(x,y,s,width,size=10.3,leading=14.5,color=ink,bold=false){const lines=wrap(s,width,size,bold);lines.forEach((t,i)=>this.text(x,y+i*leading,t,size,color,bold));return y+lines.length*leading;}
 arrow(x,y,x2,y2,color=blue,lw=1.5){this.line(x,y,x2,y2,color,lw);let a=Math.atan2(y2-y,x2-x),d=7;this.poly([[x2,y2],[x2-d*Math.cos(a-.45),y2-d*Math.sin(a-.45)],[x2-d*Math.cos(a+.45),y2-d*Math.sin(a+.45)]],color,color,.5);}
}
const diagrams={
grid(d){d.r(35,10,240,102,null,blue);for(let x=55;x<=255;x+=50){d.l(x,5,x,120,steel,.8);d.t(x-3,0,String(1+(x-55)/50),8);}for(let y=20;y<=100;y+=40){d.l(22,y,285,y,steel,.8);d.t(10,y-4,String.fromCharCode(65+(y-20)/40),8);}for(let x of [55,255])for(let y of [20,100])d.c(x,y,3,gold);d.r(23,2,7,118,wood);d.r(282,2,7,118,wood);d.a(306,25,282,25);d.t(312,14,'Offset profile');d.t(312,30,'Grid strings');d.a(307,57,255,60);d.c(345,90,5,gold);d.t(358,85,'Benchmark');d.t(313,105,'Protected control');},
triangle(d){d.p([[46,107],[246,107],[246,27]],null,blue,2);d.r(234,95,12,12,null,blue);d.t(125,113,'8 m');d.t(254,63,'6 m');d.t(127,53,'10 m diagonal');d.l(46,107,246,27,gold,2);d.t(315,20,'3-4-5 geometry');d.t(315,40,'Check both diagonals');d.t(315,60,'Check grid positions');d.t(315,86,'Level example');d.t(315,103,'HI = RL + BS');},
excavation(d){d.r(15,38,460,83,soil);d.p([[130,38],[166,105],[312,105],[345,38]],white,ink,1.2);d.l(166,105,312,105,blue,2);d.t(175,110,'Inspected formation');d.l(95,12,95,38,wood,2);d.l(375,12,375,38,wood,2);d.l(95,12,375,12,wood,1);d.t(160,0,'Protected excavation zone');d.a(402,67,342,46);d.t(372,75,'Safe support / slope');},
load(d){d.p([[100,30],[230,5],[360,30]],null,blue,2);d.r(120,31,220,12,concrete,ink);for(const x of [140,310]){d.r(x,43,16,54,concrete,ink);d.r(x-30,97,76,13,concrete,ink);d.a(x+8,5,x+8,88);}d.r(20,111,460,13,soil);d.t(366,20,'Roof / floor load');d.t(366,61,'Column reaction');d.t(366,99,'Soil reaction');d.a(385,110,340,110);},
soil(d){d.r(28,12,310,20,'#c69d73');d.r(28,32,310,38,'#e1cba9');d.r(28,70,310,50,'#b8c5cf');d.l(28,52,338,52,blue,1.6);d.r(171,8,10,112,white,ink);for(let y of [28,48,76,102])d.l(181,y,199,y,ink,1);d.t(349,15,'Topsoil / fill');d.t(349,36,'Soil layer');d.t(349,52,'Water level');d.t(349,88,'Stronger layer');d.t(90,2,'Borehole');},
strip(d){d.r(15,90,460,34,soil);d.r(165,77,160,16,concrete,ink);d.r(222,17,46,60,concrete,ink);for(let y=29;y<76;y+=12)d.l(222,y,268,y,muted,.6);d.l(175,87,315,87,steel,2);for(let x=180;x<320;x+=17)d.c(x,86,2.1,steel);d.a(135,30,220,41);d.t(15,24,'Bearing wall');d.a(346,75,324,82);d.t(351,66,'Strip footing');d.t(351,88,'Steel if designed');},
pad(d){d.r(16,103,460,21,soil);d.r(130,68,235,33,concrete,ink);d.r(222,12,50,56,concrete,ink);d.l(144,91,351,91,steel,2);for(let x=145;x<350;x+=22)d.c(x,90,2.6,steel);for(let x of [235,259]){d.l(x,19,x,86,steel,1.7);d.l(x,86,x===235?214:280,86,steel,1.7);}d.a(247,0,247,18);d.t(18,24,'Column load');d.a(112,27,222,28);d.t(18,82,'Bottom mesh');d.a(105,88,140,90);d.t(382,77,'Pad');d.a(375,85,365,85);for(let x of [155,205,285,335])d.a(x,119,x,102,gold);},
combined(d){d.r(24,99,450,24,soil);d.r(60,75,365,22,concrete,ink);for(let x of [94,332]){d.r(x,13,35,62,concrete,ink);d.a(x+17,2,x+17,15);}d.l(75,89,410,89,steel,2);d.l(43,5,43,118,gold,2);d.t(5,2,'Boundary',8);d.t(167,44,'Two column reactions');d.t(155,104,'Shared bearing area');},
raft(d){d.r(15,101,460,23,soil);d.r(45,63,410,35,concrete,ink);for(let x of [105,235,365]){d.r(x,12,25,51,concrete,ink);d.a(x+12,0,x+12,16);}for(let y of [70,91]){d.l(54,y,446,y,steel,2);for(let x=65;x<450;x+=24)d.c(x,y,2.1,steel);}d.t(12,30,'Raft spans footprint');d.t(342,38,'Top and bottom mats');d.a(420,53,420,69);},
pile(d){d.r(15,40,460,49,'#e1cba9');d.r(15,89,460,35,'#bac8d2');d.r(125,22,230,23,concrete,ink);d.r(218,0,43,22,concrete,ink);for(let x of [155,294]){d.r(x,45,24,70,concrete,ink);d.l(x+5,48,x+5,110,steel);d.l(x+19,48,x+19,110,steel);d.a(x-7,58,x-7,76,blue);d.a(x+31,60,x+31,79,blue);d.a(x+12,124,x+12,114,gold);}d.t(371,26,'Pile cap');d.t(371,52,'Weak stratum');d.t(371,96,'Bearing layer');d.t(18,3,'Column reaction');},
decision(d){const boxes=[['Ground investigation',10,10],['Loads + settlement',180,10],['Compare systems',350,10],['Engineer selects',180,84]];for(const [t,x,y] of boxes){d.r(x,y,130,32,pale,blue);d.t(x+9,y+10,t,9,true);}d.a(140,26,180,26);d.a(310,26,350,26);d.a(415,42,415,65);d.l(415,65,245,65,blue);d.a(245,65,245,84);d.t(15,84,'Review cost, water,');d.t(15,100,'access and safety');d.t(337,91,'Document decision');},
bars(d){for(let i=0;i<5;i++){let y=11+i*22;d.l(25,y+7,267,y+7,steel,3+i*.8);for(let x=35;x<265;x+=18)d.l(x,y+2,x+5,y+11,ink,.7);d.t(280,y,['8 mm','10 mm','12 mm','16 mm','20+ mm'][i],9);}d.t(350,16,'Illustrative sizes');d.t(350,39,'Verify grade');d.t(350,61,'Check certificates');d.t(350,83,'Follow bar schedule');},
rebar(d){d.r(18,23,219,80,concrete,ink);for(let x=34;x<232;x+=23)d.l(x,30,x,96,steel,1.2);for(let y=32;y<101;y+=15)d.l(26,y,230,y,steel,1.2);d.r(103,49,46,30,pale,ink);d.t(20,5,'Pad mesh - plan view');d.r(277,35,198,51,concrete,ink);for(let x=291;x<475;x+=24)d.r(x,43,13,33,null,steel,1);d.l(284,44,465,44,steel,2);d.l(284,76,465,76,steel,2);d.t(278,15,'Beam cage - side view');d.t(282,98,'Links + longitudinal bars');},
cage(d){d.r(24,23,234,78,concrete,ink);for(let y of [35,88]){d.l(34,y,248,y,steel,2);for(let x=46;x<245;x+=22)d.c(x,y,2,steel);}for(let x of [67,137,207]){d.l(x,87,x+12,36,wood,1);d.l(x+12,36,x+24,87,wood,1);}d.t(24,4,'Raft mats and chairs');d.r(327,10,62,104,null,steel,1.3);for(let x of [334,351,370,383])d.l(x,13,x,111,steel,1.6);for(let y=22;y<113;y+=13)d.l(327,y,389,y,steel,1);d.t(399,25,'Pile cage');d.t(399,50,'Longitudinal');d.t(399,67,'bars + ties');},
cover(d){d.r(100,12,240,105,concrete,ink);d.r(129,34,182,61,null,steel,1.5);for(let x of [145,190,250,295]){d.c(x,42,4,steel);d.c(x,86,4,steel);}d.r(171,96,20,12,white,ink);d.a(340,80,313,80);d.t(350,70,'Cover to outer');d.t(350,84,'steel surface');d.a(91,103,170,103);d.t(13,89,'Cover block');d.t(13,12,'Member section');},
timber(d){d.r(18,12,190,68,'#d9b681',wood);for(let x=32;x<203;x+=26)d.l(x,20,x+13,73,wood,.7);d.t(25,84,'Form-grade facing');d.r(241,13,57,102,wood,ink);d.r(310,13,57,102,'#cfa46e',ink);d.l(313,20,362,76,ink,1.6);d.l(340,18,333,106,ink,1.3);d.t(235,0,'Sound');d.t(311,0,'Defects');d.t(383,25,'Check grade');d.t(383,43,'and stiffness');d.t(383,78,'Reject damaged');d.t(383,96,'members');},
shutter(d){d.r(13,106,463,18,soil);d.r(140,32,210,72,concrete,ink);for(let x of [130,350])d.r(x,22,10,84,wood,ink);for(let x of [109,360])d.r(x,29,20,14,wood,ink);d.l(130,35,65,105,wood,4);d.l(360,35,425,105,wood,4);d.l(140,48,350,48,steel,1.6);d.t(192,70,'Concrete');d.t(16,15,'Brace');d.a(50,29,90,78);d.t(390,14,'Waler / stud');d.a(428,27,371,35);d.t(176,5,'Tie as designed');d.a(240,19,240,48);},
slabform(d){d.r(20,108,455,14,soil);d.r(65,12,363,21,concrete,ink);d.r(65,33,363,6,wood,ink);d.r(65,40,363,9,wood,ink);for(let x of [95,245,395]){d.r(x,50,8,57,steel,ink);d.r(x-13,105,34,5,wood,ink);}d.l(103,55,245,105,blue,2);d.l(253,55,395,105,blue,2);d.t(15,0,'Slab');d.t(8,40,'Joists');d.t(310,62,'Rated props');d.t(312,93,'Bracing');d.t(170,112,'Stable base');},
quantity(d){d.p([[58,39],[255,39],[310,16],[112,16]],'#e3eaf0',ink);d.p([[58,39],[255,39],[255,90],[58,90]],concrete,ink);d.p([[255,39],[310,16],[310,67],[255,90]],'#91a6b8',ink);d.l(58,101,255,101,blue);d.t(141,105,'4 m');d.l(42,39,42,90,blue);d.t(4,58,'0.50 m',8);d.t(268,0,'0.30 m',8);d.t(335,23,'Measure length');d.t(335,43,'x width x depth');d.t(335,70,'Use drawing units');d.t(335,88,'Example only');},
mix(d){for(const [x,h,c,t] of [[28,70,'#bdc6cd','Binder'],[142,58,'#d8b887','Sand'],[256,50,'#8396a5','Aggregate'],[370,38,'#69a9d7','Water']]){d.r(x,89-h,85,h,c,ink);d.t(x+6,94,t,9,true);}d.t(110,4,'Batch materials to approved mix design',10,true);},
ratio(d){const colors=[concrete,soil,'#879caf'];let x=18;for(let i=0;i<7;i++){d.r(x,30,53,50,colors[i===0?0:i<=2?1:2],ink);d.t(x+20,47,String(i===0?1:i<=2?2:4),11,true);x+=66;}d.t(20,11,'Example 1 : 2 : 4 by volume',10,true);d.t(18,88,'Binder');d.t(92,88,'Sand (2 parts)');d.t(230,88,'Coarse aggregate (4 parts)');d.t(18,108,'Not a specified structural strength grade.',9,true);},
mixer(d){d.p([[130,26],[232,10],[270,69],[175,91]],concrete,ink,2);d.c(148,58,28,'#91a7b7',ink);d.l(192,91,170,113,ink,3);d.l(220,82,247,113,ink,3);d.l(165,113,258,113,ink,3);d.a(60,28,122,43);d.t(15,10,'Measured');d.t(15,24,'materials');d.a(278,65,349,85);d.t(349,62,'Uniform mix');d.r(347,90,80,24,pale,blue);d.t(351,96,'Batch log',9);},
pour(d){d.r(55,64,380,51,concrete,ink);d.l(60,104,430,104,steel,2);d.r(44,54,11,61,wood,ink);d.r(435,54,11,61,wood,ink);d.p([[20,7],[88,7],[153,61],[131,61]],'#8fa6b8',ink);d.a(143,49,163,78);d.l(275,5,275,91,ink,3);for(let y of [67,75,83]){d.l(266,y,258,y,blue);d.l(284,y,292,y,blue);}d.t(296,16,'Vibrator');d.t(16,115,'Controlled placement');d.t(302,115,'Monitor formwork');},
cure(d){d.r(25,62,310,43,concrete,ink);d.r(25,56,310,6,'#66a9d1',blue);for(let x of [45,90,140,190,240,290]){d.a(x,18,x,49,blue);d.c(x,12,2,blue);}d.t(60,0,'Moisture protection');for(let i=0;i<3;i++)d.r(358+i*37,69,28,33,concrete,ink);d.t(353,48,'Test specimens');d.t(353,106,'Record age / ID');},
dpc(d){d.r(17,89,460,34,soil);d.r(98,97,150,18,concrete,ink);d.r(150,16,46,80,concrete,ink);for(let y=29;y<95;y+=12)d.l(150,y,196,y,muted,.7);d.l(147,51,199,51,blue,3);d.r(196,57,270,13,concrete,ink);d.l(198,74,466,74,blue,2);d.r(196,76,270,13,'#d9c09b');d.t(15,43,'DPC');d.a(55,51,146,51);d.t(250,34,'Ground floor');d.t(250,92,'DPM / backfill');d.a(320,91,320,74);},
groundslab(d){let y=16;for(const [h,col,t] of [[24,concrete,'Concrete slab / steel as designed'],[4,blue,'Damp-proof membrane'],[10,'#e2d3b8','Blinding if specified'],[25,'#c6b28f','Compacted granular sub-base'],[35,soil,'Prepared ground']]){d.r(20,y,255,h,col,ink,.4);d.t(286,y+Math.max(0,(h-9)/2),t,9);y+=h;}d.l(25,31,270,31,steel,1.5);},
drain(d){d.r(20,60,450,64,soil);d.r(100,15,50,85,concrete,ink);d.r(65,100,120,16,concrete,ink);d.l(150,52,455,73,blue,2);d.a(180,48,265,56);d.r(326,48,42,70,pale,ink);d.l(212,99,346,109,steel,5);d.t(17,2,'Slope away from wall');d.t(228,30,'Surface runoff');d.t(375,83,'Inspection access');d.t(203,112,'Drain to approved outlet',8);},
frame(d){for(let x of [80,245,410]){d.r(x,15,15,101,concrete,ink);d.r(x-17,116,49,8,concrete,ink);}for(let y of [15,63])d.r(80,y,345,13,concrete,ink);d.l(95,73,245,110,blue,1.3);d.l(260,73,410,110,blue,1.3);d.t(12,15,'Beam / slab');d.t(12,82,'Column');d.t(277,40,'Coordinated openings');d.t(271,112,'Temporary stability');},
wall(d){d.r(45,7,388,115,'#ddc7a5',ink);for(let y=23;y<122;y+=16){d.l(45,y,433,y,muted,.6);for(let x=45+((y/16|0)%2?28:0);x<433;x+=58)d.l(x,y-16,x,y,muted,.6);}d.r(174,45,130,77,white,ink);d.r(156,34,166,12,concrete,ink);d.t(326,34,'Designed lintel');d.a(324,46,309,40);d.t(202,70,'Opening');d.t(52,108,'Bonded masonry',8);},
roof(d){d.r(75,95,340,27,concrete,ink);d.p([[40,94],[245,8],[450,94]],null,ink,2);d.l(75,94,415,94,wood,3);d.l(245,8,245,94,wood,2);d.l(150,94,245,8,wood,2);d.l(340,94,245,8,wood,2);d.t(335,12,'Roof covering');d.a(398,29,378,63);d.t(15,110,'Wall plate');d.t(200,100,'Truss / framing');},
mep(d){d.r(30,14,430,100,pale,ink);d.r(192,14,14,100,concrete,ink);d.r(30,61,430,12,concrete,ink);d.l(51,29,177,29,blue,2);d.l(177,29,177,91,blue,2);d.l(177,91,110,91,blue,2);d.c(110,91,5,blue);d.l(225,91,401,91,'#b57937',3);d.l(401,91,401,36,'#b57937',3);d.c(401,36,5,'#b57937');d.t(46,36,'Electrical route');d.t(232,80,'Pipe route');d.t(224,3,'Coordinate before casting');},
finish(d){d.r(38,12,65,100,concrete,ink);for(const [x,w,c] of [[103,12,'#d6b992'],[115,8,'#e1d5bf'],[123,7,blue],[130,18,'#e6e9ed']])d.r(x,12,w,100,c,ink);d.t(170,10,'Structural substrate');d.a(164,23,81,23);d.t(170,40,'Screed / plaster as specified');d.a(163,51,110,51);d.t(170,72,'Waterproofing where required');d.a(164,83,125,83);d.t(170,101,'Finish layer');d.a(164,109,140,109);},
handover(d){d.r(45,6,190,115,white,blue);d.r(96,2,80,14,concrete,ink);for(let i=0;i<5;i++){const y=23+i*18;d.r(57,y,11,11,null,blue);d.l(59,y+5,62,y+9,blue);d.l(62,y+9,67,y+2,blue);d.l(78,y+6,214,y+6,muted,.9);}d.t(255,14,'Inspection and test records');d.t(255,38,'Approved drawings');d.t(255,62,'As-built information');d.t(255,86,'Snagging and sign-off');}
};
function diagram(p,kind,y){
 p.rect(M,y,CW,154,pale);
 const x=M+13,top=y+10;
 const d={r:(a,b,w,h,f,s,l)=>p.rect(x+a,top+b,w,h,f,s,l),l:(a,b,c,e,f,g)=>p.line(x+a,top+b,x+c,top+e,f,g),p:(pts,f,s,l)=>p.poly(pts.map(([a,b])=>[x+a,top+b]),f,s,l),c:(a,b,r,f,s)=>p.circle(x+a,top+b,r,f,s),t:(a,b,t,size=9,bold=false)=>p.text(x+a,top+b,t,size,ink,bold),a:(a,b,c,e,f,l)=>p.arrow(x+a,top+b,x+c,top+e,f,l)};
 if(!diagrams[kind])throw Error('Missing figure '+kind);
 diagrams[kind](d);
 p.text(M+12,y+139,'ILLUSTRATION  |  Conceptual schematic - not to scale or for construction.',8,muted);
 return y+168;
}
function pageHeader(p,number,kicker){
 p.rect(0,0,W,7,gold);p.logo(M,9,47,37.6);p.text(M+54,19,'TW&D ENGINEERING CONSULT & SERVICES LTD',10,navy,true);p.text(M+54,34,'CONSTRUCTION KNOWLEDGE CENTRE  /  '+kicker,8,muted,true);
 p.line(M,49,W-M,49,'#cdd9e3',.8);
 p.line(M,799,W-M,799,'#cdd9e3',.7);p.text(M,810,'Educational handbook  |  twdengineeringconsult.com',8,muted);p.text(W-M-35,810,String(number).padStart(2,'0'),9,navy,true);
}
function cover(title,subtitle,count){
 const p=new Page();p.rect(0,0,W,H,navy);p.rect(0,0,W,10,gold);p.logo(W-M-90,22,90,72);p.text(M,47,'TW&D ENGINEERING CONSULT & SERVICES LTD',11,white,true);p.text(M,65,'RC 1730471  |  IBADAN, NIGERIA',9,'#c9dce9');
 p.text(M,124,'CONSTRUCTION KNOWLEDGE CENTRE',10,'#e2bb63',true);
 let y=p.block(M,154,title,CW,34,39,white,true);y=p.block(M,y+18,subtitle,CW,14,20,'#d3e3ef');p.rect(M,340,CW,154,'#edf3f8');diagram(p,'load',340);
 p.rect(M,524,CW,100,'#234969');p.text(M+15,538,count+' instructional lessons  /  Illustrated learning edition',13,white,true);
 p.block(M+15,562,'For students, site supervisors, tradespeople and project owners. Understand the methods, decisions and inspection points from setting out to final handover.',CW-30,10.5,15,'#e0ecf6');
 p.block(M,656,'IMPORTANT: This handbook is education, not project-specific structural or geotechnical design, construction approval, or a substitute for competent supervision. Follow the approved design, local regulations and temporary works plans.',CW,11,16,'#d3e3ef');
 p.text(M,784,'December 2026  |  twdengineeringconsult.com',10,'#d3e3ef');return p;
}
function lessonPage(ch,lesson,index,pageNo){
 const p=new Page();pageHeader(p,pageNo,ch.title.toUpperCase());
 let y=p.block(M,64,lesson[0],CW,23,27,navy,true);
 p.text(M,y+5,'LESSON '+String(index+1).padStart(2,'0')+'  |  PRINCIPLES, METHOD AND CHECKS',8.5,blue,true);y+=23;
 y=diagram(p,lesson[1],y);
 for(const [title,body] of lesson[2]){
  p.text(M,y,title,12,navy,true);y+=18;
  y=p.block(M,y,body,CW,10.5,14,ink)+10;
 }
 const checks=lesson[3].flatMap(s=>wrap(s,CW-36,9.5));
 const boxH=32+checks.length*13;
 p.rect(M,y,CW,boxH,'#edf3f8');p.text(M+12,y+9,'SITE CHECKPOINTS',9.5,navy,true);
 let cy=y+25;for(const check of lesson[3]){p.rect(M+12,cy+3,5,5,gold);cy=p.block(M+24,cy,check,CW-36,9.5,13,ink);}
 if(y+boxH>787)throw Error('Page overflow: '+lesson[0]+' at '+(y+boxH));return p;
}
function contents(selection){
 const p=new Page();pageHeader(p,2,'CONTENTS');
 p.text(M,68,'Contents and learning route',25,navy,true);
 p.block(M,110,'Study the chapters in sequence or open the construction stage that you need. All figures are explanatory, not dimensioned working drawings.',CW,11,16,muted);
 let y=162,num=3;
 for(const entry of selection){
  p.rect(M,y,CW,48,pale);p.text(M+12,y+8,entry.ch.title,12,navy,true);p.text(M+12,y+25,entry.lessons.length+' lesson'+(entry.lessons.length===1?'':'s'),9,muted);p.text(W-M-52,y+16,String(num),12,blue,true);num+=entry.lessons.length;y+=56;
 }
 p.text(M,y+12,'Reference notes and further study',12,navy,true);p.text(W-M-52,y+12,String(num),12,blue,true);
 return p;
}
function referencePage(num){
 const p=new Page();pageHeader(p,num,'REFERENCES');
 p.text(M,65,'Further study and safe use',24,navy,true);
 let y=p.block(M,110,'These public resources informed the general educational principles in this handbook. International references are learning resources, not a claim that foreign codes govern a Nigerian project.',CW,11,15,muted)+16;
 for(const [title,url,description] of references){
  y=p.block(M,y,title,CW,11,15,navy,true);
  y=p.block(M,y+2,description,CW,9.8,13,ink);
  y=p.block(M,y+2,url,CW,8.5,11,blue)+13;
 }
 y=p.block(M,y+7,'Use the project-adopted building regulations, structural and geotechnical standards, material specifications, inspection plan and qualified professionals. The examples do not prescribe minimum sizes, bar spacings, prop spacing or safe excavation geometry.',CW,10.5,14,ink);
 if(y>786)throw Error('References overflow');return p;
}
function pdf(pages,title,photo=null){
 const objects=['<< /Type /Catalog /Pages 2 0 R >>','', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'];
 const logoHex=Array.from(atob(TWD_LOGO_BASE64),ch=>ch.charCodeAt(0).toString(16).padStart(2,'0')).join('')+'>';
 const logoId=objects.length+1;objects.push('<< /Type /XObject /Subtype /Image /Width 560 /Height 448 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter [/ASCIIHexDecode /DCTDecode] /Length '+logoHex.length+' >>\nstream\n'+logoHex+'\nendstream');
 let photoResource=' /XObject << /TwdLogo '+logoId+' 0 R';
 if(photo&&Number.isInteger(photo.width)&&Number.isInteger(photo.height)&&/^[a-f0-9]+>$/.test(photo.hex)){const id=objects.length+1;objects.push('<< /Type /XObject /Subtype /Image /Width '+photo.width+' /Height '+photo.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter [/ASCIIHexDecode /DCTDecode] /Length '+photo.hex.length+' >>\nstream\n'+photo.hex+'\nendstream');photoResource+=' /SitePhoto '+id+' 0 R';}
 photoResource+=' >>';
 const kids=[];
 for(const p of pages){
  const content=p.ops.join('\n')+'\n',id=objects.length+1,kid=id+1;
  objects.push('<< /Length '+content.length+' >>\nstream\n'+content+'endstream');
  objects.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+W+' '+H+'] /Resources << /Font << /F1 3 0 R /F2 4 0 R >>'+photoResource+' >> /Contents '+id+' 0 R >>');kids.push(kid+' 0 R');
 }
 objects[1]='<< /Type /Pages /Kids ['+kids.join(' ')+'] /Count '+pages.length+' >>';
 const info=objects.length+1;objects.push('<< /Title ('+esc(title)+') /Author (TW&D Engineering Consult & Services Ltd) /Subject (Illustrated construction education) /Creator (TW&D Knowledge Centre) >>');
 let file='%PDF-1.4\n%TW-D\n',offsets=[0];
 objects.forEach((object,i)=>{offsets.push(file.length);file+=(i+1)+' 0 obj\n'+object+'\nendobj\n';});
 const xref=file.length;file+='xref\n0 '+offsets.length+'\n0000000000 65535 f \n'+offsets.slice(1).map(x=>String(x).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+offsets.length+' /Root 1 0 R /Info '+info+' 0 R >>\nstartxref\n'+xref+'\n%%EOF\n';
 return new TextEncoder().encode(file);
}
export function buildBook(chapterId='all',lessonIndex=null){
 const selected=chapterId==='all'?chapters:chapters.filter(c=>c.id===chapterId);
 if(!selected.length)throw Error('Unknown chapter');
 if(lessonIndex!==null&&(selected.length!==1||!Number.isInteger(lessonIndex)||!selected[0].pages[lessonIndex]))throw Error('Unknown lesson');
 const selection=selected.map(ch=>({ch,lessons:lessonIndex===null?ch.pages:[ch.pages[lessonIndex]]}));
 const count=selection.reduce((sum,e)=>sum+e.lessons.length,0);
 const title=chapterId==='all'?'Building Construction: From Setting Out to Handover':lessonIndex===null?selected[0].title:selected[0].pages[lessonIndex][0];
 const pages=[cover(title,'A practical illustrated handbook for understanding building works.',count),contents(selection)];
 let number=3;for(const {ch,lessons} of selection){for(const lesson of lessons){pages.push(lessonPage(ch,lesson,ch.pages.indexOf(lesson),number++));}}
 pages.push(referencePage(number));
 return {bytes:pdf(pages,title),pages:pages.length,filename:'TWD-'+chapterId+(lessonIndex!==null?'-lesson-'+(lessonIndex+1):chapterId==='all'?'-construction-handbook':'')+'.pdf'};
}

// The teaching class uses the same vector figure library as the existing handbook.
export function trainingFigure(kind){
 const escape=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
 const pieces=[];const d={r:(x,y,w,h,f,s,l)=>pieces.push('<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+(f||'none')+'" stroke="'+(s||'none')+'" stroke-width="'+(l||.7)+'"/>'),l:(x,y,x2,y2,s,l)=>pieces.push('<line x1="'+x+'" y1="'+y+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(s||ink)+'" stroke-width="'+(l||1)+'"/>'),p:(pts,f,s,l)=>pieces.push('<polygon points="'+pts.map(v=>v.join(',')).join(' ')+'" fill="'+(f||'none')+'" stroke="'+(s||ink)+'" stroke-width="'+(l||1)+'"/>'),c:(x,y,r,f,s)=>pieces.push('<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(f||'none')+'" stroke="'+(s||ink)+'"/>'),t:(x,y,t,size=9,bold=false)=>pieces.push('<text x="'+x+'" y="'+(y+size)+'" font-size="'+size+'" font-weight="'+(bold?'700':'400')+'" fill="'+ink+'">'+escape(t)+'</text>'),a:(x,y,x2,y2,s,l)=>{d.l(x,y,x2,y2,s||blue,l||1.5);const a=Math.atan2(y2-y,x2-x);d.p([[x2,y2],[x2-7*Math.cos(a-.45),y2-7*Math.sin(a-.45)],[x2-7*Math.cos(a+.45),y2-7*Math.sin(a+.45)]],s||blue,s||blue,.5)}};
 if(!diagrams[kind])throw Error('Unknown figure');diagrams[kind](d);
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 500 142" role="img" aria-label="Conceptual construction diagram" style="display:block;width:100%;height:auto;background:#edf3f8;border-radius:8px" font-family="Arial,sans-serif">'+pieces.join('')+'</svg>';
}
export function buildTrainingCourse(course,photo=null){
 const pages=[];let page,y;
 const start=(section)=>{page=new Page();pages.push(page);pageHeader(page,pages.length,'PRACTICAL TRAINING  /  '+section);y=65;};
 const ensure=h=>{if(y+h>782)start('CONTINUED');};
 const heading=(s,size=15)=>{const h=wrap(s,CW,size,true).length*(size+5);ensure(h+30);y=page.block(M,y,s,CW,size,size+5,navy,true)+8;};
 const para=(s,size=11)=>{for(const line of wrap(s,CW,size)){ensure(size+6);page.text(M,y,line,size,ink);y+=size+5;}y+=10;};
 const bullets=items=>{for(const s of items){const lines=wrap(s,CW-20,11);for(let i=0;i<lines.length;i++){ensure(17);if(i===0)page.rect(M,y+5,5,5,gold);page.text(M+14,y,lines[i],11,ink);y+=16;}y+=5;}};
 start('CLASS OVERVIEW');
 heading(course.title,27);para('Level: '+course.level+' | Practical construction class | Nigeria',10);
 if(photo&&photo.width>0&&photo.height>0){const height=Math.min(190,CW*photo.height/photo.width),width=height*photo.width/photo.height;ensure(height+32);page.ops.push('q '+n(width)+' 0 0 '+n(height)+' '+n(M+(CW-width)/2)+' '+n(H-y-height)+' cm /SitePhoto Do Q');y+=height+5;para('Company website reference photograph. Site context only; not proof of the exact activity described.',9);}
 else{ensure(168);y=diagram(page,course.figure,y);}
 heading('What this means');para(course.meaning);heading('Why it matters');para(course.why);heading('Learning objectives');bullets(course.objectives);
 start('PRACTICAL SITE METHOD');heading('Tools and materials',20);para(course.tools);heading('Step-by-step procedure');course.steps.forEach(([t,b],i)=>{heading((i+1)+'. '+t,13);para(b);});heading('Safety and stop-work points');para(course.safety);
 start('WORKED EXAMPLE');heading('See how it works',21);ensure(168);y=diagram(page,course.figure,y);
 heading('Nigerian site scenario');para(course.example);heading('Simple calculation / practical exercise');para(course.worked);heading('Common mistakes');bullets(course.mistakes);
 start('REVISION AND GLOSSARY');heading('Technical words in plain English',20);for(const [term,meaning] of course.terms){heading(term,12);para(meaning);}
 heading('Practice questions');course.quiz.forEach(([q],i)=>para((i+1)+'. '+q));heading('Answer key');course.quiz.forEach(([,a],i)=>para((i+1)+'. '+a));heading('Professional use');para('For education only. Examples are hypothetical, not design instructions. Use approved drawings, project specifications, relevant Nigerian requirements, qualified professionals and competent supervision.');para('TW&D Engineering Consult & Services Ltd | RC 1730471 | +234 803 577 4420 | contacts@twdengineeringconsult.com | twdengineeringconsult.com',10);
 return {bytes:pdf(pages,course.title,photo),pages:pages.length,filename:'TWD-Class-'+course.id+'.pdf'};
}

export function buildTutorNotes(title,messages){
 const pages=[];let p,y;function start(){p=new Page();pages.push(p);pageHeader(p,pages.length,'AI STUDY NOTES');y=66;}
 function line(s,size=11,bold=false){for(const t of wrap(s,CW,size,bold)){if(y+size+6>782)start();p.text(M,y,t,size,bold?navy:ink,bold);y+=size+6;}y+=8;}
 start();line(title,22,true);line('AI-assisted study notes. Review against official class material and qualified professional guidance. Not a design or certification.',10);
 for(const m of messages){line(m.role==='user'?'Learner question':'AI tutor explanation',13,true);for(const paragraph of String(m.content).split(/\n+/))if(paragraph.trim())line(paragraph);}
 line('TW&D ENGINEERING CONSULT & SERVICES LTD | RC 1730471 | twdengineeringconsult.com',9);
 return {bytes:pdf(pages,title),pages:pages.length,filename:'TWD-AI-study-notes.pdf'};
}
