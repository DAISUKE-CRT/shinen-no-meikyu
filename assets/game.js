"use strict";
window.onerror=function(m,s,l){var e=document.getElementById('errbox');e.style.display='block';e.textContent='エラー: '+m+' ('+l+')'; if(typeof recordBattleError==='function') recordBattleError(m+' ('+l+')');};
window.addEventListener('unhandledrejection',function(ev){var e=document.getElementById('errbox');e.style.display='block';e.textContent='エラー: '+(ev.reason&&ev.reason.message||ev.reason); if(typeof recordBattleError==='function') recordBattleError(ev.reason&&ev.reason.message||ev.reason);});

function pickArr(a){ return a[Math.floor(Math.random()*a.length)]; }
function rollAppearance(){
  var gender=Math.random()<0.56?'female':'male';
  var beast=null; var br=Math.random();
  if(br<0.40) beast=pickArr(['cat','fox','rabbit','dog','horn']);
  if(beast&&(beast==='cat'||beast==='rabbit')&&Math.random()<0.68) gender='female';
  var hairStyle;
  if(gender==='female') hairStyle=pickArr(['long','twin','pony','bob','longwave','long','twin']);
  else hairStyle=pickArr(['short','spiky','messy','short','spiky','pony']);
  if(beast==='fox') hairStyle=pickArr(['long','longwave','pony']);
  return {gender:gender, beast:beast, hair:pickArr(HAIR_PALETTES), eye:pickArr(EYE_COLORS), skin:pickArr(SKIN_TONES), hairStyle:hairStyle};
}
function appearanceLabel(app){
  if(!app) return '';
  var g=app.gender==='female'?'女性':'男性';
  if(!app.beast) return g;
  var bm={cat:'猫耳獣人',fox:'狐耳獣人',rabbit:'うさ耳獣人',dog:'犬耳獣人',horn:'竜角獣人'}[app.beast]||'獣人';
  return g+'・'+bm;
}
function defaultAppearance(kind){

  var seed=(kind||'').split('').reduce(function(a,c){return a+c.charCodeAt(0);},0);
  var hair=HAIR_PALETTES[seed%HAIR_PALETTES.length];
  var isF=(seed%3===0);
  return {gender:isF?'female':'male', beast:(seed%5===0?'cat':null), hair:hair, eye:EYE_COLORS[seed%EYE_COLORS.length], skin:SKIN_TONES[seed%SKIN_TONES.length], hairStyle:isF?'long':'spiky'};
}
function pxRect(x,y,w,h,c,o){
  return '<rect x="'+(x*4)+'" y="'+(y*4)+'" width="'+(w*4)+'" height="'+(h*4)+'" fill="'+c+'"'+(o?' opacity="'+o+'"':'')+'/>';
}

function animeFace(kind, app){

  if(!app||!app.hair) app=defaultAppearance(kind);
  var hair=app.hair, eye=app.eye, skin=app.skin, female=app.gender==='female';
  var cloth=JOB_CLOTH[kind]||'#475569', clothD=JOB_CLOTH_DARK[kind]||'#1e293b';
  var OUT='#181020', GOLD='#f0c040', SILV='#d8dee8', SILVD='#8a94a8', s='';
  function R(x,y,w,h,c,o){ s+='<rect x="'+(x*4)+'" y="'+(y*4)+'" width="'+(w*4)+'" height="'+(h*4)+'" fill="'+c+'"'+(o?' opacity="'+o+'"':'')+'/>'; }
  s='<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">';

  R(0,0,16,16,'#241b3d'); R(4,15,8,1,'#100b1e');
  var robe=(kind==='priest'||kind==='mage');

  if(app.beast==='rabbit'){ R(4,0,2,4,hair.main); R(10,0,2,4,hair.main); R(5,1,1,2,'#ffb3c6'); R(10,1,1,2,'#ffb3c6'); }

  if(app.hairStyle==='long'||app.hairStyle==='longwave'){ R(3,3,2,9,hair.main); R(11,3,2,9,hair.main); R(3,11,2,1,hair.dark); R(11,11,2,1,hair.dark); }
  else if(app.hairStyle==='twin'){ R(1,5,3,8,hair.main); R(12,5,3,8,hair.main); R(1,12,3,1,hair.dark); R(12,12,3,1,hair.dark); R(2,4,2,2,'#ff5d8f'); R(12,4,2,2,'#ff5d8f'); }
  else if(app.hairStyle==='pony'){ R(11,2,3,7,hair.main); R(11,8,3,1,hair.dark); }

  if(robe){
    R(4,11,8,3,cloth); R(4,13,8,1,clothD); R(3,14,10,1,cloth);
    R(4,15,3,1,'#2a1c14'); R(9,15,3,1,'#2a1c14');
  } else {
    if(female){ R(5,11,2,2,skin); R(9,11,2,2,skin); R(4,11,8,1,cloth); }
    else { R(5,11,2,2,clothD); R(9,11,2,2,clothD); }
    R(4,13,3,2,'#2a1c14'); R(9,13,3,2,'#2a1c14');
  }

  R(4,8,8,3,cloth); R(4,10,8,1,clothD);
  R(7,10,2,1,GOLD);
  if(female&&!robe){ R(4,11,8,1,cloth); }
  if(kind==='knight'){ R(4,8,8,2,SILV); R(4,10,8,1,SILVD); R(7,8,2,2,'#e63950'); }
  if(kind==='warrior'){ R(3,8,3,2,SILVD); R(10,8,3,2,SILVD); R(6,8,4,2,SILV); R(7,9,2,1,GOLD); }
  if(kind==='priest'){ R(7,8,2,3,GOLD); R(6,9,4,1,GOLD); }
  if(kind==='mage'){ R(7,8,2,2,'#c9b8ff'); R(5,10,6,1,clothD); }
  if(kind==='samurai'){ R(4,10,8,1,'#f1f5f9'); R(7,8,2,2,'#f1f5f9'); }
  if(kind==='thief'){ R(6,8,1,3,GOLD); }
  if(kind==='fighter'){ R(5,8,6,2,skin); R(4,10,8,1,'#7f1d1d'); R(7,10,2,1,GOLD); }
  if(kind==='ninja'){ R(4,8,8,3,'#27272a'); R(7,8,2,3,'#3f3f46'); R(6,9,4,1,GOLD); }

  R(2,8,2,3,cloth); R(2,11,2,1,skin);
  R(12,8,2,3,cloth); R(12,11,2,1,skin);
  if(kind==='fighter'){ R(1,10,3,2,'#dc2626'); R(12,10,3,2,'#dc2626'); }
  if(kind==='knight'){ R(2,8,2,3,SILVD); }

  if(kind==='warrior'){ R(14,3,1,6,SILV); R(14,2,1,1,'#ffffff'); R(13,9,3,1,GOLD); R(14,10,1,2,'#5a3a1a');
    R(0,8,2,5,SILVD); R(0,9,2,3,'#e63950'); }
  if(kind==='knight'){ R(0,7,3,6,SILVD); R(1,8,1,4,SILV); R(1,9,1,2,'#e63950'); R(0,10,3,1,'#e63950');
    R(14,4,1,5,SILV); R(13,9,3,1,GOLD); R(14,10,1,2,'#5a3a1a'); }
  if(kind==='priest'){ R(14,2,1,11,'#8a6d2f'); R(13,1,3,2,GOLD); R(14,1,1,1,'#fff3a0'); }
  if(kind==='mage'){ R(1,2,1,11,'#5a3a1a'); R(0,0,3,2,'#7c3aed'); R(1,0,1,1,'#c9b8ff'); }
  if(kind==='thief'){ R(14,9,1,3,SILV); R(13,12,2,1,'#5a3a1a'); }
  if(kind==='samurai'){ R(14,3,1,7,'#e8ecf4'); R(13,10,3,1,'#1e293b'); R(14,11,1,1,'#5a3a1a'); }
  if(kind==='ninja'){ R(13,10,3,1,SILV); R(14,9,1,3,SILV); }

  R(7,7,2,1,skin);
  R(4,2,8,5,skin);
  R(4,2,1,5,OUT); R(11,2,1,5,OUT); R(4,7,8,1,OUT);
  R(5,5,1,1,'#ff9eb5', female?0.9:0.45); R(10,5,1,1,'#ff9eb5', female?0.9:0.45);
  function eyeAt(ex){
    R(ex,4,1,2,eye); R(ex,5,1,1,OUT);
    s+='<rect x="'+(ex*4+1)+'" y="'+(4*4+1)+'" width="2" height="2" fill="#ffffff"/>';
    if(female){ R(ex-1,4,1,1,OUT); R(ex+1,4,1,1,OUT); }
  }
  eyeAt(5); eyeAt(10);
  if(kind==='ninja'){ R(4,5,8,2,'#17172a'); R(7,6,2,1,GOLD); }
  else if(female){ R(7,6,2,1,'#e85d7a'); }
  else { R(7,6,2,1,'#7a2e22'); }

  if(app.hairStyle==='bob'){
    R(3,1,10,2,hair.main); R(3,1,10,1,hair.light); R(3,3,2,6,hair.main); R(11,3,2,6,hair.main); R(6,3,2,1,hair.main); R(9,3,2,1,hair.main);
  } else if(app.hairStyle==='spiky'){
    R(3,1,10,2,hair.main); R(4,0,2,1,hair.main); R(7,0,2,1,hair.main); R(10,0,2,1,hair.main); R(4,1,4,1,hair.light); R(5,3,2,1,hair.main); R(9,3,2,1,hair.main);
  } else if(app.hairStyle==='messy'){
    R(3,1,10,2,hair.main); R(4,0,3,1,hair.main); R(9,0,3,1,hair.main); R(4,1,5,1,hair.light); R(5,3,2,1,hair.main); R(8,3,2,1,hair.main);
  } else {
    R(3,1,10,2,hair.main); R(3,1,10,1,hair.light); R(7,3,2,1,hair.main); R(10,3,1,1,hair.main);
    if(female){ R(10,2,2,1,'#ff5d8f'); R(10,2,1,1,'#ffe98a'); }
  }
  if(kind==='fighter'){ R(3,3,10,1,'#dc2626'); R(13,3,2,1,'#dc2626'); }
  if(kind==='thief'){ R(3,2,10,2,'#14532d'); R(3,2,10,1,'#1d7a44'); }
  if(kind==='samurai'){ R(7,0,2,1,hair.dark); }
  if(kind==='priest'){ R(3,2,10,1,GOLD); R(7,1,2,1,'#ff5d73'); }
  if(kind==='knight'){ R(3,1,10,1,SILV); R(7,0,2,1,'#e63950'); }
  if(kind==='mage'){ R(7,0,2,1,'#2e1065'); R(5,0,6,1,'#2e1065'); R(4,1,8,1,'#7c3aed'); R(2,2,12,1,'#2e1065'); }
  if(kind==='warrior'){ R(3,1,10,1,SILV); R(3,0,2,1,SILVD); R(11,0,2,1,SILVD); }

  if(app.beast==='cat'){ R(3,0,3,2,hair.main); R(10,0,3,2,hair.main); R(4,1,1,1,'#ffb3c6'); R(11,1,1,1,'#ffb3c6'); }
  else if(app.beast==='fox'){ R(2,0,3,3,hair.main); R(11,0,3,3,hair.main); R(3,1,1,2,'#fff1f2'); R(12,1,1,2,'#fff1f2'); }
  else if(app.beast==='dog'){ R(2,3,2,5,hair.dark); R(12,3,2,5,hair.dark); }
  else if(app.beast==='horn'){ R(3,0,2,2,'#fde68a'); R(11,0,2,2,'#fde68a'); }
  s+='</svg>';
  return s;
}
/* 顔SVGは文字列キャッシュ（第3弾）：renderParty はコマンド選択や被弾のたびに
   呼ばれ、その都度3人分のSVG（各約100要素）を生成し直していた。
   見た目が同じ間は文字列を使い回し、DOM生成の山を減らす */
var partyFaceCache={};
function partyFace(kind, app){
  if(!app||!app.hair) app=defaultAppearance(kind);
  var key=kind+'|'+app.gender+'|'+(app.beast||'')+'|'+app.hairStyle+'|'
    +app.hair.main+app.hair.dark+app.hair.light+'|'+app.eye+'|'+app.skin;
  var hit=partyFaceCache[key];
  if(hit) return hit;
  if(Object.keys(partyFaceCache).length>64) partyFaceCache={};
  var svg=animeFace(kind, app);
  partyFaceCache[key]=svg;
  return svg;
}

var foeFaceCache={};
function foeFace(type){
  if(foeFaceCache[type]) return foeFaceCache[type];
  var svg=foeFaceBuild(type);
  foeFaceCache[type]=svg;
  return svg;
}
function foeFaceBuild(type){

  function R(x,y,w,h,c,o){ return '<rect x="'+(x*5)+'" y="'+(y*5)+'" width="'+(w*5)+'" height="'+(h*5)+'" fill="'+c+'"'+(o?' opacity="'+o+'"':'')+'/>'; }
  function D(x,y,w,h){ return '<rect x="'+(x*5)+'" y="'+(y*5)+'" width="'+(w*5)+'" height="'+(h*5)+'" fill="url(#dt)"/>'; }
  function W(bg, body){ return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">'+PXDOT+'<rect width="100" height="100" fill="'+bg+'"/>'+body+'</svg>'; }
  var SH=R(3,19,14,1,'#000000',0.4);
  if(type==='ghost') return W('#05060a', SH
   +R(6,2,8,3,'#d8dcc8')+R(5,4,10,12,'#d8dcc8')+D(10,4,5,12)
   +R(5,16,3,2,'#d8dcc8')+R(9,16,3,3,'#d8dcc8')+R(13,16,3,2,'#d8dcc8')
   +R(3,8,2,5,'#c9cdbc')+R(15,8,2,5,'#c9cdbc')
   +R(7,6,2,3,'#05050a')+R(12,6,2,3,'#05050a')+R(8,7,1,1,'#e02030')+R(13,7,1,1,'#e02030')
   +R(7,10,1,4,'#a01020')+R(13,10,1,3,'#a01020')
   +R(9,11,3,3,'#1a0206')+R(10,11,1,1,'#d8dcc8')+R(6,13,2,1,'#7a1018'));
  if(type==='skeleton') return W('#070502', SH
   +R(6,1,8,6,'#c8b888')+D(10,1,4,6)+R(11,2,1,2,'#3a3226')+R(7,3,1,1,'#3a3226')
   +R(7,3,2,3,'#05050a')+R(12,3,2,3,'#05050a')+R(8,4,1,1,'#e02030')+R(13,4,1,1,'#e02030')
   +R(9,6,2,1,'#05050a')+R(7,7,6,2,'#c8b888')+R(8,7,1,2,'#06060a')+R(10,7,1,2,'#06060a')+R(12,7,1,2,'#06060a')
   +R(9,9,2,8,'#b3a075')+R(6,10,8,1,'#c8b888')+R(6,12,8,1,'#c8b888')+R(7,14,6,1,'#c8b888')+R(8,16,4,1,'#b3a075')
   +R(4,10,2,6,'#c8b888')+R(3,16,2,1,'#c8b888')
   +R(14,10,2,5,'#c8b888')+R(16,5,1,10,'#b9c2d4')+R(15,15,3,1,'#8a6d2f')
   +R(7,17,2,2,'#c8b888')+R(11,17,2,2,'#c8b888')+R(6,19,3,1,'#c8b888')+R(11,19,3,1,'#c8b888'));
  if(type==='spider') return W('#040604', SH
   +R(1,5,5,1,'#1c1e26')+R(1,5,1,5,'#1c1e26')+R(14,5,5,1,'#1c1e26')+R(18,5,1,5,'#1c1e26')
   +R(0,10,5,1,'#1c1e26')+R(15,10,5,1,'#1c1e26')+R(1,15,5,1,'#1c1e26')+R(1,15,1,4,'#1c1e26')+R(14,15,5,1,'#1c1e26')+R(18,15,1,4,'#1c1e26')
   +R(5,7,10,9,'#23242e')+D(10,7,5,9)
   +R(7,8,6,6,'#cbb59a')+D(10,8,3,6)
   +R(7,9,1,1,'#c01020')+R(9,9,2,1,'#e02030')+R(12,9,1,1,'#c01020')+R(8,11,1,1,'#8a0a14')+R(11,11,1,1,'#8a0a14')
   +R(8,13,4,1,'#1a0206')+R(8,13,1,2,'#e8e4d0')+R(11,13,1,2,'#e8e4d0')+R(9,14,1,2,'#a01020'));
  if(type==='cultist') return W('#06030a', SH
   +R(7,5,6,4,'#2c1038')+R(6,9,8,5,'#2c1038')+R(5,14,10,5,'#2c1038')+D(10,9,5,10)
   +R(6,1,8,4,'#24102e')+R(9,2,2,3,'#c01020')+R(8,3,4,1,'#c01020')
   +R(7,3,6,4,'#9aa87c')+R(8,5,1,2,'#05050a')+R(11,5,1,2,'#05050a')+R(8,5,1,1,'#8affc1')+R(11,5,1,1,'#8affc1')
   +R(8,8,4,1,'#24300e')
   +R(4,9,2,6,'#2c1038')+R(14,9,2,6,'#2c1038')+R(3,15,2,2,'#9aa87c')+R(15,14,1,3,'#d8dcc8')+R(15,13,1,1,'#ffc46b'));
  if(type==='zombie') return W('#060806', SH
   +R(6,1,7,6,'#7d8f5a')+D(10,1,3,6)+R(6,1,4,2,'#2e3a1c')+R(11,1,2,3,'#2e3a1c')
   +R(7,3,2,2,'#f2e9a0')+R(11,3,2,3,'#d8dcc8')+R(8,4,1,1,'#101408')+R(12,4,1,1,'#101408')
   +R(7,6,5,1,'#1a0206')+R(9,7,1,2,'#a01020')
   +R(5,7,9,6,'#8a2a30')+R(7,8,3,3,'#7d8f5a')+R(12,10,2,2,'#5c4a3a')
   +R(1,8,4,2,'#7d8f5a')+R(14,8,5,2,'#7d8f5a')+R(1,10,2,1,'#8a2a30')
   +R(6,13,7,4,'#3a3226')+R(6,17,3,2,'#7d8f5a')+R(10,17,3,2,'#5c4a3a')+R(5,19,4,1,'#241a10')+R(10,19,4,1,'#241a10'));
  if(type==='wraith') return W('#04060c', SH
   +R(6,2,8,3,'#3d4a6e')+R(5,5,10,9,'#3d4a6e')+D(10,5,5,9)
   +R(5,14,3,3,'#3d4a6e')+R(9,14,2,2,'#3d4a6e')+R(13,14,3,4,'#3d4a6e')
   +R(7,3,6,4,'#02060c')+R(8,5,2,2,'#aee6ff')+R(12,5,2,2,'#aee6ff')
   +R(3,8,2,6,'#3d4a6e')+R(15,8,2,6,'#3d4a6e')+R(2,14,3,1,'#aee6ff')+R(15,14,3,1,'#aee6ff')
   +R(9,10,2,3,'#02060c')+R(9,13,1,2,'#7fb8d8'));
  if(type==='vampire') return W('#0a0408', SH
   +R(4,4,12,14,'#1c0a14')+R(5,16,10,2,'#1c0a14')
   +R(7,1,6,6,'#d9cfc0')+D(10,1,3,6)+R(7,1,6,2,'#101018')+R(9,0,2,1,'#101018')
   +R(8,4,1,1,'#ff2038')+R(11,4,1,1,'#ff2038')+R(8,6,4,1,'#2a0208')+R(8,6,1,2,'#ffffff')+R(11,6,1,2,'#ffffff')
   +R(7,7,6,6,'#17172a')+R(9,7,2,4,'#e8e4d0')+R(9,9,2,1,'#7a1018')+R(9,11,2,1,'#e8c15a')
   +R(7,13,2,5,'#101018')+R(11,13,2,5,'#101018')+R(6,18,3,1,'#06060a')+R(11,18,3,1,'#06060a'));
  if(type==='mimic') return W('#070402', SH
   +R(2,3,15,4,'#6e4520')+R(2,3,15,1,'#8a5a28')+R(5,4,2,2,'#e02030')+R(12,4,2,2,'#e02030')
   +R(3,7,14,3,'#2a0208')+R(4,7,2,3,'#e8e4d0')+R(7,7,2,3,'#e8e4d0')+R(10,7,2,3,'#e8e4d0')+R(13,7,2,3,'#e8e4d0')+R(15,7,1,2,'#e8e4d0')
   +R(3,10,14,7,'#6e4520')+D(10,10,7,7)+R(8,11,4,3,'#a01020')
   +R(9,9,2,3,'#e8c15a')+R(9,10,2,1,'#241a08')
   +R(5,17,3,2,'#6e4520')+R(12,17,3,2,'#6e4520'));
  if(type==='gargoyle') return W('#050507', SH
   +R(1,4,5,8,'#3a3c44')+R(1,4,5,2,'#23242c')+R(14,4,5,8,'#3a3c44')+R(14,4,5,2,'#23242c')
   +R(7,2,1,2,'#3a3c44')+R(12,2,1,2,'#3a3c44')
   +R(7,3,6,5,'#5a5c66')+D(10,3,3,5)+R(7,5,2,1,'#0c1408')+R(11,5,2,1,'#0c1408')+R(8,5,1,1,'#b6ff5e')+R(11,5,1,1,'#b6ff5e')
   +R(8,7,4,1,'#12060a')
   +R(6,8,8,5,'#5a5c66')+D(10,8,4,5)+R(8,9,4,1,'#2c2e36')
   +R(3,9,3,6,'#4a4c55')+R(14,9,3,6,'#4a4c55')+R(2,15,3,1,'#c8b888')+R(15,15,3,1,'#c8b888')
   +R(6,13,3,4,'#4a4c55')+R(11,13,3,4,'#4a4c55')+R(5,17,4,1,'#c8b888')+R(11,17,4,1,'#c8b888')+R(15,15,4,1,'#3a3c44'));
  if(type==='slime') return W('#08040a', SH
   +R(6,7,8,3,'#8f1224')+R(4,10,12,5,'#8f1224')+R(2,15,16,4,'#7d1430')+D(11,10,5,5)
   +R(5,9,3,2,'#ffb3ba')+R(6,12,2,3,'#ffd9de')+R(12,12,2,3,'#ffd9de')+R(6,13,1,1,'#1a0206')+R(12,13,1,1,'#1a0206')
   +R(8,16,4,1,'#2a0208')+R(4,13,2,2,'#e8b13a')+R(14,14,1,2,'#d9cfc0'));
  if(type==='hellhound') return W('#070302', SH
   +R(6,7,11,5,'#33231c')+D(12,7,5,5)+R(6,5,6,2,'#ff7a1e',0.55)
   +R(2,5,5,5,'#33231c')+R(0,8,3,2,'#241610')+R(3,3,2,3,'#1c130e')+R(3,6,2,2,'#ff7a1e')+R(3,7,1,1,'#1a0500')
   +R(1,10,4,1,'#160402')+R(1,10,1,2,'#e8e4d0')+R(4,10,1,2,'#e8e4d0')
   +R(16,4,3,2,'#241610')+R(18,3,1,2,'#ff7a1e',0.6)
   +R(5,12,2,6,'#241610')+R(8,12,2,6,'#2c1c14')+R(12,12,2,6,'#241610')+R(15,12,2,6,'#2c1c14')
   +R(4,18,3,1,'#0c0705')+R(8,18,3,1,'#0c0705')+R(12,18,3,1,'#0c0705')+R(15,18,3,1,'#0c0705'));
  if(type==='lich') return W('#030408', SH
   +R(6,0,8,2,'#8a6d2f')+R(7,0,1,1,'#8affc1')+R(12,0,1,1,'#ff5d73')
   +R(6,2,8,6,'#c8b888')+D(10,2,4,6)+R(7,4,2,3,'#05050a')+R(12,4,2,3,'#05050a')+R(8,5,1,1,'#8affc1')+R(13,5,1,1,'#8affc1')
   +R(7,8,6,1,'#05050a')
   +R(6,9,8,5,'#14202e')+R(5,14,10,5,'#14202e')+D(10,9,5,10)+R(9,11,2,3,'#8affc1',0.8)
   +R(3,10,3,2,'#c8b888')+R(16,4,1,14,'#5a3a1a')+R(15,1,3,3,'#8affc1')+R(16,2,1,1,'#eafff2'));
  if(type==='metal') return W('#060608', SH
   +R(6,7,8,3,'#e8ecf4')+R(4,10,12,5,'#b9c1d4')+R(2,15,16,4,'#8f99b0')+D(11,10,5,5)
   +R(5,9,3,2,'#ffffff')+R(5,12,1,3,'#ffffff')
   +R(6,12,2,3,'#101018')+R(12,12,2,3,'#101018')+R(6,13,1,1,'#aee6ff')+R(12,13,1,1,'#aee6ff')
   +R(8,16,4,1,'#2a2e3c')+R(15,9,1,1,'#e8c15a')+R(3,12,1,1,'#ffffff'));
  if(type==='demon') return W('#0a0203', SH
   +R(1,5,4,8,'#2a0e30')+R(15,5,4,8,'#2a0e30')
   +R(4,0,3,3,'#d8dcc8')+R(13,0,3,3,'#d8dcc8')
   +R(6,2,8,5,'#b03024')+D(10,2,4,5)+R(7,4,2,1,'#ffd34d')+R(12,4,2,1,'#ffd34d')+R(8,6,4,1,'#2a0208')+R(8,6,1,1,'#ffffff')+R(11,6,1,1,'#ffffff')
   +R(5,7,10,6,'#8f1224')+R(6,8,3,4,'#c22a35')+R(11,8,3,4,'#7d1430')+R(9,9,2,2,'#ffd34d')
   +R(2,8,3,6,'#b03024')+R(15,8,3,6,'#b03024')+R(1,14,3,1,'#d8dcc8')+R(16,14,3,1,'#d8dcc8')
   +R(6,13,8,2,'#241118')+R(6,15,3,4,'#7d2430')+R(11,15,3,4,'#7d2430')+R(5,19,4,1,'#0c0508')+R(11,19,4,1,'#0c0508')
   +R(18,3,1,13,'#b9c2d4')+R(17,2,3,2,'#b9c2d4'));
  if(type==='reaper') return W('#020204', SH
   +R(5,1,10,5,'#0c0c12')+R(5,6,10,10,'#101018')+D(10,6,5,10)
   +R(5,16,3,3,'#101018')+R(9,16,2,2,'#101018')+R(13,16,3,4,'#101018')
   +R(7,3,6,5,'#c8b888')+R(8,4,2,2,'#05050a')+R(11,4,2,2,'#05050a')+R(8,5,1,1,'#ff2038')+R(12,5,1,1,'#ff2038')+R(8,7,4,1,'#05050a')
   +R(3,10,2,2,'#c8b888')+R(15,10,2,2,'#c8b888')
   +R(17,2,1,16,'#5a3a1a')+R(10,1,7,2,'#dfe6f2')+R(10,2,4,1,'#b9c2d4'));
  if(type==='fallen') return W('#06060c', SH
   +R(1,3,5,9,'#e8ecf4')+R(1,3,5,2,'#ffffff')+R(14,3,5,9,'#17172a')+R(14,10,5,2,'#241a33')
   +R(8,0,4,1,'#ffd34d')
   +R(7,2,6,5,'#f3e2c8')+R(6,2,8,2,'#e8c15a')+R(6,4,1,4,'#e8c15a')+R(13,4,1,4,'#e8c15a')
   +R(8,4,1,2,'#7a2e22')+R(11,4,1,2,'#7a2e22')+R(9,6,2,1,'#7a2e22')
   +R(6,7,8,8,'#dfe3ea')+D(10,9,4,6)+R(9,7,2,3,'#ffd34d')+R(10,12,3,3,'#17172a',0.75)
   +R(4,8,2,6,'#dfe3ea')+R(14,8,2,6,'#dfe3ea')
   +R(7,15,2,3,'#f3e2c8')+R(11,15,2,3,'#f3e2c8')+R(6,18,3,1,'#e8c15a')+R(11,18,3,1,'#e8c15a')
   +R(17,4,1,13,'#dfe6f2')+R(17,2,1,2,'#ffd34d'));
  if(type==='archdemon') return W('#0a0310', SH
   +R(2,7,3,11,'#3d0208')+R(15,7,3,11,'#3d0208')
   +R(2,0,4,4,'#c8b888')+R(14,0,4,4,'#c8b888')
   +R(6,2,8,6,'#4a1030')+D(10,2,4,6)+R(7,5,2,1,'#ff2038')+R(12,5,2,1,'#ff2038')+R(8,7,4,1,'#0c0208')+R(9,7,1,1,'#ffffff')
   +R(1,7,3,4,'#2a2e3c')+R(16,7,3,4,'#2a2e3c')
   +R(4,8,12,6,'#1f2430')+R(4,8,12,1,'#e8c15a')+R(9,10,3,3,'#ff2038')+R(10,11,1,1,'#ffffff')
   +R(1,11,3,6,'#4a1030')+R(16,11,3,6,'#4a1030')+R(0,17,3,1,'#d8dcc8')+R(17,17,3,1,'#d8dcc8')
   +R(5,14,4,5,'#2a2e3c')+R(11,14,4,5,'#2a2e3c')+R(4,19,5,1,'#0c0c12')+R(11,19,5,1,'#0c0c12')
   +R(18,5,1,13,'#ff5d3a')+R(17,4,3,1,'#e8c15a'));
  if(type==='dragon') return W('#031007', SH
   +R(10,3,7,6,'#5c1220')+R(11,3,1,5,'#c8b888')+R(13,2,1,6,'#c8b888')+R(15,3,1,4,'#c8b888')
   +R(5,10,11,5,'#1e4d2b')+D(10,10,6,5)+R(7,11,5,3,'#c8b888')
   +R(6,7,3,4,'#1e4d2b')+R(2,3,6,5,'#265c34')+R(3,2,2,2,'#c8b888')+R(0,6,3,2,'#265c34')
   +R(3,5,2,1,'#ffd34d')+R(0,8,4,1,'#0c1f10')+R(1,8,1,1,'#ffffff')+R(3,8,1,1,'#ffffff')
   +R(6,15,2,4,'#265c34')+R(5,19,3,1,'#d8dcc8')+R(12,15,2,3,'#265c34')
   +R(15,13,4,3,'#1e4d2b')+R(18,11,2,3,'#7a1018'));
  if(type==='beholder') return W('#08030f', SH
   +R(5,1,1,3,'#5a2a6e')+R(9,0,1,4,'#5a2a6e')+R(14,1,1,3,'#5a2a6e')+R(4,0,2,2,'#8a4a9e')+R(8,0,3,1,'#8a4a9e')+R(13,0,2,2,'#8a4a9e')+R(5,0,1,1,'#ff2038')+R(9,0,1,1,'#ff2038')+R(14,0,1,1,'#ff2038')
   +R(4,4,12,11,'#5a2a6e')+D(11,4,5,11)
   +R(7,6,6,6,'#e8e4d0')+R(9,7,3,4,'#c01020')+R(10,8,1,2,'#0c0208')+R(8,6,1,1,'#ffffff')
   +R(7,13,6,2,'#1a0206')+R(8,13,1,2,'#ffffff')+R(11,13,1,2,'#ffffff')+R(9,14,2,1,'#a01020')
   +R(4,15,2,4,'#4a2060')+R(9,15,2,5,'#4a2060')+R(14,15,2,4,'#4a2060'));
  if(type==='doom') return W('#050308', SH
   +R(2,7,2,12,'#3d0208')+R(16,7,2,12,'#3d0208')
   +R(4,0,3,3,'#e8c15a')+R(13,0,3,3,'#e8c15a')
   +R(6,1,8,6,'#14161f')+R(6,1,8,1,'#2a2e3c')+R(7,4,6,1,'#ff2038')+R(9,4,2,1,'#ffffff')
   +R(1,7,3,4,'#2a2e3c')+R(16,7,3,4,'#2a2e3c')+R(1,7,3,1,'#e8c15a')+R(16,7,3,1,'#e8c15a')
   +R(3,7,14,7,'#1c2029')+R(3,7,14,1,'#e8c15a')+R(9,9,3,3,'#ff2038')+R(10,10,1,1,'#ffffff')+R(3,13,14,1,'#0c0e14')
   +R(1,11,3,6,'#14161f')+R(16,11,3,6,'#14161f')
   +R(5,14,4,5,'#1c2029')+R(11,14,4,5,'#1c2029')+R(4,19,5,1,'#0c0c12')+R(11,19,5,1,'#0c0c12')
   +R(18,5,1,13,'#dfe6f2')+R(17,17,3,1,'#e8c15a')+R(18,3,1,2,'#ffffff'));

  return W('#08030c', SH
   +R(11,0,2,2,'#1c0f2c')+R(9,2,5,2,'#1c0f2c')+R(7,4,8,1,'#1c0f2c')+R(2,5,16,1,'#1c0f2c')+R(2,5,16,1,'#6a0a18')
   +R(5,6,2,9,'#5a5a52')+R(13,6,2,8,'#5a5a52')
   +R(6,6,8,6,'#8aa86c')+D(10,6,4,6)+R(9,9,2,2,'#7a9a58')
   +R(7,8,2,2,'#14041c')+R(11,8,2,2,'#14041c')+R(7,8,1,1,'#ff5d73')+R(12,8,1,1,'#ff5d73')
   +R(7,10,1,3,'#a01020')+R(12,10,1,2,'#a01020')+R(12,11,1,1,'#4a6a2e')
   +R(8,12,4,1,'#1a0206')
   +R(5,12,10,3,'#2a1440')+R(4,15,12,4,'#2a1440')+D(10,12,5,7)
   +R(3,12,2,5,'#2a1440')+R(15,12,2,5,'#2a1440')+R(2,17,2,1,'#8aa86c')
   +R(16,10,3,3,'#8affc1')+R(17,11,1,1,'#eafff2')
   +R(6,19,3,1,'#0c0612')+R(11,19,3,1,'#0c0612'));
}
function titleArtSVG(){
  return '<svg viewBox="0 0 340 190" xmlns="http://www.w3.org/2000/svg">'
  +'<rect width="340" height="190" fill="#0b0714"/>'
  +'<g stroke="#241a33" stroke-width="6"><path d="M0 190 L70 60 L120 190 M340 190 L268 52 L216 190 M120 190 L170 84 L222 190"/></g>'
  +'<path d="M150 190 L170 96 L190 190 Z" fill="#120a1e"/>'
  +'<ellipse cx="170" cy="86" rx="15" ry="17" fill="#ffd9c2" stroke="#0c0c12" stroke-width="3"/>'
  +'<path d="M152 84 Q148 58 170 56 Q192 58 188 86 L180 68 Q170 62 159 70 Z" fill="#d8402e" stroke="#0c0c12" stroke-width="3"/>'
  +'<path d="M196 120 L228 84" stroke="#c0c6d4" stroke-width="6"/><path d="M228 84 l8 -12 l-14 2 Z" fill="#e8c15a" stroke="#0c0c12" stroke-width="2"/>'
  +'<g><ellipse cx="66" cy="66" rx="16" ry="19" fill="#e9edf2" stroke="#0c0c12" stroke-width="3"/><circle cx="61" cy="64" r="2.6" fill="#e63950"/><circle cx="72" cy="64" r="2.6" fill="#e63950"/><ellipse cx="66" cy="76" rx="3.4" ry="5" fill="#5c0a16"/></g>'
  +'<g><ellipse cx="282" cy="58" rx="15" ry="17" fill="#cfe8b8" stroke="#0c0c12" stroke-width="3"/><path d="M266 54 L282 22 L298 54 Z" fill="#241233" stroke="#0c0c12" stroke-width="3"/><circle cx="277" cy="58" r="2.4" fill="#e63950"/><circle cx="288" cy="58" r="2.4" fill="#e63950"/></g>'
  +'<g fill="#ff9a3c"><circle cx="34" cy="130" r="5"/><circle cx="306" cy="126" r="5"/><circle cx="120" cy="36" r="4"/></g>'
  +'<path d="M0 186 Q80 176 170 184 T340 182 L340 190 L0 190 Z" fill="#e63950" opacity=".28"/>'
  +'</svg>';
}
document.getElementById('titleart').innerHTML='<img src="assets/title-art.webp" alt="松明と血痕の石造りの迷宮で、大剣の戦士・フードの魔法使い・僧侶の3人の前に、叫ぶ幽霊と魔女が迫る劇画タッチのイラスト"/>';

var AC=null, master=null, bgmGain=null, bgmOn=false, bgmTimer=null, droneNodes=[];
var battleGain=null, battleOn=false, battleTimer=null, battleStep=0;

var battleFileGain=null, battleFileSource=null, battleUsesFile=false;
var dungeonFileGain=null, dungeonFileSource=null, dungeonUsesFile=false, dungeonSuspended=false;
var dungeonBuffers={}, dungeonStates={};
var exploreSynthOn=false, exploreSynthSuspended=false;
/* 通常戦闘曲：インフェルノのみ「戦闘2」（battle2-loop.mp3）、他難易度は「戦闘1」。
   インフェルノの絶対者アビス・ジャッジ戦は専用曲（doom-loop.mp3、表示「絶対者戦」）。
   曲名は戦闘2と同じ「Iron Golem's Final Stand」だが別曲。
   魔女戦（全難易度）と他難易度の絶対者戦は従来通り「ボス戦」、真ボス戦も不変。
   v16で戦闘2・絶対者戦・真ボス戦はフル尺（各約104秒）の元音源に戻し、
   HTMLAudioElementのストリーミング再生で流す（下のstreamPlay参照）。
   ファイルは焼き込みクロスフェードなし（48kHz MP3）。ループの継ぎ目はデコード後にJSで作る：
   冒頭1.5秒をイントロとして1回だけ流し、本体は「1.5秒地点〜末尾」を
   loopStart/loopEnd のネイティブloopで回す。末尾1.5秒には冒頭1.5秒を等パワー系カーブで
   混ぜ込んであり、末尾の最終サンプル＝冒頭1.5秒直前のサンプルになるため、
   ループで先頭（1.5秒地点）へ戻る瞬間も波形が連続する。
   ※この方式はMP3のエンコーダ遅延／末尾パディング（iOSで約25msの無音が継ぎ目に
     挟まり「プッ」と雑音が入った原因）の影響を受けない：遅延で全体がずれても
     混ぜ込みの対応関係は保たれ、末尾パディングは波形検出で切り落とす。
     タイマーやゲイン自動化にも依存しないので、戦闘中の負荷で隙間もできない。 */
var battleFileBuffers={normal:null,inferno:null}, battleFileStates={normal:'idle',inferno:'idle'};
var doomFileGain=null, doomFileBuffer=null, doomFileSource=null, doomUsesFile=false, doomFileState='idle';
var LOOP_HEAD_SEC=1.5; /* イントロ／クロスフェード長（秒） */
function buildSeamlessLoop(decoded){
  /* デコード済み波形の末尾へ冒頭を混ぜ込み、{buffer, headSec, endSec} を返す。
     第3弾：従来は intro+loop の複製バッファを作っており、デコード直後に
     PCMが2倍（戦闘2・絶対者戦で約80MB）になっていた。今は decoded 自体を
     その場で書き換え、再生は loopStart=headSec / loopEnd=endSec の
     ネイティブloopで行う（冒頭1.5秒はイントロとして1回だけ流れる）。
     保持するPCMは1曲分だけになる。失敗時は全体ネイティブloop */
  try{
    var sr=decoded.sampleRate, n=decoded.length, nch=decoded.numberOfChannels;
    var head=Math.round(LOOP_HEAD_SEC*sr);
    if(n<head*4) return {buffer:decoded, headSec:0, endSec:decoded.duration};
    var chans=[], c, i;
    for(c=0;c<nch;c++) chans.push(decoded.getChannelData(c));
    /* 末尾パディング無音を切り落とす（最後に |波形|>0.002 になる位置まで） */
    var end=n, tailLimit=Math.max(head*2, n-Math.floor(sr*2)), found=false;
    for(i=n-1;i>=tailLimit&&!found;i--){
      for(c=0;c<nch;c++){ if(Math.abs(chans[c][i])>0.002){ end=i+1; found=true; break; } }
    }
    if(end-head<head*4) return {buffer:decoded, headSec:0, endSec:decoded.duration};
    for(c=0;c<nch;c++){
      var src=chans[c];
      /* 末尾headサンプルに冒頭headサンプルを混ぜ込む（その場書き換え。
         冒頭側は読み取り専用領域なので安全）。
         最終サンプルで冒頭側の係数が1・末尾側が0になり、次サンプル（ループ先頭=
         1.5秒地点）と連続する。冒頭側は少し速めに立ち上げ、原曲の末尾フェードで
         音量が落ち込むのを補う */
      for(i=0;i<head;i++){
        var t=(i+1)/head;
        var fi=Math.pow(Math.sin(t*Math.PI/2), 0.7);
        var fo=Math.cos(t*Math.PI/2);
        src[end-head+i]=src[end-head+i]*fo + src[i]*fi;
      }
    }
    return {buffer:decoded, headSec:head/sr, endSec:end/sr};
  }catch(e){ return {buffer:decoded, headSec:0, endSec:decoded.duration}; }
}
function startSeamlessLoop(prep, destGain){
  /* 冒頭から再生し、loopStart〜loopEnd のネイティブloopで回す。
     タイマーやゲイン自動化には依存しない。
     戻り値は stop()/disconnect() を持つハンドルで、従来のソースと同じ扱いができる */
  var src=AC.createBufferSource();
  src.buffer=prep.buffer; src.loop=true;
  src.loopStart=prep.headSec||0; src.loopEnd=prep.endSec||prep.buffer.duration;
  src.connect(destGain);
  src.onended=function(){ try{ src.disconnect(); }catch(e){} };
  src.start(0);
  var stopped=false;
  var handle={
    stop:function(){
      if(stopped) return; stopped=true;
      try{ src.onended=null; }catch(e){}
      try{ src.stop(); }catch(e){}
      try{ src.disconnect(); }catch(e){}
    },
    disconnect:function(){ handle.stop(); }
  };
  return handle;
}
function battleFileKey(){ return (typeof difficulty!=='undefined'&&difficulty==='inferno')?'inferno':'normal'; }
function battleTrackLabel(){
  if(typeof battleInfernoDoom!=='undefined'&&battleInfernoDoom) return '☠ 絶対者戦';
  return battleFileKey()==='inferno'?'⚔ 戦闘2':'⚔ 戦闘1';
}
var bossFileGain=null, bossFileBuffer=null, bossFileSource=null, bossUsesFile=false, bossFileState='idle';
var bossIntroBuffer=null, bossIntroSource=null, bossIntroState='idle';
var trueFileGain=null, trueFileBuffer=null, trueFileSource=null, trueUsesFile=false, trueFileState='idle';
var seGain=null;
var masterComp=null;

var SE_GAIN_NORMAL=1.45, SE_GAIN_TRUEBOSS=1.45*0.85;
function applyTrueBossAudioProfile(){
  var tb=(typeof battleTrueBoss!=='undefined'&&!!battleTrueBoss);
  if(AC&&seGain){
    var t=AC.currentTime, target=tb?SE_GAIN_TRUEBOSS:SE_GAIN_NORMAL;
    try{ seGain.gain.cancelScheduledValues(t); seGain.gain.setTargetAtTime(target,t,0.05); }catch(e){ seGain.gain.value=target; }
  }
  if(masterComp){
    masterComp.threshold.value=tb?-20:-14;
    masterComp.knee.value=tb?12:18;
    masterComp.ratio.value=tb?20:12;
  }
}
function bgmVol(){ var e=document.getElementById('bgmvol'); return e? (e.value/100) : 0.55; }

/* ===== BGMストリーミング再生（v19：直接再生＋音量焼き込み） =====
   曲はフル尺・元の音質。WebAudioで全PCMを保持すると約105秒ステレオで
   約38MiB常駐しiOS Safariで落ちる主因だったため、BGMはHTMLAudioElement
   2個の使い回しで直接ストリーミング再生する。
   v17/v18のMediaElementSource→GainNode経由はiPhone/PLiCyで無音化し、
   BGMボタンがONにならない症状まで出たため廃止した。
   iPhone Safariでは要素volumeがJSから効かないので、従来の音量係数
   （探索0.5／戦闘0.55／ボス・絶対者・真ボス0.60）×マスター0.9を
   音源ファイル自体に焼き込んである（v19で適用済み。再度掛けないこと）。
   要素volumeはスライダー値そのもの（既定55%で従来音量と一致）。
   volumeが効くPCではスライダーが従来どおり働き、効かないiPhoneでも
   焼き込み済み音量で鳴るため破綻しない。
   ループは要素のloop属性による単純ループ（音源の末尾・冒頭は
   無音トリム＋短いフェードでクリック対策済み）。ボス戦のみ
   イントロ再生後にループ曲へ切り替える。SEは従来通りWebAudio。 */
var bgmEls=[null,null], bgmElIdx=0, streamCur=null, streamToken=0;
function bgmEl(i){
  if(!bgmEls[i]){
    var a=new Audio();
    a.preload='auto';
    try{ a.setAttribute('playsinline',''); }catch(e){}
    a.style.display='none';
    if(document.body) document.body.appendChild(a);
    bgmEls[i]=a;
  }
  return bgmEls[i];
}
var STREAM_SILENT_WAV='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=';
function unlockStreamEls(){
  /* BGM ONのジェスチャ時点で両要素をアンロックしておく（2つ目は場面切替で
     ジェスチャなしにplay()されるため）。再生中・再生予定の要素には触らない。
     アンロック完了時にsrcが差し替わっていたらpauseしない（競合対策） */
  for(var i=0;i<2;i++){
    var a=bgmEl(i);
    if(!a||!a.paused||a._unlocking) continue;
    if(streamCur&&streamCur.el===a) continue;
    (function(el){
      try{
        el._unlocking=true; el.muted=true;
        if(!el.src) el.src=STREAM_SILENT_WAV;
        var pr=el.play();
        var done=function(){
          el._unlocking=false;
          if(el.src===STREAM_SILENT_WAV){ try{ el.pause(); }catch(e){} }
          el.muted=false;
        };
        if(pr&&pr.then) pr.then(done,done); else done();
      }catch(e){ el._unlocking=false; el.muted=false; }
    })(a);
  }
}
function streamTargetVol(){ return Math.max(0,Math.min(1,bgmVol())); }
function elFade(a,to,ms,done){
  if(!a) return;
  if(a._fadeInt){ clearInterval(a._fadeInt); a._fadeInt=null; }
  var from=a.volume, steps=Math.max(1,Math.round(ms/50)), n=0;
  if(ms<=0){ try{ a.volume=to; }catch(e){} if(done) done(); return; }
  a._fadeInt=setInterval(function(){
    n++;
    try{ a.volume=Math.max(0,Math.min(1, from+(to-from)*(n/steps))); }catch(e){}
    if(n>=steps){ clearInterval(a._fadeInt); a._fadeInt=null; if(done) done(); }
  },50);
}
function streamPlay(opts){
  /* 同じ曲が既に再生中なら二重に開始しない（v21）。
     デバッグ真ボス開始時は探索曲→真ボス曲の切替が同tickで起き、
     中断されたplay()でaudioNeedsRecoveryが立つ。最初のタップの
     復帰処理（restartCurrentBgmSources(true)）が真ボス曲を
     もう一方の要素でも再生し、二重になっていた */
  if(streamCur&&streamCur.el&&!streamCur.el.paused&&!streamCur.intro&&!opts.introUrl&&
     streamCur.key===opts.key&&streamCur.url===opts.url){
    var curToken=streamCur.token, dupStopped=false;
    return {
      stop:function(){
        if(dupStopped) return; dupStopped=true;
        if(streamCur&&streamCur.token===curToken) streamStopNow();
      },
      disconnect:function(){ this.stop(); }
    };
  }
  var token=++streamToken;
  var prev=bgmEls[bgmElIdx];
  if(prev&&!prev.paused){
    (function(pv){ elFade(pv,0,300,function(){ try{ pv.pause(); }catch(e){} }); })(prev);
  }
  bgmElIdx=1-bgmElIdx;
  var a=bgmEl(bgmElIdx);
  if(a._fadeInt){ clearInterval(a._fadeInt); a._fadeInt=null; }
  streamCur={key:opts.key, url:opts.url, token:token, el:a,
             intro:!!opts.introUrl, onFail:opts.onFail||null, opts:opts};
  function setup(el,src,loop){
    el.onerror=function(){
      if(streamCur&&streamCur.token===token&&streamCur.el===el&&streamCur.onFail){
        var f=streamCur.onFail; streamCur=null; f();
      }
    };
    el.onended=function(){
      if(!streamCur||streamCur.token!==token||streamCur.el!==el) return;
      if(streamCur.intro){
        /* ボス戦イントロ終了→ループ曲へ */
        streamCur.intro=false;
        setup(el, streamCur.url, true);
        try{ el.volume=streamTargetVol(); }catch(e){}
        var pr=el.play(); if(pr&&pr.catch) pr.catch(function(){});
      } else {
        /* loop属性が効かなかった場合の保険：頭から再開 */
        try{ el.currentTime=0; }catch(e){}
        var pr2=el.play(); if(pr2&&pr2.catch) pr2.catch(function(){});
      }
    };
    el._unlocking=false; el.muted=false; el.loop=!!loop;
    try{ el.src=src; el.currentTime=0; }catch(e){}
  }
  setup(a, opts.introUrl||opts.url, !opts.introUrl);
  try{ a.volume=0; }catch(e){}
  var pr=null;
  try{ pr=a.play(); }catch(e){}
  if(pr&&pr.catch) pr.catch(function(){ if(bgmOn) audioNeedsRecovery=true; });
  elFade(a, streamTargetVol(), 500);
  var stopped=false;
  return {
    stop:function(){
      if(stopped) return; stopped=true;
      if(streamCur&&streamCur.token===token) streamStopNow();
    },
    disconnect:function(){ this.stop(); }
  };
}
function streamStopNow(){
  streamToken++;
  streamCur=null;
  bgmEls.forEach(function(a){
    if(!a) return;
    if(a._fadeInt){ clearInterval(a._fadeInt); a._fadeInt=null; }
    try{ a.pause(); }catch(e){}
  });
}
function streamFadeOut(ms){
  if(!streamCur) return;
  var token=streamCur.token, el=streamCur.el;
  if(el&&!el.paused) elFade(el,0,ms,function(){
    if(streamCur&&streamCur.token===token&&streamCur.el===el){ try{ el.pause(); }catch(e){} }
  });
}
function streamApplyVolume(){
  if(!streamCur||!streamCur.el) return;
  var a=streamCur.el;
  if(!a.paused&&!a._fadeInt) elFade(a, streamTargetVol(), 120);
}
function streamResumeIfPaused(){
  if(streamCur&&streamCur.el&&streamCur.el.paused&&bgmOn){
    var pr=null;
    try{ pr=streamCur.el.play(); }catch(e){}
    if(pr&&pr.catch) pr.catch(function(){});
    elFade(streamCur.el, streamTargetVol(), 400);
    return true;
  }
  return false;
}

/* BGMデコード直列化＋解放待ち（クラッシュ対策 第4弾）：
   v5の再現条件（インフェルノ通常戦・敵5体・オート・盗賊壊れ技直後）では
   全体技の描画だけでは説明しにくく、戦闘開始直後のメモリの山が疑わしい。
   従来は startBattleBGM が探索曲バッファの参照を切った同じtickで
   戦闘曲（戦闘2＝約105秒ステレオ、PCM約40MB）の fetch+decode を開始していた。
   しかし探索曲ソースはフェードのため180ms後まで停止せずPCM（約20MB）を
   掴み続け、参照を切ったバッファもGCまで残る。デコード完了（戦士の技〜
   盗賊の技の頃に重なり得る）で2曲分のPCM＋圧縮データが同時に生きる山になる。
   対策：全BGMの fetch+decode を1本のキューで直列化し、バッファ解放直後は
   旧ソース停止＋GCの猶予（700ms）が過ぎるまでデコードを開始しない。
   ボス戦のイントロ＋ループ並行デコードもこれで直列になる。 */
var bgmDecodeChain=Promise.resolve();
var bgmDecodeNotBefore=0;
/* BGM常駐PCM削減（クラッシュ対策 第8弾＋v13場面別品質）：
   v10でも長時間オート周回後（Lv30付近）の戦闘開始で落ちた。
   最大の常駐はBGMのデコード済みPCM：戦闘2・絶対者戦は約105秒ステレオで
   約38MiB、ダンジョン4でも約18MiB。デコード直後に縮小して保持する。
   v11のモノラル22050Hz（戦闘2で約8.8MiB）でクラッシュが止まったが
   音質が悲しいとのことで、場面別に分ける：
   - 探索BGM（ダンジョン1〜4）：モノラル22050Hzのまま（ダンジョン4で約4.4MiB）
   - 戦闘1・戦闘2・絶対者・真ボス：ステレオ44100Hz。戦闘2はv14で約45.08秒
     （約15.2MiB）、絶対者・真ボスはv15で約44.22秒／約44.80秒へ切り直した
     ため各約14.9MiB／約15.1MiB（v14の各約25.5MiB／約25.3MiBから削減）
   - ボス：長いためステレオ32000Hzのまま（イントロ＋ループ合計約19.0MiB）
   BGMはゲームのウリなので、戦闘系の音質を優先する。
   継ぎ目処理（buildSeamlessLoop）は縮小後の波形に対して行うので
   ループ品質は維持される */
var BGM_PROFILE_DUNGEON={rate:22050, channels:1};
var BGM_PROFILE_BATTLE={rate:44100, channels:2};
var BGM_PROFILE_BATTLE_LONG={rate:32000, channels:2};
function shrinkBgmBuffer(decoded, profile){
  try{
    profile=profile||BGM_PROFILE_BATTLE;
    var keepRate=profile.rate, keepCh=profile.channels;
    if(!decoded||(decoded.sampleRate<=keepRate&&decoded.numberOfChannels<=keepCh)) return decoded;
    var sr=decoded.sampleRate, n=decoded.length, nch=decoded.numberOfChannels;
    var outCh=Math.min(keepCh, nch);
    var ratio=Math.min(1, keepRate/sr);
    var outLen=Math.max(1, Math.floor(n*ratio));
    var out=AC.createBuffer(outCh, outLen, Math.round(sr*ratio));
    var chans=[], c;
    for(c=0;c<nch;c++) chans.push(decoded.getChannelData(c));
    /* 区間平均で間引く（単純間引きより高域の折り返しが穏やか）。
       モノラル化の場合は左右を平均して欠落を防ぐ */
    var step=1/ratio;
    for(c=0;c<outCh;c++){
      var dst=out.getChannelData(c);
      var mixMono=(outCh===1&&nch>=2);
      for(var i=0;i<outLen;i++){
        var start=Math.floor(i*step), end=Math.min(n, Math.floor((i+1)*step));
        if(end<=start) end=start+1;
        var sum=0;
        for(var j=start;j<end;j++) sum+= mixMono? (chans[0][j]+chans[1][j])*0.5 : chans[c][j];
        dst[i]=sum/(end-start);
      }
    }
    return out;
  }catch(e){ return decoded; }
}
function fetchDecodeQueued(url, profile){
  var run=function(){
    var waitMs=Math.max(0, bgmDecodeNotBefore-Date.now());
    var go=function(){
      return fetch(url).then(function(res){
        if(!res.ok) throw new Error('http '+res.status);
        return res.arrayBuffer();
      }).then(function(buf){
        return AC.decodeAudioData(buf);
      }).then(function(decoded){
        return shrinkBgmBuffer(decoded, profile);
      });
    };
    if(waitMs>0) return new Promise(function(resolve){ setTimeout(resolve, waitMs); }).then(go);
    return go();
  };
  var result=bgmDecodeChain.then(run, run);
  /* キュー自体は成否によらず次へ進める（結果のrejectは呼び出し側へ） */
  bgmDecodeChain=result.then(function(){}, function(){});
  return result;
}

function loadBattleFile(done){
  var key=battleFileKey();
  battleFileBuffers[key]={stream:true}; battleFileStates[key]='ready';
  if(done) done(true);
}

function startBattleFileLoop(){
  if(!battleOn||!battleUsesFile) return;
  var key=battleFileKey();
  battleFileSource=streamPlay({
    key:'battle-'+key,
    url:(key==='inferno'?'assets/battle2-loop.mp3':'assets/battle-loop.mp3'),
        onFail:function(){ battleUsesFile=false; startBattleSynthFallback(); }
  });
}

function stopBattleFileSource(){
  if(battleFileSource){ try{ battleFileSource.stop(); }catch(e){} battleFileSource=null; }
}

function loadDoomFile(done){
  doomFileBuffer={stream:true}; doomFileState='ready';
  if(done) done(true);
}

function startDoomFileLoop(){
  if(!battleOn||!doomUsesFile) return;
  doomFileSource=streamPlay({
    key:'doom', url:'assets/doom-loop.mp3', onFail:function(){ doomUsesFile=false; startBattleSynthFallback(); }
  });
}

function stopDoomFileSource(){
  if(doomFileSource){ try{ doomFileSource.stop(); }catch(e){} doomFileSource=null; }
}

function loadBossFile(done){
  bossFileBuffer={stream:true}; bossFileState='ready';
  if(done) done(true);
}

function loadBossIntroFile(done){
  bossIntroBuffer={stream:true}; bossIntroState='ready';
  if(done) done(true);
}

function startBossPlaybackWithLoad(){
  bossFileBuffer={stream:true}; bossFileState='ready';
  bossIntroBuffer={stream:true}; bossIntroState='ready';
  beginBossPlayback();
}

function beginBossPlayback(){
  if(!battleOn||!bossUsesFile) return;
  bossIntroSource=null;
  bossFileSource=streamPlay({
    key:'boss', introUrl:'assets/boss-intro.mp3', url:'assets/boss-loop.mp3',
    onFail:function(){ bossUsesFile=false; startBossSynthFallback(); }
  });
}

function startBossFileLoop(){
  if(!battleOn||!bossUsesFile) return;
  bossFileSource=streamPlay({
    key:'boss', url:'assets/boss-loop.mp3', onFail:function(){ bossUsesFile=false; startBossSynthFallback(); }
  });
}

function stopBossFileSource(){
  if(bossIntroSource){ try{ bossIntroSource.stop(); }catch(e){} bossIntroSource=null; }
  if(bossFileSource){ try{ bossFileSource.stop(); }catch(e){} bossFileSource=null; }
}

function loadTrueFile(done){
  trueFileBuffer={stream:true}; trueFileState='ready';
  if(done) done(true);
}

function startTrueFileLoop(){
  if(!battleOn||!trueUsesFile) return;
  trueFileSource=streamPlay({
    key:'true', url:'assets/trueboss-full.mp3', onFail:function(){
      trueUsesFile=false; battleTrueBoss=false; applyTrueBossAudioProfile();
      startBossSynthFallback();
    }
  });
}

function stopTrueFileSource(){
  if(trueFileSource){ try{ trueFileSource.stop(); }catch(e){} trueFileSource=null; }
}

function releaseBgmBuffersExcept(keep){
  /* v16：BGMはストリーミング再生でPCMを保持しないため解放処理は不要。
     呼び出し側の互換のため残す（曲の停止は各stop側で行う） */
}
function exploreTrackLabel(){ return DUNGEON_LABELS[difficulty]||'ダンジョン1'; }

function loadDungeonFile(diff,done){
  if(!DUNGEON_FILES[diff]){ if(done) done(false); return; }
  dungeonBuffers[diff]={stream:true}; dungeonStates[diff]='ready';
  if(done) done(true);
}

function startDungeonFileLoop(){
  if(!bgmOn||!dungeonUsesFile||dungeonSuspended) return;
  if(!DUNGEON_FILES[difficulty]) return;
  dungeonBuffers[difficulty]={stream:true}; dungeonStates[difficulty]='ready';
  dungeonFileSource=streamPlay({
    key:'dungeon-'+difficulty, url:DUNGEON_FILES[difficulty],
    onFail:function(){ dungeonUsesFile=false; startExploreSynth(); }
  });
}

function stopDungeonFileSource(){
  if(dungeonFileSource){ try{ dungeonFileSource.stop(); }catch(e){} dungeonFileSource=null; }
}
function suspendDungeonBGM(){
  dungeonSuspended=true;
  if(streamCur&&streamCur.key.indexOf('dungeon-')===0) streamFadeOut(120);
  if(dungeonFileSource){
    var s=dungeonFileSource; dungeonFileSource=null;
    if(AC&&dungeonFileGain){ var t=AC.currentTime; dungeonFileGain.gain.cancelScheduledValues(t); dungeonFileGain.gain.setValueAtTime(dungeonFileGain.gain.value,t); dungeonFileGain.gain.linearRampToValueAtTime(0,t+0.12); }
    setTimeout(function(){ try{ s.stop(); }catch(e){} try{ s.disconnect(); }catch(e){} },180);
  }
  if(exploreSynthOn){
    exploreSynthOn=false; exploreSynthSuspended=true;
    if(bgmTimer){ clearTimeout(bgmTimer); bgmTimer=null; }
    droneNodes.forEach(function(n){ try{ n.stop(); }catch(e){} try{ n.disconnect(); }catch(e){} }); droneNodes=[];
  }
}
function fadeInDungeonGain(){
  if(!AC||!dungeonFileGain) return;
  var t=AC.currentTime;
  dungeonFileGain.gain.cancelScheduledValues(t);
  dungeonFileGain.gain.setValueAtTime(0,t);
  dungeonFileGain.gain.linearRampToValueAtTime(1.0,t+0.5);
}
function resumeDungeonBGM(){
  dungeonSuspended=false;
  if(!bgmOn||battleOn) return; /* 戦闘中はダンジョン曲を読み込まない */
  if(dungeonUsesFile){
    if(dungeonBuffers[difficulty]){ fadeInDungeonGain(); startDungeonFileLoop(); }
    else loadDungeonFile(difficulty,function(ok){
      if(!bgmOn||dungeonSuspended||!dungeonUsesFile) return;
      if(ok){ fadeInDungeonGain(); startDungeonFileLoop(); }
      else { dungeonUsesFile=false; startExploreSynth(); }
    });
  } else if(exploreSynthSuspended){
    exploreSynthSuspended=false;
    startExploreSynth();
  }
}
function initAudio(){
  if(AC) { if(AC.state==='suspended') AC.resume(); return; }
  try{
    AC=new (window.AudioContext||window.webkitAudioContext)();

    AC.onstatechange=function(){ if(AC&&AC.state!=='running') markAudioNeedsRecovery(); };
    master=AC.createGain(); master.gain.value=0.9;

    masterComp=AC.createDynamicsCompressor();
    masterComp.threshold.value=-14; masterComp.knee.value=18; masterComp.ratio.value=12;
    masterComp.attack.value=0.003; masterComp.release.value=0.24;
    master.connect(masterComp); masterComp.connect(AC.destination);
    seGain=AC.createGain(); seGain.gain.value=SE_GAIN_NORMAL; seGain.connect(master);
    bgmGain=AC.createGain(); bgmGain.gain.value=0.0; bgmGain.connect(master);
    battleGain=AC.createGain(); battleGain.gain.value=0.0; battleGain.connect(master);
    battleFileGain=AC.createGain(); battleFileGain.gain.value=0.0; battleFileGain.connect(master);
    doomFileGain=AC.createGain(); doomFileGain.gain.value=0.0; doomFileGain.connect(master);
    bossFileGain=AC.createGain(); bossFileGain.gain.value=0.0; bossFileGain.connect(master);
    trueFileGain=AC.createGain(); trueFileGain.gain.value=0.0; trueFileGain.connect(master);
    dungeonFileGain=AC.createGain(); dungeonFileGain.gain.value=1.0; dungeonFileGain.connect(bgmGain);
    if(AC.state==='suspended'){ try{ AC.resume(); }catch(e){} }
    /* 戦闘曲の先読みはしない：探索中はダンジョン曲だけを保持する（メモリ対策） */
  }catch(e){ AC=null; }
}

function startBattleBGM(){
  if(!AC||!bgmOn||battleOn) return;
  battleOn=true; battleStep=0;
  suspendDungeonBGM();
  applyTrueBossAudioProfile();
  var isBoss=battleIsBoss;
  /* この戦闘で鳴らす曲以外は全て解放する（ダンジョン曲含む）。
     探索に戻ったら resumeDungeonBGM が読み直す */
  releaseBgmBuffersExcept(battleTrueBoss? 'true' : (battleInfernoDoom? 'doom' : (!isBoss? 'battle-'+battleFileKey() : 'boss')));
  var tl=document.getElementById('tracklabel'); if(tl) tl.textContent=battleTrueBoss? '🌑 真ボス戦' : ((isBoss&&!battleInfernoDoom)? '👑 ボス戦' : battleTrackLabel());
  var v=bgmVol(), t=AC.currentTime;
  bgmGain.gain.cancelScheduledValues(t); bgmGain.gain.linearRampToValueAtTime(v*(isBoss?0.05:0.10), t+0.5);
  if(battleTrueBoss){

    trueUsesFile=true;
    battleGain.gain.cancelScheduledValues(t); battleGain.gain.linearRampToValueAtTime(0, t+0.3);
    if(trueFileGain){ trueFileGain.gain.cancelScheduledValues(t); trueFileGain.gain.linearRampToValueAtTime(v*0.60, t+0.5); }
    if(trueFileBuffer){ startTrueFileLoop(); return; }
    loadTrueFile(function(ok){
      if(!battleOn||!trueUsesFile) return;
      if(ok){ startTrueFileLoop(); return; }

      trueUsesFile=false;
      if(AC&&trueFileGain){ var tt3=AC.currentTime; trueFileGain.gain.cancelScheduledValues(tt3); trueFileGain.gain.linearRampToValueAtTime(0, tt3+0.2); }
      battleTrueBoss=false;
      applyTrueBossAudioProfile();
      startBossSynthFallback();
    });
    return;
  }
  if(battleInfernoDoom){
    /* インフェルノの絶対者戦は専用曲 doom-loop.mp3（表示「☠ 絶対者戦」）。
       通常戦闘の「戦闘2」とは別曲。音量はボス戦と同じ v*0.60 */
    doomUsesFile=true;
    battleGain.gain.cancelScheduledValues(t); battleGain.gain.linearRampToValueAtTime(0, t+0.3);
    if(doomFileGain){ doomFileGain.gain.cancelScheduledValues(t); doomFileGain.gain.linearRampToValueAtTime(v*0.60, t+0.5); }
    if(doomFileBuffer){ startDoomFileLoop(); }
    else loadDoomFile(function(ok){
      if(!battleOn||!doomUsesFile) return;
      if(ok){ startDoomFileLoop(); }
      else {
        doomUsesFile=false;
        if(AC&&doomFileGain){ var td=AC.currentTime; doomFileGain.gain.cancelScheduledValues(td); doomFileGain.gain.linearRampToValueAtTime(0, td+0.2); }
        startBattleSynthFallback();
      }
    });
    return;
  }
  if(!isBoss){
    /* 通常戦闘曲ファイル（インフェルノは battle2-loop.mp3「戦闘2」、他難易度は「戦闘1」） */
    battleUsesFile=true;
    battleGain.gain.cancelScheduledValues(t); battleGain.gain.linearRampToValueAtTime(0, t+0.3);
    if(battleFileGain){ battleFileGain.gain.cancelScheduledValues(t); battleFileGain.gain.linearRampToValueAtTime(v*0.55, t+0.5); }
    if(battleFileBuffers[battleFileKey()]){ startBattleFileLoop(); }
    else loadBattleFile(function(ok){
      if(!battleOn||!battleUsesFile) return;
      if(ok){ startBattleFileLoop(); }
      else {
        battleUsesFile=false;
        if(AC&&battleFileGain){ var tt=AC.currentTime; battleFileGain.gain.cancelScheduledValues(tt); battleFileGain.gain.linearRampToValueAtTime(0, tt+0.2); }
        startBattleSynthFallback();
      }
    });
    return;
  }

  bossUsesFile=true;
  battleGain.gain.cancelScheduledValues(t); battleGain.gain.linearRampToValueAtTime(0, t+0.3);
  if(bossFileGain){ bossFileGain.gain.cancelScheduledValues(t); bossFileGain.gain.linearRampToValueAtTime(v*0.60, t+0.5); }
  startBossPlaybackWithLoad();
  return;
}
function startBossSynthFallback(){
  if(!AC||!battleOn||bossUsesFile||battleTimer) return;
  var tlB=document.getElementById('tracklabel'); if(tlB) tlB.textContent='👑 ボス戦';
  var vB=bgmVol(), tB=AC.currentTime;
  battleGain.gain.cancelScheduledValues(tB); battleGain.gain.linearRampToValueAtTime(vB*0.50, tB+0.5);
  if(true){

    var bbass=[73.42,0,73.42,69.3, 73.42,0,77.78,73.42, 82.41,0,77.78,73.42, 69.3,65.41,61.74,58.27];
    var bstab=[587.33,554.37,0,587.33, 0,0,698.46,587.33, 554.37,587.33,0,466.16, 440,415.3,466.16,554.37];
    battleTimer=setInterval(function(){
      if(!battleOn||!AC) return;
      var s=battleStep%16, bar=Math.floor(battleStep/16)%4;
      var bf=bbass[s];
      if(bf){ tone(bf,'sawtooth',0.13,0.30,battleGain); tone(bf/2,'square',0.13,0.20,battleGain); tone(bf*2.02,'sawtooth',0.06,0.05,battleGain); }
      if(s%2===0) tone(120,'sine',0.18,0.66,battleGain,34);
      if(s%4===2) tone(88,'sine',0.13,0.42,battleGain,40);
      if(s===6||s===11||s===14) tone(150,'sine',0.10,0.30,battleGain,60);
      if(s%8===4) noiseBurst(0.12,0.26,1300,'highpass',battleGain);
      noiseBurst(0.02,0.06,8000,'highpass',battleGain);
      var sf=bstab[s];
      if(sf){ tone(sf,'sawtooth',0.16,0.085,battleGain); tone(sf*1.059,'sawtooth',0.16,0.06,battleGain); tone(sf*0.5,'triangle',0.16,0.07,battleGain); }
      if(s===0){ tone(146.83,'sawtooth',0.62,0.11,battleGain,138.59); tone(220,'sawtooth',0.62,0.06,battleGain,207.65); tone(73.42,'sine',0.62,0.16,battleGain); }
      if(s===0&&bar===0) tone(98,'sine',1.6,0.20,battleGain);
      if(s===12&&bar===3){ tone(1174.66,'square',0.10,0.05,battleGain,1108.7); tone(1244.5,'square',0.10,0.04,battleGain,1174.66); }
      battleStep++;
    },112);
    return;
  }
}

function startBattleSynthFallback(){
  if(!AC||!battleOn||battleUsesFile||battleTimer) return;
  var tl2=document.getElementById('tracklabel'); if(tl2) tl2.textContent=battleTrackLabel();
  var v2=bgmVol(), t2=AC.currentTime;
  battleGain.gain.cancelScheduledValues(t2); battleGain.gain.linearRampToValueAtTime(v2*0.45, t2+0.4);
  var riff=[73.42,73.42,77.78,73.42, 73.42,87.31,77.78,73.42, 69.3,69.3,77.78,69.3, 98.0,87.31,77.78,65.41];
  var stab=[293.66,0,311.13,0, 0,293.66,0,349.23, 277.18,0,311.13,0, 415.3,349.23,311.13,261.63];
  var inferno=(difficulty==='inferno');
  battleTimer=setInterval(function(){
    if(!battleOn||!AC) return;
    var s=battleStep%16, bar=Math.floor(battleStep/16)%4;
    var bf=riff[s]*(bar===3?1.059:1);
    if(bf){

      tone(bf,'sawtooth',0.115,0.24,battleGain); tone(bf*1.007,'sawtooth',0.115,0.17,battleGain);
      tone(bf/2,'square',0.115,0.15,battleGain); tone(bf*3.01,'square',0.05,0.035,battleGain);
    }
    if(s%4===0) tone(150,'sine',0.15,0.66,battleGain,38);
    if(s%4===2) tone(104,'sine',0.10,0.34,battleGain,46);
    if(s%8===4){ noiseBurst(0.09,0.30,1800,'bandpass',battleGain); noiseBurst(0.05,0.16,520,'lowpass',battleGain); }
    if(s%2===0) noiseBurst(0.02,0.075,8200,'highpass',battleGain);
    else noiseBurst(0.015,0.045,9000,'highpass',battleGain);
    if(inferno&&s%8===6) tone(92,'sine',0.12,0.32,battleGain,54);
    if(s===14){ tone(65.41,'sine',0.12,0.4,battleGain,58); tone(196,'sawtooth',0.09,0.07,battleGain); }
    var sf=stab[s];
    if(sf){ tone(sf,'sawtooth',0.14,0.085,battleGain); tone(sf*1.059,'sawtooth',0.14,0.06,battleGain); tone(sf*2.02,'square',0.07,0.03,battleGain); }
    if(s===0){ tone(146.83,'sawtooth',0.55,0.10,battleGain,155.56); tone(110,'sawtooth',0.55,0.06,battleGain,116.54); tone(73.42,'sine',0.55,0.15,battleGain); }
    if(s===0&&bar===2) tone(392,'square',0.3,0.028,battleGain,370);
    battleStep++;
  }, inferno?96:104);
}
function stopBattleBGM(){
  if(!battleOn) return;
  streamFadeOut(450);
  battleOn=false; battleIsBoss=false; battleTrueBoss=false; battleInfernoDoom=false;
  applyTrueBossAudioProfile();
  if(battleTimer){ clearInterval(battleTimer); battleTimer=null; }
  var tl=document.getElementById('tracklabel'); if(tl) tl.textContent=exploreTrackLabel();
  if(AC&&battleGain){ var t=AC.currentTime; battleGain.gain.cancelScheduledValues(t); battleGain.gain.linearRampToValueAtTime(0,t+0.45); }
  if(battleUsesFile){

    battleUsesFile=false;
    if(AC&&battleFileGain){ var tf=AC.currentTime; battleFileGain.gain.cancelScheduledValues(tf); battleFileGain.gain.linearRampToValueAtTime(0,tf+0.45); }
    var srcToStop=battleFileSource; battleFileSource=null;
    if(srcToStop) setTimeout(function(){ try{ srcToStop.stop(); }catch(e){} try{ srcToStop.disconnect(); }catch(e){} },520);
  }
  if(doomUsesFile){

    doomUsesFile=false;
    if(AC&&doomFileGain){ var tdo=AC.currentTime; doomFileGain.gain.cancelScheduledValues(tdo); doomFileGain.gain.linearRampToValueAtTime(0,tdo+0.45); }
    var doomSrcToStop=doomFileSource; doomFileSource=null;
    if(doomSrcToStop){ try{ doomSrcToStop.onended=null; }catch(e){} }
    if(doomSrcToStop) setTimeout(function(){
      try{ doomSrcToStop.stop(); }catch(e){} try{ doomSrcToStop.disconnect(); }catch(e){}
    },520);
  }
  if(bossUsesFile){

    bossUsesFile=false;
    if(AC&&bossFileGain){ var tbo=AC.currentTime; bossFileGain.gain.cancelScheduledValues(tbo); bossFileGain.gain.linearRampToValueAtTime(0,tbo+0.45); }
    var bossSrcToStop=bossFileSource; bossFileSource=null;
    var bossIntroToStop=bossIntroSource; bossIntroSource=null;
    if(bossIntroToStop){ try{ bossIntroToStop.onended=null; }catch(e){} }
    if(bossSrcToStop||bossIntroToStop) setTimeout(function(){
      if(bossSrcToStop){ try{ bossSrcToStop.stop(); }catch(e){} try{ bossSrcToStop.disconnect(); }catch(e){} }
      if(bossIntroToStop){ try{ bossIntroToStop.stop(); }catch(e){} try{ bossIntroToStop.disconnect(); }catch(e){} }
    },520);
  }
  if(trueUsesFile){

    trueUsesFile=false;
    if(AC&&trueFileGain){ var tbt=AC.currentTime; trueFileGain.gain.cancelScheduledValues(tbt); trueFileGain.gain.linearRampToValueAtTime(0,tbt+0.45); }
    var trueSrcToStop=trueFileSource; trueFileSource=null;
    if(trueSrcToStop){ try{ trueSrcToStop.onended=null; }catch(e){} }
    if(trueSrcToStop) setTimeout(function(){
      try{ trueSrcToStop.stop(); }catch(e){} try{ trueSrcToStop.disconnect(); }catch(e){}
    },520);
  }
  if(AC&&bgmGain&&bgmOn){ var t2=AC.currentTime; bgmGain.gain.cancelScheduledValues(t2); bgmGain.gain.linearRampToValueAtTime(bgmVol()*0.5,t2+0.8); }
  /* 戦闘曲は通常戦闘曲も含め全て解放し、探索曲だけを読み直して保持する。
     ただしフェード中の戦闘曲ソース（520ms後に停止）がPCMを掴んでいる間に
     探索曲をデコードすると2曲分が重なるため、停止後に読み直す（第3弾） */
  releaseBgmBuffersExcept('dungeon');
  setTimeout(function(){
    if(!bgmOn||battleOn) return;
    if(typeof state!=='undefined'&&state==='battle') return;
    resumeDungeonBGM();
  }, 480);
}

function startBGM(){
  if(bgmOn){
    /* タイトルでBGMを入れた後に難易度を変えた場合など、現在の難易度の
       ダンジョン曲が無ければ読み直す（他難易度の曲は保持しない） */
    if(typeof state!=='undefined'&&state!=='battle'&&DUNGEON_FILES[difficulty]&&(!streamCur||streamCur.key!=='dungeon-'+difficulty)){
      releaseBgmBuffersExcept('dungeon');
      dungeonUsesFile=true; dungeonSuspended=false;
      stopDungeonFileSource();
      loadDungeonFile(difficulty,function(ok){
        if(!bgmOn||!dungeonUsesFile||battleOn) return;
        if(ok){ fadeInDungeonGain(); startDungeonFileLoop(); }
        else { dungeonUsesFile=false; startExploreSynth(); }
      });
    }
    return;
  }
  bgmOn=true;
  unlockStreamEls();
  /* 戦闘曲は先読みしない。戦闘開始時にダンジョン曲を解放してから読み込む */
  document.getElementById('bgmtoggle').textContent='♪ BGM ON';
  var tl0=document.getElementById('tracklabel'); if(tl0) tl0.textContent=exploreTrackLabel();
  var vol=document.getElementById('bgmvol').value/100;
  if(AC&&bgmGain) bgmGain.gain.linearRampToValueAtTime(vol*0.5, AC.currentTime+1.2);

  if(typeof state!=='undefined'&&state==='battle'&&!battleOn){
    battleIsBoss=!!(typeof battle!=='undefined'&&battle&&(
      (battle.mapFoe&&(battle.mapFoe.boss||battle.mapFoe.doom)) ||
      battle.doomFoe ||
      (battle.foes&&battle.foes.some(function(f){ return f.type==='doom'; }))
    ));
    battleTrueBoss=!!(typeof battle!=='undefined'&&battle&&battle.trueBoss);
    battleInfernoDoom=!!(typeof difficulty!=='undefined'&&difficulty==='inferno'&&typeof battle!=='undefined'&&battle&&(
      battle.doomFoe ||
      (battle.mapFoe&&battle.mapFoe.doom) ||
      (battle.foes&&battle.foes.some(function(f){ return f.type==='doom'; }))
    )) && !battleTrueBoss;
    setTimeout(function(){ if(bgmOn&&!battleOn) startBattleBGM(); },80);
  }

  if(typeof state!=='undefined'&&state==='battle'){
    /* 戦闘中はダンジョン曲を保持しない。探索に戻る時に読み直す */
    dungeonUsesFile=true;
    return;
  }
  if(DUNGEON_FILES[difficulty]){

    releaseBgmBuffersExcept('dungeon');
    dungeonUsesFile=true;
    if(dungeonBuffers[difficulty]){ startDungeonFileLoop(); }
    else loadDungeonFile(difficulty,function(ok){
      if(!bgmOn||!dungeonUsesFile) return;
      if(ok){ startDungeonFileLoop(); }
      else { dungeonUsesFile=false; startExploreSynth(); }
    });

    return;
  }
  startExploreSynth();
}

function startExploreSynth(){
  if(!AC||!bgmOn) return;
  if(dungeonSuspended){ exploreSynthSuspended=true; return; }
  if(exploreSynthOn) return;
  exploreSynthOn=true;

  var bcfg=DIFF_BGM[difficulty]||DIFF_BGM.easy;

  bcfg.drone.forEach(function(cfg){
    var o=AC.createOscillator(), g=AC.createGain(), lfo=AC.createOscillator(), lg=AC.createGain();
    o.type=cfg[1]; o.frequency.value=cfg[0]; g.gain.value=cfg[2];
    lfo.frequency.value=0.05+Math.random()*0.08; lg.gain.value=cfg[2]*0.45;
    lfo.connect(lg); lg.connect(g.gain); o.connect(g); g.connect(bgmGain); o.start(); lfo.start();
    droneNodes.push(o,lfo,g,lg);
  });

  var scale=bcfg.scale;
  var organChordIdx=0;
  function organChord(){
    if(!bgmOn||!AC||!exploreSynthOn) return;
    var chords=bcfg.chords||[[130.81,164.81,196,261.63]];
    var ch=chords[organChordIdx%chords.length]; organChordIdx++;
    var t0=AC.currentTime;
    ch.forEach(function(f){

      [[1,'sine',0.11],[2,'triangle',0.045],[3,'sine',0.02],[0.5,'sine',0.07]].forEach(function(part){
        var o=AC.createOscillator(), g=AC.createGain(), d=AC.createDelay(), fb=AC.createGain(), dg=AC.createGain();
        o.type=part[1]; o.frequency.value=f*part[0];
        g.gain.setValueAtTime(0,t0); g.gain.linearRampToValueAtTime(part[2],t0+0.9); g.gain.setValueAtTime(part[2],t0+3.4); g.gain.exponentialRampToValueAtTime(0.001,t0+5.6);
        d.delayTime.value=0.46; fb.gain.value=0.38; dg.gain.value=0.45;
        o.connect(g); g.connect(bgmGain); g.connect(d); d.connect(fb); fb.connect(d); d.connect(dg); dg.connect(bgmGain);
        /* 終了後に回路ごと切断する（切らないとディレイ回路がbgmGainに残り続ける） */
        o.onended=function(){ [o,g,d,fb,dg].forEach(function(nd){ try{ nd.disconnect(); }catch(e){} }); };
        o.start(t0); o.stop(t0+8.2);
      });
    });

    var hf=ch[ch.length-1]*2;
    tone(hf,'sine',3.8,0.018,bgmGain);
    bgmTimer=setTimeout(organChord, 4600+Math.random()*900);
  }
  function phrase(){
    if(!bgmOn||!exploreSynthOn) return;
    if(bcfg.organ){ organChord(); return; }
    var n=2+Math.floor(Math.random()*3);
    for(var i=0;i<n;i++){
      (function(idx){
        setTimeout(function(){
          if(!bgmOn||!AC||!exploreSynthOn) return;
          var f=scale[Math.floor(Math.random()*scale.length)]*(Math.random()<0.25?0.5:1);
          var o=AC.createOscillator(), g=AC.createGain(), d=AC.createDelay(), fb=AC.createGain(), dg=AC.createGain();
          o.type='triangle'; o.frequency.value=f;
          var t=AC.currentTime;
          g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(0.14,t+0.4); g.gain.exponentialRampToValueAtTime(0.001,t+2.6);
          d.delayTime.value=0.42; fb.gain.value=0.35; dg.gain.value=0.4;
          o.connect(g); g.connect(bgmGain); g.connect(d); d.connect(fb); fb.connect(d); d.connect(dg); dg.connect(bgmGain);
          o.onended=function(){ [o,g,d,fb,dg].forEach(function(nd){ try{ nd.disconnect(); }catch(e){} }); };
          o.start(t); o.stop(t+5.2);

          if(Math.random()<0.18) seWhisper();
        }, idx*900+Math.random()*300);
      })(i);
    }
    bgmTimer=setTimeout(phrase, bcfg.phraseGap+Math.random()*3200);
  }
  phrase();

  (function bell(){ if(!bgmOn||!exploreSynthOn) return; if(Math.random()<bcfg.bell) tone(98,'sine',1.8,0.10,bgmGain); setTimeout(bell, 14000+Math.random()*16000); })();
}
function stopBGM(){
  bgmOn=false; streamFadeOut(400); stopBattleBGM();
  releaseBgmBuffersExcept(null); /* BGM OFF時はデコード済みバッファを全て解放 */
  exploreSynthOn=false; exploreSynthSuspended=false;
  if(dungeonUsesFile){

    dungeonUsesFile=false;
    var dsrc=dungeonFileSource; dungeonFileSource=null;
    if(dsrc) setTimeout(function(){ try{ dsrc.stop(); }catch(e){} try{ dsrc.disconnect(); }catch(e){} },520);
  }
  document.getElementById('bgmtoggle').textContent='♪ BGM OFF';
  if(bgmTimer) clearTimeout(bgmTimer);
  if(AC&&bgmGain) bgmGain.gain.linearRampToValueAtTime(0, AC.currentTime+0.4);
  setTimeout(function(){ droneNodes.forEach(function(n){try{n.stop()}catch(e){} try{n.disconnect()}catch(e){}}); droneNodes=[]; },600);
}

var audioNeedsRecovery=false;
function markAudioNeedsRecovery(){
  if(bgmOn&&AC) audioNeedsRecovery=true;
}

function restartCurrentBgmSources(full){
  if(!AC||!bgmOn) return;
  if(!full&&streamResumeIfPaused()) return;
  if(battleOn){
    if(battleUsesFile){
      if(full||!battleFileSource){
        if(battleFileBuffers[battleFileKey()]) startBattleFileLoop();
        else loadBattleFile(function(ok){ if(ok&&battleOn&&battleUsesFile) startBattleFileLoop(); });
      }
    } else if(doomUsesFile){
      if(full||!doomFileSource){
        if(doomFileBuffer) startDoomFileLoop();
        else loadDoomFile(function(ok){ if(ok&&battleOn&&doomUsesFile) startDoomFileLoop(); });
      }
    } else if(trueUsesFile){
      if(full||!trueFileSource){
        if(trueFileBuffer) startTrueFileLoop();
        else loadTrueFile(function(ok){ if(ok&&battleOn&&trueUsesFile) startTrueFileLoop(); });
      }
    } else if(bossUsesFile){
      if(full){

        stopBossFileSource();
        if(bossFileBuffer) startBossFileLoop();
        else startBossPlaybackWithLoad();
      } else if(!bossFileSource&&!bossIntroSource){
        startBossPlaybackWithLoad();
      }
    } else if(!battleTimer){
      if(battleIsBoss&&!battleInfernoDoom) startBossSynthFallback(); else startBattleSynthFallback();
    }
    return;
  }
  if(dungeonUsesFile){
    if(dungeonSuspended) return;
    if(full){
      stopDungeonFileSource();
      if(dungeonBuffers[difficulty]){ fadeInDungeonGain(); startDungeonFileLoop(); }
      else loadDungeonFile(difficulty,function(ok){
        if(ok&&bgmOn&&dungeonUsesFile&&!dungeonSuspended&&!battleOn){ fadeInDungeonGain(); startDungeonFileLoop(); }
        else if(!ok){ dungeonUsesFile=false; startExploreSynth(); }
      });
    } else if(!dungeonFileSource){
      resumeDungeonBGM();
    }
    return;
  }
  if(exploreSynthSuspended&&!dungeonSuspended){
    exploreSynthSuspended=false;
    startExploreSynth();
  }

}
function recoverAudio(fromGesture){
  if(!AC||!bgmOn){ audioNeedsRecovery=false; return; }
  var finish=function(){
    restartCurrentBgmSources(!!fromGesture);
    if(fromGesture) audioNeedsRecovery=false;
  };
  if(AC.state==='running'){ finish(); return; }
  var p=null;
  try{ p=AC.resume(); }catch(e){}
  if(p&&typeof p.then==='function'){
    p.then(function(){
      if(AC.state==='running') finish();

    },function(){   });
  } else if(AC.state==='running'){ finish(); }
}
document.addEventListener('visibilitychange',function(){
  if(document.hidden){ markAudioNeedsRecovery(); forceAutoOff(); }
  else { forceAutoOff(); recoverAudio(false); }
});
window.addEventListener('pageshow',function(){ forceAutoOff(); recoverAudio(false); });
document.addEventListener('pointerdown',function(){
  if(audioNeedsRecovery) recoverAudio(true);
},true);
document.addEventListener('keydown',function(){
  if(audioNeedsRecovery) recoverAudio(true);
},true);

var seVoices=0, SE_VOICE_MAX=14, SE_VOICE_MAX_TRUEBOSS=6;
function seVoiceLimit(){ return (typeof battleTrueBoss!=='undefined'&&battleTrueBoss)? SE_VOICE_MAX_TRUEBOSS : SE_VOICE_MAX; }
function seVoiceTake(dest){
  if(dest&&dest!==seGain) return true;
  if(seVoices>=seVoiceLimit()) return false;
  seVoices++; return true;
}
function seVoiceFree(){ if(seVoices>0) seVoices--; }

var seLastPlayed={};
function seDedup(key,dest){
  if(dest&&dest!==seGain) return false;
  var now=(window.performance&&performance.now)?performance.now():Date.now();
  if(seLastPlayed[key]&&now-seLastPlayed[key]<50) return true;
  seLastPlayed[key]=now; return false;
}
function tone(freq,type,dur,vol,dest,slideTo){
  if(!AC) return; if(seDedup('tone:'+freq+':'+(type||'square')+':'+(slideTo||0),dest)) return; if(!seVoiceTake(dest)) return; var t=AC.currentTime;
  var o=AC.createOscillator(), g=AC.createGain();
  o.type=type||'square'; o.frequency.setValueAtTime(freq,t);
  if(slideTo) o.frequency.exponentialRampToValueAtTime(slideTo,t+dur);
  g.gain.setValueAtTime(vol||0.15,t); g.gain.exponentialRampToValueAtTime(0.001,t+dur);
  o.connect(g); g.connect(dest||seGain||master);
  o.onended=function(){ seVoiceFree(); try{ o.disconnect(); }catch(e){} try{ g.disconnect(); }catch(e){} };
  o.start(t); o.stop(t+dur+0.05);
}
/* 共有ノイズバッファ（第5弾）：SEのたびにバッファ生成＋全サンプル書き込みを
   していた。全体10波では波ごとに複数回走るため、1秒分を1回だけ作って
   ランダムな開始位置から再生する形に変え、生成コストをゼロにする */
var sharedNoiseBuf=null;
function getSharedNoiseBuf(){
  if(sharedNoiseBuf) return sharedNoiseBuf;
  var len=AC.sampleRate;
  sharedNoiseBuf=AC.createBuffer(1,len,AC.sampleRate);
  var d=sharedNoiseBuf.getChannelData(0);
  for(var i=0;i<len;i++) d[i]=Math.random()*2-1;
  return sharedNoiseBuf;
}
function noiseBurst(dur,vol,freq,type,dest){
  if(!AC) return; if(seDedup('noise:'+(freq||800)+':'+(type||'lowpass'),dest)) return; if(!seVoiceTake(dest)) return; var t=AC.currentTime;
  var src=AC.createBufferSource(); src.buffer=getSharedNoiseBuf();
  var f=AC.createBiquadFilter(); f.type=type||'lowpass'; f.frequency.value=freq||800;
  var g=AC.createGain(); g.gain.value=vol||0.2;
  src.connect(f); f.connect(g); g.connect(dest||seGain||master);
  src.onended=function(){ seVoiceFree(); try{ src.disconnect(); }catch(e){} try{ f.disconnect(); }catch(e){} try{ g.disconnect(); }catch(e){} };
  src.start(t, Math.random()*Math.max(0,1-dur), dur);
}

function sweepNoise(dur,vol,f0,f1,type){
  if(!AC) return; if(seDedup('sweep:'+f0+':'+f1+':'+(type||'bandpass'))) return; if(!seVoiceTake()) return; var t=AC.currentTime;
  var src=AC.createBufferSource(); src.buffer=getSharedNoiseBuf();
  var f=AC.createBiquadFilter(); f.type=type||'bandpass'; f.Q.value=1.4;
  f.frequency.setValueAtTime(f0,t); f.frequency.exponentialRampToValueAtTime(Math.max(40,f1),t+dur);
  var g=AC.createGain(); g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(0.001,t+dur);
  src.connect(f); f.connect(g); g.connect(seGain||master);
  src.onended=function(){ seVoiceFree(); try{ src.disconnect(); }catch(e){} try{ f.disconnect(); }catch(e){} try{ g.disconnect(); }catch(e){} };
  src.start(t, Math.random()*Math.max(0,1-dur), dur);
}
function seStep(){ noiseBurst(0.09,0.16,300,'lowpass'); tone(70,'sine',0.08,0.08); }
function seBump(){ tone(90,'square',0.1,0.12, null, 55); }
function seSlash(){ sweepNoise(0.13,0.30,3400,700,'bandpass'); tone(880,'triangle',0.07,0.05,null,240); }
function seHit(){ tone(190,'square',0.10,0.20,null,70); noiseBurst(0.08,0.20,900,'lowpass'); sweepNoise(0.05,0.10,3000,1500,'highpass'); }

function sePunch(crit){
  if(!AC) return;
  sweepNoise(0.05,0.09,2300,1000,'bandpass');
  tone(136,'sine',0.11,0.34,null,42);
  noiseBurst(0.06,0.22,560,'lowpass');
  tone(300,'triangle',0.035,0.07,null,130);
  if(crit) setTimeout(function(){ tone(92,'sine',0.14,0.26,null,36); noiseBurst(0.07,0.18,400,'lowpass'); },40);
}

function seHurt(heavy){
  if(!AC) return;
  tone(165,'square',0.15,0.30,null,50);
  noiseBurst(0.13,0.30,620,'lowpass');
  tone(57,'sine',0.26,0.38,null,33);
  sweepNoise(0.07,0.14,900,300,'lowpass');
  if(heavy) setTimeout(function(){ tone(44,'sine',0.32,0.32,null,29); noiseBurst(0.18,0.24,400,'lowpass'); },45);
}

function seWazaSlash(heavy){
  sweepNoise(heavy?0.20:0.15, 0.34, heavy?2600:3800, 500, 'bandpass');
  tone(heavy?660:990,'triangle',0.08,0.06,null,220);
  setTimeout(function(){ seHit(); if(heavy) tone(70,'sine',0.16,0.22,null,42); }, 55);
}
function seWazaMagic(kind){
  if(kind==='thunder'){ tone(1400,'sawtooth',0.16,0.10,null,120); sweepNoise(0.14,0.26,5200,900,'highpass'); setTimeout(function(){ tone(90,'square',0.14,0.18,null,45); noiseBurst(0.10,0.16,700); },70); }
  else if(kind==='holy'){ [1319,1760,2217].forEach(function(f,i){ setTimeout(function(){ tone(f,'sine',0.30,0.10); },i*45); }); sweepNoise(0.22,0.10,2400,4800,'bandpass'); setTimeout(function(){ seHit(); },80); }
  else if(kind==='ice'){ [1568,2093,2637].forEach(function(f,i){ setTimeout(function(){ tone(f,'sine',0.22,0.09); tone(f*1.5,'triangle',0.12,0.04); },i*55); }); sweepNoise(0.16,0.18,5600,2400,'highpass'); setTimeout(function(){ noiseBurst(0.08,0.14,3200,'highpass'); seHit(); },110); }
  else if(kind==='poison'){ [220,262,196,294].forEach(function(f,i){ setTimeout(function(){ tone(f,'sine',0.13,0.13,null,f*1.6); },i*65); }); setTimeout(function(){ seHit(); },240); }
  else if(kind==='shadow'){ sweepNoise(0.26,0.30,900,2600,'bandpass'); tone(140,'sawtooth',0.24,0.10,null,60); setTimeout(function(){ seWazaSlash(false); },110); }
  else if(kind==='wind'){ sweepNoise(0.30,0.30,500,3200,'bandpass'); setTimeout(function(){ seHit(); },120); }
  else if(kind==='meteor'){ sweepNoise(0.34,0.26,3000,160,'bandpass'); setTimeout(function(){ tone(60,'sine',0.30,0.30,null,34); noiseBurst(0.22,0.26,420); seHit(); },230); }
  else {
    sweepNoise(0.20,0.24,700,2600,'bandpass'); noiseBurst(0.12,0.12,1500,'bandpass');
    setTimeout(function(){ tone(120,'sine',0.16,0.20,null,50); seHit(); },80);
  }
}
function seSpell(){ tone(300,'sine',0.5,0.16,null,1200); tone(450,'triangle',0.5,0.1,null,1800); }
function seHeal(){ [523,659,784].forEach(function(f,i){ setTimeout(function(){tone(f,'sine',0.3,0.12);},i*90); }); }
function seEncounter(){ tone(110,'sawtooth',0.5,0.22,null,55); tone(116.5,'sawtooth',0.5,0.18,null,58); noiseBurst(0.4,0.12,400); }
function seChest(){ [392,523,659].forEach(function(f,i){ setTimeout(function(){tone(f,'triangle',0.25,0.14);},i*80); }); }
function seDie(){ tone(220,'sawtooth',0.7,0.18,null,40); }
function seWhisper(){ noiseBurst(0.7,0.05,1800,'bandpass'); }
function seSpark(){ if(!AC) return; [1568,2093,2637,3136].forEach(function(f,i){ setTimeout(function(){ tone(f,'sine',0.32,0.12); tone(f/2,'triangle',0.2,0.05); },i*60); }); sweepNoise(0.28,0.08,2400,5600,'bandpass'); }
function seFoeStep(){ noiseBurst(0.07,0.09,220,'lowpass'); }
function seDoor(){ tone(65,'sawtooth',0.4,0.14,null,45); noiseBurst(0.3,0.1,240); }
document.getElementById('bgmtoggle').addEventListener('click',function(){
  initAudio();
  if(bgmOn) stopBGM(); else startBGM();
});
document.getElementById('bgmvol').addEventListener('input',function(){
  if(AC&&bgmGain&&bgmOn) bgmGain.gain.value=(this.value/100)*(battleOn?0.10:0.5); streamApplyVolume();
  if(AC&&battleGain&&battleOn&&!battleUsesFile&&!doomUsesFile&&!bossUsesFile) battleGain.gain.value=(this.value/100)*0.45;
  if(AC&&battleFileGain&&battleOn&&battleUsesFile) battleFileGain.gain.value=(this.value/100)*0.55;
  if(AC&&doomFileGain&&battleOn&&doomUsesFile) doomFileGain.gain.value=(this.value/100)*0.60;
  if(AC&&bossFileGain&&battleOn&&bossUsesFile) bossFileGain.gain.value=(this.value/100)*0.60;
  if(AC&&trueFileGain&&battleOn&&trueUsesFile) trueFileGain.gain.value=(this.value/100)*0.60;
});

var difficulty='easy';
function DIFF(){ return DIFFS[difficulty]||DIFFS.easy; }

function rosterFor(){ return DIFF_ROSTERS[difficulty]||DIFF_ROSTERS.easy; }

function applyDifficultyRoster(){
  var roster=rosterFor();
  mapFoes.forEach(function(f){
    if(f.boss||f.type==='metal') return;
    f.type=roster[Math.floor(Math.random()*roster.length)];
    if(f.mesh&&typeof scene!=='undefined'&&scene){
      disposeFoeMesh(f.mesh);
      var m=buildFoeMesh(f.type); m.position.set(f.x*TILE,0,f.y*TILE); scene.add(m); f.mesh=m;
    }
  });
}

var MAX_LEVEL=15;

function maxLevel(){ return difficulty==='inferno'?30:15; }

function lateExpFactor(lv){
  if(!lv||lv<15) return 1;
  var over=lv-14;
  var t=over/16;
  return 1 + over*0.10 + 3.0*t*t;
}
function expNeed(m){ return Math.round(m.lv*60*((EXP_GROWTH[m.jobId]||{}).mult||1)*lateExpFactor(m.lv)); }

var doomCountdown=-1;
var doomSpawned=false;
var doomPending=false;
var trueBossUnlocked=false;
/* v22: 真ボス戦・魔女戦・絶対者戦の最中は絶対者カウントダウンを進めず表示もしない */
function doomCountdownPaused(){
  return (typeof battle!=='undefined' && !!battle &&
    (!!battle.trueBoss || !!battle.doomFoe || !!(battle.mapFoe&&battle.mapFoe.boss)));
}
function updateDoomUI(){
  var e=el('doomcd'); if(!e) return;
  if(doomCountdownPaused()){
    e.style.display='none'; e.innerHTML='';
    var big0=el('doombig'); if(big0) big0.classList.remove('show');
    return;
  }
  if(doomCountdown>=0){ e.style.display=''; e.innerHTML='　｜　☠ <b>終末カウントダウン あと '+doomCountdown+' ターン</b> ― 絶対者が来る！'; }
  else if(doomSpawned){ e.style.display=''; e.innerHTML='　｜　☠ <b>絶対者 出現</b>'; }
  else { e.style.display='none'; e.innerHTML=''; }
  var big=el('doombig');
  if(big){
    if(doomCountdown>=1&&doomCountdown<=5){
      var num=big.querySelector('.dbnum');
      if(num&&num.textContent!==String(doomCountdown)) num.textContent=doomCountdown;
      big.classList.add('show');
      var inner=big.querySelector('.dbin');
      if(inner){ inner.classList.remove('pop'); void inner.offsetWidth; inner.classList.add('pop'); }
    } else {
      big.classList.remove('show');
    }
  }
}
function checkDoomStart(){
  if(doomCountdown>=0||doomSpawned) return;
  if(doomCountdownPaused()) return;

  if(typeof debugMode!=='undefined' && debugMode && difficulty!=='inferno') return;
  if(party.length===3&&party.every(function(m){ return m.lv>=maxLevel(); })){
    doomCountdown=15; updateDoomUI();
    /* 絶対者戦BGMは先読みしない（ダンジョン曲と重なって約59MBになるため）。
       絶対者戦の開始時に読み込む */
    seEncounter(); flashRed();
    msg('☠ 全員が Lv'+maxLevel()+' に到達したその瞬間、深淵の底で<b>「何か」</b>が目覚めた…！ <b>15ターン</b>の後、絶対者が現れる！！','bad');
  }
}
function tickDoom(){
  if(doomCountdown<0||doomSpawned) return;
  if(doomCountdownPaused()) return;
  doomCountdown--; updateDoomUI();
  if(doomCountdown<=0){
    doomCountdown=-1; doomSpawned=true; doomPending=true; updateDoomUI();
    maybeSpawnDoom();
    return;
  }
  if(doomCountdown<=5) msg('☠ 絶対者 接近まで あと <b>'+doomCountdown+'</b> ターン… 逃げ場はない！','bad');
}
function maybeSpawnDoom(){
  if(!doomPending||!doomSpawned) return;
  if(state!=='explore') return;
  if(el('exitov').style.display==='flex'||el('healov').style.display==='flex') return;
  doomPending=false;

  seEncounter(); flashRed();
  if(difficulty==='inferno'){
    msg('☠☠ 天が裂け、深淵の審判者が降り立った…！ <b>絶対者アビス・ジャッジ</b> ―― 逃げることは許されない。だが、壊れ技を束ねれば勝機はある！！','bad');
  } else {
    msg('☠☠ 天が裂け、深淵の審判者が降り立った…！ <b>絶対者アビス・ジャッジ</b> ―― 勝ち目はない。逃げることも、許されない！！','bad');
  }
  var df={x:player.x,y:player.y,type:'doom',doom:true,alive:true,mesh:null,dir:0};
  startBattle(['doom'], df);
}
var battleIsBoss=false;
var battleTrueBoss=false;
var battleInfernoDoom=false; /* インフェルノの絶対者戦：専用曲 doom-loop.mp3 を「絶対者戦」として流す */

var MW=15, MH=15, TILE=4;
var grid=[], chests=[], startPos={x:1,y:1}, bossPos={x:13,y:13}, fountainPos=null, exitPos=null;
var MAX_MAP_FOES=10;
var MAX_CHESTS=5;
function mapFoeCount(){ return mapFoes.filter(function(f){ return f.alive&&!f.boss&&!f.doom; }).length; }
function generateMap(){
  grid=[]; chests=[]; MW=15; MH=15;
  for(var y=0;y<MH;y++){ grid[y]=[]; for(var x=0;x<MW;x++) grid[y][x]=1; }

  var stack=[[1,1]]; grid[1][1]=0;
  var dirs2=[[0,-2],[2,0],[0,2],[-2,0]];
  while(stack.length){
    var cur=stack[stack.length-1], cx=cur[0], cy=cur[1];
    var opts=[];
    dirs2.forEach(function(d){ var nx=cx+d[0], ny=cy+d[1];
      if(nx>0&&ny>0&&nx<MW-1&&ny<MH-1&&grid[ny][nx]===1) opts.push(d); });
    if(!opts.length){ stack.pop(); continue; }
    var d=opts[Math.floor(Math.random()*opts.length)];
    grid[cy+d[1]/2][cx+d[0]/2]=0; grid[cy+d[1]][cx+d[0]]=0;
    stack.push([cx+d[0],cy+d[1]]);
  }

  for(var r=0;r<5;r++){
    var rx=1+Math.floor(Math.random()*(MW-3)), ry=1+Math.floor(Math.random()*(MH-3));
    for(var yy=0;yy<2;yy++) for(var xx=0;xx<2;xx++) grid[ry+yy][rx+xx]=0;
  }
  for(var l=0;l<7;l++){
    var wx=1+Math.floor(Math.random()*(MW-2)), wy=1+Math.floor(Math.random()*(MH-2));
    if(grid[wy][wx]===1 && ((grid[wy][wx-1]===0&&grid[wy][wx+1]===0)||(grid[wy-1]&&grid[wy-1][wx]===0&&grid[wy+1]&&grid[wy+1][wx]===0))) grid[wy][wx]=0;
  }
  startPos={x:1,y:1};

  function bfs(){
    var dist={}, q=[[startPos.x,startPos.y]]; dist[startPos.x+','+startPos.y]=0;
    while(q.length){ var c=q.shift(), d0=dist[c[0]+','+c[1]];
      [[0,-1],[1,0],[0,1],[-1,0]].forEach(function(dd){ var nx=c[0]+dd[0], ny=c[1]+dd[1];
        if(nx>=0&&ny>=0&&nx<MW&&ny<MH&&grid[ny][nx]===0&&dist[nx+','+ny]===undefined){ dist[nx+','+ny]=d0+1; q.push([nx,ny]); } }); }
    return dist;
  }
  var dist=bfs();
  var floors=[];
  for(var y2=0;y2<MH;y2++) for(var x2=0;x2<MW;x2++) if(grid[y2][x2]===0&&dist[x2+','+y2]!==undefined) floors.push({x:x2,y:y2,d:dist[x2+','+y2]});
  floors.sort(function(a,b){ return b.d-a.d; });
  bossPos={x:floors[0].x, y:floors[0].y};
  var exitCand=floors.filter(function(f){ return f.d>=8 && !(f.x===bossPos.x&&f.y===bossPos.y); });
  var ex=exitCand[Math.floor(Math.random()*Math.max(1,exitCand.length))]||floors[Math.floor(floors.length/2)];
  exitPos={x:ex.x, y:ex.y};
  var used={}; used[startPos.x+','+startPos.y]=1; used[bossPos.x+','+bossPos.y]=1; used[exitPos.x+','+exitPos.y]=1;
  function pickFloor(minD){
    var cand=floors.filter(function(f){ return f.d>=minD && !used[f.x+','+f.y]; });
    if(!cand.length) return null;
    var f=cand[Math.floor(Math.random()*cand.length)]; used[f.x+','+f.y]=1; return f;
  }
  var fp=pickFloor(4); fountainPos=fp?{x:fp.x,y:fp.y}:null;
  chests=[];
  for(var ci=0;ci<MAX_CHESTS;ci++){ var cf=pickFloor(3); if(cf) chests.push({x:cf.x,y:cf.y,opened:false,mesh:null,respawnAt:0}); }

  mapFoes=[];
  var foeCount=Math.min(DIFF().foeCount, MAX_MAP_FOES);
  for(var fi=0;fi<foeCount;fi++){
    var ff=pickFloor(3); if(!ff) break;
    var poolT = ff.d>=11 ? ['lich','vampire','gargoyle','wraith','cultist'] : (ff.d>=7 ? ['skeleton','spider','cultist','zombie','hellhound','wraith'] : ['ghost','skeleton','zombie','slime','spider']);
    mapFoes.push({x:ff.x,y:ff.y,type:poolT[Math.floor(Math.random()*poolT.length)],alive:true,mesh:null,dir:Math.floor(Math.random()*4)});
  }

  if(chests.length && mapFoeCount()<MAX_MAP_FOES && Math.random()<0.6){ var mc=pickFloor(2); if(mc) mapFoes.push({x:mc.x,y:mc.y,type:'mimic',alive:true,mesh:null,dir:Math.floor(Math.random()*4)}); }

  if(mapFoeCount()<MAX_MAP_FOES && Math.random()<0.5){ var mf=pickFloor(4); if(mf) mapFoes.push({x:mf.x,y:mf.y,type:'metal',alive:true,mesh:null,dir:Math.floor(Math.random()*4)}); }
  mapFoes.push({x:bossPos.x,y:bossPos.y,type:'witch',boss:true,alive:true,mesh:null,dir:2});
}

var treasures=[];
var treasuresCashed=false;

function rollTreasure(){
  var odds=TREASURE_ODDS[difficulty]||TREASURE_ODDS.easy;
  var r=Math.random(), pool;
  if(r<odds[0]) pool=TREASURE_TABLE.filter(function(t){ return t.tier==='ハズレ'; });
  else if(r<odds[1]) pool=TREASURE_TABLE.filter(function(t){ return t.tier==='ありふれた財宝'; });
  else if(r<odds[2]) pool=TREASURE_TABLE.filter(function(t){ return t.tier==='貴重な財宝'; });
  else pool=TREASURE_TABLE.filter(function(t){ return t.tier==='至宝'; });
  var t=pool[Math.floor(Math.random()*pool.length)];
  return {name:t.name, value:t.value, tier:t.tier};
}
function gainTreasure(where){
  var t=rollTreasure(); treasures.push(t);
  /* 長時間プレイで財宝リストが際限なく増えないよう、古い分は1つにまとめる */
  if(treasures.length>120){
    var old=treasures.splice(0, 60), sum=0;
    old.forEach(function(x){ sum+=x.value; });
    treasures.unshift({name:'まとめた財宝×'+old.length, value:sum, tier:'財宝'});
  }
  return t;
}

function priestTurnHealAmount(lv){
  var base=3+(lv||1)*0.9;
  return Math.max(3, Math.round(base+(Math.random()*3-1)));
}

var NINJA_FAST_STUN_RATE=0.5;

/* 行動不能の成功率：魔女・絶対者（ボス系）は通常の1/5まで低下、真ボスは完全無効 */
var BOSS_STUN_MULT=0.2;
function stunRateFor(f, base){
  if(!f) return 0;
  if(f.trueBoss) return 0;
  if(f.boss||f.type==='doom') return base*BOSS_STUN_MULT;
  return base;
}

function agiRoll(agi){ return (agi||0) + Math.random()*4; }

function randomName(usedNames){
  var pool=NAME_POOL.filter(function(n){ return usedNames.indexOf(n)<0; });
  if(!pool.length) pool=NAME_POOL;
  return pool[Math.floor(Math.random()*pool.length)];
}

function wazaTaunt(w){
  if(!w) return '';
  if(WAZA_TAUNT[w.id]) return WAZA_TAUNT[w.id];
  if(w.broken) return '常識など知らぬ――この一撃、神すら避けられぬ！';
  if(w.rare) return '伝説は今、貴様の目の前で蘇る！';
  return 'この一撃、貴様に躱わせるか？';
}
var party=[];
var selectedJobs=[];
var assignedNames={};
var assignedAppearances={};
var gold=120, potions=3;
var MAX_POTIONS=30;
var POTION_HEAL_RATE=0.5;
function potionHealAmount(target){ return Math.max(1, Math.floor((target?target.maxHp:0)*POTION_HEAL_RATE)); }
function potionHealActual(target){ return Math.min(potionHealAmount(target), Math.max(0, target.maxHp-target.hp)); }
function gainPotions(n){ var before=potions; potions=Math.min(MAX_POTIONS, potions+n); return potions-before; }

var CHEST_POTION_COUNT={easy:2, normal:3, hard:4, inferno:5};
function chestPotionCount(){ return CHEST_POTION_COUNT[difficulty]||2; }
var FOE_POTION_DROP={easy:{chance:0.25,count:1}, normal:{chance:0.30,count:1}, hard:{chance:0.36,count:2}, inferno:{chance:0.44,count:2}};
var debugMode=false;
var mapFoes=[];
generateMap();
var player={x:startPos.x, y:startPos.y, dir:1, yaw:-Math.PI/2};
var DIRS=[{x:0,y:-1},{x:1,y:0},{x:0,y:1},{x:-1,y:0}];
var state='title';

var scene, camera, renderer, clock;
var camTargetPos=new THREE.Vector3(), camTargetYaw=player.yaw;
var torchLights=[], flameSprites=[], foeMeshes={}, chestMeshes=[], crystalMesh=null, fountainMesh=null, playerLight=null;
var sceneRefs=null, crystalLight=null;
var gradMap=null;
function makeGradMap(){
  var data=new Uint8Array([90,160,230,255]);
  var t=new THREE.DataTexture(data,4,1,THREE.RedFormat);
  t.minFilter=THREE.NearestFilter; t.magFilter=THREE.NearestFilter; t.needsUpdate=true; return t;
}
function stoneTexture(){
  var cv=document.createElement('canvas'); cv.width=cv.height=256; var g=cv.getContext('2d');
  g.fillStyle='#3d3a4a'; g.fillRect(0,0,256,256);
  var rows=4, rh=64;
  for(var r=0;r<rows;r++){
    var off=(r%2)*42;
    for(var cx=-1;cx<4;cx++){
      var x=cx*84+off, y=r*rh;
      var shade=78+Math.floor(Math.random()*20);
      g.fillStyle='rgb('+(shade+8)+','+(shade+2)+','+(shade+22)+')';
      g.fillRect(x+3,y+3,78,rh-6);
      g.fillStyle='rgba(255,255,255,0.06)'; g.fillRect(x+3,y+3,78,7);
      g.fillStyle='rgba(0,0,0,0.25)';
      for(var s=0;s<5;s++) g.fillRect(x+6+Math.random()*66, y+8+Math.random()*48, 3+Math.random()*10, 2);
    }
  }
  g.strokeStyle='#0d0b14'; g.lineWidth=5;
  for(var r2=0;r2<=rows;r2++){ g.beginPath(); g.moveTo(0,r2*rh); g.lineTo(256,r2*rh); g.stroke(); }

  if(Math.random()<0.5){
    g.fillStyle='rgba(140,10,26,0.5)';
    g.beginPath(); g.ellipse(40+Math.random()*170, 60+Math.random()*140, 16+Math.random()*22, 10+Math.random()*14, Math.random()*3, 0, 7); g.fill();
    g.fillStyle='rgba(110,6,20,0.55)';
    for(var d=0;d<4;d++){ g.fillRect(50+Math.random()*150, 40+Math.random()*60, 3, 18+Math.random()*36); }
  }
  var t=new THREE.CanvasTexture(cv); t.wrapS=t.wrapT=THREE.RepeatWrapping; return t;
}
function floorTexture(){
  var cv=document.createElement('canvas'); cv.width=cv.height=256; var g=cv.getContext('2d');
  g.fillStyle='#26222e'; g.fillRect(0,0,256,256);
  for(var y=0;y<2;y++) for(var x=0;x<2;x++){
    var sh=52+Math.floor(Math.random()*12);
    g.fillStyle='rgb('+sh+','+(sh-3)+','+(sh+10)+')'; g.fillRect(x*128+3,y*128+3,122,122);
    g.fillStyle='rgba(0,0,0,0.3)';
    for(var c=0;c<6;c++){ g.fillRect(x*128+8+Math.random()*100, y*128+8+Math.random()*100, 14+Math.random()*22, 2); }
  }
  g.strokeStyle='#0c0a12'; g.lineWidth=5; g.strokeRect(0,0,256,256);
  g.beginPath(); g.moveTo(128,0); g.lineTo(128,256); g.moveTo(0,128); g.lineTo(256,128); g.stroke();
  if(Math.random()<0.42){
    g.fillStyle='rgba(130,8,24,0.6)';
    g.beginPath(); g.ellipse(60+Math.random()*130,60+Math.random()*130, 20+Math.random()*26, 13+Math.random()*16, 1, 0, 7); g.fill();
    g.fillStyle='rgba(90,4,16,0.7)';
    g.beginPath(); g.ellipse(70+Math.random()*110,70+Math.random()*110, 8+Math.random()*10, 6+Math.random()*7, 0, 0, 7); g.fill();
  }
  var t=new THREE.CanvasTexture(cv); t.wrapS=t.wrapT=THREE.RepeatWrapping; return t;
}

function shadeColor(hex,amt){
  var n=parseInt(hex.slice(1),16);
  var r=Math.max(0,Math.min(255,(n>>16)+amt)), gg=Math.max(0,Math.min(255,((n>>8)&255)+amt)), b=Math.max(0,Math.min(255,(n&255)+amt));
  return 'rgb('+r+','+gg+','+b+')';
}

function drawMarbleVeins(g,area,n,alpha){
  var ax=area[0], ay=area[1], aw=area[2], ah=area[3];
  for(var i=0;i<n;i++){
    var sx=ax+Math.random()*aw, sy=ay+Math.random()*ah*0.4;
    g.strokeStyle=(Math.random()<0.5? 'rgba(168,150,104,' : 'rgba(255,255,255,')+(alpha*(0.5+Math.random()*0.5))+')';
    g.lineWidth=0.8+Math.random()*1.1;
    g.beginPath(); g.moveTo(sx,sy);
    g.bezierCurveTo(sx+10-Math.random()*20, sy+ah*0.3, sx-8+Math.random()*16, sy+ah*0.55, sx+6-Math.random()*12, sy+ah*(0.6+Math.random()*0.35));
    g.stroke();
  }
}

function drawCloudGlow(g,cx,cy,rx,ry,alpha){
  g.save(); g.translate(cx,cy); g.scale(1, ry/rx);
  var cg=g.createRadialGradient(0,0,2, 0,0,rx);
  cg.addColorStop(0,'rgba(250,244,224,'+alpha+')'); cg.addColorStop(0.65,'rgba(238,226,192,'+(alpha*0.55)+')'); cg.addColorStop(1,'rgba(238,226,192,0)');
  g.fillStyle=cg; g.beginPath(); g.arc(0,0,rx,0,7); g.fill();
  g.restore();
}

function drawLightMotes(g,w,h,n){
  for(var i=0;i<n;i++){
    g.fillStyle='rgba(246,226,160,'+(0.18+Math.random()*0.3)+')';
    g.beginPath(); g.arc(Math.random()*w, Math.random()*h, 0.7+Math.random()*1.0, 0, 7); g.fill();
  }
}

function drawStoneGrain(g,w,h,n){
  for(var i=0;i<n;i++){
    g.fillStyle=Math.random()<0.5? 'rgba(110,86,48,'+(Math.random()*0.07)+')' : 'rgba(255,252,238,'+(Math.random()*0.08)+')';
    g.fillRect(Math.random()*w, Math.random()*h, 1.3, 1.3);
  }
}

function drawFrescoSurface(g,w,h){
  var tones=['rgba(196,172,124,0.10)','rgba(255,250,232,0.09)','rgba(160,138,96,0.08)','rgba(214,196,152,0.10)'];
  for(var b=0;b<16;b++){
    g.fillStyle=tones[b%tones.length];
    g.beginPath(); g.ellipse(Math.random()*w, Math.random()*h, 20+Math.random()*46, 12+Math.random()*30, Math.random()*3, 0, 7); g.fill();
  }
  drawStoneGrain(g,w,h,850);
  g.strokeStyle='rgba(105,84,52,0.26)'; g.lineWidth=0.7;
  for(var c=0;c<3;c++){
    var x=Math.random()*w, y=Math.random()*h*0.45, seg=3+Math.floor(Math.random()*3);
    g.beginPath(); g.moveTo(x,y);
    for(var s2=0;s2<seg;s2++){ x+=(Math.random()*10-5); y+=6+Math.random()*9; g.lineTo(x,y); }
    g.stroke();
  }
  var gl=g.createLinearGradient(0,0,0,h);
  gl.addColorStop(0,'rgba(146,110,52,0.05)'); gl.addColorStop(1,'rgba(120,88,40,0.10)');
  g.fillStyle=gl; g.fillRect(0,0,w,h);
  var vg=g.createRadialGradient(w/2,h/2,h*0.34, w/2,h/2,h*0.8);
  vg.addColorStop(0,'rgba(70,50,22,0)'); vg.addColorStop(1,'rgba(70,50,22,0.20)');
  g.fillStyle=vg; g.fillRect(0,0,w,h);
}

function drawGoldRays(g,cx,cy,r){
  g.save(); g.translate(cx,cy);
  for(var i=0;i<24;i++){
    var a=(i/24)*Math.PI*2;
    g.fillStyle=(i%2===0)? 'rgba(226,192,96,0.15)' : 'rgba(240,216,140,0.09)';
    g.beginPath(); g.moveTo(0,0);
    g.lineTo(Math.cos(a)*r, Math.sin(a)*r);
    g.lineTo(Math.cos(a+Math.PI/24)*r, Math.sin(a+Math.PI/24)*r);
    g.closePath(); g.fill();
  }
  var core=g.createRadialGradient(0,0,2, 0,0,r*0.55);
  core.addColorStop(0,'rgba(250,236,180,0.5)'); core.addColorStop(1,'rgba(250,236,180,0)');
  g.fillStyle=core; g.beginPath(); g.arc(0,0,r*0.55,0,7); g.fill();
  g.restore();
}

function drawHaloDisc(g,cx,cy,r){
  var hg=g.createRadialGradient(cx,cy,r*0.2, cx,cy,r);
  hg.addColorStop(0,'rgba(240,214,130,0.8)'); hg.addColorStop(0.8,'rgba(226,192,96,0.5)'); hg.addColorStop(1,'rgba(226,192,96,0.04)');
  g.fillStyle=hg; g.beginPath(); g.arc(cx,cy,r,0,7); g.fill();
  g.strokeStyle='rgba(168,128,44,0.5)'; g.lineWidth=1;
  g.beginPath(); g.arc(cx,cy,r*0.92,0,7); g.stroke();
}

function drawRobedFigure(g,x,y,s,robe,mantle,stand){
  var hemY=y+s*(stand? 6.6 : 4.6), halfW=s*(stand? 1.05 : 1.55);
  g.fillStyle=robe;
  g.beginPath();
  g.moveTo(x-halfW, hemY);
  g.quadraticCurveTo(x-halfW*0.88, y+s*2.2, x-s*0.72, y+s*1.05);
  g.quadraticCurveTo(x, y+s*0.7, x+s*0.72, y+s*1.05);
  g.quadraticCurveTo(x+halfW*0.88, y+s*2.2, x+halfW, hemY);
  g.closePath(); g.fill();

  g.fillStyle='rgba(60,40,20,0.16)';
  g.beginPath();
  g.moveTo(x+s*0.08, y+s*0.8);
  g.quadraticCurveTo(x+s*0.75, y+s*1.05, x+halfW*0.88, y+s*2.2);
  g.quadraticCurveTo(x+halfW*0.97, y+s*(stand? 4.4 : 3.4), x+halfW, hemY);
  g.lineTo(x+s*0.35, hemY);
  g.quadraticCurveTo(x+s*0.5, y+s*2.6, x+s*0.08, y+s*0.8);
  g.fill();

  g.fillStyle=mantle;
  g.beginPath();
  g.moveTo(x-s*0.72, y+s*1.05);
  g.quadraticCurveTo(x-s*0.1, y+s*0.78, x+s*0.55, y+s*1.15);
  g.quadraticCurveTo(x+s*0.15, y+s*2.7, x-halfW*0.55, hemY-s*0.7);
  g.quadraticCurveTo(x-halfW*0.68, y+s*2.4, x-s*0.72, y+s*1.05);
  g.fill();

  g.strokeStyle='rgba(50,32,14,0.24)'; g.lineWidth=Math.max(0.7,s*0.09);
  for(var f=-1;f<=1;f++){
    g.beginPath(); g.moveTo(x+f*s*0.5, y+s*2.0);
    g.quadraticCurveTo(x+f*s*0.62, y+s*3.2, x+f*s*(stand? 0.5 : 0.78), hemY-s*0.05); g.stroke();
  }

  g.fillStyle='#c2a077';
  g.fillRect(x-s*0.18, y+s*0.55, s*0.36, s*0.42);
  drawHaloDisc(g, x, y, s*1.14);
  g.fillStyle='#d6b28a';
  g.beginPath(); g.arc(x, y, s*0.78, 0, 7); g.fill();

  g.fillStyle='rgba(112,84,50,0.5)';
  g.beginPath(); g.ellipse(x, y-s*0.3, s*0.7, s*0.42, 0, Math.PI, 2*Math.PI); g.fill();

  g.fillStyle='#d6b28a';
  g.beginPath(); g.ellipse(x-s*0.3, y+s*1.7, s*0.2, s*0.13, -0.4, 0, 7); g.fill();
  g.beginPath(); g.ellipse(x+s*0.28, y+s*1.78, s*0.2, s*0.13, 0.4, 0, 7); g.fill();
}

function drawCloudBank(g,y,w){
  var under=g.createLinearGradient(0,y-6,0,y+34);
  under.addColorStop(0,'rgba(122,102,66,0)');
  under.addColorStop(0.5,'rgba(122,102,66,0.20)');
  under.addColorStop(1,'rgba(122,102,66,0)');
  g.fillStyle=under; g.fillRect(0,y-6,w,40);
  for(var i=0;i<30;i++){
    var cx=Math.random()*w, cy=y+(Math.random()*18-9), rx=16+Math.random()*26;
    drawCloudGlow(g, cx, cy, rx, rx*0.42, 0.35+Math.random()*0.3);
  }
  for(var j=0;j<12;j++){
    var cx2=Math.random()*w, cy2=y+8+Math.random()*10, rx2=12+Math.random()*18;
    drawCloudGlow(g, cx2, cy2, rx2, rx2*0.4, 0.22);
  }
}
function floorTextureInferno(){
  var cv=document.createElement('canvas'); cv.width=cv.height=256; var g=cv.getContext('2d');

  var T=128;
  for(var ty=0;ty<2;ty++) for(var tx=0;tx<2;tx++){
    var dark=((tx+ty)%2===1);
    g.fillStyle=dark? '#a87a54' : '#e6dabf';
    g.fillRect(tx*T,ty*T,T,T);
    var tg=g.createLinearGradient(tx*T,ty*T,tx*T+T,ty*T+T);
    tg.addColorStop(0, dark? 'rgba(255,235,200,0.10)' : 'rgba(255,255,255,0.13)');
    tg.addColorStop(1,'rgba(90,60,30,0.13)');
    g.fillStyle=tg; g.fillRect(tx*T,ty*T,T,T);
    drawMarbleVeins(g,[tx*T,ty*T,T,T], dark?2:4, dark?0.10:0.15);

    g.strokeStyle='rgba(255,250,235,0.16)'; g.lineWidth=1;
    g.strokeRect(tx*T+4.5,ty*T+4.5,T-9,T-9);
    g.strokeStyle='rgba(96,72,44,0.20)';
    g.strokeRect(tx*T+7.5,ty*T+7.5,T-15,T-15);
  }

  g.strokeStyle='rgba(96,72,44,0.85)'; g.lineWidth=3;
  g.beginPath();
  g.moveTo(128,0); g.lineTo(128,256); g.moveTo(0,128); g.lineTo(256,128);
  g.stroke();
  g.strokeRect(1.5,1.5,253,253);
  drawStoneGrain(g,256,256,650);

  var glz=g.createLinearGradient(0,0,256,256);
  glz.addColorStop(0,'rgba(146,110,52,0.05)'); glz.addColorStop(1,'rgba(120,88,40,0.09)');
  g.fillStyle=glz; g.fillRect(0,0,256,256);
  var t=new THREE.CanvasTexture(cv); t.wrapS=t.wrapT=THREE.RepeatWrapping; return t;
}

function ceilingTextureInferno(){
  var S=256; /* 第8弾: 常駐テクスチャ削減 512→256 */
  var cv=document.createElement('canvas'); cv.width=cv.height=S; var g=cv.getContext('2d');
  function wrapped(fn){
    for(var ox=-1;ox<=1;ox++) for(var oy=-1;oy<=1;oy++){ g.save(); g.translate(ox*S,oy*S); fn(); g.restore(); }
  }

  g.fillStyle='#6f9fd0'; g.fillRect(0,0,S,S);
  var tones=['rgba(140,180,222,0.20)','rgba(96,140,190,0.16)','rgba(190,216,240,0.18)','rgba(255,250,235,0.10)'];
  for(var b=0;b<10;b++){
    (function(){
      var x=Math.random()*S, y=Math.random()*S, r=90+Math.random()*150, c=tones[b%tones.length];
      wrapped(function(){
        var rg=g.createRadialGradient(x,y,4, x,y,r);
        rg.addColorStop(0,c); rg.addColorStop(1,'rgba(0,0,0,0)');
        g.fillStyle=rg; g.beginPath(); g.arc(x,y,r,0,7); g.fill();
      });
    })();
  }

  function makeCloud(x,y,s){
    var puffs=[], n=6+Math.floor(Math.random()*4);
    for(var i=0;i<n;i++){
      puffs.push({
        dx:(i-(n-1)/2)*s*0.34+(Math.random()*10-5),
        dy:Math.sin(i*1.3)*s*0.10+(Math.random()*6-3),
        r:s*(0.30+Math.random()*0.22)*(1-Math.abs(i-(n-1)/2)/n*0.35)
      });
    }
    return {x:x, y:y, puffs:puffs};
  }
  function drawCloud(cl){
    var j,p,cx,cy,gr;
    for(j=0;j<cl.puffs.length;j++){ p=cl.puffs[j]; cx=cl.x+p.dx; cy=cl.y+p.dy+p.r*0.34;
      gr=g.createRadialGradient(cx,cy,2, cx,cy,p.r);
      gr.addColorStop(0,'rgba(166,186,206,0.50)'); gr.addColorStop(1,'rgba(166,186,206,0)');
      g.fillStyle=gr; g.beginPath(); g.arc(cx,cy,p.r,0,7); g.fill();
    }
    for(j=0;j<cl.puffs.length;j++){ p=cl.puffs[j]; cx=cl.x+p.dx; cy=cl.y+p.dy;
      gr=g.createRadialGradient(cx,cy-p.r*0.18,2, cx,cy,p.r);
      gr.addColorStop(0,'rgba(253,250,240,0.92)');
      gr.addColorStop(0.55,'rgba(240,242,240,0.72)');
      gr.addColorStop(1,'rgba(226,234,240,0)');
      g.fillStyle=gr; g.beginPath(); g.arc(cx,cy,p.r,0,7); g.fill();
    }
  }
  for(var c2=0;c2<9;c2++){
    var cl=makeCloud(Math.random()*S, Math.random()*S, 44+Math.random()*46);
    wrapped(function(){ drawCloud(cl); });
  }

  for(var c3=0;c3<14;c3++){
    (function(){
      var x=Math.random()*S, y=Math.random()*S, s=16+Math.random()*20;
      wrapped(function(){
        g.save(); g.translate(x,y); g.scale(1,0.45);
        var cg=g.createRadialGradient(0,0,1, 0,0,s);
        cg.addColorStop(0,'rgba(250,248,240,0.35)'); cg.addColorStop(1,'rgba(250,248,240,0)');
        g.fillStyle=cg; g.beginPath(); g.arc(0,0,s,0,7); g.fill();
        g.restore();
      });
    })();
  }

  drawLightMotes(g,S,S,10);
  drawStoneGrain(g,S,S,500);
  var t=new THREE.CanvasTexture(cv); t.wrapS=t.wrapT=THREE.RepeatWrapping; return t;
}
var _infWallVar=0;
function stoneTextureInferno(){
  var cv=document.createElement('canvas'); cv.width=cv.height=256; var g=cv.getContext('2d');

  var variant=(_infWallVar++)%2;

  var plaster=g.createLinearGradient(0,0,0,256);
  plaster.addColorStop(0,'#e9dec2'); plaster.addColorStop(0.55,'#ded0aa'); plaster.addColorStop(1,'#cdbb92');
  g.fillStyle=plaster; g.fillRect(0,0,256,256);

  var sky=g.createLinearGradient(0,0,0,172);
  sky.addColorStop(0,'#7e939e'); sky.addColorStop(0.55,'#a3ab9c'); sky.addColorStop(1,'#cfc39e');
  g.fillStyle=sky; g.fillRect(0,0,256,172);

  drawGoldRays(g,128,24,158);

  g.strokeStyle='rgba(138,109,59,0.55)'; g.lineWidth=9;
  g.beginPath(); g.arc(128,-64,148,0,7); g.stroke();
  g.strokeStyle='rgba(240,220,160,0.5)'; g.lineWidth=2;
  g.beginPath(); g.arc(128,-64,141,0,7); g.stroke();

  g.fillStyle='#b08d2e';
  g.beginPath(); g.ellipse(128,80,48,55,0,0,7); g.fill();
  g.fillStyle='#d3af47';
  g.beginPath(); g.ellipse(128,80,42,49,0,0,7); g.fill();
  g.fillStyle='#ecd28a';
  g.beginPath(); g.ellipse(128,80,35,42,0,0,7); g.fill();
  var mg=g.createRadialGradient(128,74,4, 128,80,40);
  mg.addColorStop(0,'rgba(252,242,200,0.85)'); mg.addColorStop(1,'rgba(252,242,200,0)');
  g.fillStyle=mg; g.beginPath(); g.ellipse(128,80,35,42,0,0,7); g.fill();

  drawRobedFigure(g,128,42,11,'#ece1c4', variant? '#71808f' : '#bd9636', false);

  var palette=[['#9a4a34','#5d7186'],['#5d7186','#8a6d3b'],['#7a6a42','#9a4a34'],['#86604f','#4f6152'],['#4f6152','#7d4a56'],['#7d4a56','#5d7186']];
  var xs=[16,50,86,170,206,240];
  for(var si=0;si<xs.length;si++){
    var tt=(xs[si]-128)/112, pal=palette[(si+(variant? 2 : 0))%palette.length];
    drawRobedFigure(g, xs[si], 94+30*tt*tt, 8-1.6*Math.abs(tt), pal[0], pal[1], false);
  }

  drawCloudBank(g,146,256);
  drawLightMotes(g,256,150,7);

  g.fillStyle='#8a6d3b'; g.fillRect(0,165,256,2);
  g.fillStyle='#c9b586'; g.fillRect(0,167,256,4);
  g.fillStyle='rgba(96,72,44,0.6)'; g.fillRect(0,171,256,1);

  var lower=g.createLinearGradient(0,172,0,256);
  lower.addColorStop(0,'#c9b58c'); lower.addColorStop(1,'#b39d72');
  g.fillStyle=lower; g.fillRect(0,172,256,84);

  g.fillStyle='rgba(128,134,104,0.45)';
  g.beginPath(); g.moveTo(0,196);
  g.quadraticCurveTo(50,182, 104,192);
  g.quadraticCurveTo(160,200, 210,188);
  g.quadraticCurveTo(234,183, 256,188);
  g.lineTo(256,198); g.lineTo(0,198); g.closePath(); g.fill();
  g.fillStyle='rgba(146,124,84,0.65)';
  for(var cxp=6;cxp<250;cxp+=24){
    if(cxp>96&&cxp<152) continue;
    g.fillRect(cxp,178,5,20);
    g.fillRect(cxp-1.5,176,8,3);
  }
  g.fillRect(0,175,256,3);

  var stepCols=['#bfae8b','#ab9873','#c2b08a'];
  for(var st=0;st<3;st++){
    g.fillStyle=stepCols[st%3]; g.fillRect(0,214+st*14,256,14);
    g.fillStyle='rgba(255,248,226,0.35)'; g.fillRect(0,214+st*14,256,1.6);
    g.fillStyle='rgba(96,72,44,0.4)'; g.fillRect(0,226+st*14,256,1.2);
  }

  g.fillStyle='#a68d5f'; g.fillRect(102,192,52,40);
  g.fillStyle='#ece1c4'; g.fillRect(106,196,44,20);
  g.strokeStyle='#8a6d3b'; g.lineWidth=1.6; g.strokeRect(106,196,44,20);
  g.fillStyle='#8a6d3b'; g.fillRect(112,220,32,8);
  g.fillStyle='#d3af47';
  g.fillRect(126.6,182,2.8,10); g.fillRect(123,185.4,10,2.4);

  var lowPal=[['#7d4a3a','#5d6152'],['#5d6152','#86604f'],['#6a5a7d','#8a6d3b'],['#86604f','#5d7186']];
  var lowX=[28,60,196,228];
  for(var li=0;li<lowX.length;li++){
    var lp=lowPal[(li+(variant? 1 : 0))%lowPal.length];
    drawRobedFigure(g, lowX[li], 192, 5.4, lp[0], lp[1], true);
  }
  drawRobedFigure(g, 88, 196, 4.8, '#5d7186', '#9a4a34', true);
  drawRobedFigure(g, 168, 196, 4.8, '#9a4a34', '#7a6a42', true);

  drawFrescoSurface(g,256,256);
  var t=new THREE.CanvasTexture(cv); t.wrapS=t.wrapT=THREE.RepeatWrapping; return t;
}
var _flowerPatchTex=null;

function flowerPatchTexture(){
  if(_flowerPatchTex) return _flowerPatchTex;
  var cv=document.createElement('canvas'); cv.width=cv.height=128; var g=cv.getContext('2d');
  g.clearRect(0,0,128,128);
  var pg2=g.createRadialGradient(64,64,6, 64,64,60);
  pg2.addColorStop(0,'rgba(246,230,180,0.8)'); pg2.addColorStop(0.6,'rgba(226,192,96,0.26)'); pg2.addColorStop(1,'rgba(226,192,96,0)');
  g.fillStyle=pg2;
  g.beginPath(); g.ellipse(64,64,58,52,0,0,7); g.fill();

  g.strokeStyle='rgba(168,128,44,0.5)'; g.lineWidth=1.4;
  for(var i=0;i<24;i++){
    var a=i/24*Math.PI*2;
    g.beginPath();
    g.moveTo(64+Math.cos(a)*37, 64+Math.sin(a)*33);
    g.lineTo(64+Math.cos(a)*44, 64+Math.sin(a)*40);
    g.stroke();
  }

  g.strokeStyle='rgba(168,128,44,0.8)'; g.lineWidth=2.2;
  g.beginPath(); g.ellipse(64,64,46,41,0,0,7); g.stroke();
  g.strokeStyle='rgba(154,74,52,0.55)'; g.lineWidth=1.4;
  g.beginPath(); g.ellipse(64,64,35,31,0,0,7); g.stroke();
  g.strokeStyle='rgba(168,128,44,0.7)'; g.lineWidth=1.6;
  g.beginPath(); g.ellipse(64,64,7,6,0,0,7); g.stroke();
  _flowerPatchTex=new THREE.CanvasTexture(cv);
  return _flowerPatchTex;
}
function flameTexture(){

  var cv=document.createElement('canvas'); cv.width=96; cv.height=128; var g=cv.getContext('2d');
  function drop(cx,baseY,w,h,fill){
    g.beginPath();
    g.moveTo(cx, baseY-h);
    g.bezierCurveTo(cx+w*0.62, baseY-h*0.52, cx+w*0.52, baseY-h*0.18, cx, baseY);
    g.bezierCurveTo(cx-w*0.52, baseY-h*0.18, cx-w*0.62, baseY-h*0.52, cx, baseY-h);
    g.fillStyle=fill; g.fill();
  }
  var gr=g.createLinearGradient(0,18,0,124);
  gr.addColorStop(0,'rgba(255,120,30,0.95)'); gr.addColorStop(0.55,'rgba(235,60,16,0.9)'); gr.addColorStop(1,'rgba(160,20,8,0.85)');
  drop(48,126,62,108,gr);
  drop(40,124,26,64,'rgba(255,90,20,0.75)');
  var gr2=g.createLinearGradient(0,52,0,124);
  gr2.addColorStop(0,'rgba(255,214,110,1)'); gr2.addColorStop(1,'rgba(255,140,40,0.95)');
  drop(48,125,38,72,gr2);
  drop(48,124,18,40,'rgba(255,246,200,0.98)');
  return new THREE.CanvasTexture(cv);
}
function toonMat(color, opts){
  var m=new THREE.MeshToonMaterial(Object.assign({color:color, gradientMap:gradMap}, opts||{}));
  return m;
}
function addOutline(mesh, scale){
  var o=new THREE.Mesh(mesh.geometry, new THREE.MeshBasicMaterial({color:0x07060c, side:THREE.BackSide}));
  o.scale.setScalar(scale||1.06); mesh.add(o); return o;
}
function buildFoeMesh(type){

  var alias={zombie:'skeleton', wraith:'ghost', vampire:'cultist', mimic:'spider', gargoyle:'skeleton', slime:'ghost', hellhound:'spider', lich:'cultist', metal:'slime', demon:'cultist', reaper:'ghost', fallen:'ghost', archdemon:'cultist', dragon:'spider', beholder:'ghost', doom:'skeleton'};
  var drawType=alias[type]||type;
  var grp=new THREE.Group();

  var isInfGround=(typeof difficulty!=='undefined' && difficulty==='inferno');
  function groundMat(bloodColor){
    if(isInfGround) return new THREE.MeshBasicMaterial({map:flowerPatchTexture(), transparent:true, opacity:0.96, depthWrite:false});
    return new THREE.MeshBasicMaterial({color:bloodColor, transparent:true, opacity:0.78});
  }
  var pool=new THREE.Mesh(new THREE.CircleGeometry(type==='witch'?1.15:0.85,14), groundMat(0x5c0a16));
  pool.rotation.x=-Math.PI/2; pool.position.y=0.02; pool.userData.isGroundDecor=true; pool.userData.bloodColor=0x5c0a16; grp.add(pool);
  var pool2=new THREE.Mesh(new THREE.CircleGeometry(0.4,10), groundMat(0x8f1224));
  pool2.rotation.x=-Math.PI/2; pool2.position.set(0.4,0.03,0.3); pool2.userData.isGroundDecor=true; pool2.userData.bloodColor=0x8f1224; grp.add(pool2);
  if(drawType==='ghost'){
    var body=new THREE.Mesh(new THREE.CylinderGeometry(0.55,0.95,1.7,10,1), toonMat(0xb9bcb0,{transparent:true,opacity:0.9}));
    body.position.y=1.25; addOutline(body,1.05); grp.add(body);
    var head=new THREE.Mesh(new THREE.SphereGeometry(0.62,14,12), toonMat(0xd8dcc8));
    head.position.y=2.35; addOutline(head,1.05); grp.add(head);
    var eyeM=new THREE.MeshBasicMaterial({color:0x0a0a0e});
    [-0.22,0.22].forEach(function(x){ var e=new THREE.Mesh(new THREE.SphereGeometry(0.09,8,8), eyeM); e.position.set(x,2.42,0.55); grp.add(e);
      var gl=new THREE.Mesh(new THREE.SphereGeometry(0.035,6,6), new THREE.MeshBasicMaterial({color:0xff2233})); gl.position.set(x,2.46,0.62); grp.add(gl); });
    var mouth=new THREE.Mesh(new THREE.SphereGeometry(0.13,8,8), new THREE.MeshBasicMaterial({color:0x5c0a16}));
    mouth.position.set(0,2.08,0.55); mouth.scale.y=1.6; grp.add(mouth);
  } else if(drawType==='skeleton'){
    var bone=toonMat(0xbfae86);
    var skull=new THREE.Mesh(new THREE.SphereGeometry(0.58,12,10), bone); skull.position.y=2.5; addOutline(skull,1.05); grp.add(skull);
    var jaw=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.3,0.5), bone); jaw.position.y=2.02; grp.add(jaw);
    var eyeM2=new THREE.MeshBasicMaterial({color:0x0a0a0e});
    [-0.21,0.21].forEach(function(x){ var e=new THREE.Mesh(new THREE.SphereGeometry(0.13,8,8), eyeM2); e.position.set(x,2.56,0.48); grp.add(e);
      var gl=new THREE.Mesh(new THREE.SphereGeometry(0.045,6,6), new THREE.MeshBasicMaterial({color:0xff2233})); gl.position.set(x,2.56,0.58); grp.add(gl); });
    for(var r=0;r<3;r++){ var rib=new THREE.Mesh(new THREE.TorusGeometry(0.5-r*0.05,0.06,6,14), bone); rib.rotation.x=Math.PI/2; rib.position.y=1.62-r*0.28; grp.add(rib); }
    var sword=new THREE.Mesh(new THREE.BoxGeometry(0.07,1.3,0.02), toonMat(0xb9c2d4,{ }));
    sword.position.set(0.85,1.5,0.2); sword.rotation.z=-0.5; grp.add(sword);
  } else if(drawType==='spider'){
    var body2=new THREE.Mesh(new THREE.SphereGeometry(0.85,14,12), toonMat(0x232733));
    body2.position.y=1.15; body2.scale.set(1,0.85,1.15); addOutline(body2,1.04); grp.add(body2);
    var face=new THREE.Mesh(new THREE.SphereGeometry(0.52,14,12), toonMat(0xcbb59a));
    face.position.set(0,1.35,0.72); addOutline(face,1.04); grp.add(face);
    var re=new THREE.MeshBasicMaterial({color:0xe63950});
    [[-0.18,1.5],[0,1.62],[0.18,1.5],[-0.1,1.32],[0.1,1.32]].forEach(function(p){ var e=new THREE.Mesh(new THREE.SphereGeometry(0.05,6,6), re); e.position.set(p[0],p[1],1.2); grp.add(e); });
    var legM=toonMat(0x14161f);
    [-1,1].forEach(function(s){ for(var i=0;i<4;i++){ var leg=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.03,1.7,5), legM);
      leg.position.set(s*1.05,0.85,-0.5+i*0.36); leg.rotation.z=s*1.05; leg.rotation.x=(i-1.5)*0.22; grp.add(leg); } });
  } else if(drawType==='cultist'){
    var robe=new THREE.Mesh(new THREE.ConeGeometry(0.85,2.2,10), toonMat(0x3a1440));
    robe.position.y=1.1; addOutline(robe,1.04); grp.add(robe);
    var hood=new THREE.Mesh(new THREE.ConeGeometry(0.55,0.95,10), toonMat(0x2a0e30));
    hood.position.y=2.55; grp.add(hood);
    var face2=new THREE.Mesh(new THREE.SphereGeometry(0.4,12,10), toonMat(0x9aa87c));
    face2.position.set(0,2.28,0.18); grp.add(face2);
    var ge=new THREE.MeshBasicMaterial({color:0x8affc1});
    [-0.15,0.15].forEach(function(x){ var e=new THREE.Mesh(new THREE.SphereGeometry(0.045,6,6), ge); e.position.set(x,2.32,0.55); grp.add(e); });
    var candle=new THREE.Mesh(new THREE.SphereGeometry(0.09,8,8), new THREE.MeshBasicMaterial({color:0xffc46b}));
    candle.position.set(0.6,1.5,0.4); grp.add(candle);
  } else {

    var dress=new THREE.Mesh(new THREE.ConeGeometry(1.3,2.0,12), toonMat(0x2a1440));
    dress.position.y=1.0; addOutline(dress,1.04); grp.add(dress);
    var head2=new THREE.Mesh(new THREE.SphereGeometry(0.52,16,14), toonMat(0x8aa86c));
    head2.position.y=2.28; addOutline(head2,1.05); grp.add(head2);
    var hat=new THREE.Mesh(new THREE.ConeGeometry(0.82,0.85,12), toonMat(0x241233));
    hat.position.y=2.95; hat.rotation.z=0.16; grp.add(hat);
    var brim=new THREE.Mesh(new THREE.CylinderGeometry(1.12,1.12,0.08,16), toonMat(0xe63950));
    brim.position.y=2.66; grp.add(brim);

    var we=new THREE.MeshBasicMaterial({color:0x2a0530});
    [-0.19,0.19].forEach(function(x){ var e=new THREE.Mesh(new THREE.SphereGeometry(0.07,6,6), we); e.position.set(x,2.35,0.47); grp.add(e);
      var gl=new THREE.Mesh(new THREE.SphereGeometry(0.028,6,6), new THREE.MeshBasicMaterial({color:0xff5d73})); gl.position.set(x,2.38,0.53); grp.add(gl); });
    var orb=new THREE.Mesh(new THREE.SphereGeometry(0.28,12,10), new THREE.MeshBasicMaterial({color:0x8affc1}));
    orb.position.set(1.1,1.85,0.38); grp.add(orb); grp.userData.orb=orb;
  }
  if(alias[type]){ var tintMap={zombie:0x7d8f5a,wraith:0x5a74b8,vampire:0xb83a4a,mimic:0x8a5a28,gargoyle:0x6a6c76,slime:0xa1122a,hellhound:0x4a2c1c,lich:0x3a5a8a,metal:0xe8ecf4,demon:0xd83a2a,reaper:0x3a3a48,fallen:0xf0d98a,archdemon:0x7a2a6e,dragon:0x2a7a3a,beholder:0x8a4a9e,doom:0x565e70};
    grp.traverse(function(o){ if(o.isMesh&&o.material&&o.material.color&&o.material!==undefined){ try{ o.material=o.material.clone(); o.material.color.multiply(new THREE.Color(tintMap[type]||0xffffff)); }catch(e){} } }); }

  if(type==='witch'||type==='doom'){
    var isDoom3d=(type==='doom');

    if(isDoom3d) grp.scale.set(1.35,1.06,1.35); else grp.scale.set(1.28,0.98,1.28);
    var auraCol=isDoom3d? 0xff2038 : 0xb46bff;
    var auraRing=new THREE.Mesh(new THREE.TorusGeometry(1.45,0.055,8,36), new THREE.MeshBasicMaterial({color:auraCol, transparent:true, opacity:0.9}));
    auraRing.rotation.x=Math.PI/2; auraRing.position.y=0.14; grp.add(auraRing); grp.userData.auraRing=auraRing;
    var auraRing2=new THREE.Mesh(new THREE.TorusGeometry(1.1,0.04,8,32), new THREE.MeshBasicMaterial({color:isDoom3d?0xff8f9d:0xe63950, transparent:true, opacity:0.7}));
    auraRing2.rotation.x=Math.PI/2; auraRing2.position.y=0.3; grp.add(auraRing2); grp.userData.auraRing2=auraRing2;
    var auraGlow=new THREE.Mesh(new THREE.SphereGeometry(1.6,16,12), new THREE.MeshBasicMaterial({color:auraCol, transparent:true, opacity:0.10, depthWrite:false}));
    auraGlow.position.y=1.55; grp.add(auraGlow); grp.userData.auraGlow=auraGlow;
    var auraLight=new THREE.PointLight(auraCol, 1.7, 12, 1.5); auraLight.position.y=2.1; grp.add(auraLight); grp.userData.auraLight=auraLight;
  }
  return grp;
}
/* 倒した敵の3Dメッシュ破棄（第3弾）：
   v4までは死亡・逃走した敵のメッシュが visible=false のままシーンに残り、
   mapFoes 配列も増え続けた。長時間プレイ（オート戦闘で何十戦も）では
   ジオメトリ／マテリアルが数百個単位で蓄積し、毎フレームの走査も重くなる。
   戦闘終了時などにまとめて外して破棄する。共有テクスチャ（花畑・グラデーション）は
   破棄しない（material.dispose はテクスチャを破棄しない） */
function disposeFoeMesh(mesh){
  if(!mesh) return;
  if(typeof scene!=='undefined'&&scene) scene.remove(mesh);
  var geos=[], mats=[];
  mesh.traverse(function(o){
    if(o.geometry&&geos.indexOf(o.geometry)<0) geos.push(o.geometry);
    var ms=Array.isArray(o.material)? o.material : (o.material? [o.material] : []);
    ms.forEach(function(m){ if(mats.indexOf(m)<0) mats.push(m); });
  });
  geos.forEach(function(g){ try{ g.dispose(); }catch(e){} });
  mats.forEach(function(m){ try{ m.dispose(); }catch(e){} });
  Object.keys(foeMeshes).forEach(function(k){ if(foeMeshes[k]===mesh) delete foeMeshes[k]; });
}
function pruneDeadMapFoes(){
  if(typeof mapFoes==='undefined'||!mapFoes.length) return;
  var kept=[];
  mapFoes.forEach(function(f){
    if(!f.alive&&!f.boss){
      if(f.mesh){ disposeFoeMesh(f.mesh); f.mesh=null; }
    } else kept.push(f);
  });
  mapFoes=kept;
}
function initThree(){
  var stage=document.getElementById('stage');
  scene=new THREE.Scene();
  scene.background=new THREE.Color(0x050408);
  scene.fog=new THREE.FogExp2(0x07050c, 0.045);
  camera=new THREE.PerspectiveCamera(72, innerWidth/innerHeight, 0.1, 120);
  renderer=new THREE.WebGLRenderer({antialias:true});
  renderer.setSize(innerWidth,innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.outputEncoding=THREE.sRGBEncoding;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.45;
  stage.appendChild(renderer.domElement);
  gradMap=makeGradMap();
  var ambLight=new THREE.AmbientLight(0x7a7398, 1.5); scene.add(ambLight);
  var hemiLight=new THREE.HemisphereLight(0x8a84b8, 0x1c1420, 0.7); scene.add(hemiLight);
  var moon=new THREE.DirectionalLight(0x6a7bd8, 0.4); moon.position.set(4,10,2); scene.add(moon);
  playerLight=new THREE.PointLight(0xffb36b, 2.2, 13, 1.4); scene.add(playerLight);

  var floorTex=floorTexture(); floorTex.repeat.set(MW,MH);
  var floorMat=new THREE.MeshStandardMaterial({map:floorTex, roughness:0.95});
  var floor=new THREE.Mesh(new THREE.PlaneGeometry(MW*TILE,MH*TILE), floorMat);
  floor.rotation.x=-Math.PI/2; floor.position.set((MW-1)*TILE/2,0,(MH-1)*TILE/2); scene.add(floor);
  var ceilMat=new THREE.MeshStandardMaterial({color:0x17131f, roughness:1});
  var ceil=new THREE.Mesh(new THREE.PlaneGeometry(MW*TILE,MH*TILE), ceilMat);
  ceil.rotation.x=Math.PI/2; ceil.position.set((MW-1)*TILE/2,3.6,(MH-1)*TILE/2); scene.add(ceil);

  var wallTexA=stoneTexture(), wallTexB=stoneTexture();
  var wallMats=[new THREE.MeshStandardMaterial({map:wallTexA,roughness:0.92}),
                new THREE.MeshStandardMaterial({map:wallTexB,roughness:0.92})];
  var wallGeo=new THREE.BoxGeometry(TILE,3.6,TILE);
  var edgeMat=new THREE.LineBasicMaterial({color:0x0a0810});
  for(var y=0;y<MH;y++) for(var x=0;x<MW;x++){
    if(grid[y][x]!==1) continue;
    var w=new THREE.Mesh(wallGeo, wallMats[(x+y)%2]);
    w.position.set(x*TILE,1.8,y*TILE);
    w.add(new THREE.LineSegments(new THREE.EdgesGeometry(wallGeo), edgeMat));
    scene.add(w);
  }

  var flameTex=flameTexture();
  var torchSpots=[[5,1],[9,3],[13,5],[7,5],[2,7],[12,7],[5,9],[9,9],[1,11],[7,12],[13,13],[4,5],[10,12],[3,1]];
  var torchMounts=0, usedWallFace={};
  function wallMountFor(sx,sy){
    for(var r=0;r<=2;r++){
      for(var dy=-r;dy<=r;dy++) for(var dx=-r;dx<=r;dx++){
        if(Math.max(Math.abs(dx),Math.abs(dy))!==r) continue;
        var fx=sx+dx, fy=sy+dy;
        if(fx<0||fy<0||fx>=MW||fy>=MH) continue;
        if(!grid[fy]||grid[fy][fx]!==0) continue;
        for(var k=0;k<4;k++){
          var wx=fx+DIRS[k].x, wy=fy+DIRS[k].y;
          if(wx<0||wy<0||wx>=MW||wy>=MH) continue;
          if(grid[wy]&&grid[wy][wx]===1){
            var key=wx+','+wy+','+k;
            if(usedWallFace[key]) continue;
            usedWallFace[key]=1;
            return {fx:fx, fy:fy, dx:DIRS[k].x, dy:DIRS[k].y};
          }
        }
      }
    }
    return null;
  }
  torchSpots.forEach(function(s){
    var mnt=wallMountFor(s[0],s[1]);
    if(!mnt) return;

    var wx=mnt.fx*TILE+mnt.dx*(TILE/2), wz=mnt.fy*TILE+mnt.dy*(TILE/2);
    var outX=-mnt.dx, outZ=-mnt.dy;
    var tg=new THREE.Group();
    tg.position.set(wx,0,wz);
    tg.rotation.y=Math.atan2(outX,outZ);
    var iron=toonMat(0x2a232e), iron2=toonMat(0x17131f), brass=toonMat(0x6b5a3e);

    var plate=new THREE.Mesh(new THREE.BoxGeometry(0.36,0.78,0.09), iron);
    plate.position.set(0,2.02,0.045); tg.add(plate);
    var trim1=new THREE.Mesh(new THREE.BoxGeometry(0.44,0.10,0.11), brass);
    trim1.position.set(0,2.36,0.05); tg.add(trim1);
    var trim2=new THREE.Mesh(new THREE.BoxGeometry(0.44,0.10,0.11), brass);
    trim2.position.set(0,1.68,0.05); tg.add(trim2);

    var arm=new THREE.Mesh(new THREE.BoxGeometry(0.09,0.09,0.72), iron);
    arm.position.set(0,2.30,0.34); arm.rotation.x=-0.38; tg.add(arm);
    var brace=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.07,0.52), iron2);
    brace.position.set(0,2.04,0.27); brace.rotation.x=0.62; tg.add(brace);

    var bowl=new THREE.Mesh(new THREE.CylinderGeometry(0.32,0.13,0.22,10), iron2);
    bowl.position.set(0,2.46,0.62); tg.add(bowl);
    var ember=new THREE.Mesh(new THREE.CylinderGeometry(0.25,0.25,0.07,10), new THREE.MeshBasicMaterial({color:0xff6a1e}));
    ember.position.set(0,2.58,0.62); tg.add(ember);
    var log1=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,0.5,6), toonMat(0x2e1a0c));
    log1.rotation.z=Math.PI/2.4; log1.rotation.y=0.5; log1.position.set(0,2.64,0.62); tg.add(log1);
    var log2=new THREE.Mesh(new THREE.CylinderGeometry(0.045,0.045,0.44,6), toonMat(0x3a2412));
    log2.rotation.z=Math.PI/1.8; log2.rotation.y=-0.7; log2.position.set(0,2.66,0.62); tg.add(log2);
    scene.add(tg);

    var fx=wx+outX*0.62, fz=wz+outZ*0.62;
    var sm=new THREE.SpriteMaterial({map:flameTex, transparent:true, depthWrite:false, depthTest:true, opacity:0.95});
    var spr=new THREE.Sprite(sm); spr.position.set(fx,3.02,fz); spr.scale.set(0.62,0.92,1);
    scene.add(spr); flameSprites.push(spr);
    if(torchMounts%2===0 && torchLights.length<8){
      var pl=new THREE.PointLight(0xff8c3a, 1.5, 13, 1.6);
      pl.position.set(fx,2.9,fz); scene.add(pl);
      torchLights.push({light:pl, seed:Math.random()*100});
    }
    torchMounts++;
  });

  chests.forEach(function(ch){
    var grp=new THREE.Group();
    var box=new THREE.Mesh(new THREE.BoxGeometry(1.15,0.7,0.8), toonMat(0x6e4520));
    box.position.y=0.35; addOutline(box,1.03); grp.add(box);
    var lid=new THREE.Mesh(new THREE.BoxGeometry(1.2,0.28,0.85), toonMat(0x8a5a28));
    lid.position.y=0.82; grp.add(lid);
    var lock=new THREE.Mesh(new THREE.BoxGeometry(0.22,0.3,0.08), new THREE.MeshBasicMaterial({color:0xe8c15a}));
    lock.position.set(0,0.62,0.44); grp.add(lock);
    grp.position.set(ch.x*TILE,0,ch.y*TILE); scene.add(grp);
    ch.mesh=grp; chestMeshes.push(grp);
  });

  if(fountainPos){
    var grp2=new THREE.Group();
    var basin=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.3,0.5,12), toonMat(0x3d4a5a));
    basin.position.y=0.25; addOutline(basin,1.03); grp2.add(basin);
    var water=new THREE.Mesh(new THREE.CylinderGeometry(0.95,0.95,0.1,16), new THREE.MeshBasicMaterial({color:0x4fc3ff}));
    water.position.y=0.52; grp2.add(water);
    var pl2=new THREE.PointLight(0x4fc3ff,1.4,10,1.5); pl2.position.y=1.6; grp2.add(pl2);
    grp2.position.set(fountainPos.x*TILE,0,fountainPos.y*TILE); scene.add(grp2); fountainMesh=grp2;
  }

  if(exitPos){
    var eg=new THREE.Group();
    var pillar=new THREE.Mesh(new THREE.CylinderGeometry(0.85,1.05,3.4,12,1,true), new THREE.MeshBasicMaterial({color:0x2eff8a, transparent:true, opacity:0.34, side:THREE.DoubleSide}));
    pillar.position.y=1.7; eg.add(pillar);
    var ebase=new THREE.Mesh(new THREE.CylinderGeometry(1.15,1.3,0.28,12), toonMat(0x2c5a3c));
    ebase.position.y=0.14; eg.add(ebase);
    var epl=new THREE.PointLight(0x2eff8a,1.8,11,1.4); epl.position.y=1.8; eg.add(epl);
    eg.position.set(exitPos.x*TILE,0,exitPos.y*TILE); scene.add(eg);
  }

  mapFoes.forEach(function(f){
    var m=buildFoeMesh(f.type);
    m.position.set(f.x*TILE,0,f.y*TILE);
    m.rotation.y=Math.random()*Math.PI*2;
    scene.add(m); f.mesh=m; foeMeshes[f.type+f.x+'_'+f.y]=m;
  });

  crystalMesh=new THREE.Mesh(new THREE.OctahedronGeometry(0.75), new THREE.MeshBasicMaterial({color:0xff3d5e}));
  crystalMesh.position.set(bossPos.x*TILE,2.1,(bossPos.y-0)*TILE-1.2);
  scene.add(crystalMesh);
  var cl=new THREE.PointLight(0xff3d5e,1.6,12,1.5); cl.position.copy(crystalMesh.position); scene.add(cl); crystalLight=cl;
  sceneRefs={amb:ambLight, hemi:hemiLight, wallMats:wallMats, floorMat:floorMat, ceilMat:ceilMat};

  camTargetPos.set(player.x*TILE,1.65,player.y*TILE);
  camera.position.copy(camTargetPos); camera.rotation.order='YXZ'; camera.rotation.y=player.yaw;
  clock=new THREE.Clock();
  addEventListener('resize',function(){
    camera.aspect=innerWidth/innerHeight; camera.updateProjectionMatrix();
    renderer.setSize(innerWidth,innerHeight);
    /* 戦闘中はcanvas自体を隠している（第7弾）ため描き直し不要。
       探索に戻れば animate が次のフレームで描画する */
  });
  animate();
}

function applyDiffTheme(){
  var T=DIFF_THEME[difficulty]||DIFF_THEME.easy;
  document.body.classList.remove('diff-hard','diff-inferno');
  if(difficulty==='hard') document.body.classList.add('diff-hard');
  if(difficulty==='inferno') document.body.classList.add('diff-inferno');
  if(!scene||!sceneRefs) return;
  scene.background.set(T.bg);
  if(scene.fog){ scene.fog.color.set(T.fog); scene.fog.density=T.fogD; }
  sceneRefs.amb.color.set(T.amb); sceneRefs.amb.intensity=T.ambI;
  sceneRefs.hemi.color.set(T.hemi);
  sceneRefs.wallMats.forEach(function(m){ m.color.set(T.wall); });
  sceneRefs.floorMat.color.set(T.floor);
  sceneRefs.ceilMat.color.set(T.ceil);

  var texMode=(difficulty==='inferno')? 'inferno' : 'normal';
  if(sceneRefs.texMode!==texMode){
    sceneRefs.texMode=texMode;
    var newFloorTex=(texMode==='inferno')? floorTextureInferno() : floorTexture();
    newFloorTex.repeat.set(MW,MH);
    if(sceneRefs.floorMat.map) sceneRefs.floorMat.map.dispose();
    sceneRefs.floorMat.map=newFloorTex; sceneRefs.floorMat.needsUpdate=true;
    sceneRefs.wallMats.forEach(function(m){
      if(m.map) m.map.dispose();
      m.map=(texMode==='inferno')? stoneTextureInferno() : stoneTexture();
      m.needsUpdate=true;
    });

    if(sceneRefs.ceilMat.map) sceneRefs.ceilMat.map.dispose();
    if(texMode==='inferno'){
      var ceilTex=ceilingTextureInferno(); ceilTex.repeat.set(3,3);
      sceneRefs.ceilMat.map=ceilTex;
    } else {
      sceneRefs.ceilMat.map=null;
    }
    sceneRefs.ceilMat.needsUpdate=true;

    if(typeof mapFoes!=='undefined'){
      mapFoes.forEach(function(f){
        if(!f.mesh) return;
        f.mesh.traverse(function(o){
          if(!o.isMesh||!o.userData||!o.userData.isGroundDecor) return;
          var oldMat=o.material;
          if(texMode==='inferno'){
            o.material=new THREE.MeshBasicMaterial({map:flowerPatchTexture(), transparent:true, opacity:0.96, depthWrite:false});
          } else {
            o.material=new THREE.MeshBasicMaterial({color:o.userData.bloodColor||0x5c0a16, transparent:true, opacity:0.78});
          }
          if(oldMat&&oldMat!==o.material){ try{ oldMat.dispose(); }catch(e){} }
        });
      });
    }
    if(typeof drawMinimap==='function') drawMinimap();
  }
  torchLights.forEach(function(o){ o.light.color.set(T.torch); });
  flameSprites.forEach(function(s){ if(s.material) s.material.color.set(T.flame); });
  if(playerLight) playerLight.color.set(T.plight);
  if(crystalMesh) crystalMesh.material.color.set(T.crystal);
  if(crystalLight) crystalLight.color.set(T.crystal);
}
var reduceMotion=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var animFrameCount=0;
function animate(){
  requestAnimationFrame(animate);
  animFrameCount++;

  /* 戦闘中は3D描画を完全に止める（クラッシュ対策 第2弾）。
     v3までは3フレームに1回ダンジョン全体を描画し続けていたが、戦闘画面は
     DOMの敵表示が主役で、3Dは最後のフレームが静止画として残れば足りる。
     ボスの3Dアニメーションは探索中（state='explore'）のものなので
     戦闘中に必要なものはない。探索に戻れば自動で再開する */
  if(typeof state!=='undefined'&&state==='battle') return;
  try{
    var t=clock.getElapsedTime();

    camera.position.lerp(camTargetPos, 0.16);
    var dy=camTargetYaw-camera.rotation.y;
    camera.rotation.y+=dy*0.16;

    camera.position.y=1.65;
    if(playerLight){ playerLight.position.copy(camera.position); playerLight.intensity=2.1+Math.sin(t*9.3)*0.18+Math.sin(t*23.7)*0.1; }

    torchLights.forEach(function(o){ o.light.intensity=1.35+Math.sin(t*11+o.seed)*0.28+Math.sin(t*23+o.seed*2)*0.14; });

    flameSprites.forEach(function(s,i){
      var sc=0.62+Math.sin(t*13+i*1.7)*0.045;
      s.scale.set(sc,sc*1.48,1);
      var d=camera.position.distanceTo(s.position);
      s.visible=d>3.4;
      if(s.material) s.material.opacity=(d>=6.5)?0.95:Math.max(0,(d-3.4)/3.1)*0.95;
    });

    mapFoes.forEach(function(f,i){
      if(!f.mesh||!f.alive) return;
      f.mesh.position.x+=(f.x*TILE-f.mesh.position.x)*0.16;
      f.mesh.position.z+=(f.y*TILE-f.mesh.position.z)*0.16;

      var fdx=f.mesh.position.x-camera.position.x, fdz=f.mesh.position.z-camera.position.z;
      var fNear=(fdx*fdx+fdz*fdz)<(2.6*2.6);
      f.mesh.visible=!fNear;
      if(fNear) return;

      f.mesh.position.y=(f.type==='witch')? Math.sin(t*1.6+i)*0.05+0.06 : (f.type==='ghost'? Math.sin(t*1.6+i)*0.16+0.12 : Math.sin(t*2.2+i*2)*0.05);
      if(state==='explore'&&f.dir!==undefined){

        var trot=Math.atan2(DIRS[f.dir].x, DIRS[f.dir].y);
        var dr2=trot-f.mesh.rotation.y;
        while(dr2>Math.PI) dr2-=Math.PI*2;
        while(dr2<-Math.PI) dr2+=Math.PI*2;
        f.mesh.rotation.y+=dr2*0.14;
      }
      if(f.mesh.userData.orb) f.mesh.userData.orb.material.color.setHSL(0.38+Math.sin(t*2)*0.05,1,0.6);

      if(f.mesh.userData.auraRing){ f.mesh.userData.auraRing.rotation.z=t*0.9; if(f.mesh.userData.auraRing2) f.mesh.userData.auraRing2.rotation.z=-t*1.3; if(f.mesh.userData.auraGlow) f.mesh.userData.auraGlow.material.opacity=0.08+Math.sin(t*2.4+i)*0.035; if(f.mesh.userData.auraLight) f.mesh.userData.auraLight.intensity=1.55+Math.sin(t*3.1+i*1.7)*0.35; }
    });

    if(crystalMesh){
      var cdx=crystalMesh.position.x-camera.position.x, cdz=crystalMesh.position.z-camera.position.z;
      var cNear=(cdx*cdx+cdz*cdz)<(3.2*3.2);
      crystalMesh.visible=!cNear;
      if(crystalLight) crystalLight.visible=!cNear;
      if(!cNear){ crystalMesh.rotation.y+=0.015; crystalMesh.position.y=2.1+Math.sin(t*1.8)*0.15; }
    }

    chests.forEach(function(c){
      if(!c.mesh) return;
      var bdx=c.mesh.position.x-camera.position.x, bdz=c.mesh.position.z-camera.position.z;
      c.mesh.visible=(bdx*bdx+bdz*bdz)>=(1.7*1.7);
    });
    if(fountainMesh){
      var wdx=fountainMesh.position.x-camera.position.x, wdz=fountainMesh.position.z-camera.position.z;
      fountainMesh.visible=(wdx*wdx+wdz*wdz)>=(1.7*1.7);
    }
    renderer.render(scene,camera);
  }catch(e){   }
}

function el(id){ return document.getElementById(id); }

var msgHistory=[];
var msgHistOpen=false;
function renderMsgHist(){
  var p=el('msghist'); if(!p) return;
  var h='<div class="histhead"><b>メッセージ履歴</b><span>バーをもう一度タップで閉じる</span></div>';
  if(!msgHistory.length){ h+='<div class="histempty">まだメッセージはありません</div>'; }
  else{
    msgHistory.forEach(function(e){
      h+='<div class="hrow'+(e.cls?' '+e.cls:'')+'">'+e.html+'</div>';
    });
  }
  p.innerHTML=h;
  p.scrollTop=p.scrollHeight;
}
function setMsgHistOpen(open){
  msgHistOpen=!!open;
  var p=el('msghist'); if(!p) return;
  if(msgHistOpen) renderMsgHist();
  p.classList.toggle('open', msgHistOpen);
  if(msgHistOpen) p.scrollTop=p.scrollHeight;
}

var blogHistory=[];
var blogHistOpen=false;
function renderBlogHist(){
  var p=el('bloghist'); if(!p) return;
  var h='<div class="histhead"><b>戦闘ログ履歴</b><span>ログをもう一度タップで閉じる</span></div>';
  if(!blogHistory.length){ h+='<div class="histempty">まだログはありません</div>'; }
  else{
    blogHistory.forEach(function(e){
      h+='<div class="hrow'+(e.cls?' '+e.cls:'')+'">'+e.html+'</div>';
    });
  }
  p.innerHTML=h;
  p.scrollTop=p.scrollHeight;
}
function setBlogHistOpen(open){
  blogHistOpen=!!open;
  var p=el('bloghist'); if(!p) return;
  if(blogHistOpen) renderBlogHist();
  p.classList.toggle('open', blogHistOpen);
  if(blogHistOpen) p.scrollTop=p.scrollHeight;
}
function msg(html, cls){
  var log=el('msglog'); var d=document.createElement('div');
  if(cls) d.className=cls; d.innerHTML=html;
  log.innerHTML=''; log.appendChild(d);
  msgHistory.push({html:html, cls:cls||''});
  if(msgHistory.length>80) msgHistory.shift();
  if(msgHistOpen) renderMsgHist();
}
function blog(html, cls){
  var log=el('blog');
  var d=document.createElement('div');
  if(cls) d.className=cls; d.innerHTML=html; log.appendChild(d);

  blogHistory.push({html:html, cls:cls||''});
  if(blogHistory.length>200) blogHistory.shift();
  if(blogHistOpen) renderBlogHist();

  while(log.children.length>120) log.removeChild(log.firstElementChild);

  scheduleSnapBlog();
}

var blogSnapQueued=false;
function scheduleSnapBlog(){
  if(blogSnapQueued) return;
  blogSnapQueued=true;
  var run=function(){ blogSnapQueued=false; snapBlogAuto(); };
  if(window.requestAnimationFrame) requestAnimationFrame(run); else run();
}

function trimBlogToFit(){
  var log=el('blog'); if(!log) return;
  if(!log.clientHeight) return;
  var cs=window.getComputedStyle ? getComputedStyle(log) : null;
  var pt=cs ? (parseFloat(cs.paddingTop)||0) : 0;
  var pb=cs ? (parseFloat(cs.paddingBottom)||0) : 0;
  var avail=log.clientHeight-pt-pb;
  if(avail<=0) return;
  var total=0, i, kids=log.children;
  for(i=0;i<kids.length;i++) total+=kids[i].offsetHeight;
  while(log.children.length>1 && total>avail+1){
    var first=log.firstElementChild;
    total-=first.offsetHeight;
    log.removeChild(first);
  }
  if(total<=avail+1) log.scrollTop=0;
  else log.scrollTop=log.scrollHeight;
}

function snapBlogAuto(){ trimBlogToFit(); }

window.addEventListener('resize', function(){ scheduleSnapBlog(); });

(function(){
  var bar=el('msglog'); if(!bar) return;
  bar.addEventListener('click', function(){ setMsgHistOpen(!msgHistOpen); });
  bar.addEventListener('keydown', function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); setMsgHistOpen(!msgHistOpen); } });
})();

(function(){
  var bar=el('blog'); if(!bar) return;
  bar.addEventListener('click', function(){ setBlogHistOpen(!blogHistOpen); });
  bar.addEventListener('keydown', function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); setBlogHistOpen(!blogHistOpen); } });
})();

var playStartAt=0, playElapsedMs=0, playTimerId=null, playTimerRunning=false;
function fmtPlayTime(ms){
  var s=Math.max(0, Math.floor((ms||0)/1000));
  var h=Math.floor(s/3600), m=Math.floor((s%3600)/60), ss=s%60;
  function p2(n){ return (n<10?'0':'')+n; }
  return h>0 ? (h+':'+p2(m)+':'+p2(ss)) : (p2(m)+':'+p2(ss));
}
function currentPlayMs(){ return playTimerRunning ? (Date.now()-playStartAt) : playElapsedMs; }
function updatePlayTimerEl(){
  var t=el('playtime'); if(t) t.textContent=fmtPlayTime(currentPlayMs());
}
function startPlayTimer(){
  playStartAt=Date.now(); playElapsedMs=0; playTimerRunning=true;
  if(playTimerId) clearInterval(playTimerId);
  playTimerId=setInterval(updatePlayTimerEl, 500);
  updatePlayTimerEl();
}
function stopPlayTimer(){
  if(playTimerRunning){ playElapsedMs=Date.now()-playStartAt; playTimerRunning=false; }
  if(playTimerId){ clearInterval(playTimerId); playTimerId=null; }
  updatePlayTimerEl();
  return playElapsedMs;
}

/* リリース版：ランキングは新しい保存キーで空から開始し、旧記録は表示しない */
var RANK_KEY='abyss_labyrinth_ranking_release_v1';
var OLD_RANK_KEYS=['abyss_labyrinth_ranking_v2'];
var TRUEBOSS_CLEAR_KEY='abyss_labyrinth_trueboss_cleared_release_v1';
/* 一時措置（作者の最終確認用）：true の間は真ボス撃破フラグなしでもデバッグ項目を表示・使用可能にする。
   リリース版に戻すときは false にするだけでよい（真ボス撃破後の隠し要素表示に戻る）。 */
var DEBUG_TEMP_FORCE_SHOW=false;
var debugUnlocked=false;
function isDebugUnlocked(){
  if(DEBUG_TEMP_FORCE_SHOW) return true;
  try{ return !!(window.localStorage && window.localStorage.getItem(TRUEBOSS_CLEAR_KEY)==='1'); }
  catch(e){ return false; }
}
function refreshDebugUnlockUI(){
  debugUnlocked=isDebugUnlocked();
  var box=el('debugunlock');
  if(box){
    box.style.display=debugUnlocked ? '' : 'none';
    box.setAttribute('aria-hidden', debugUnlocked ? 'false' : 'true');
  }
  if(!debugUnlocked){
    var cb=el('debugmode'); if(cb) cb.checked=false;
    var tbc=el('truebossdebug'); if(tbc) tbc.checked=false;
    debugMode=false;
  }
  return debugUnlocked;
}
function unlockDebugAfterTrueBoss(){
  try{ if(window.localStorage) window.localStorage.setItem(TRUEBOSS_CLEAR_KEY,'1'); }catch(e){}
  refreshDebugUnlockUI();
}
var rankingsCache=null;
var rankingRecorded=false;
var lastRankEntry=null;
function emptyRankings(){ return {easy:[], normal:[], hard:[], inferno:[]}; }
function loadRankings(){
  if(rankingsCache) return rankingsCache;
  var data=emptyRankings();
  try{
    if(window.localStorage) OLD_RANK_KEYS.forEach(function(k){ window.localStorage.removeItem(k); });
    var raw=window.localStorage ? window.localStorage.getItem(RANK_KEY) : null;
    if(raw){
      var parsed=JSON.parse(raw);
      Object.keys(data).forEach(function(k){
        if(parsed && Array.isArray(parsed[k])) data[k]=parsed[k].filter(function(e){ return e && typeof e.gold==='number'; }).slice(0,5);
      });
    }
  }catch(e){   }
  rankingsCache=data;
  return rankingsCache;
}
function saveRankings(){
  try{
    if(window.localStorage) window.localStorage.setItem(RANK_KEY, JSON.stringify(rankingsCache||emptyRankings()));
  }catch(e){   }
}
function sortRankList(list){
  list.sort(function(a,b){
    if(b.gold!==a.gold) return b.gold-a.gold;
    return (a.timeMs||0)-(b.timeMs||0);
  });
  return list.slice(0,5);
}

function recordRanking(finalGold, timeMs, escaped){
  if(rankingRecorded) return 0;
  rankingRecorded=true;
  if(typeof debugMode!=='undefined' && debugMode) return 0;
  var data=loadRankings();
  var list=data[difficulty]||(data[difficulty]=[]);
  var entry={
    gold: finalGold,
    timeMs: timeMs,
    method: escaped ? 'escape' : 'boss',
    date: (function(){ var d=new Date(); return d.getFullYear()+'/'+(d.getMonth()+1)+'/'+d.getDate(); })(),
    party: party.map(function(m){ return m.name+'（'+m.cls+' Lv'+m.lv+'）'; }).join('、')
  };
  list.push(entry);
  data[difficulty]=sortRankList(list);
  saveRankings();
  var idx=data[difficulty].indexOf(entry);
  lastRankEntry = idx>=0 ? entry : null;
  return idx>=0 ? idx+1 : 0;
}
function rankingHTML(highlightEntry){
  var data=loadRankings();
  var h='<div class="rankhead">🏆 ランキング</div>'
    +'<div class="ranknote">難易度ごとに、獲得ゴールド上位5位まで表示します（クリア時のみ記録）<br>あなたの端末だけに残る個人ランキングです</div>';
  Object.keys(DIFFS).forEach(function(did){
    var D=DIFFS[did];
    var nameHtml = did==='inferno' ? '<span class="rd-inferno">'+D.name+'</span>' : D.name;
    h+='<div class="rankdiff"><h3>'+nameHtml+'</h3>';
    var list=data[did]||[];
    if(!list.length){
      h+='<div class="rankempty">まだ記録なし ― 最初のクリアを目指そう</div>';
    } else {
      h+='<ol class="ranklist">';
      list.forEach(function(e, i){
        var medal=['1位','2位','3位','4位','5位'][i]||((i+1)+'位');
        var method = e.method==='escape'
          ? '<span class="rm" style="color:#8affc1">脱出クリア</span>'
          : '<span class="rm" style="color:#ff8f9d">ボス撃破</span>';
        var isMe = highlightEntry && e===highlightEntry;
        h+='<li'+(isMe?' class="me"':'')+'><span class="rk">'+medal+'</span>'
          +method
          +'<span class="rg">'+e.gold+' G</span>'
          +'<span class="rt">⏱ '+fmtPlayTime(e.timeMs)+'</span>'
          +(e.party? '<span class="rp">'+e.party+(e.date?' ／ '+e.date:'')+'</span>' : '')
          +'</li>';
      });
      h+='</ol>';
    }
    h+='</div>';
  });
  return h;
}
function renderRankings(){
  var t=el('ranking-title'); if(t) t.innerHTML=rankingHTML(null);
  var e=el('ranking-end');
  if(e && el('endov') && el('endov').style.display==='flex'){
    e.style.display=''; e.innerHTML=rankingHTML(lastRankEntry);
  }
}

var BREC_KEY='abyss_labyrinth_battlerec_v1';
function battleKindLabel(){
  if(!battle) return '戦闘';
  if(battle.trueBoss) return '真ボス戦（終焉神「月を砕きし者」）';
  if(battle.doomFoe) return '絶対者戦';
  if(battle.mapFoe&&battle.mapFoe.boss) return 'ボス戦（魔女モルガナ）';
  return '通常戦闘';
}
function truePhaseLabel(){
  if(!battle||!battle.trueBoss) return '';
  var f=battle.foes&&battle.foes[0]; if(!f) return '';
  return ['楽園の花畑','真紅の地獄','闇の暗転','赤い月と宇宙'][f.tbPhase||0]||'';
}
/* 落ちた場面の特定用（第3弾）：戦闘の開始・ターン・行動のたびに場面を記録し、
   探索中も定期的に記録する。次回タイトルで前回の途切れ箇所が分かる。
   行動記録は800msに1回までに絞り、localStorage書き込みで重くしない */
var lastActionLabel='';
var battleCountTotal=0; /* 第8弾: 蓄積具合の診断用 */
var lastRecWriteAt=0;
function noteAction(label){
  lastActionLabel=label||'';
  recordBattleProgress('action');
}
/* 全体多段技の波数記録（第5弾）：波ごとに既存記録へ波数を上書きする。
   次に落ちたらタイトル記録で「何波目まで進んだか」が分かる */
function noteWaveProgress(wave, waves){
  try{
    if(!window.localStorage) return;
    var rec=loadBattleRec()||{v:2, ev:'action', at:Date.now()};
    rec.wave=wave; rec.waves=waves; rec.stage='波実行中'; rec.at=Date.now();
    window.localStorage.setItem(BREC_KEY, JSON.stringify(rec));
  }catch(e){}
}
/* 段階記録（第6弾）：カットイン開始前／表示中／波開始前を残す。
   v7の落下は波数記録が無く、カットイン表示中と推定するしかなかった */
var lastStageLabel='';
function noteStage(stage){
  lastStageLabel=stage||'';
  try{
    if(!window.localStorage) return;
    var rec=loadBattleRec()||{v:2, ev:'action', at:Date.now()};
    rec.stage=lastStageLabel; rec.at=Date.now();
    window.localStorage.setItem(BREC_KEY, JSON.stringify(rec));
  }catch(e){}
}
function recordBattleProgress(ev, result){
  try{
    if(!window.localStorage) return;
    var nowMs=Date.now();
    if(ev==='action'&&nowMs-lastRecWriteAt<800) return;
    lastRecWriteAt=nowMs;
    var rec={v:2, at:nowMs, ev:ev, diff:(typeof difficulty!=='undefined'?difficulty:''),
      scene:(typeof state!=='undefined'?state:''),
      auto:(typeof autoBattle!=='undefined'&&autoBattle)?1:0,
      exploreTurns:(typeof exploreTurns!=='undefined'?exploreTurns:0),
      playMs:(typeof currentPlayMs==='function'?Math.round(currentPlayMs()):0),
      battleCount:(typeof battleCountTotal!=='undefined'?battleCountTotal:0),
      gold:(typeof gold!=='undefined'?gold:0),
      potions:(typeof potions!=='undefined'?potions:0),
      act:lastActionLabel||'', stage:lastStageLabel||''};
    if(typeof party!=='undefined'&&party.length){
      rec.party=party.map(function(m){ return m.name+'（'+m.cls+' Lv'+m.lv+'）HP'+Math.max(0,m.hp)+'/'+m.maxHp+(m.alive?'':'・倒'); }).join('、');
    }
    if(typeof battle!=='undefined'&&battle){
      rec.kind=battleKindLabel();
      rec.turn=battle.turn;
      if(battle.foes){
        rec.foeCount=battle.foes.length;
        rec.foesAlive=battle.foes.filter(function(f){ return f.alive; }).length;
        rec.foeNames=battle.foes.map(function(f){ return f.name+(f.alive?'':'・倒'); }).join('、').slice(0,160);
      }
      if(battle.trueBoss){
        rec.phase=truePhaseLabel();
        var f=battle.foes&&battle.foes[0];
        if(f) rec.bossHpPct=Math.max(0,Math.round(f.hp/f.maxHp*100));
      }
    }
    if(result) rec.result=result;
    window.localStorage.setItem(BREC_KEY, JSON.stringify(rec));
  }catch(e){   }
}
function loadBattleRec(){
  try{
    if(!window.localStorage) return null;
    var raw=window.localStorage.getItem(BREC_KEY);
    return raw? JSON.parse(raw) : null;
  }catch(e){ return null; }
}

function recordBattleError(message){
  try{
    if(!window.localStorage) return;
    var rec=loadBattleRec()||{v:1, ev:'error', at:Date.now()};
    rec.errAt=Date.now();
    rec.err=String(message||'').slice(0,140);
    window.localStorage.setItem(BREC_KEY, JSON.stringify(rec));
  }catch(e){}
}

/* 正常に閉じた場合は pagehide で「closed」にし、次回表示しない。
   メモリ不足でページごと再読み込みされた場合は pagehide が来ないことが多く、
   その時だけ前回記録がタイトルに出る。背景に回った時点でも場面を記録しておく */
window.addEventListener('pagehide', function(){
  try{
    var rec=loadBattleRec();
    if(rec&&rec.ev!=='end'&&rec.ev!=='closed'){
      rec.ev='closed'; rec.closedAt=Date.now();
      if(window.localStorage) window.localStorage.setItem(BREC_KEY, JSON.stringify(rec));
    }
  }catch(e){}
});
document.addEventListener('visibilitychange', function(){
  if(document.hidden&&(typeof state!=='undefined')&&(state==='battle'||state==='explore')){
    recordBattleProgress('hidden');
  }
});
function renderLastBattleRec(){
  var box=el('lastrec'); if(!box) return;
  var rec=loadBattleRec();
  if(!rec||rec.ev==='end'||rec.ev==='closed'||(!rec.kind&&rec.scene!=='explore')){ box.style.display='none'; box.innerHTML=''; return; }
  var d=new Date(rec.at||Date.now());
  var when=d.getFullYear()+'/'+(d.getMonth()+1)+'/'+d.getDate()+' '+('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2);
  var diffName=(typeof DIFFS!=='undefined'&&DIFFS[rec.diff])? DIFFS[rec.diff].name : (rec.diff||'');
  var h;
  if(rec.kind){
    h='⚠ <b>前回の記録</b>：'+(diffName?diffName+'・':'')+rec.kind+' ・ 第'+(rec.turn||1)+'ターン'
      +(rec.foeCount? '（敵'+rec.foeCount+'体中'+(rec.foesAlive!=null?rec.foesAlive:rec.foeCount)+'体生存）' : '')
      +(rec.auto? '・オート戦闘中' : '')
      +(rec.phase? '（フェーズ：'+rec.phase+(typeof rec.bossHpPct==='number'? ' ／ 残りHP約'+rec.bossHpPct+'%':'')+'）' : '')
      +' で記録が途切れています（'+when+'）。前回はこの戦闘の途中で画面が閉じたようです。';
    if(rec.act) h+='<br>直前の行動：'+rec.act+(rec.wave? '（'+rec.wave+'/'+rec.waves+'波まで進行）' : '');
    if(rec.stage) h+='<br>途切れた段階：'+rec.stage;
    if(rec.foeNames) h+='<br>敵：'+rec.foeNames;
  } else {
    h='⚠ <b>前回の記録</b>：'+(diffName?diffName+'・':'')+'探索中（'+(rec.exploreTurns||0)+'ターン経過）で記録が途切れています（'+when+'）。';
    if(rec.act) h+='<br>直前の行動：'+rec.act;
  }
  if(rec.playMs||rec.battleCount) h+='<br>プレイ時間：約'+Math.round((rec.playMs||0)/60000)+'分／戦闘回数：'+(rec.battleCount||0)+'回';
  if(rec.party) h+='<br>その時のパーティ：'+rec.party;
  if(rec.err) h+='<br>記録されたエラー：'+rec.err;
  box.innerHTML=h;
  box.style.display='';
}
function renderParty(activeIdx){
  var hud=el('partyhud'); hud.innerHTML='';
  party.forEach(function(m,i){
    var d=document.createElement('div');
    d.className='member'+(m.alive?'':' dead')+((activeIdx===i)?' active-turn':'');
    d.setAttribute('role','button'); d.setAttribute('tabindex','0');
    d.title=m.name+' のステータスを見る';
    d.innerHTML='<div class="face">'+partyFace(m.kind, m.appearance)+'</div><div class="info">'
      +'<div class="nm">'+m.name+'<small>'+m.cls+' Lv'+m.lv+'</small><span class="tap-hint">タップで詳細</span></div>'
      +'<div class="bar hp"><i style="transform:scaleX('+Math.max(0,m.hp/m.maxHp)+')"></i></div>'
      +'<div class="nums">HP '+Math.max(0,m.hp)+'/'+m.maxHp+'</div></div>';
    (function(idx){
      d.addEventListener('click', function(){ showStatus(idx); });
      d.addEventListener('keydown', function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); showStatus(idx); } });
    })(i);
    hud.appendChild(d);
  });
  el('gold').textContent=gold; el('potions').textContent=potions; el('potions2').textContent=potions;
  var trEl=el('treasures'); if(trEl) trEl.textContent=treasures.length;
}
function drawMinimap(){
  var cv=el('mm'); if(!cv) return;
  var g=cv.getContext('2d'), S=cv.width, s=S/MW, k=S/104;
  var inf=(typeof difficulty!=='undefined' && difficulty==='inferno');

  g.clearRect(0,0,S,S);
  g.fillStyle=inf? 'rgba(46,36,20,0.26)' : 'rgba(10,8,18,0.28)';
  g.fillRect(0,0,S,S);
  for(var y=0;y<MH;y++) for(var x=0;x<MW;x++){
    if(grid[y][x]===1){ g.fillStyle=inf? 'rgba(232,214,170,0.38)' : 'rgba(168,156,205,0.34)'; g.fillRect(x*s,y*s,s-0.5,s-0.5); }
    else { g.fillStyle=inf? 'rgba(110,90,58,0.26)' : 'rgba(34,28,54,0.30)'; g.fillRect(x*s,y*s,s-0.5,s-0.5); }
  }
  g.fillStyle='rgba(255,205,60,0.92)';
  chests.forEach(function(c){ if(!c.opened) g.fillRect(c.x*s+1*k,c.y*s+1*k,s-2*k,s-2*k); });
  if(fountainPos){ g.fillStyle=fountainUsed?'rgba(140,155,170,0.95)':'rgba(90,210,255,0.98)'; g.beginPath(); g.arc(fountainPos.x*s+s/2,fountainPos.y*s+s/2,3*k,0,7); g.fill(); }
  if(exitPos){ g.fillStyle='rgba(70,255,165,0.98)'; g.fillRect(exitPos.x*s+0.5*k,exitPos.y*s+0.5*k,s-1*k,s-1*k); }
  mapFoes.forEach(function(f){
    if(!f.alive) return;
    var cx=f.x*s+s/2, cy=f.y*s+s/2;
    if(f.boss){

      g.fillStyle='rgba(255,211,77,0.98)'; g.beginPath(); g.arc(cx,cy,4.6*k,0,7); g.fill();
      g.fillStyle='rgba(255,45,80,0.98)'; g.beginPath(); g.arc(cx,cy,3.2*k,0,7); g.fill();
      g.fillStyle='rgba(255,211,77,0.98)'; g.fillRect(cx-3*k,cy-7.4*k,2*k,2.6*k); g.fillRect(cx-0.9*k,cy-8.2*k,2*k,3.4*k); g.fillRect(cx+1.2*k,cy-7.4*k,2*k,2.6*k);
    } else if(f.type==='metal'){
      g.fillStyle='rgba(245,248,255,0.98)'; g.beginPath(); g.arc(cx,cy,2.6*k,0,7); g.fill();
      g.fillStyle='rgba(160,172,196,0.98)'; g.beginPath(); g.arc(cx+0.8*k,cy+0.8*k,1.4*k,0,7); g.fill();
    } else {
      g.fillStyle='rgba(255,70,95,0.95)'; g.beginPath(); g.arc(cx,cy,2.2*k,0,7); g.fill();
    }
  });

  var px=player.x*s+s/2, py=player.y*s+s/2, a=-player.dir*Math.PI/2 - Math.PI/2;

  var ang=[-Math.PI/2,0,Math.PI/2,Math.PI][player.dir];
  g.save(); g.translate(px,py); g.rotate(ang);
  g.beginPath(); g.moveTo(5.4*k,0); g.lineTo(-3.6*k,-3.6*k); g.lineTo(-3.6*k,3.6*k); g.closePath();
  g.fillStyle='rgba(90,255,180,1)'; g.fill();
  g.strokeStyle='rgba(255,255,255,0.95)'; g.lineWidth=1.1*k; g.stroke();
  g.restore();
}
function flashRed(){
  var f=el('redflash'); f.style.opacity='1'; setTimeout(function(){ f.style.opacity='0'; },160);
}

function flashHealScreen(){
  var h=el('healfx'); if(!h) return;
  h.innerHTML='';
  for(var i=0;i<14;i++){
    var s=document.createElement('span'); s.className='sparkle';
    s.style.left=(8+Math.random()*84)+'%'; s.style.top=(38+Math.random()*42)+'%';
    s.style.animationDelay=(Math.random()*0.25)+'s';
    h.appendChild(s);
  }
  h.classList.remove('go'); void h.offsetWidth; h.classList.add('go');
  setTimeout(function(){ h.classList.remove('go'); h.innerHTML=''; },1150);
}

function showHealFx(memberIdx, amt){
  flashHealScreen();
  var hud=el('partyhud'); if(!hud||memberIdx<0||memberIdx>=hud.children.length) return;
  var card=hud.children[memberIdx];
  card.classList.remove('healing'); void card.offsetWidth; card.classList.add('healing');
  var n=document.createElement('span'); n.className='healnum'; n.textContent='+'+amt+' 回復';
  card.appendChild(n);
  setTimeout(function(){ n.remove(); card.classList.remove('healing'); },1100);
}

var moving=false;
function cellBlocked(x,y){ return x<0||y<0||x>=MW||y>=MH||grid[y][x]===1; }
function foeAt(x,y){ for(var i=0;i<mapFoes.length;i++){ if(mapFoes[i].alive&&mapFoes[i].x===x&&mapFoes[i].y===y) return mapFoes[i]; } return null; }

var exploreTurns=0;
var fountainUsed=false;
function dirFromDelta(dx,dy){ for(var i=0;i<4;i++){ if(DIRS[i].x===dx&&DIRS[i].y===dy) return i; } return 0; }
function foeCanEnter(x,y){
  if(cellBlocked(x,y)) return false;
  if(foeAt(x,y)) return false;
  if(fountainPos&&x===fountainPos.x&&y===fountainPos.y) return false;
  return true;
}
function foeTryStep(f, dx, dy){
  var nx=f.x+dx, ny=f.y+dy;
  if(nx===player.x&&ny===player.y) return 'player';
  if(!foeCanEnter(nx,ny)) return false;
  f.x=nx; f.y=ny; f.dir=dirFromDelta(dx,dy);
  if(f.mesh) f.mesh.rotation.y=Math.atan2(dx,dy);
  return true;
}

function stepFoes(){
  if(state!=='explore') return null;
  var encounter=null, movedAny=false;
  for(var i=0;i<mapFoes.length;i++){
    var f=mapFoes[i];
    if(!f.alive||f.boss||encounter) continue;
    var dist=Math.abs(player.x-f.x)+Math.abs(player.y-f.y);
    var isMetal=(f.type==='metal');
    if(isMetal){

      if(dist<=6){
        var steps=(dist<=3)?2:1;
        for(var ms=0;ms<steps;ms++){
          var bestD=null, bestScore=-1;
          DIRS.forEach(function(d){
            var nx=f.x+d.x, ny=f.y+d.y;
            if(!foeCanEnter(nx,ny)) return;
            var sc=Math.abs(player.x-nx)+Math.abs(player.y-ny);
            if(sc>bestScore){ bestScore=sc; bestD=d; }
          });
          if(bestD){ if(foeTryStep(f,bestD.x,bestD.y)===true) movedAny=true; }
        }
      } else if(Math.random()<0.65){
        var md=DIRS[Math.floor(Math.random()*4)];
        if(foeTryStep(f,md.x,md.y)===true) movedAny=true;
      }
      continue;
    }

    /* 追跡モードは廃止（v13）。敵は通常の徘徊移動のみ */
    var sdx=player.x-f.x, sdy=player.y-f.y;
    if((sdx===0||sdy===0)&&Math.abs(sdx)+Math.abs(sdy)<=6&&Math.abs(sdx)+Math.abs(sdy)>=1){
      var sgx=Math.sign(sdx), sgy=Math.sign(sdy), blockedLine=false;
      for(var ls=1;ls<Math.abs(sdx)+Math.abs(sdy);ls++){ if(grid[f.y+sgy*ls][f.x+sgx*ls]===1){ blockedLine=true; break; } }
      if(!blockedLine&&Math.random()<0.65) f.dir=dirFromDelta(sgx,sgy);
    }
    if(Math.random()<0.85){
      var wd=null;
      if(dist<=6&&Math.random()<0.45){
        var pri2=(Math.abs(sdx)>=Math.abs(sdy))? {x:Math.sign(sdx),y:0} : {x:0,y:Math.sign(sdy)};
        if(pri2.x||pri2.y) wd=pri2;
      }
      if(!wd) wd=DIRS[Math.floor(Math.random()*4)];
      var wr=foeTryStep(f,wd.x,wd.y);
      if(wr==='player'){ encounter=f; break; } /* 接触したら戦闘（追跡はなし） */
      if(wr===true) movedAny=true;
      else {
        var wd2=DIRS[Math.floor(Math.random()*4)];
        var wr2=foeTryStep(f,wd2.x,wd2.y);
        if(wr2==='player'){ encounter=f; break; }
        if(wr2===true) movedAny=true;
        else if(Math.random()<0.7) f.dir=Math.floor(Math.random()*4);
      }
    } else if(Math.random()<0.4){
      f.dir=Math.floor(Math.random()*4);
    }
  }
  if(movedAny) seFoeStep();
  return encounter;
}

function spawnFoePeriodic(){
  pruneDeadMapFoes();
  if(mapFoeCount()>=mapFoeCap()) return;
  var cand=[];
  for(var y=0;y<MH;y++) for(var x=0;x<MW;x++){
    if(grid[y][x]!==0) continue;
    var d=Math.abs(player.x-x)+Math.abs(player.y-y);
    if(d<5) continue;
    if(foeAt(x,y)) continue;
    if(fountainPos&&x===fountainPos.x&&y===fountainPos.y) continue;
    if(exitPos&&x===exitPos.x&&y===exitPos.y) continue;
    if(x===bossPos.x&&y===bossPos.y) continue;
    if(chests.some(function(c){ return !c.opened&&c.x===x&&c.y===y; })) continue;
    cand.push({x:x,y:y});
  }
  if(!cand.length) return;
  var p=cand[Math.floor(Math.random()*cand.length)];

  var spawnPool=rosterFor();
  var type=(Math.random()<0.10)? 'metal' : spawnPool[Math.floor(Math.random()*spawnPool.length)];
  var nf={x:p.x,y:p.y,type:type,alive:true,mesh:null,dir:Math.floor(Math.random()*4)};
  if(typeof scene!=='undefined'&&scene){
    var m=buildFoeMesh(type); m.position.set(p.x*TILE,0,p.y*TILE); scene.add(m); nf.mesh=m;
  }
  mapFoes.push(nf);
  msg('闇の奥で何かがうごめいた… <b>新たな敵が生まれた</b>気配がする（'+exploreTurns+'ターン経過）','bad');
  drawMinimap();
}

function topUpFoesForDifficulty(){
  pruneDeadMapFoes();
  var target=Math.min(DIFF().foeCount, mapFoeCap());
  var cur=mapFoes.filter(function(f){ return !f.boss; }).length;
  if(cur>=target) return;
  var cand=[];
  for(var y=0;y<MH;y++) for(var x=0;x<MW;x++){
    if(grid[y][x]!==0) continue;
    if(Math.abs(x-startPos.x)+Math.abs(y-startPos.y)<5) continue;
    if(foeAt(x,y)) continue;
    if(fountainPos&&x===fountainPos.x&&y===fountainPos.y) continue;
    if(exitPos&&x===exitPos.x&&y===exitPos.y) continue;
    if(x===bossPos.x&&y===bossPos.y) continue;
    if(chests.some(function(c){ return !c.opened&&c.x===x&&c.y===y; })) continue;
    cand.push({x:x,y:y});
  }
  var pool=rosterFor();
  while(cur<target&&cand.length){
    var ci2=Math.floor(Math.random()*cand.length), p=cand.splice(ci2,1)[0];
    var type=pool[Math.floor(Math.random()*pool.length)];
    var nf={x:p.x,y:p.y,type:type,alive:true,mesh:null,dir:Math.floor(Math.random()*4)};
    if(typeof scene!=='undefined'&&scene){ var m=buildFoeMesh(type); m.position.set(p.x*TILE,0,p.y*TILE); scene.add(m); nf.mesh=m; }
    mapFoes.push(nf); cur++;
  }
}

function randomChestSpot(except){
  var cand=[];
  for(var y=0;y<MH;y++) for(var x=0;x<MW;x++){
    if(grid[y][x]!==0) continue;
    if(x===player.x&&y===player.y) continue;
    if(Math.abs(x-player.x)+Math.abs(y-player.y)<3) continue;
    if(x===startPos.x&&y===startPos.y) continue;
    if(x===bossPos.x&&y===bossPos.y) continue;
    if(fountainPos&&x===fountainPos.x&&y===fountainPos.y) continue;
    if(exitPos&&x===exitPos.x&&y===exitPos.y) continue;
    if(foeAt(x,y)) continue;
    if(chests.some(function(c){ return c!==except&&c.x===x&&c.y===y; })) continue;
    cand.push({x:x,y:y});
  }
  if(!cand.length) return null;
  return cand[Math.floor(Math.random()*cand.length)];
}

function respawnChests(){
  var revived=false;
  chests.forEach(function(c){
    if(c.opened&&c.respawnAt>0&&exploreTurns>=c.respawnAt){
      c.opened=false; c.respawnAt=0; revived=true;
      if(c.mesh) c.mesh.children.forEach(function(ch2){ ch2.rotation.x=0; });
      var spot=randomChestSpot(c);
      if(spot){ c.x=spot.x; c.y=spot.y; if(c.mesh) c.mesh.position.set(spot.x*TILE,0,spot.y*TILE); }
    }
  });
  if(revived){ msg('どこかで宝箱が音を立てて閉じた… <b>宝箱が別の場所に現れた</b>気配がする。','gold'); drawMinimap(); }
}
function tryMove(stepDir){
  if(state!=='explore'||moving) return;
  if(el('exitov').style.display==='flex') return;
  if(el('healov').style.display==='flex') return;
  var d=DIRS[stepDir];
  var nx=player.x+d.x, ny=player.y+d.y;
  if(cellBlocked(nx,ny)){ seBump(); msg('石壁が道をふさいでいる…','bad'); return; }
  var foe=foeAt(nx,ny);
  if(foe){

    if(foe.boss && difficulty==='inferno' && trueBossUnlocked){ startBattle(['trueboss'], foe); return; }
    startBattle(battleTypesFor(foe), foe); return;
  }
  moving=true; seStep();
  player.x=nx; player.y=ny;
  camTargetPos.set(nx*TILE,1.65,ny*TILE);
  setTimeout(function(){
    moving=false;
    exploreTurns++;
    if(exploreTurns%10===0){ lastActionLabel='探索中（'+exploreTurns+'ターン）'; recordBattleProgress('explore'); }
    respawnChests();
    var enc=stepFoes();
    drawMinimap();
    if(enc){ msg('<b>'+FOE_TYPES[enc.type].name+'</b> が背後から襲いかかってきた！','bad'); startBattle(battleTypesFor(enc), enc); return; }
    if(exploreTurns%DIFF().spawnEvery===0) spawnFoePeriodic();
    var near=mapFoes.some(function(f){ return f.alive&&!f.boss&&Math.abs(f.x-player.x)+Math.abs(f.y-player.y)===1; });
    postStep();
    if(state==='explore') tickDoom();
    if(state==='explore'&&near) msg('すぐ近くで何かがうごめいている… 敵が迫っている！','bad');
  }, 240);
}
function turn(side){
  if(state!=='explore'||moving) return;
  moving=true; seStep();
  player.dir=(player.dir+side+4)%4;
  camTargetYaw += side*(-Math.PI/2)*-1;

  camTargetYaw = camera.rotation.y;

  var base=-player.dir*Math.PI/2;
  var cur=camTargetYaw;
  while(base-cur>Math.PI) base-=Math.PI*2;
  while(cur-base>Math.PI) base+=Math.PI*2;
  camTargetYaw=base;
  setTimeout(function(){ moving=false; drawMinimap(); },240);
}
function postStep(){
  if(state!=='explore') return;

  for(var i=0;i<chests.length;i++){
    var c=chests[i];
    if(!c.opened&&c.x===player.x&&c.y===player.y){
      c.opened=true; c.respawnAt=exploreTurns+15; seChest();
      if(c.mesh){ c.mesh.children.forEach(function(ch2){ if(ch2.position.y>0.7) ch2.rotation.x=-0.9; }); }
      var kind=Math.random();
      if(kind<0.28){ var pg=gainPotions(chestPotionCount()); if(pg>0) msg('宝箱を開けた！ <b>ポーション×'+pg+'</b> を手に入れた。（'+potions+' / '+MAX_POTIONS+'）','good'); else msg('宝箱を開けた！ ポーションがあったが、もう満タンだった。（'+MAX_POTIONS+' / '+MAX_POTIONS+'）','good'); }
      else if(kind<0.52){ var g2=40+Math.floor(Math.random()*50); gold+=g2; msg('宝箱を開けた！ <b>'+g2+' G</b> を手に入れた。','gold'); }
      else if(kind<0.82+({easy:0,normal:0.03,hard:0.06,inferno:0.10}[difficulty]||0)){ var tr=gainTreasure(); msg('宝箱を開けた！ 財宝 <b style="color:var(--gold)">『'+tr.name+'』</b>（'+tr.tier+'）を手に入れた！ 換金はクリア時のお楽しみ。','gold'); }
      else { party.forEach(function(m){ if(m.alive) m.hp=Math.min(m.maxHp,m.hp+12); }); seHeal(); msg('宝箱から癒しの霧！ パーティのHPが少し回復した。','good'); }
      renderParty(-1); drawMinimap(); return;
    }
  }

  if(fountainPos&&player.x===fountainPos.x&&player.y===fountainPos.y){
    if(fountainUsed){ msg('泉はもう枯れてしまっている…'); return; }
    el('healov').style.display='flex';
    return;
  }

  if(exitPos&&player.x===exitPos.x&&player.y===exitPos.y){
    el('exitov').style.display='flex';
    return;
  }

}
function doWait(){
  if(state!=='explore') return;
  var foe=null;
  var d=DIRS[player.dir]; foe=foeAt(player.x+d.x, player.y+d.y);
  var c=chests.filter(function(ch){ return !ch.opened&&Math.abs(ch.x-player.x)+Math.abs(ch.y-player.y)<=1; })[0];
  if(foe) msg(foe.boss?'禍々しい気配… <b style="color:#ff5d73">魔女モルガナ</b>が待ち構えている！':'目の前に <b>'+FOE_TYPES[foe.type].name+'</b> がうごめいている…','bad');
  else if(c) msg('近くに <b>宝箱</b> の気配がある。');
  else if(fountainPos&&Math.abs(fountainPos.x-player.x)+Math.abs(fountainPos.y-player.y)<=1) msg('水の音がする… 近くに <b style="color:#4fc3ff">回復の泉</b> がある。');
  else msg('静寂。遠くで水滴の落ちる音と、かすかなうめき声が聞こえる…');
}
function doRest(){
  if(state!=='explore') return;
  if(fountainPos&&player.x===fountainPos.x&&player.y===fountainPos.y){ postStep(); }
  else msg('ここは休める場所ではない。泉のそばで使おう。');
}
function usePotionExplore(){
  if(state!=='explore') return;
  if(potions<=0){ msg('ポーションがない！','bad'); return; }
  var target=null;
  party.forEach(function(m){ if(m.alive&&(!target||m.hp/m.maxHp<target.hp/target.maxHp)) target=m; });
  if(!target||target.hp>=target.maxHp){ msg('全員のHPは満タンだ。'); return; }
  potions--; var healAmt=potionHealActual(target); target.hp+=healAmt; seHeal();
  msg(target.name+' はポーションを飲んだ。HPが <b>'+healAmt+'</b> 回復！（最大HPの50%回復）','good'); renderParty(-1); showHealFx(party.indexOf(target), healAmt);
}

function wazaSpec(w, ownerMult){
  var parts=[];
  parts.push(w.all? '全体' : (w.random? '単体（対象ランダム）' : '単体'));
  if(w.magic) parts.push('魔法');
  var effMult=w.mult*(ownerMult||1);
  parts.push('威力×'+(Math.round(effMult*100)/100));
  if(w.hits&&w.hits>1) parts.push(w.hits+'回攻撃');
  if(w.buff) parts.push('使用後 防御・技防・魔防+2（3ターン）');
  if(w.healAfter) parts.push('発動後 味方を回復');
  if(w.regenAfter) parts.push('発動後 味方に継続回復');
  if(w.stealTreasure) parts.push('財宝を盗むことがある');
  if(w.stealBonus) parts.push('金品を盗みやすい');
  if(w.stun) parts.push('敵を行動不能にすることがある');
  if(w.fast) parts.push('ファストアタックで追撃');
  return parts.join('／');
}

function wazaSpecShort(w, ownerMult){
  var parts=[];
  parts.push(w.all? '全体' : (w.random? 'ランダム' : '単体'));
  if(w.magic) parts.push('魔法');
  var effMult=w.mult*(ownerMult||1);
  parts.push('威力×'+(Math.round(effMult*100)/100));
  if(w.hits&&w.hits>1) parts.push(w.hits+'連');
  return parts.join('・');
}
function wazaDetailHTML(w, owner){
  var col=w.broken? '#ff8f9d' : (w.rare? 'var(--gold)' : 'var(--ink)');
  var tag=w.broken? '【壊れ技】' : (w.rare? '【伝説】' : '');
  return '<div style="margin-top:5px;"><span style="color:'+col+';font-weight:800;">'+tag+'『'+w.name+'』</span>'
    +' <span style="color:#8affc1;font-size:11.5px;">'+wazaSpec(w, owner? owner.wazaMult : 1)+'</span>'
    +'<br><span style="color:var(--dim);font-size:12px;">'+(w.desc||'')+'</span></div>';
}
function showStatus(focusIdx){
  var hasFocus=(typeof focusIdx==='number' && party[focusIdx]);
  var h='';

  if(hasFocus){
    var fm=party[focusIdx];
    var fapp=fm.appearance||defaultAppearance(fm.kind);
    var flabel=appearanceLabel(fapp);
    var isFemale=fapp.gender==='female';
    var nextExp=(fm.lv>=maxLevel())? 0 : expNeed(fm);
    h+='<div class="status-detail">'
      +'<div class="status-detail-head"><div class="status-face">'+partyFace(fm.kind, fm.appearance)+'</div>'
      +'<div style="flex:1;min-width:0;"><div style="font-size:20px;font-weight:900;line-height:1.2;">'+fm.name+' <span style="color:var(--gold);font-size:14px;">'+fm.cls+' Lv'+fm.lv+'</span></div>'
      +'<span class="apptag '+(isFemale?'':'male')+'">'+(isFemale?'♀ ':'♂ ')+flabel+'</span>'
      +(fapp.beast?'<span class="apptag beast">獣人</span>':'')
      +'<div style="font-size:12px;color:var(--dim);margin-top:6px;">'+(fm.alive?'':'戦闘不能　')+(fm.lv>=maxLevel()?'<b style="color:#ff5d73">Lv MAX</b>':'EXP '+fm.exp+' ／ 次のレベルまで あと '+(nextExp-fm.exp))+'</div>'
      +'<div class="bar hp" style="margin-top:8px;"><i style="transform:scaleX('+Math.max(0,fm.hp/fm.maxHp)+')"></i></div>'
      +'<div style="font-size:13px;font-weight:700;margin-top:4px;">HP '+Math.max(0,fm.hp)+' / '+fm.maxHp+'</div>'
      +'</div></div>'
      +'<div class="status-params">'
      +'<div><span>攻撃</span><b>'+fm.atk+'</b></div>'
      +'<div><span>防御</span><b>'+fm.def+(fm.defMult&&fm.defMult!==1?' ×'+fm.defMult:'')+((fm.buffAll||0)>0?' +'+fm.buffAll+((fm.buffTurns||0)>0?'（あと'+fm.buffTurns+'ターン）':''):'')+'</b></div>'
      +'<div><span>素早さ</span><b>'+(fm.agi||0)+'</b></div>'
      +'<div><span>技防</span><b>'+(fm.tdef||0)+((fm.buffAll||0)>0?' +'+fm.buffAll:'')+'</b></div>'
      +'<div><span>魔防</span><b>'+(fm.mdef||0)+((fm.buffAll||0)>0?' +'+fm.buffAll:'')+'</b></div>'
      +'<div><span>回避率</span><b>'+Math.round((fm.evade||0)*100)+'%</b></div>'
      +'</div>'
      +'<div style="font-size:12.5px;line-height:1.7;margin-top:10px;"><span style="color:#8affc1">特性：</span>'+(JOBS[fm.jobId]?JOBS[fm.jobId].trait:'')
      +'<br><span style="color:var(--gold)">閃いた技 '+((fm.waza?fm.waza.length:0))+'/6</span>'+(fm.noWaza? (function(){ var r=fighterHitRange(fm.lv); return '<div style="margin-top:5px;">格闘家は技を覚えない。現在 Lv'+fm.lv+'：'+r.min+'〜'+r.max+'回連撃 ／ クリティカルダメージ ×'+fighterCritLabel(fm.lv)+'倍</div>'; })() : (fm.waza&&fm.waza.length? fm.waza.map(function(w){ return wazaDetailHTML(w, fm); }).join('') : '<div style="margin-top:5px;">まだない</div>'))+'</div>'
      +'</div>';
  }
  if(hasFocus){
    h+='<div style="text-align:left;font-size:12.5px;line-height:1.7;">所持金 <b style="color:var(--gold)">'+gold+' G</b>　ポーション <b>'+potions+' / '+MAX_POTIONS+'</b> 個　財宝 <b>'+treasures.length+'</b> 個</div>'
      +'<div style="text-align:left;font-size:11.5px;line-height:1.6;color:var(--dim);margin-top:2px;">🧪 ポーション：最大'+MAX_POTIONS+'個まで所持。使うとHP割合が一番低い仲間に自動で使用され、その仲間の最大HPの50%回復</div>';
  } else {
  h+='<div style="text-align:left;font-size:13.5px;line-height:1.9;">';
  party.forEach(function(m, mi){
    var app2=m.appearance||defaultAppearance(m.kind);
    var lab2=appearanceLabel(app2);
    h+='<div data-status-row="'+mi+'" style="display:flex;gap:10px;align-items:center;border-bottom:1px solid #332b3d;padding:6px 0;'+(hasFocus&&mi===focusIdx?'background:rgba(232,193,90,.10); border:1px solid rgba(232,193,90,.45); border-radius:8px; padding:6px 8px;':'')+'">'
      +'<div style="width:52px;height:52px;flex:0 0 52px;border-radius:6px;overflow:hidden;">'+partyFace(m.kind, m.appearance)+'</div><div>'
      +'<b>'+m.name+'</b> '+m.cls+' Lv'+m.lv+' <span style="font-size:11px;color:#ffb3d1;">'+lab2+'</span><br>HP '+Math.max(0,m.hp)+'/'+m.maxHp
      +'　攻撃 '+m.atk+'　防御 '+m.def+(m.defMult&&m.defMult!==1?' ×'+m.defMult:'')+'　技防 '+(m.tdef||0)+'　魔防 '+(m.mdef||0)+'　素早さ '+(m.agi||0)+'　EXP '+m.exp
      +'<br><span style="color:#8affc1">特性：</span>'+(JOBS[m.jobId]?JOBS[m.jobId].trait:'')
      +'<br><span style="color:var(--gold)">閃いた技：</span>'+(m.noWaza? (function(){ var r=fighterHitRange(m.lv); return 'なし。Lv'+m.lv+'：'+r.min+'〜'+r.max+'回連撃 ／ クリティカル ×'+fighterCritLabel(m.lv)+'倍'; })() : (m.waza.length? m.waza.map(function(w){return '『'+w.name+'』';}).join(' ') : 'まだない'))+'</div></div>';
  });
  h+='<div style="margin-top:8px;">所持金 <b style="color:var(--gold)">'+gold+' G</b>　ポーション <b>'+potions+' / '+MAX_POTIONS+'</b> 個</div>';
  h+='<div style="margin-top:2px;font-size:11.5px;line-height:1.6;color:var(--dim);">🧪 ポーション：最大'+MAX_POTIONS+'個まで所持。使うとHP割合が一番低い仲間に自動で使用され、その仲間の最大HPの50%回復</div>';
  h+='<div style="margin-top:4px;"><span style="color:var(--gold)">財宝：</span>'+(treasures.length? treasures.map(function(t2){ return '『'+t2.name+'』'; }).join(' ') : 'まだない')+'</div></div>';
  }
  el('statusbody').innerHTML=h;

  var rows=el('statusbody').querySelectorAll('[data-status-row]');
  rows.forEach(function(row){
    row.style.cursor='pointer';
    row.addEventListener('click', function(){ showStatus(parseInt(row.getAttribute('data-status-row'),10)); });
  });
  el('statusov').style.display='flex';
  var spanel=document.querySelector('#statusov .panel'); if(spanel) spanel.scrollTop=0;
  var ttl=document.querySelector('#statusov .panel h1'); if(ttl) ttl.textContent=hasFocus? party[focusIdx].name+' のステータス' : 'パーティ詳細';
}

var battle=null;

function infernoGroupCap(){
  if(difficulty!=='inferno') return 99;
  var avg=party.length? party.reduce(function(s,m){ return s+m.lv; },0)/party.length : 1;

  if(avg<3) return 3;
  if(avg<6) return 5;
  if(avg<9) return 8;
  if(avg<=12) return 11;
  return 14;
}

function mapFoeCap(){
  if(difficulty!=='inferno') return MAX_MAP_FOES;
  var avg=party.length? party.reduce(function(s,m){ return s+m.lv; },0)/party.length : 1;
  if(avg>12) return 16;
  if(avg>=6) return 13;
  return 11;
}
function battleTypesFor(mapFoe){
  var D=DIFF(), types=[mapFoe.type];
  if(mapFoe.boss){
    var minionPool=DIFF_MINIONS[difficulty]||[];
    var nMin=(difficulty==='inferno')? Math.min(D.bossMinions, Math.max(0, infernoGroupCap()-1)) : D.bossMinions;
    for(var mi=0;mi<nMin;mi++) types.push(minionPool[Math.floor(Math.random()*minionPool.length)]);
    return types;
  }
  var gMax=Math.min(D.groupMax, infernoGroupCap());
  if(gMax>1 && Math.random()<D.groupChance){
    var extra=1+Math.floor(Math.random()*(gMax-1));
    var pool=rosterFor().slice();
    if(Math.random()<0.35) pool.push(mapFoe.type);
    for(var gi=0;gi<extra;gi++) types.push(pool[Math.floor(Math.random()*pool.length)]);
  }
  return types;
}
function makeFoe(type){
  var b=FOE_TYPES[type];
  var D=DIFF();
  if(type==='trueboss'){

    return {type:type, name:b.name, hp:35000, maxHp:35000,
            atk:0, def:42, agi:12,
            exp:0, gold:0, skills:[], boss:true, trueBoss:true, metal:false, alive:true, el:null, tbCycle:0, tbPhase:0, tbSpaceLocked:false};
  }
  if(type==='doom' && difficulty==='inferno'){

    return {type:type, name:b.name, hp:24000, maxHp:24000,
            atk:90, def:25, agi:14,
            exp:6000, gold:20000, skills:(b.skills||[]).slice(), boss:true, metal:false, alive:true, el:null};
  }

  var lvBase=party[0]? party[0].lv : 1;
  var scale= difficulty==='inferno' ? 1+(lvBase-1)*0.055 : 1+(lvBase-1)*0.12;

  var agiBonus=Math.floor(((party[0]?party[0].lv:1)-1)*0.5);
  var hp=Math.round(b.hp*scale*D.hp*(b.boss?D.bossHp:1));
  var atk=Math.round(b.atk*scale*D.atk*(b.boss?D.bossAtk:1));

  var skills=(b.skills||[]).slice();
  if(D.extraSkills && !b.metal){
    if(b.boss){
      skills.push({name:'深淵の全体波動',kind:'magic',mult:1.2,all:true});
      if(difficulty==='inferno'){
        skills.push({name:'地獄の連鎖雷',kind:'magic',mult:0.85,hits:3});
        skills.push({name:'審判の黒き隕石',kind:'magic',mult:1.5,all:true});
      }
    } else {
      skills.push(Math.random()<0.5? {name:'呪縛の全体波',kind:'magic',mult:1.05,all:true} : {name:'二段薙ぎ払い',kind:'tech',mult:0.85,hits:2});
      if(difficulty==='inferno') skills.push({name:'地獄の三連撃',kind:'tech',mult:0.7,hits:3});
    }
  }
  return {type:type, name:b.name, hp:hp, maxHp:hp,
          atk:atk, def:b.def+D.defAdd, agi:(b.agi||8)+agiBonus+D.agiAdd,
          exp:Math.round(b.exp*D.expMult), gold:Math.round(b.gold*D.goldMult), skills:skills, boss:!!b.boss, metal:!!b.metal, alive:true, el:null};
}
function startBattle(types, mapFoe){
  if(state!=='explore'&&state!=='title') return;

  battleIsBoss=!!(mapFoe&&(mapFoe.boss||mapFoe.doom)) || types.indexOf('doom')>=0;
  battleTrueBoss=(types[0]==='trueboss');
  battleInfernoDoom=(difficulty==='inferno'&&!battleTrueBoss&&((!!(mapFoe&&mapFoe.doom))||types.indexOf('doom')>=0));
  applyTrueBossAudioProfile();

  if(battleTrueBoss && typeof lockMapForTrueBoss==='function') lockMapForTrueBoss();
  state='battle'; if(typeof applyMapVisibility==='function') applyMapVisibility(); seEncounter(); flashRed(); startBattleBGM();
  battle={foes:types.map(makeFoe), mapFoe:mapFoe||null, commands:[], cur:0, turn:1, over:false, blessingTurn:0,
          noFlee:!!(mapFoe&&(mapFoe.boss||mapFoe.doom))||battleTrueBoss, doomFoe:!!(mapFoe&&mapFoe.doom), trueBoss:battleTrueBoss};
  updateDoomUI(); /* v22: ボス戦ではカウントダウン表示を隠す */

  var bossAutoOff=false;
  if(autoBattle && (battleIsBoss||battleTrueBoss)){
    autoBattle=false; bossAutoOff=true;
    if(typeof updateAutoBtn==='function') updateAutoBtn();
    if(typeof autoTimer!=='undefined' && autoTimer){ clearTimeout(autoTimer); autoTimer=null; }
  }
  party.forEach(function(m){ m.guard=false; m.buffAll=0; m.buffTurns=0; m.regenTurns=0; m.regenAmt=0; });
  el('blog').innerHTML='';
  blogHistory.length=0; setBlogHistOpen(false);
  var names=battle.foes.map(function(f){ return f.name; }).join('、');
  blog('⚠ <b>'+names+'</b> が あらわれた！','bad');
  if(bossAutoOff) blog('🤖 ボス戦のため オート戦闘を OFF にした','sys');
  if(battle.foes.length>=4) blog('⚠⚠ なんという数だ…！ <b>'+battle.foes.length+'体</b>の群れに囲まれた！！','bad');
  else if(battle.foes.length>1) blog('敵は <b>'+battle.foes.length+'体</b>！ 群れで襲ってきた！','bad');
  if(battle.doomFoe){
    if(difficulty==='inferno'){
      blog('☠☠☠ <b style="color:#ff5d73">絶対者アビス・ジャッジ</b> が立ちはだかる！ 底知れぬHPと粉砕の攻撃――だが、<b>3人全員が壊れ技を束ねれば、勝機はある</b>！ 倒せば莫大な財宝が手に入るはずだ。逃げることはできない。','bad');
      blog('「育ちすぎた命は、刈り取るのみ――だが、その刃、届くか？」','sys');
    } else {
      blog('☠☠☠ <b style="color:#ff5d73">絶対者アビス・ジャッジ</b> が立ちはだかる！ HPは底知れず、攻撃はすべてを粉砕する――<b>勝ち目はない。逃げることもできない</b>。','bad');
      blog('「育ちすぎた命は、刈り取るのみ」','sys');
    }
  }
  if(mapFoe&&mapFoe.boss&&!battle.doomFoe&&!battle.trueBoss){
    blog('「よくぞ来たねぇ…その命、クリスタルの贄にしておくれ」','sys');
    if(battle.foes.length>1) blog('魔女は取り巻きを従えている！ まずは数を減らせ！','bad');
  }
  if(battle.trueBoss){
    blog(mapFoe? '――魔女モルガナの姿が、歪み、砕け、膨れ上がっていく…！！' : '――虚空が裂け、天そのものが歪み、砕け、膨れ上がっていく…！！','bad');
    blog('☠☠☠☠ <b style="color:#ff2038">終焉神「月を砕きし者」</b> が顕現した！！ 砕けた月を背負う多眼の巨影――その底知れぬ体力の前に、HPを計る術など存在しない。逃げることは、許されない。','bad');
    blog('「……よくぞ絶対者を屠った。ならば次は――この天そのものを、砕いてみせよ」','sys');
    var tbg0=el('truebg'); if(tbg0) tbg0.style.display='block';
    updateTrueBg(battle.foes[0]);
  }
  battleCountTotal++; lastActionLabel='戦闘開始（敵'+battle.foes.length+'体）'; recordBattleProgress('start');
  renderFoes(); el('battleui').classList.add('on'); el('foes').classList.add('on');
  el('controls').style.visibility='hidden';
  setMsgHistOpen(false);
  el('msglog').style.display='none'; el('objbar').style.display='none';
  nextCommand();
}
function renderFoes(){
  var wrap=el('foes'); wrap.innerHTML='';
  wrap.classList.toggle('many', battle.foes.length>=4);
  wrap.classList.toggle('crowd', battle.foes.length>=7);
  wrap.classList.toggle('horde', battle.foes.length>=10);
  wrap.classList.toggle('fxlite', battle.foes.length>=7);
  wrap.classList.toggle('hastrue', battle.foes.some(function(f){ return f.trueBoss; }));
  battle.foes.forEach(function(f, idx){
    var d=document.createElement('div'); d.className='foe';

    var isDoom=(f.type==='doom');
    if(f.boss) d.classList.add('bossfoe');
    if(isDoom) d.classList.add('doomfoe');
    if(f.trueBoss) d.classList.add('truefoe');
    if(f.trueBoss){

      d.innerHTML='<div class="aura"></div>'
        +'<div class="pic"><img src="assets/trueboss-art.webp" alt="砕けた月を背に立つ、多眼の巨影――終焉神「月を砕きし者」のイラスト"/></div>'
        +'<div class="fnm">🌑 '+f.name+'</div>';
    } else {
      d.innerHTML=(f.boss? '<div class="aura"></div>' : '')
        +'<div class="pic">'+foeFace(f.type)+'</div><div class="fnm">'+(f.boss?'👑 ':'')+f.name+'</div>'
        +'<div class="fbar"><i style="transform:scaleX('+Math.max(0,f.hp/f.maxHp)+')"></i></div>';
    }

    d.addEventListener('click', function(){ if(battle&&battle.pendingTarget&&f.alive) chooseTarget(idx); });
    wrap.appendChild(d); f.el=d;
    f.barEl=d.querySelector('.fbar i'); f.picEl=d.querySelector('.pic'); f._barScale=null; f._dmgEls=[];
    f._liteFx=null; f._liteDmg=null; f._liteDmgTotal=0; f._liteDmgAt=0;
  });
}
function updateFoeBars(){
  if(!battle||!battle.foes) return;
  battle.foes.forEach(function(f){
    if(f.trueBoss){ updateTrueBg(f); checkTruePhase(f); }
    if(!f.el) return;
    var bar=f.barEl||(f.barEl=f.el.querySelector('.fbar i'));
    if(bar){
      var sc='scaleX('+Math.max(0,f.hp/f.maxHp)+')';
      if(f._barScale!==sc){ f._barScale=sc; bar.style.transform=sc; }
    }
    if(!f.alive&&!f.el.classList.contains('dying')) f.el.classList.add('dying');
  });
}

var trueBgAppliedKey=null;

var TB_WHITE_HP=20000, TB_DARK_HP=12500, TB_SPACE_HP=8000;
function trueBossPhaseOf(f){
  if(!f) return 0;
  if(f.hp<=TB_SPACE_HP) f.tbSpaceLocked=true;
  if(f.tbSpaceLocked) return 3;
  if(f.hp>TB_WHITE_HP) return 0;
  if(f.hp>TB_DARK_HP) return 1;
  return 2;
}

function buildSpaceStars(){
  var g=el('tbstars'); if(!g||g.childNodes.length) return;
  var NS='http://www.w3.org/2000/svg';
  var cols=['#ffffff','#ffffff','#ffffff','#dfe9ff','#ffe9c4','#ffc9c9'];
  for(var i=0;i<150;i++){
    var c=document.createElementNS(NS,'circle');
    c.setAttribute('cx',(Math.random()*1440).toFixed(1));
    c.setAttribute('cy',(Math.random()*810).toFixed(1));
    var big=Math.random()<0.16;
    c.setAttribute('r',(big? 1.6+Math.random()*1.4 : 0.6+Math.random()*1.1).toFixed(2));
    c.setAttribute('fill',cols[Math.floor(Math.random()*cols.length)]);
    c.setAttribute('opacity',(0.35+Math.random()*0.65).toFixed(2));
    if(big&&Math.random()<0.65){
      c.setAttribute('class','tw');
      c.style.animationDuration=(2.2+Math.random()*2.8).toFixed(2)+'s';
      c.style.animationDelay=(-Math.random()*3).toFixed(2)+'s';
    }
    g.appendChild(c);
  }
}
function updateTrueBg(f){
  var bg=el('truebg'); if(!bg||!f) return;
  var p=trueBossPhaseOf(f);

  bg.classList.toggle('space', p===3);
  bg.classList.toggle('phase-white', p===0);
  bg.classList.toggle('phase-flame', p===1||p===2);
  if(p===3) buildSpaceStars();
  var key, newBg, newFilter='';
  if(p===0){

    key='p0';
    newBg='linear-gradient(180deg,#fdfcf6 0%, #f2f0e6 55%, #e6e9ec 100%)';
  } else if(p===1){

    key='p1';
    newBg='linear-gradient(180deg,#1c0006 0%, #57030f 45%, #0d0005 100%)';
  } else if(p===2){

    var bq=Math.round((0.40+((f.hp-TB_SPACE_HP)/(TB_DARK_HP-TB_SPACE_HP))*0.60)*20)/20;
    key='p2:'+bq;
    newFilter='brightness('+bq.toFixed(2)+')';
    newBg='linear-gradient(180deg,#1c0006 0%, #57030f 45%, #0d0005 100%)';
  } else {

    key='p3';
    newBg='linear-gradient(180deg,#01020a 0%, #0a0618 55%, #120826 100%)';
  }
  if(key===trueBgAppliedKey) return;
  trueBgAppliedKey=key;
  bg.style.filter=newFilter;
  bg.style.background=newBg;
  /* 真ボス背景画像はフェーズに必要な分だけ読み込み、他は解放する（第4弾）。
     従来は clouds/flames/nebula/moon の4枚（デコード後合計約33MB）が
     index.html の src で常時DOMにあり、通常プレイ中も保持され得た。
     今は data-src のみで、ここで現在フェーズ分だけ src を付ける */
  var want=(p===0)? ['tb-clouds'] : ((p===3)? ['tb-nebula','tb-moon'] : ['tb-flames']);
  ['tb-clouds','tb-flames','tb-nebula','tb-moon'].forEach(function(id){
    var im=el(id); if(!im) return;
    if(want.indexOf(id)>=0){
      var ds=im.getAttribute('data-src');
      if(ds&&im.getAttribute('src')!==ds) im.setAttribute('src', ds);
    } else if(im.getAttribute('src')){
      im.removeAttribute('src');
    }
  });
}
function checkTruePhase(f){
  var p=trueBossPhaseOf(f);
  if(p===(f.tbPhase||0)) return;
  f.tbPhase=p;
  recordBattleProgress('phase');
  if(p===1) blog('――白い雲の神々しい光が、赤い炎に呑まれていく…！ <b style="color:#ff5d73">真紅の地獄</b>が口を開け始めた！！ 終焉神の攻撃が苛烈さを増す…！','bad');
  else if(p===2) blog('――炎の灯が、ひとつ、またひとつと死んでいく… <b>闇が落ちていく</b>…！','bad');
  else if(p===3){ blog('――天が、砕けた。 <b style="color:#ff8f9d">赤い月</b>と果てなき<b style="color:#aee6ff">宇宙</b>が、戦場に広がっていく…！！','bad'); seWhisper(); }
  flashRed(); shakeStage();
}
function hideTrueBg(){
  var bg=el('truebg'); if(!bg) return;
  bg.style.display='none'; bg.style.filter=''; bg.style.background=''; bg.classList.remove('space'); bg.classList.remove('phase-white'); bg.classList.remove('phase-flame');
  trueBgAppliedKey=null;
  /* 背景画像を解放する（再戦時は updateTrueBg が data-src から読み直す） */
  ['tb-clouds','tb-flames','tb-nebula','tb-moon'].forEach(function(id){
    var im=el(id); if(im&&im.getAttribute('src')) im.removeAttribute('src');
  });
}
/* 全体多段技（例：盗賊の壊れ技＝全体×10波）の描画負荷対策 第2弾。
   v3は「粒子間引き＋同時上限30」だったが、1FX≒10ノードで同時約300ノード、
   ダメージ数字28個、削除タイマ約86個が同時に生きていた。敵14体では
   filter付きレイヤの再描画も重く、iOS Safariが落ちた（タイトルに戻る）。
   v4は思い切って削る「軽量モード」を導入する：
   - 条件：敵7体以上、または全体多段技（全体×2波以上）、または10連撃以上
   - 粒子0個、斬撃は敵ごとに1本、FXコンテナは敵ごとに1つを再利用
     （前波の子要素を置き換えるだけ。新規DOMは1波あたり敵の数だけ）
   - ダメージ数字は敵ごとに合計1つを同じ要素で更新
   - 画面シェイク無効、hit/hitflash（filter）無効
   - HPバー更新と撃破ログは技の終了時に1回だけ（doWazaHit側）
   - 削除タイマは全体で1個に集約（下の共有キュー）
   威力・バランス・カットイン・SEの主役部分は変えない。 */
var fxLiteDepth=0;
function fxLiteActive(){
  return fxLiteDepth>0 || !!(battle&&battle.foes&&battle.foes.length>=7);
}
function beginFxLite(){
  fxLiteDepth++;
  var w=el('foes'); if(w) w.classList.add('fxlite');
}
function endFxLite(){
  fxLiteDepth=Math.max(0,fxLiteDepth-1);
  if(!fxLiteDepth&&!(battle&&battle.foes&&battle.foes.length>=7)){
    var w=el('foes'); if(w) w.classList.remove('fxlite');
  }
}
/* 削除タイマ集約：FX・ダメージ数字の寿命管理を全体で1個のタイマで行う。
   エントリ {node, at, onRemove}。同じ要素の寿命延長は at の更新だけ。 */
var fxCleanupQueue=[];
var fxCleanupTimer=null;
var fxCleanupTimerAt=Infinity;
function fxNow(){ return (window.performance&&performance.now)?performance.now():Date.now(); }
function scheduleFxCleanup(entry, lifeMs){
  entry.at=fxNow()+lifeMs;
  if(fxCleanupQueue.indexOf(entry)<0) fxCleanupQueue.push(entry);
  armFxCleanupTimer();
}
function armFxCleanupTimer(){
  if(!fxCleanupQueue.length) return;
  var next=Infinity;
  for(var i=0;i<fxCleanupQueue.length;i++) if(fxCleanupQueue[i].at<next) next=fxCleanupQueue[i].at;
  /* より早い期限のエントリが後から来たら張り直す（削除遅れ防止） */
  if(fxCleanupTimer&&fxCleanupTimerAt<=next) return;
  if(fxCleanupTimer) clearTimeout(fxCleanupTimer);
  fxCleanupTimerAt=next;
  fxCleanupTimer=setTimeout(runFxCleanup, Math.max(0,next-fxNow()));
}
function runFxCleanup(){
  fxCleanupTimer=null; fxCleanupTimerAt=Infinity;
  var now=fxNow(), keep=[];
  for(var i=0;i<fxCleanupQueue.length;i++){
    var e=fxCleanupQueue[i];
    if(e.at<=now){
      if(e.node&&e.node.parentNode) e.node.remove();
      if(e.onRemove) e.onRemove();
    } else keep.push(e);
  }
  fxCleanupQueue=keep;
  armFxCleanupTimer();
}
var liveFxEls=[];
var FX_LIVE_MAX=24;
function fxCrowdScale(){
  var n=(battle&&battle.foes)?battle.foes.length:1;
  if(n>=10) return 0.34;
  if(n>=7) return 0.5;
  if(n>=4) return 0.7;
  return 1;
}
function registerFx(fx, lifeMs){
  liveFxEls.push(fx);
  while(liveFxEls.length>FX_LIVE_MAX){
    var old=liveFxEls.shift();
    if(old&&old.parentNode) old.remove();
  }
  scheduleFxCleanup({node:fx, at:0, onRemove:function(){
    var i=liveFxEls.indexOf(fx); if(i>=0) liveFxEls.splice(i,1);
  }}, lifeMs);
}
/* 軽量モードの手応え復活（第3弾）：DOMは増やさず、再利用要素を
   WAAPI（transform/opacity/filterのみ）で波ごとに動かす。
   アニメーションは敵ごとに1本を張り替えるだけなので、タイマも増えない */
function liteAnim(foe, slot, target, keyframes, dur){
  if(!target||!target.animate) return null;
  try{
    if(foe[slot]) foe[slot].cancel();
    foe[slot]=target.animate(keyframes, {duration:dur, easing:'cubic-bezier(.2,.8,.3,1)'});
    return foe[slot];
  }catch(e){ return null; }
}
var lastFoesShakeAt=0;
var foesShakeAnim=null;
function shakeFoesOnce(){
  var now=fxNow();
  if(now-lastFoesShakeAt<300) return;
  lastFoesShakeAt=now;
  var fw=el('foes'); if(!fw) return;
  if(fxLiteActive()){
    /* 軽量モード：小さなシェイクだけWAAPIで（transformのみ・要素追加なし） */
    if(fw.animate){
      try{
        if(foesShakeAnim) foesShakeAnim.cancel();
        foesShakeAnim=fw.animate([
          {transform:'translate(0,0)'},
          {transform:'translate(-3px,1px)', offset:.25},
          {transform:'translate(3px,-1px)', offset:.5},
          {transform:'translate(-2px,0)', offset:.75},
          {transform:'translate(0,0)'}
        ], {duration:240, easing:'linear'});
      }catch(e){}
    }
    return;
  }
  fw.classList.remove('shake'); void fw.offsetWidth; fw.classList.add('shake');
  scheduleFxCleanup({node:null, at:0, onRemove:function(){ fw.classList.remove('shake'); }},360);
}
var lastLiteHitSeAt=0;
var liteHitSeFlip=false;
function liteHitSE(withSweep){
  /* 軽量モードの打撃音：掃引＋低音の「ドスッ」。120msに1回まで */
  var now=fxNow();
  if(now-lastLiteHitSeAt<120) return;
  lastLiteHitSeAt=now;
  liteHitSeFlip=!liteHitSeFlip;
  if(withSweep) sweepNoise(0.13,0.28, liteHitSeFlip?3600:2800, 600, 'bandpass');
  tone(liteHitSeFlip?92:78,'sine',0.13,0.24,null,38);
  noiseBurst(0.06,0.16,700,'lowpass');
}
function dmgFloat(foe, num, color){
  if(!foe.el||!foe.alive) return; /* 倒した敵に数字を出して再表示させない */
  if(fxLiteActive()){
    /* 敵ごとに合計1つ。同じ要素のテキスト更新だけで、新規DOMもタイマも増やさない。
       650ms以上間が空いたら次の行動として合計をリセットする
       （全体技の波間隔は約370msなので技の間は合計が積み上がる） */
    var now=fxNow();
    if(!foe._liteDmg||!foe._liteDmg.parentNode){
      var s=document.createElement('span'); s.className='dmgnum lite';
      s.style.left='40%'; s.style.top='6px';
      foe.el.appendChild(s);
      foe._liteDmg=s; foe._liteDmgTotal=0; foe._liteDmgAt=0;
      foe._liteDmgEntry={node:s, at:0, onRemove:function(){
        if(foe._liteDmg===s){ foe._liteDmg=null; foe._liteDmgTotal=0; }
      }};
    }
    if(now-foe._liteDmgAt>650) foe._liteDmgTotal=0;
    foe._liteDmgAt=now;
    if(typeof num==='number'){
      foe._liteDmgTotal+=num;
      foe._liteDmg.textContent=foe._liteDmgTotal;
    } else {
      foe._liteDmgTotal=0;
      foe._liteDmg.textContent=num;
    }
    foe._liteDmg.style.color=color||'#ffd34d';
    /* 合計数字は同じ要素のまま、波ごとにポップ＋白フラッシュさせる。
       敵10体以上の波では半数ずつ交互にポップ（第7弾） */
    if(!waveThinnedOut(foe)) liteAnim(foe, '_liteDmgAnim', foe._liteDmg, [
      {transform:'translateY(4px) scale(1.55)'},
      {transform:'translateY(-3px) scale(1.12)', offset:.35},
      {transform:'translateY(0) scale(1)'}
    ], 230);
    scheduleFxCleanup(foe._liteDmgEntry, 950);
    return;
  }
  if(!foe._dmgEls) foe._dmgEls=[];
  while(foe._dmgEls.length>=5){
    var o=foe._dmgEls.shift();
    if(o.parentNode) o.remove();
  }
  var s2=document.createElement('span'); s2.className='dmgnum'; s2.textContent=num;
  s2.style.color=color||'#ffd34d'; s2.style.left='40%'; s2.style.top='6px';
  foe.el.style.position='relative'; foe.el.appendChild(s2);
  foe._dmgEls.push(s2);
  scheduleFxCleanup({node:s2, at:0, onRemove:function(){
    var i=foe._dmgEls.indexOf(s2); if(i>=0) foe._dmgEls.splice(i,1);
  }},950);
}
function aliveFoes(){ return battle.foes.filter(function(f){ return f.alive; }); }
function firstFoe(){ var a=aliveFoes(); return a.length?a[0]:null; }
function randomAliveFoe(){ var a=aliveFoes(); return a.length? a[Math.floor(Math.random()*a.length)] : null; }

function foeByIndex(idx){
  if(!battle) return null;
  if(idx==null) return firstFoe();
  var f=battle.foes[idx];
  return (f&&f.alive)? f : firstFoe();
}
function clearTargeting(){
  if(!battle) return;
  battle.pendingTarget=null;
  var w=el('foes'); if(w) w.classList.remove('targeting');
  if(battle.foes) battle.foes.forEach(function(f){ if(f.el) f.el.classList.remove('targetable'); });
}

function showTargetSelect(m, baseCmd, backFn){
  if(!battle||battle.over) return;
  var alive=aliveFoes();
  if(alive.length<=1){
    baseCmd.targetIdx=alive.length? battle.foes.indexOf(alive[0]) : 0;
    setCmd(baseCmd); return;
  }
  battle.pendingTarget={member:m, cmd:baseCmd, back:backFn||null};
  var what=(baseCmd.type==='waza'&&baseCmd.waza)? '『'+baseCmd.waza.name+'』' : 'たたかう';
  el('cmdtitle').textContent='🎯 '+m.name+' ― '+what+' の対象を選べ';
  var c=el('cmds'); c.innerHTML='';
  battle.foes.forEach(function(f, idx){
    if(!f.alive) return;
    var b=cmdBtn('🎯 '+f.name, '', function(){ chooseTarget(idx); });
    b.classList.add('targetpick');
    if(f.boss) b.classList.add('boss');
    c.appendChild(b);
  });
  c.appendChild(cmdBtn('↩ もどる','',function(){
    clearTargeting();
    if(backFn) backFn(); else showMainCommands(m);
  }));
  var w=el('foes'); if(w) w.classList.add('targeting');
  battle.foes.forEach(function(f){ if(f.el&&f.alive) f.el.classList.add('targetable'); });
}
function chooseTarget(idx){
  if(!battle||!battle.pendingTarget) return;
  var cmd=battle.pendingTarget.cmd;
  cmd.targetIdx=idx;
  clearTargeting();
  setCmd(cmd);
}

function unlearnedWaza(m){ if(m.noWaza) return []; var pool=JOB_WAZA[m.jobId]||[]; return pool.filter(function(w){ return !m.waza.some(function(x){ return x.id===w.id; }); }); }

async function showCutin(m, w){
  var c=el('cutin'); if(!c) return;
  noteStage('カットイン開始前');
  /* カットイン軽量化（第6弾）：v7の落下は波開始前＝カットイン表示中だった。
     従来カットインは全画面グラデーション3層＋帯の巨大box-shadow＋
     顔SVGへのdrop-shadow3重＋技名のblur/scale3.1アニメーション＋
     text-shadow5層など、iOS Safariのコンポジット負荷が集中していた。
     オート戦闘中・全体多段技・敵7体以上では簡素版（ctlite）にし、
     手動・通常技では従来の見た目を維持する */
  /* v13：昔の見た目へ段階的に戻す。敵10体以上だけ簡素版（ctlite）、
     オート・全体多段技・敵7〜9体は中間版（ctmid：グラデーション・
     フラッシュ・影・膨張を控えめに戻す）、それ以外は従来のフル演出。
     クラッシュの主因だった常駐PCMは場面別縮小で抑えたままにする */
  var foeN=(battle&&battle.foes)?battle.foes.length:0;
  var ctLite=foeN>=10;
  var ctMid=!ctLite&&!!((typeof autoBattle!=='undefined'&&autoBattle)
    || (w.all&&(w.hits||1)>1)
    || foeN>=7);
  var kind=wazaFxKind(w);
  var tier=w.broken?'broken':(w.rare?'rare':'normal');
  var dur=w.broken?1500:(w.rare?1150:780);
  c.className='';
  c.classList.add(tier); c.classList.add(kind);
  if(ctLite) c.classList.add('ctlite'); else if(ctMid) c.classList.add('ctmid');
  c.style.setProperty('--ctdur',(dur/1000)+'s');
  var len=(w.name||'').length||5;
  var fs=len<=4?124:(len<=6?108:(len<=8?90:(len<=10?76:62)));

  var vw=window.innerWidth||390;
  var wide=vw>=700;
  var spW=wide? Math.min(vw*0.26,260) : Math.min(vw*0.40,150);
  if(w.broken) spW*=1.12;
  if(ctLite) spW=Math.min(spW, wide?150:104);
  else if(ctMid) spW=Math.min(spW, wide?200:128);
  c.style.setProperty('--ctsp',Math.round(spW)+'px');
  var avail=wide? (vw-spW-vw*0.10) : vw*0.94;
  var fsFit=Math.floor(avail/(len*1.07));
  fs=Math.max(20, Math.min(fs, fsFit));
  c.style.setProperty('--ctfs',fs+'px');
  var faceEl=el('cutinface');
  if(faceEl) faceEl.innerHTML=partyFace(m.kind, m.appearance).replace('<rect x="0" y="0" width="64" height="64" fill="#241b3d"/>','');
  var cols=FX_COLORS[kind]||FX_COLORS.slash;
  c.style.setProperty('--cutc', w.broken? '#ff3d2e' : cols[1]);
  el('cutinuser').textContent=m.name+'（'+m.cls+'）';
  el('cutinlabel').textContent=w.broken?'― 壊 れ 技 ―':(w.rare?'― 伝 説 奥 義 ―':'― 技 ―');
  el('cutintxt').textContent=w.name;
  el('cutindesc').textContent=wazaTaunt(w);
  c.classList.remove('show'); void c.offsetWidth; c.classList.add('show');
  noteStage('カットイン表示中');

  sweepNoise(0.22,0.30,4200,500,'bandpass');
  if(w.broken){ seSpark(); if(AC){ tone(98,'sawtooth',0.55,0.22,null,46); tone(65,'sine',0.6,0.26,null,32); } }
  else if(w.rare){ seSpark(); }
  else if(AC){ tone(196,'sawtooth',0.18,0.10,null,147); }
  await wait(dur);
  c.classList.remove('show');
  /* カットインの顔SVGは表示後に破棄する（次の技で作り直す。保持しない） */
  if(faceEl) faceEl.innerHTML='';
  noteStage('カットイン終了・波開始前');
}
function showSparkPop(m, w){
  var pop=el('sparkpop'); if(!pop) return;
  el('sparktxt').textContent=m.name+' ― 『'+w.name+'』';
  pop.classList.remove('show'); void pop.offsetWidth; pop.classList.add('show');
}
function trySpark(m, chance){
  if(m.noWaza) return null;
  if(m.waza.length>=6) return null;
  var unl=unlearnedWaza(m);
  if(!unl.length) return null;

  var eff=Math.min(0.88, chance*(m.sparkMult||1)*DIFF().sparkMult);
  if(Math.random()>=eff) return null;

  var D=DIFF();

  var brokenWeight=(m.waza.length===5 && D.lastBrokenW!=null)? D.lastBrokenW : D.brokenW;
  var bag=[]; unl.forEach(function(w){ var n=w.broken?brokenWeight:(w.rare?D.rareW:10); for(var i=0;i<n;i++) bag.push(w); });
  var w=bag[Math.floor(Math.random()*bag.length)];
  m.waza.push(w); seSpark(); showSparkPop(m,w);
  if(w.broken) blog('💡💥 <b>'+m.name+'</b> に 禁断の天啓が走った！！！ まさかの <b style="color:#ff5d73">壊れ技『'+w.name+'』</b> を閃いた！！（習得 '+m.waza.length+'/6）','gold');
  else if(w.rare) blog('💡💡 <b>'+m.name+'</b> に 天啓が走った！！ まさかの伝説技 <b style="color:var(--gold)">『'+w.name+'』</b> を いきなり閃いた！！！（習得 '+m.waza.length+'/6）','gold');
  else blog('💡 <b>'+m.name+'</b> は 戦いの最中に <b style="color:var(--gold)">『'+w.name+'』</b> を 閃いた！（習得 '+m.waza.length+'/6）','gold');
  return w;
}
function hitFoeVisual(f){
  if(!f.el||!f.alive) return; /* 倒した敵をのけぞらせて再表示させない */
  if(fxLiteActive()){
    if(waveThinnedOut(f)){ f._liteFlip=!f._liteFlip; return; }
    /* 軽量モードでも「当たった感」は残す：敵カードの短いのけぞり（transformのみ）と、
       敵10体以下では短い白点滅。要素・タイマは増やさない */
    f._liteFlip=!f._liteFlip;
    var dx=f._liteFlip? 5 : -5;
    liteAnim(f, '_liteRecoilAnim', f.el, [
      {transform:'translate(0,0) rotate(0deg) scale(1)'},
      {transform:'translate('+dx+'px,-3px) rotate('+(f._liteFlip?1.6:-1.6)+'deg) scale(.965)', offset:.32},
      {transform:'translate('+(-dx/2)+'px,1px) rotate(0deg) scale(.99)', offset:.62},
      {transform:'translate(0,0) rotate(0deg) scale(1)'}
    ], 210);
    /* v13：白点滅と膨張を段階的に復活。敵9体以下では .pic の膨張
       （transform）と短い白点滅（hitflashクラス）を戻す。
       敵10体以上（波の間引き対象）では従来どおり出さない */
    if(!battle||!battle.foes||battle.foes.length<=9){
      var pic=f.picEl||(f.picEl=f.el.querySelector('.pic'));
      if(pic) liteAnim(f, '_litePopAnim', pic, [
        {transform:'scale(1)'},
        {transform:'scale(1.13)', offset:.3},
        {transform:'scale(.97)', offset:.62},
        {transform:'scale(1)'}
      ], 230);
      f.el.classList.add('hitflash');
      if(!f._flashEntry) f._flashEntry={node:null, at:0, onRemove:function(){ if(f.el) f.el.classList.remove('hitflash'); }};
      scheduleFxCleanup(f._flashEntry,170);
    }
    return;
  }
  f.el.classList.add('hit');
  if(!f._hitEntry) f._hitEntry={node:null, at:0, onRemove:function(){ if(f.el) f.el.classList.remove('hit'); }};
  scheduleFxCleanup(f._hitEntry,320);
}
function flashFoeVisual(f){
  if(!f.el||!f.alive||fxLiteActive()) return; /* 軽量モードの点滅は hitFoeVisual 側でまとめて行う */
  f.el.classList.add('hitflash');
  if(!f._flashEntry) f._flashEntry={node:null, at:0, onRemove:function(){ if(f.el) f.el.classList.remove('hitflash'); }};
  scheduleFxCleanup(f._flashEntry,170);
}

function wazaFxKind(w){
  if(!w) return 'slash';
  if(w.fxKind) return w.fxKind;
  var id=w.id||'';
  if(FX_KIND_BY_ID[id]) return FX_KIND_BY_ID[id];
  if(id.indexOf('rai')>=0||id==='kougeki') return 'thunder';
  if(id.indexOf('hyou')>=0) return 'ice';
  if(id.indexOf('doku')>=0) return 'poison';
  if(id.indexOf('kage')>=0||id.indexOf('oboro')>=0||id.indexOf('phantom')>=0) return 'shadow';
  if(id.charAt(0)==='p'||id.indexOf('danzai')>=0||id.indexOf('seraph')>=0||id.indexOf('seigeki')>=0) return 'holy';
  if(id.indexOf('arashi')>=0||id.indexOf('hayate')>=0||id.indexOf('senpuu')>=0) return 'wind';
  if(id.indexOf('meteor')>=0||id.indexOf('abyss')>=0) return 'meteor';
  if(id.indexOf('bakuen')>=0||id.indexOf('endan')>=0) return 'fire';
  if(w.magic) return 'fire';
  if(id.indexOf('ryuu')>=0||id.indexOf('tenha')>=0||w.mult>=3) return 'dragon';
  return 'slash';
}

function spawnLiteFX(f, kind, cols){
  /* 軽量モード：敵ごとにコンテナ＋主役1個を再利用し続ける（波ごとの新規DOMなし）。
     動きはWAAPIで張り替え、斬撃は波ごとに振る方向を交互に変える。
     粒子0個。タイマは共有キューで寿命を延ばすだけ */
  var pic=f.picEl||(f.picEl=f.el.querySelector('.pic')); if(!pic) return;
  if(!f._liteFx||!f._liteFx.parentNode){
    var fx=document.createElement('div'); fx.className='wazafx lite';
    var ch0=document.createElement('div');
    fx.appendChild(ch0);
    pic.appendChild(fx);
    f._liteFx=fx; f._liteFxChild=ch0;
    f._liteFxEntry={node:fx, at:0, onRemove:function(){ if(f._liteFx===fx){ f._liteFx=null; f._liteFxChild=null; } }};
  }
  var box=f._liteFx, child=f._liteFxChild;
  box.style.setProperty('--fxc', cols[1]);
  child.removeAttribute('style');
  var flip=!!f._liteFlip; /* hitFoeVisual 側で波ごとに反転する */
  var kf=null, dur=300;
  if(kind==='thunder'){ child.className='bolt';
    kf=[{opacity:1},{opacity:.15,offset:.3},{opacity:1,offset:.55},{opacity:0}]; dur=320;
  } else if(kind==='holy'){ child.className='pillar'; child.style.left='41%';
    kf=[{opacity:0,transform:'translateY(26%) scaleX(.4)'},{opacity:.95,offset:.3},{opacity:0,transform:'translateY(-8%) scaleX(1.3)'}]; dur=430;
  } else if(kind==='fire'){ child.className='flame';
    kf=[{opacity:0,transform:'translate(-50%,-50%) scale(.25) rotate(-6deg)'},{opacity:1,offset:.22},{opacity:0,transform:'translate(-50%,-54%) scale(1.3) rotate(5deg)'}]; dur=440;
  } else if(kind==='ice'){ child.className='shard'; child.style.left='42%'; child.style.top='30%';
    kf=[{opacity:0,transform:'translateY(-46px) rotate(0deg) scale(.4)'},{opacity:1,offset:.25},{opacity:0,transform:'translateY(30px) rotate(160deg) scale(1.15)'}]; dur=410;
  } else if(kind==='wind'){ child.className='streak'; child.style.top='44%';
    kf=flip
      ? [{opacity:0,transform:'translateX(46%)'},{opacity:1,offset:.25},{opacity:0,transform:'translateX(-40%)'}]
      : [{opacity:0,transform:'translateX(-46%)'},{opacity:1,offset:.25},{opacity:0,transform:'translateX(40%)'}];
    dur=350;
  } else if(kind==='meteor'){ child.className='star'; child.style.left='16%'; child.style.top='8%';
    kf=[{opacity:0,transform:'rotate(38deg) translateX(58%)'},{opacity:1,offset:.2},{opacity:0,transform:'rotate(38deg) translateX(-52%)'}]; dur=390;
  } else if(kind==='poison'){ child.className='bubble'; child.style.width='30px'; child.style.height='30px'; child.style.left='38%'; child.style.top='44%'; child.style.setProperty('--c', cols[1]);
    kf=[{opacity:0,transform:'translateY(26px) scale(.5)'},{opacity:.95,offset:.3},{opacity:0,transform:'translateY(-52px) scale(1.2)'}]; dur=490;
  } else if(kind==='punch'){ child.className='pflash big';
    kf=[{opacity:0,transform:'translate(-50%,-50%) scale(.25)'},{opacity:1,offset:.25},{opacity:0,transform:'translate(-50%,-50%) scale(1.4)'}]; dur=300;
  } else { child.className=(kind==='shadow')? 'slash dark' : 'slash';
    /* 斬撃は波ごとに斜め下／斜め上を交互に振る */
    kf=flip
      ? [{opacity:0,transform:'rotate(26deg) translateX(72%) scaleX(.5)'},{opacity:1,offset:.18},{opacity:1,offset:.55},{opacity:0,transform:'rotate(26deg) translateX(-48%) scaleX(1.2)'}]
      : [{opacity:0,transform:'rotate(-34deg) translateX(-72%) scaleX(.5)'},{opacity:1,offset:.18},{opacity:1,offset:.55},{opacity:0,transform:'rotate(-34deg) translateX(48%) scaleX(1.2)'}];
    dur=290;
  }
  if(!liteAnim(f, '_liteFxAnim', child, kf, dur)){
    /* WAAPIが無い環境向け：クラス張り替えでCSSアニメーションを再始動 */
    var cn=child.className; child.className=''; void child.offsetWidth; child.className=cn;
  }
  shakeFoesOnce();
  scheduleFxCleanup(f._liteFxEntry, 560);
}
function spawnWazaFX(f, w){
  if(!f||!f.el||!f.alive) return; /* 倒した敵にFXを付けて再表示させない */
  var pic=f.picEl||(f.picEl=f.el.querySelector('.pic')); if(!pic) return;
  var kind=wazaFxKind(w), cols=FX_COLORS[kind]||FX_COLORS.slash;
  if(fxLiteActive()){ spawnLiteFX(f, kind, cols); return; }
  var crowd=fxCrowdScale();
  var fx=document.createElement('div'); fx.className='wazafx';
  fx.style.setProperty('--fxc', cols[1]);
  function addSlash(dark, cls){
    var sl=document.createElement('div'); sl.className='slash'+(cls?' '+cls:'')+(dark?' dark':''); fx.appendChild(sl); return sl;
  }
  function addRing(){ var r=document.createElement('div'); r.className='ring'; fx.appendChild(r); return r; }

  if(kind==='thunder'){
    var b=document.createElement('div'); b.className='bolt'; fx.appendChild(b);
    var b2=document.createElement('div'); b2.className='bolt'; b2.style.left='58%'; b2.style.width='8%'; b2.style.animationDelay='.07s'; fx.appendChild(b2);
  }
  else if(kind==='holy'){
    [30,52].forEach(function(L,i2){ var pl=document.createElement('div'); pl.className='pillar'; pl.style.left=L+'%'; pl.style.animationDelay=(i2*0.07)+'s'; fx.appendChild(pl); });
    addRing();
  }
  else if(kind==='fire'){
    var fl=document.createElement('div'); fl.className='flame'; fx.appendChild(fl); addRing();
  }
  else if(kind==='ice'){
    for(var sh=0;sh<Math.max(3,Math.round(6*crowd));sh++){ var sd=document.createElement('div'); sd.className='shard';
      sd.style.left=(12+Math.random()*66)+'%'; sd.style.top=(6+Math.random()*46)+'%';
      sd.style.setProperty('--rot',(90+Math.random()*160)+'deg'); sd.style.animationDelay=(sh*0.045)+'s'; fx.appendChild(sd); }
    addRing();
  }
  else if(kind==='wind'){
    for(var st=0;st<Math.max(3,Math.round(4*crowd));st++){ var sk=document.createElement('div'); sk.className='streak';
      sk.style.top=(18+st*19+Math.random()*6)+'%'; sk.style.animationDelay=(st*0.06)+'s'; fx.appendChild(sk); }
  }
  else if(kind==='meteor'){
    for(var mt=0;mt<2;mt++){ var sr=document.createElement('div'); sr.className='star';
      sr.style.left=(8+mt*22)+'%'; sr.style.top=(-4+mt*16)+'%'; sr.style.animationDelay=(mt*0.09)+'s'; fx.appendChild(sr); }
    addRing();
  }
  else if(kind==='poison'){
    for(var bb=0;bb<Math.max(3,Math.round(7*crowd));bb++){ var bu=document.createElement('div'); bu.className='bubble';
      var bsz=10+Math.random()*20; bu.style.width=bsz+'px'; bu.style.height=bsz+'px';
      bu.style.left=(16+Math.random()*62)+'%'; bu.style.top=(38+Math.random()*34)+'%';
      bu.style.setProperty('--c', cols[bb%2?1:2]); bu.style.animationDelay=(bb*0.05)+'s'; fx.appendChild(bu); }
  }
  else if(kind==='shadow'){
    addSlash(true,''); var s2a=addSlash(true,'s2'); var s3a=addSlash(true,'s3');
  }
  else {
    var n=(w&&w.hits>1)?2:((w&&w.mult>=2.3)?3:2);
    for(var s=0;s<n;s++){ addSlash(false, s===1?'s2':(s===2?'s3':'')); }
    if(kind==='dragon') addRing();
  }
  var pn=Math.max(4, Math.round(((w&&(w.all||w.mult>=2.3))?18:(kind==='poison'||kind==='shadow'?8:12))*crowd));
  for(var i=0;i<pn;i++){
    var p=document.createElement('span'); p.className='pt';
    var ang=Math.random()*Math.PI*2, dist=44+Math.random()*62;
    p.style.setProperty('--dx', Math.cos(ang)*dist+'px');
    p.style.setProperty('--dy', Math.sin(ang)*dist+'px');
    p.style.setProperty('--c', cols[i%cols.length]);
    p.style.animationDelay=(Math.random()*0.08)+'s';
    fx.appendChild(p);
  }
  pic.appendChild(fx);
  flashFoeVisual(f);
  registerFx(fx,760);
  if(kind==='meteor'||(w&&(w.all||w.mult>=2.3))) shakeFoesOnce();
}

function spawnPunchFX(f, crit, big){
  if(!f||!f.el||!f.alive) return; /* 倒した敵にFXを付けて再表示させない */
  var pic=f.picEl||(f.picEl=f.el.querySelector('.pic')); if(!pic) return;
  if(fxLiteActive()){
    /* 軽量モード：再利用する閃光1個だけ（放射線・粒子なし。
       のけぞり・点滅は applyDamage 側の hitFoeVisual が付ける） */
    spawnLiteFX(f, 'punch', [null, crit? '#ffe14d' : '#ffb300']);
    return;
  }
  var fx=document.createElement('div'); fx.className='wazafx';
  fx.style.setProperty('--fxc', crit? '#ffe14d' : '#ffb300');
  var fl=document.createElement('div'); fl.className='pflash'+(big?' big':''); fx.appendChild(fl);
  var lines=(crit||big)?10:7;
  for(var i=0;i<lines;i++){
    var ln=document.createElement('div'); ln.className='pline';
    ln.style.setProperty('--rot', Math.round(i/lines*360+Math.random()*22)+'deg');
    ln.style.animationDelay=(Math.random()*0.03)+'s';
    fx.appendChild(ln);
  }
  var r=document.createElement('div'); r.className='ring'; fx.appendChild(r);
  var pn=Math.max(4, Math.round((big?16:10)*fxCrowdScale()));
  for(var p=0;p<pn;p++){
    var pt=document.createElement('span'); pt.className='pt';
    var ang=Math.random()*Math.PI*2, dist=40+Math.random()*(big?84:56);
    pt.style.setProperty('--dx', Math.cos(ang)*dist+'px');
    pt.style.setProperty('--dy', Math.sin(ang)*dist+'px');
    pt.style.setProperty('--c', ['#ffffff','#ffd34d','#ff8a2a'][p%3]);
    fx.appendChild(pt);
  }
  pic.appendChild(fx);
  flashFoeVisual(f);
  f.el.classList.remove('punchjolt'); void f.el.offsetWidth; f.el.classList.add('punchjolt');
  if(!f._joltEntry) f._joltEntry={node:null, at:0, onRemove:function(){ if(f.el) f.el.classList.remove('punchjolt'); }};
  scheduleFxCleanup(f._joltEntry,320);
  registerFx(fx,720);
}
function playWazaSE(w){
  if(fxLiteActive()){
    /* 軽量モード：波ごとに掃引＋低音の打撃音（遅延タイマなし・ボイス上限内） */
    liteHitSE(true);
    return;
  }
  var kind=wazaFxKind(w);
  if(kind==='slash'||kind==='dragon') seWazaSlash(w.mult>=2.3||kind==='dragon');
  else if(kind==='shadow') seWazaMagic('shadow');
  else seWazaMagic(kind);
}
/* 全体攻撃の1波分をまとめて処理するための集約用フラグ。
   波の間はHPバー更新を最後の1回に寄せ、撃破ログも波ごとに1行へ集約する。 */
var foeBarsDeferred=0;
var deathBatch=null;
var suppressLiteHitSe=false; /* 全体多段技の波中は playWazaSE 側だけ鳴らす */
/* 第7弾：敵10体以上の全体多段技では、斬撃・のけぞり・数字ポップを
   波ごとに半数ずつ交互に出す（-1=間引きなし、0/1=その偶奇の敵だけ）。
   ダメージ・HPバー・合計数字の更新自体は全員分行う */
var waveThinParity=-1;
function waveThinnedOut(f){
  if(waveThinParity<0||!battle||!battle.foes) return false;
  var i=battle.foes.indexOf(f);
  return i>=0 && (i%2)!==waveThinParity;
}
function flushDeathBatch(){
  if(!deathBatch||!deathBatch.length){ deathBatch=null; return; }
  var names=deathBatch; deathBatch=null;
  seDie();
  blog(names.join('、')+' を たおした！','good');
}
function applyDamage(f, dmg, color){
  f.hp-=dmg; hitFoeVisual(f); dmgFloat(f,dmg,color);
  /* 軽量モードの通常攻撃・単体技でも着弾の音を出す（全体技の波では
     playWazaSE 側と120msスロットルで重ならない） */
  if(fxLiteActive()&&!suppressLiteHitSe) liteHitSE(false);
  if(f.hp<=0&&f.alive){
    f.alive=false;
    if(deathBatch) deathBatch.push(f.name);
    else { seDie(); blog(f.name+' を たおした！','good'); }
  }
  if(!foeBarsDeferred) updateFoeBars();
}

async function applyWazaPost(m, w, targetIdx){
  if(!w||!battle||battle.over) return;

  if(w.buff){
    m.buffAll=(m.buffAll||0)+2;
    m.buffTurns=3;
    blog('🛡 '+m.name+' の <b>防御・技防・魔防</b> が上がった！（3ターン持続／累計 +'+m.buffAll+'）','good');
    renderParty(-1);
    await wait(280);
  }

  if(w.healAfter){
    var cands=party.filter(function(x){ return x.alive&&x.hp<x.maxHp; });
    if(cands.length){
      var tgt=cands[Math.floor(Math.random()*cands.length)];
      var amt=w.healAfter+Math.floor(Math.random()*7);
      tgt.hp=Math.min(tgt.maxHp, tgt.hp+amt); seHeal();
      blog('✚ '+m.name+' の技の余光が '+tgt.name+' を癒した。HP <b>'+amt+'</b> 回復！','good');
      renderParty(-1); showHealFx(party.indexOf(tgt), amt);
      await wait(450);
    }
  }

  if(w.regenAfter){
    var rc=party.filter(function(x){ return x.alive; });
    if(rc.length){
      var rt=rc[Math.floor(Math.random()*rc.length)];
      rt.regenTurns=2; rt.regenAmt=6;
      blog('✚ '+rt.name+' に <b>継続回復</b> が宿った（2ターンの間、毎ターン回復）','good');
      renderParty(-1); flashHealScreen();
      await wait(350);
    }
  }

  if(w.stealTreasure&&aliveFoes().length&&Math.random()<0.5){
    var st=gainTreasure(); seChest();
    blog('💰 '+m.name+' は 敵から 財宝 <b style="color:var(--gold)">『'+st.name+'』</b>（'+st.tier+'）を盗み取った！ 換金はクリア時のお楽しみ。','gold');
    renderParty(-1);
    await wait(350);
  }

  if(w.stun){
    if(w.all){
      var stunnedNames=[], immuneShown=false;
      aliveFoes().slice().forEach(function(sf2){
        if(sf2.trueBoss){ if(!immuneShown){ immuneShown=true; blog('🌑 '+sf2.name+' には <b>行動不能が効かない</b>！ 終焉神の意思は、何者にも縫い止められない！','bad'); } return; }
        if(Math.random()<stunRateFor(sf2,0.4)){ sf2.stun=true; stunnedNames.push(sf2.name); }
      });
      if(stunnedNames.length) blog('💫 '+stunnedNames.join('、')+' は <b>行動不能</b> になった！ 次の行動を封じた！','gold');
      if(stunnedNames.length||immuneShown) await wait(300);
    } else {
      var sf=foeByIndex(targetIdx);
      if(sf&&sf.trueBoss){
        blog('🌑 '+sf.name+' には <b>行動不能が効かない</b>！ 終焉神の意思は、何者にも縫い止められない！','bad');
        await wait(300);
      } else if(sf&&Math.random()<stunRateFor(sf,0.4)){
        sf.stun=true;
        blog('💫 '+sf.name+' は <b>行動不能</b> になった！ 次の行動を封じた！','gold');
        await wait(300);
      }
    }
  }
}

async function ninjaFastAttack(m, targetIdx){
  if(!battle||battle.over||!m.alive) return;
  var f=(targetIdx==null)? randomAliveFoe() : foeByIndex(targetIdx); if(!f) return;
  blog('💨 '+m.name+' の <b>ファストアタック</b>！ 間髪入れず追撃！','gold');
  seSlash(); await wait(240);
  spawnWazaFX(f,{mult:1,hits:1});
  var dmg=Math.max(1, Math.round((m.atk*(m.atkMult||1) - f.def + Math.random()*5)));
  applyDamage(f, dmg);
  blog('　'+f.name+' に <b>'+dmg+'</b> のダメージ！');
  if(f.alive&&f.trueBoss){ blog('🌑 しかし '+f.name+' には <b>行動不能が効かない</b>！ 終焉神の意思は、何者にも縫い止められない！','bad'); }
  else if(f.alive&&!f.stun){
    if(Math.random()<stunRateFor(f,NINJA_FAST_STUN_RATE)){ f.stun=true; blog('💫 '+f.name+' は ファストアタックで <b>行動不能</b> になった！ 次の行動を封じた！','gold'); }
    else { blog('　しかし '+f.name+' は 身をかわし、<b>行動不能にはならなかった</b>！'); }
  }
  await wait(300);
}

async function warriorFollowAttack(m, targetIdx){
  if(!battle||battle.over||!m.alive||!aliveFoes().length) return;
  var f=foeByIndex(targetIdx); if(!f) return;
  blog('⚔ '+m.name+' は たまに訪れる好機を逃さず <b>たたかう</b> で追撃！','gold');
  seSlash(); await wait(240);
  spawnWazaFX(f,{mult:1,hits:1});
  var dmg=Math.max(1, Math.round((m.atk - f.def + Math.random()*5)));
  if(Math.random()<0.12){ dmg=Math.round(dmg*1.7); blog('　クリティカルの いちげき！','gold'); }
  applyDamage(f, dmg);
  blog('　'+f.name+' に <b>'+dmg+'</b> のダメージ！');
  await wait(300);
}
async function doWazaHit(m, w, targetIdx){
  noteAction(m.name+' の技『'+w.name+'』'+(w.all?'（全体'+(w.hits||1)+'波）':((w.hits||1)>1?'（'+w.hits+'連撃）':'')));
  await showCutin(m, w);
  var baseAtk=m.atk+(w.magic?9:0);

  var doubleRate=w.broken? (m.wazaDoubleBroken||m.wazaDouble||0) : (m.wazaDouble||0);
  var wazaDoubled=!!(doubleRate&&Math.random()<doubleRate);
  var effMult=w.mult*(m.wazaMult||1)*(wazaDoubled?2:1);
  if(wazaDoubled) blog('⚔ '+m.name+' の力がほとばしった！ この技は <b>威力2倍</b>！','gold');
  var fxCol=(wazaFxKind(w)==='thunder')?'#a8e2ff':(w.magic?'#ffe98a':'#ffd34d');
  /* 軽量モード判定：全体多段技／10連撃以上／敵7体以上。
     全体多段技は敵が少なくても軽量（波の重なり自体が負荷のため） */
  var lite=!!((w.all&&(w.hits||1)>1)||(!w.all&&(w.hits||1)>=10)||(battle&&battle.foes&&battle.foes.length>=7));
  if(lite) beginFxLite();
  try{
  if(w.all){
    var waves=w.hits||1;
    blog(m.name+' の <b>'+w.name+'</b>！ '+(w.desc||''),'gold');
    var waveTotal=0;
    /* 撃破ログは技の終了時に1回へ集約。HPバーは transform 更新だけなので
       波ごとに反映し、削れていく手応えを出す（第3弾） */
    deathBatch=[]; foeBarsDeferred++;
    if(waves>1) suppressLiteHitSe=true;
    for(var wv=0; wv<waves; wv++){
      if(!aliveFoes().length) break;
      if(waves>1) noteWaveProgress(wv+1, waves);
      /* 敵10体以上は斬撃等を半数ずつ交互に（第7弾）。波間隔も少し空ける */
      waveThinParity=(waves>1&&aliveFoes().length>=10)? (wv%2) : -1;
      playWazaSE(w);
      await wait(waves>1?(waveThinParity>=0?260:200):300);
      aliveFoes().slice().forEach(function(f){
        if(!(f.trueBoss && waves>1 && wv%3!==0) && !waveThinnedOut(f)) spawnWazaFX(f, w);
        var dmg=Math.max(2, Math.round((baseAtk - f.def + Math.random()*5) * effMult));
        waveTotal+=dmg;
        applyDamage(f, dmg, fxCol);
        if(waves===1&&!lite) blog('　'+f.name+' に <b>'+dmg+'</b> のダメージ！');
      });
      updateFoeBars();
      await wait(waves>1?(waveThinParity>=0?200:150):200);
      /* 波ごとに1フレーム譲って、描画・GCに息をさせる（第5弾） */
      if(waves>1&&window.requestAnimationFrame) await new Promise(function(r){ requestAnimationFrame(r); });
    }
    suppressLiteHitSe=false; waveThinParity=-1;
    foeBarsDeferred--; flushDeathBatch(); updateFoeBars();
    if(waves>1) blog('　'+waves+'波の全体連撃 合計 <b style="color:#ff5d73">'+waveTotal+'</b> のダメージ！！','gold');
    else if(lite) blog('　敵全体に 合計 <b style="color:#ff5d73">'+waveTotal+'</b> のダメージ！！','gold');
    await applyWazaPost(m, w, targetIdx);
    if(m.extraAtk&&Math.random()<m.extraAtk) await warriorFollowAttack(m, targetIdx);
    return;
  }
  var hits=w.hits||1;
  var fast=(hits>=10);
  var totalDmg=0;
  if(fast){ deathBatch=[]; foeBarsDeferred++; }
  for(var h=0;h<hits;h++){
    var f=w.random? randomAliveFoe() : foeByIndex(targetIdx); if(!f) break;
    playWazaSE(w);
    await wait(fast?95:280);

    if(!fast || !f.trueBoss || h%3===0) spawnWazaFX(f, w);
    var dmg=Math.max(2, Math.round((baseAtk - f.def + Math.random()*5) * effMult * (hits>1&&hits<10?0.78:1)));
    totalDmg+=dmg;
    if(h===0) blog(m.name+' の <b>'+w.name+'</b>！ '+(w.desc||''),'gold');
    applyDamage(f, dmg, fxCol);
    if(fast) updateFoeBars();
    if(!fast) blog('　'+f.name+' に <b>'+dmg+'</b> のダメージ！');
    await wait(fast?85:300);
  }
  if(fast){ foeBarsDeferred--; flushDeathBatch(); updateFoeBars(); }
  if(fast) blog('　'+hits+'連撃 合計 <b style="color:#ff5d73">'+totalDmg+'</b> のダメージ！！','gold');
  await applyWazaPost(m, w, targetIdx);
  if(m.extraAtk&&Math.random()<m.extraAtk) await warriorFollowAttack(m, targetIdx);
  }finally{
    if(lite) endFxLite();
  }
}

var autoBattle=false;
var autoTimer=null;
function wazaPowerScore(w, m){
  var eff=(w.mult||1)*((m&&m.wazaMult)||1);
  var hits=w.hits||1;
  var adj=(!w.all&&hits>1&&hits<10)? 0.78 : 1;
  return eff*hits*adj;
}
function bestWazaOf(list, m){
  var best=null, bestScore=-1;
  (list||[]).forEach(function(w){
    var s=wazaPowerScore(w, m);
    var better = s>bestScore
      || (s===bestScore && w.broken && !(best&&best.broken))
      || (s===bestScore && w.rare && !(best&&(best.broken||best.rare)));
    if(better){ best=w; bestScore=s; }
  });
  return best;
}
function pickAutoTargetIdx(){
  var best=-1, bestHp=Infinity;
  if(battle) battle.foes.forEach(function(f, i){ if(f.alive&&f.hp<bestHp){ bestHp=f.hp; best=i; } });
  return best>=0? best : 0;
}
function pickAutoCommand(m){
  var targetIdx=pickAutoTargetIdx();
  if(!m||m.noWaza||!m.waza||!m.waza.length) return {type:'attack', targetIdx:targetIdx};
  var foeCount=aliveFoes().length;
  var allList=m.waza.filter(function(w){ return w.all; });
  var singleList=m.waza.filter(function(w){ return !w.all; });
  var chosen=null;
  if(foeCount>=3&&allList.length) chosen=bestWazaOf(allList, m);
  else if(singleList.length) chosen=bestWazaOf(singleList, m);
  else chosen=bestWazaOf(m.waza, m);
  if(!chosen) return {type:'attack', targetIdx:targetIdx};
  if(chosen.all||chosen.random) return {type:'waza', waza:chosen};
  return {type:'waza', waza:chosen, targetIdx:targetIdx};
}
function autoPlanLabel(m, cmd){
  if(!cmd) return 'たたかう';
  if(cmd.type==='waza'&&cmd.waza) return 'わざ『'+cmd.waza.name+'』'+(cmd.waza.all? '（全体）':'');
  return 'たたかう';
}
function updateAutoBtn(){
  var b=el('btn-auto'); if(!b) return;
  b.textContent=autoBattle? '🤖 オート ON' : '🤖 オート OFF';
  b.classList.toggle('on', autoBattle);
  b.setAttribute('aria-pressed', autoBattle? 'true':'false');
}
function showAutoCommands(m){
  var plan=pickAutoCommand(m);
  el('cmdtitle').textContent='ターン'+battle.turn+' ― 🤖 オート戦闘中：'+m.name+' は '+autoPlanLabel(m, plan);
  var c=el('cmds'); c.innerHTML='';
  var b=cmdBtn('🤖 '+autoPlanLabel(m, plan), '', function(){ setAutoBattle(false); });
  c.appendChild(b);
  if(autoTimer) clearTimeout(autoTimer);
  autoTimer=setTimeout(function(){
    autoTimer=null;
    if(!autoBattle||!battle||battle.over) return;
    if(party[battle.cur]!==m||!m.alive) return;
    setCmd(pickAutoCommand(m));
  }, 480);
}

function forceAutoOff(){
  if(!autoBattle) return;
  autoBattle=false;
  updateAutoBtn();
  if(autoTimer){ clearTimeout(autoTimer); autoTimer=null; }
  if(!battle||battle.over) return;
  blog('🤖 画面を離れたため オート戦闘を OFF にした','sys');
  var bui=el('battleui');
  if(bui&&bui.classList.contains('executing')) return;
  clearTargeting();
  nextCommand();
}
function setAutoBattle(on){
  autoBattle=!!on;
  updateAutoBtn();
  if(autoTimer){ clearTimeout(autoTimer); autoTimer=null; }
  if(!battle||battle.over) return;
  blog(autoBattle? '🤖 オート戦闘 ON ― 一番強い技で自動で戦う（敵3体以上は全体技を優先）' : '🤖 オート戦闘 OFF ― 手動操作に戻った', 'sys');
  var bui=el('battleui');
  if(bui&&bui.classList.contains('executing')) return;
  clearTargeting();
  nextCommand();
}

function maybeTrueBossPotionBlessing(){
  if(!battle||!battle.trueBoss||battle.over) return;
  if(battle.blessingTurn===battle.turn) return;
  battle.blessingTurn=battle.turn;
  if(potions>0) return;
  var n=1+Math.floor(Math.random()*3);
  var got=gainPotions(n);
  if(got<=0) return;
  blog('🌑✨ 何かしらの恩恵が降り注いだ…！ 砕けた月の残光か、深淵の気まぐれか―― <b>ポーション×'+got+'</b> を授かった！（'+potions+' / '+MAX_POTIONS+'）','gold');
  seHeal();
  var p1=el('potions'), p2=el('potions2'); if(p1) p1.textContent=potions; if(p2) p2.textContent=potions;
}
function nextCommand(){
  if(!battle||battle.over) return;
  var bui2=el('battleui'); if(bui2) bui2.classList.remove('executing');

  if(window.requestAnimationFrame) requestAnimationFrame(snapBlogAuto);
  clearTargeting();
  maybeTrueBossPotionBlessing();

  while(battle.cur<party.length&&!party[battle.cur].alive) battle.cur++;
  if(battle.cur>=party.length){ executeTurn(); return; }
  renderParty(battle.cur);
  if(autoBattle){ showAutoCommands(party[battle.cur]); return; }
  showMainCommands(party[battle.cur]);
}

function prevCmdIndex(){
  if(!battle) return -1;
  for(var i=battle.cur-1;i>=0;i--){ if(party[i].alive) return i; }
  return -1;
}
function goBackCommand(){
  var p=prevCmdIndex(); if(p<0) return;
  battle.commands[p]=null; battle.cur=p; nextCommand();
}
function cmdBtn(label, sub, fn, disabled){
  var b=document.createElement('button'); b.type='button';
  b.innerHTML=label+(sub?'<small>'+sub+'</small>':'');
  if(disabled) b.disabled=true;
  b.addEventListener('click',fn); return b;
}
function showMainCommands(m){
  el('cmdtitle').textContent='ターン'+battle.turn+' ― '+m.name+'（'+m.cls+'）のコマンド？';
  var c=el('cmds'); c.innerHTML='';

  c.appendChild(cmdBtn('⚔ たたかう', '', function(){ showTargetSelect(m, {type:'attack'}, function(){ showMainCommands(m); }); }));
  if(m.noWaza){
    c.appendChild(cmdBtn('💡 わざ','', function(){}, true));
  } else {
    c.appendChild(cmdBtn('💡 わざ', '',
      function(){ showWaza(m); }, !m.waza.length));
  }
  c.appendChild(cmdBtn('🛡 ぼうぎょ','',function(){ setCmd({type:'defend'}); }));
  c.appendChild(cmdBtn('🧪 ポーション ×'+potions,'',function(){ setCmd({type:'item'}); }, potions<=0));
  c.appendChild(cmdBtn('💨 にげる','',function(){ tryFlee(m); }));
  c.appendChild(cmdBtn('↩ もどる','',function(){ goBackCommand(); }, prevCmdIndex()<0));
}
function showWaza(m){
  el('cmdtitle').textContent=m.name+' の わざ？';
  var c=el('cmds'); c.innerHTML='';
  m.waza.forEach(function(w){
    var label=(w.broken?'🔥【壊れ技】':(w.rare?'✦【伝説】':'💡 '))+w.name;

    var b=cmdBtn(label, wazaSpecShort(w, m.wazaMult), function(){
      if(w.all||w.random){ setCmd({type:'waza', waza:w}); }
      else showTargetSelect(m, {type:'waza', waza:w}, function(){ showWaza(m); });
    });
    if(w.broken) b.classList.add('broken');
    else if(w.rare){ b.style.borderColor='var(--gold)'; b.style.color='var(--gold)'; }
    c.appendChild(b);
  });
  c.appendChild(cmdBtn('↩ もどる','',function(){ showMainCommands(m); }));
}
function setCmd(cmd){
  clearTargeting();
  battle.commands[battle.cur]=cmd; battle.cur++; nextCommand();
}
function tryFlee(m){
  if(battle.noFlee){ blog(battle.trueBoss? '終焉神の千の瞳が空間ごと縫い止めている… にげることは許されない！' : (battle.doomFoe? '絶対者の結界が空間ごと封じている… にげることは許されない！' : '魔女の結界が逃げ道をふさいでいる！ にげられない！'),'bad'); setCmd({type:'defend'}); return; }
  if(Math.random()<0.55){
    blog('パーティは 闇の中へ にげだした！','sys'); seDoor();

    if(battle.mapFoe){ battle.mapFoe.alive=false; if(battle.mapFoe.mesh) battle.mapFoe.mesh.visible=false; blog('敵は 闇の中へ消え去った…','sys'); }
    setTimeout(function(){ endBattle(false); },900);
    battle.over=true;
  } else {
    blog(m.name+' は にげようとしたが、回り込まれてしまった！','bad'); seHit();
    setCmd({type:'defend'});
  }
}
function wait(ms){ return new Promise(function(r){ setTimeout(r,ms); }); }
function effDef(m){ return m.def*(m.defMult||1)+(m.buffAll||0); }

function fireChasePower(m){ return (m.fireChase||0) + ((m.lv||1)-1)*(m.fireChasePerLv||0); }
async function mageChase(m, targetIdx){
  if(!m.fireChase||!m.alive||!aliveFoes().length) return;
  await wait(380);
  var f=foeByIndex(targetIdx); if(!f) return;
  seWazaMagic('fire'); spawnWazaFX(f,{magic:true,id:'chase'});
  var d=Math.max(2, Math.round(fireChasePower(m) + Math.random()*8 - f.def/2));
  blog(m.name+' の <b>炎の魔法</b> が追撃！（威力 '+fireChasePower(m)+'）','gold');
  applyDamage(f, d, '#ff9a3c');
  blog('　'+f.name+' に <b>'+d+'</b> のダメージ！');
  await wait(260);
}
function thiefSteal(m, bonus){
  if(!m.steal||!m.alive) return;
  if(Math.random()<m.steal+(bonus?0.25:0)){
    var sg=12+Math.floor(Math.random()*30)+(bonus?25:0);
    gold+=sg; seChest();
    blog('💰 '+m.name+' は 敵の懐から <b>'+sg+' G</b> を盗んだ！（所持金 '+gold+' G）','gold');
    renderParty(-1);
  }
}

function fighterHitRange(lv){
  var lo=(lv||1)+1;
  return {min:lo, max:lo+2};
}
function fighterHits(lv){
  var r=fighterHitRange(lv);
  return r.min+Math.floor(Math.random()*(r.max-r.min+1));
}

function fighterCritMult(lv){
  var m=1.6+((lv||1)-1)*0.29;
  return Math.min(10, Math.round(m*10)/10);
}
function fighterCritLabel(lv){
  var m=fighterCritMult(lv);
  return (Math.round(m*10)/10).toString();
}
async function fighterCombo(m, targetIdx){
  var hits=fighterHits(m.lv);
  var isBig=(hits>=7), isUltra=(hits>=10);
  var fast=isBig;
  var label=isUltra? '超怒涛の'+hits+'連撃！！！' : (isBig? '怒涛の'+hits+'連撃！！' : (hits>=4? '怒涛の'+hits+'連撃！' : 'ランダム連撃'));
  noteAction(m.name+' の'+label+'（'+hits+'回攻撃）');
  blog(m.name+' の <b>'+label+'</b>（Lv'+m.lv+'／'+hits+'回攻撃）！', (isBig||hits>=4)?'gold':'');
  if(isBig||hits>=4){
    var fx=el('fighterfx'); if(fx){ fx.classList.remove('go'); void fx.offsetWidth; fx.classList.add('go'); }
    sweepNoise(0.22,0.16,500,2600,'bandpass');
    tone(120,'sine',0.14,0.22,null,50);
    if(isUltra){ flashRed(); }
  }

  var perHit=isUltra?0.62:(isBig?0.66:0.72);
  var stepWait=isUltra?105:(isBig?150:250);
  var totalDmg=0;
  if(isBig) beginFxLite(); /* 7連撃以上は軽量モード（閃光1個・合計数字1つ） */
  for(var h=0;h<hits;h++){
    var f=foeByIndex(targetIdx); if(!f) break;
    var dmg=Math.max(1, Math.round((m.atk - f.def + Math.random()*5)*perHit));
    var crit=false;

    if(Math.random()<0.1){ dmg=Math.round(dmg*fighterCritMult(m.lv)); crit=true; }
    await wait(stepWait);

    sePunch(crit);
    if(!f.trueBoss || !fast || crit || h%3===0) spawnPunchFX(f, crit, isBig||isUltra);
    totalDmg+=dmg;
    applyDamage(f, dmg);
    if(fast){ if(crit) blog('　'+(h+1)+'撃目 クリティカル！ <b>×'+fighterCritLabel(m.lv)+'倍</b> で <b>'+dmg+'</b> ダメージ！','gold'); }
    else {
      if(crit) blog('　クリティカルの いちげき！ <b>×'+fighterCritLabel(m.lv)+'倍</b>！','gold');
      blog('　'+(h+1)+'撃目！ '+f.name+' に <b>'+dmg+'</b> のダメージ！');
    }
    await wait(stepWait);
  }
  if(fast) blog('　'+hits+'連撃 合計 <b style="color:#ff5d73">'+totalDmg+'</b> のダメージ！！','gold');
  if(isBig) endFxLite();
}

function foeFxKind(sk){
  if(!sk) return 'slash';
  var n=sk.name||'';
  if(n.indexOf('雷')>=0) return 'thunder';
  if(n.indexOf('冷気')>=0||n.indexOf('氷')>=0) return 'ice';
  if(n.indexOf('毒')>=0||n.indexOf('腐')>=0||n.indexOf('血飛沫')>=0||n.indexOf('ぬるぬる')>=0) return 'poison';
  if(n.indexOf('火炎')>=0||n.indexOf('血の宴')>=0) return 'fire';
  if(n.indexOf('アビス')>=0||n.indexOf('クリスタル')>=0||n.indexOf('隕石')>=0) return 'meteor';
  if(n.indexOf('石化')>=0) return 'dragon';
  if(n.indexOf('光線')>=0||n.indexOf('光槍')>=0) return 'thunder';
  if(n.indexOf('ブレス')>=0||n.indexOf('咆哮')>=0) return 'fire';
  if(n.indexOf('審判')>=0||n.indexOf('鉄槌')>=0) return 'holy';
  if(n.indexOf('闇')>=0||n.indexOf('怨念')>=0||n.indexOf('呪')>=0||n.indexOf('魂')>=0||n.indexOf('死の')>=0||n.indexOf('爪痕')>=0||n.indexOf('糸縫い')>=0||n.indexOf('虚無')>=0||n.indexOf('宣告')>=0) return 'shadow';
  return sk.kind==='magic'? 'shadow' : 'slash';
}

var FOE_SKILL_HOLD_MS=1750;
var foeSkillHideTimer=null;
function hideFoeSkill(){
  if(foeSkillHideTimer){ clearTimeout(foeSkillHideTimer); foeSkillHideTimer=null; }
  var b=el('foeskill'); if(b) b.classList.remove('show');
}
document.addEventListener('pointerdown', function(){
  var b=el('foeskill');
  if(b && b.classList.contains('show')) hideFoeSkill();
}, true);
async function showFoeSkill(foe, sk){
  var b=el('foeskill'); if(!b||!sk) return;
  var fxk=foeFxKind(sk);
  b.className=''; b.classList.add(fxk); if(sk.kind==='magic') b.classList.add('magic');
  b.style.setProperty('--fsdur', FOE_SKILL_HOLD_MS+'ms');
  el('foeskilluser').textContent=foe.name;
  el('foeskilllabel').textContent=sk.kind==='magic'? '― 敵 の 魔 法 ―' : '― 敵 の 技 ―';
  el('foeskillname').textContent=sk.name;
  b.classList.remove('show'); void b.offsetWidth; b.classList.add('show');

  spawnWazaFX(foe, {fxKind:fxk, magic:sk.kind==='magic', mult:sk.mult||1, hits:sk.hits||1});
  playWazaSE({fxKind:fxk, magic:sk.kind==='magic', mult:sk.mult||1});
  if(sk.kind==='magic') flashRed();

  if(foeSkillHideTimer) clearTimeout(foeSkillHideTimer);
  foeSkillHideTimer=setTimeout(hideFoeSkill, FOE_SKILL_HOLD_MS);
  await wait(620);
}
function flashMemberHit(member, dmg){
  if(!member) return;

  setTimeout(function(){
    var hud=el('partyhud'); if(!hud) return;
    var idx=party.indexOf(member); if(idx<0||idx>=hud.children.length) return;
    var card=hud.children[idx]; card.classList.remove('foehit'); void card.offsetWidth; card.classList.add('foehit');
    if(dmg!=null){
      var old=card.querySelector('.memberdmg'); if(old) old.remove();
      var n=document.createElement('span'); n.className='memberdmg'; n.textContent='-'+dmg;
      card.appendChild(n);
      setTimeout(function(){ n.remove(); },1000);
    }
    setTimeout(function(){ card.classList.remove('foehit'); },760);
  },80);
}
function shakeStage(){
  var st=el('stage'); if(!st) return;
  st.classList.remove('hurtshake'); void st.offsetWidth; st.classList.add('hurtshake');
  setTimeout(function(){ st.classList.remove('hurtshake'); },420);
}

function partyHitFX(member, dmg, heavy){
  seHurt(heavy);
  flashRed();
  shakeStage();
  try{ if(navigator.vibrate) navigator.vibrate(heavy? [70,40,70] : 55); }catch(e){}
  flashMemberHit(member, dmg);
}

function foeDefUse(member, kind, hasSkill, ignoreCover){

  var cm=(!ignoreCover&&member._covering)? (member.coverDefMult||1) : 1;
  if(!hasSkill) return effDef(member)*cm;
  if(kind==='magic') return ((member.mdef||0)+(member.buffAll||0))*cm;
  return ((member.tdef||0)+(member.buffAll||0))*cm;
}
function foeDmgNote(member, kind, hasSkill){
  if(!hasSkill) return '';
  if(kind==='magic'){ if((member.mdef||0)<=3) return '（魔防が低く効いている！）'; if((member.mdef||0)>=7) return '（魔防で軽減）'; }
  else { if((member.tdef||0)<=3) return '（技防が低く効いている！）'; if((member.tdef||0)>=7) return '（技防で軽減）'; }
  return '';
}

async function trueBossAct(foe){
  noteAction(foe.name+' の行動');
  var alive=party.filter(function(m){ return m.alive; });
  if(!alive.length) return;
  var tbPhaseNow=trueBossPhaseOf(foe);
  if(tbPhaseNow===0){
    var cyc=(foe.tbCycle||0)%3; foe.tbCycle=(foe.tbCycle||0)+1;
    if(cyc===0){
      await showFoeSkill(foe, {name:'終末聖典・零頁「万象帰一ノ劫 ― 全テヲ一ニ帰ス」', kind:'magic', mult:1});
      seHurt(true); flashRed(); shakeStage();
      try{ if(navigator.vibrate) navigator.vibrate([80,40,80]); }catch(e){}
      blog('🌑 '+foe.name+' の 禁忌魔法 <b>『終末聖典・零頁「万象帰一ノ劫」』</b>！ 命の残量という概念そのものが書き換えられていく…！','bad');
      alive.forEach(function(m){
        if(m.hp>1){ m.hp=1; flashMemberHit(m, null); }
        blog('　'+m.name+' のHPが <b style="color:#ff5d73">1</b> になった！！','bad');
      });
      blog('次の攻撃を受ければ終わる…！ この隙に回復の手を打て！','bad');
    } else if(cyc===1){
      if(Math.random()<0.25){
        var healAmt=1000;
        foe.hp=Math.min(foe.maxHp, foe.hp+healAmt);
        seHeal(); dmgFloat(foe, '+'+healAmt, '#8affc1');
        blog('🌑 '+foe.name+' は 砕けた月の欠片を喰らい、<b>『戯レノ再生「月屑喰ライ」』</b>で 自らの体力を <b style="color:#8affc1">'+healAmt+'</b> 回復した！','bad');
        updateTrueBg(foe);
        await wait(500);
      } else {
        var acts=[
          '「アハハハハハハ！！ 砕ケロ、砕ケロ、スベテ砕ケロ！！」――'+foe.name+' は天を仰いで高笑いした！ 何も起きない…いや、何かが狂っている！',
          '「ギャアアアアアアアッ！！！」――意味をなさない絶叫が空間そのものを震わせた！ '+foe.name+' は叫んでいるだけだ…！',
          foe.name+' は虚空をじっと見つめ、爪で指を鳴らした。……何も起きなかった。',
          '「月ガ……月ガ足リナイ……モット、モット砕カネバ……」――'+foe.name+' は独り言を呟き続けている！'
        ];
        seWhisper();
        blog('🌑 '+pickArr(acts),'sys');
        await wait(600);
      }
    } else {
      await showFoeSkill(foe, {name:'黒陽ノ裁キ「百重ノ絶望 ― センチネル・オブ・ディスペア」', kind:'magic', mult:1});
      seHurt(true); flashRed(); shakeStage();
      try{ if(navigator.vibrate) navigator.vibrate([70,40,70]); }catch(e){}
      blog('🌑 '+foe.name+' の 魔法 <b>『黒陽ノ裁キ「百重ノ絶望」』</b>！ 黒い陽が全員を等しく焼く――防御も魔防も関係ない、<b>100の固定ダメージ</b>！！','bad');
      alive.forEach(function(m){
        m.hp-=100; flashMemberHit(m, 100);
        blog('　'+m.name+' に <b>100</b> のダメージ！','bad');
        if(m.hp<=0){ m.hp=0; m.alive=false; seDie(); blog('　'+m.name+' は たおれてしまった…！','bad'); }
      });
    }
    renderParty(-1);
    return;
  }

  var space=(tbPhaseNow===3);
  var hits= space? 5+Math.floor(Math.random()*26) : 2+Math.floor(Math.random()*9);
  var skName= space? '宇宙開闢ノ残響「星屑ノ葬送曲 ― コズミック・レクイエム」' : '千瞳ノ魔爪「乱レ咲ク終末ノ華」';
  await showFoeSkill(foe, {name:skName, kind: space?'magic':'tech', mult:1});
  blog('🌑 '+foe.name+' の <b>『'+skName+'』</b>！ '+(space? '星屑の刃が' : '千の瞳の魔爪が')+' <b>'+hits+'回</b>、無差別に襲いかかる！！','bad');
  var tally={};
  for(var hi=0;hi<hits;hi++){
    var cur=party.filter(function(m){ return m.alive; });
    if(!cur.length) break;
    var tgt=cur[Math.floor(Math.random()*cur.length)];
    var dmg= space? 11+Math.floor(Math.random()*5) : 18+Math.floor(Math.random()*7);
    tgt.hp-=dmg;

    if(hi===0 || hi%6===5) partyHitFX(tgt, dmg, false);
    else { flashMemberHit(tgt, dmg); if(hi%3===0) seHurt(false); }
    var key=party.indexOf(tgt);
    if(!tally[key]) tally[key]={m:tgt, n:0, total:0};
    tally[key].n++; tally[key].total+=dmg;
    if(tgt.hp<=0){ tgt.hp=0; tgt.alive=false; seDie(); blog('　'+tgt.name+' は たおれてしまった…！','bad'); }
    await wait(space?110:150);
  }
  Object.keys(tally).forEach(function(k){
    var t=tally[k];
    blog('　'+t.m.name+' は <b>'+t.n+'回</b> 斬り刻まれ、合計 <b>'+t.total+'</b> のダメージ！','bad');
  });
  renderParty(-1);
}
async function foeAct(foe){
  if(!foe.alive||!battle||battle.over) return;

  if(foe.trueBoss){ foe.stun=false; await trueBossAct(foe); return; }

  if(foe.stun){ foe.stun=false; await wait(320); blog('💫 '+foe.name+' は 行動不能で動けない！','good'); return; }

  if(foe.metal&&Math.random()<0.55){
    foe.alive=false; updateFoeBars(); seDoor();
    blog(foe.name+' は すばやく逃げ出してしまった！','sys');
    if(battle.mapFoe&&battle.foes.length===1){ battle.mapFoe.alive=false; if(battle.mapFoe.mesh) battle.mapFoe.mesh.visible=false; drawMinimap(); }
    if(!aliveFoes().length){ await wait(600); battle.over=true; endBattle(false); }
    return;
  }
  var targets=party.filter(function(m2){ return m2.alive; });
  if(!targets.length) return;
  var tgt=targets[Math.floor(Math.random()*targets.length)];

  var coverer=null;
  for(var ci=0;ci<party.length;ci++){ var pm=party[ci]; if(pm.alive&&pm.cover&&pm!==tgt){ coverer=pm; break; } }
  if(coverer&&Math.random()<coverer.cover){
    blog('🛡 <b>'+coverer.name+'</b> が '+tgt.name+' を かばった！（かばう間は 防御・技防・魔防 2倍）','good'); seSlash();
    tgt=coverer;
    tgt._covering=true;
  }
  await wait(480);

  var skillRate=DIFF().skillRate+(foe.boss?0.1:0);
  var sk=(foe.skills&&foe.skills.length&&Math.random()<skillRate)? foe.skills[Math.floor(Math.random()*foe.skills.length)] : null;
  var kind=sk? sk.kind : 'phys';

  noteAction(foe.name+(sk? ' の『'+sk.name+'』' : ' の攻撃'));
  if(sk) await showFoeSkill(foe, sk);

  if(Math.random()<(tgt.evade||0)){
    sweepNoise(0.12,0.2,2400,700,'bandpass');
    blog(tgt.name+' は ひらりと '+(sk? '『'+sk.name+'』':'攻撃')+' を回避した！','good');
    tgt._covering=false;
    return;
  }

  var defUse=foeDefUse(tgt, kind, !!sk);
  function calcDmg(mult){
    var d=Math.max(1, Math.round((foe.atk - defUse + Math.random()*5) * (mult||1)));
    if(tgt.guard) d=Math.max(1,Math.floor(d/2));
    return d;
  }
  if(!sk) seSlash();

  if(foe.el){ foe.el.classList.remove('lunge'); void foe.el.offsetWidth; foe.el.classList.add('lunge'); setTimeout(function(){ if(foe.el) foe.el.classList.remove('lunge'); },560); }
  await wait(230);
  if(sk&&sk.all){
    seHurt(true); flashRed(); shakeStage();
    try{ if(navigator.vibrate) navigator.vibrate([70,40,70]); }catch(e){}
    blog(foe.name+' の '+(kind==='magic'?'魔法':'技')+' <b>『'+sk.name+'』</b>！ 全体を襲う！','bad');
    party.filter(function(m3){ return m3.alive; }).forEach(function(m3){
      var dUse=foeDefUse(m3, kind, true, true);
      var dd=Math.max(1, Math.round((foe.atk - dUse + Math.random()*4) * (sk.mult||1) * 0.8));
      if(m3.guard) dd=Math.max(1,Math.floor(dd/2));
      if(Math.random()<(m3.evade||0)){ blog('　'+m3.name+' は回避した！','good'); return; }
      m3.hp-=dd; flashMemberHit(m3, dd); blog('　'+m3.name+' に <b>'+dd+'</b> のダメージ！'+foeDmgNote(m3, kind, true),'bad');
      if(m3.hp<=0){ m3.hp=0; m3.alive=false; seDie(); blog('　'+m3.name+' は たおれてしまった…！','bad'); }
    });
  } else {

    var hitsN=sk&&sk.hits? sk.hits : ((!sk&&Math.random()<DIFF().foeDouble)? 2 : 1);
    if(hitsN>1&&!sk) blog(foe.name+' は <b>連続で襲いかかってきた</b>！','bad');
    for(var hh=0;hh<hitsN;hh++){
      if(!tgt.alive) break;
      var dmg2=calcDmg(sk? sk.mult:1);
      tgt.hp-=dmg2; partyHitFX(tgt, dmg2, !!sk);
      blog(foe.name+(sk? ' の '+(kind==='magic'?'魔法':'技')+' <b>『'+sk.name+'』</b>！' : ' の こうげき！')+' '+tgt.name+' に <b>'+dmg2+'</b> のダメージ！'+foeDmgNote(tgt, kind, !!sk),'bad');
      if(tgt.hp<=0){ tgt.hp=0; tgt.alive=false; seDie(); blog(tgt.name+' は たおれてしまった…！','bad'); }
      if(hitsN>1) await wait(260);
    }
  }
  tgt._covering=false;
  renderParty(-1);
}
async function executeTurn(){
  if(!battle||battle.over) return;
  renderParty(-1);
  el('cmds').innerHTML=''; el('cmdtitle').textContent='';

  var bui=el('battleui'); if(bui) bui.classList.add('executing');

  if(window.requestAnimationFrame) requestAnimationFrame(snapBlogAuto);
  party.forEach(function(m){ m.guard=false; });

  var order=[];
  party.forEach(function(m,i){ if(m.alive) order.push({side:'party', idx:i, member:m, foe:null, roll:agiRoll(m.agi)}); });
  battle.foes.forEach(function(f){ if(f.alive) order.push({side:'foe', idx:-1, member:null, foe:f, roll:agiRoll(f.agi)}); });
  order.sort(function(a,b){ return b.roll-a.roll; });
  var orderTxt=order.map(function(o){ return o.side==='party'? o.member.name : o.foe.name; }).join(' → ');
  blog('⚡ 行動順： '+orderTxt,'sys');
  if(order.length&&order[0].side==='foe') blog('敵の方が素早い！ 先に攻撃されてしまう…！','bad');
  else if(order.length) blog('こちらの方が素早い！ 先手を取った！','good');
  for(var oi=0;oi<order.length;oi++){
    if(!battle||battle.over) return;
    var act=order[oi];
    if(act.side==='party'){
      var m=act.member, cmd=battle.commands[act.idx];
      if(!m.alive||!cmd) continue;
      if(!aliveFoes().length) break;
      if(cmd.type==='defend'){ m.guard=true; blog(m.name+' は 身を守っている。'); }
      else if(cmd.type==='waza'){
        await doWazaHit(m, cmd.waza, cmd.targetIdx);
        if(cmd.waza.fast&&aliveFoes().length&&!battle.over) await ninjaFastAttack(m, cmd.targetIdx);
        if(cmd.waza.stealBonus) thiefSteal(m, true);
        if(aliveFoes().length&&!battle.over){
          var wSpark=trySpark(m, 0.34);
          if(wSpark){ await wait(700); await doWazaHit(m, wSpark, cmd.targetIdx); if(wSpark.fast&&aliveFoes().length&&!battle.over) await ninjaFastAttack(m, cmd.targetIdx); if(wSpark.stealBonus) thiefSteal(m,true); }
        }
        await mageChase(m, cmd.targetIdx);
      }
      else if(cmd.type==='attack'){
        if(m.multiHit){
          await fighterCombo(m, cmd.targetIdx);
        } else {
          var sparked=trySpark(m, 0.38);
          if(sparked){ await wait(650); await doWazaHit(m, sparked, cmd.targetIdx); if(sparked.stealBonus) thiefSteal(m,true); }
          else {
            var f=foeByIndex(cmd.targetIdx); if(!f) break;
            seSlash(); await wait(280);
            spawnWazaFX(f,{mult:1,hits:1});
            var dmg=Math.max(1, Math.round((m.atk*(m.atkMult||1) - f.def + Math.random()*5)));
            if(Math.random()<0.12){ dmg=Math.round(dmg*1.7); blog('クリティカルの いちげき！','gold'); }
            applyDamage(f, dmg);
            blog(m.name+' の こうげき！ '+f.name+' に <b>'+dmg+'</b> のダメージ！');
          }
          thiefSteal(m, false);
          await mageChase(m, cmd.targetIdx);
        }
      }
      else if(cmd.type==='item'){
        if(potions>0){ potions--; var t2=lowestAlly(); if(t2){ var ph=potionHealActual(t2); t2.hp+=ph; seHeal(); blog(m.name+' は ポーションを使った。'+t2.name+' のHPが <b>'+ph+'</b> 回復！（最大HPの50%回復）','good'); renderParty(-1); showHealFx(party.indexOf(t2), ph); await wait(300); } }
        else blog('ポーションがなかった！','bad');
      }
      await wait(500);
      if(!aliveFoes().length){ winBattle(); return; }
    } else {
      var foe=act.foe;
      if(!foe.alive) continue;
      if(!party.some(function(m3){ return m3.alive; })) break;
      await foeAct(foe);
      if(!battle||battle.over) return;
      renderParty(-1);
      if(!party.some(function(m3){ return m3.alive; })){ loseBattle(); return; }
      if(!aliveFoes().length) break;
    }
  }
  if(!battle||battle.over) return;
  if(!aliveFoes().length){ winBattle(); return; }

  for(var ri=0;ri<party.length;ri++){
    var rm=party[ri];
    if(rm.alive&&rm.regenTurns>0){
      rm.regenTurns--;
      if(rm.hp<rm.maxHp){
        var ramt=rm.regenAmt||6;
        rm.hp=Math.min(rm.maxHp, rm.hp+ramt); seHeal();
        blog('✚ 継続回復 ― '+rm.name+' のHPが <b>'+ramt+'</b> 回復した（残り'+rm.regenTurns+'ターン）','good');
        renderParty(-1); showHealFx(ri, ramt);
        await wait(500);
      }
    }
  }

  for(var pi=0;pi<party.length;pi++){
    var pr=party[pi];
    if(pr.alive&&pr.healTurn){
      var lt=lowestAlly();
      if(lt&&lt.hp<lt.maxHp){
        var amt=priestTurnHealAmount(pr.lv);
        lt.hp=Math.min(lt.maxHp, lt.hp+amt); seHeal();
        blog('✚ ターン終了 ― '+pr.name+' の回復魔法が '+lt.name+' を癒した。HP <b>'+amt+'</b> 回復！','good');
        renderParty(-1);
        showHealFx(party.indexOf(lt), amt);
        await wait(650);
      }
    }
  }

  var tbf=null;
  battle.foes.forEach(function(f){ if(f.trueBoss&&f.alive) tbf=f; });
  if(tbf && trueBossPhaseOf(tbf)===3 && tbf.hp<tbf.maxHp){
    var tbHeal=Math.min(200+Math.floor(Math.random()*801), tbf.maxHp-tbf.hp);
    if(tbHeal>0){
      tbf.hp+=tbHeal;
      seHeal(); dmgFloat(tbf, '+'+tbHeal, '#8affc1');
      blog('🌌 '+tbf.name+' は 砕けた月の欠片を喰らい、体力を <b style="color:#8affc1">'+tbHeal+'</b> 回復した！','bad');
      updateTrueBg(tbf);
      renderParty(-1);
      await wait(550);
    }
  }

  for(var vi=0;vi<party.length;vi++){
    var vm=party[vi];
    if(!vm.alive && Math.random()<0.10){
      vm.alive=true; vm.hp=1; seHeal();
      blog('💫 '+vm.name+' が 気絶から ゆっくりと立ち上がった！ <b>HP 1</b> で復活！','good');
      renderParty(-1); showHealFx(vi, 1);
      await wait(600);
    }
  }
  for(var bi2=0;bi2<party.length;bi2++){
    var bm2=party[bi2];
    if(bm2.alive&&(bm2.buffAll||0)>0){
      bm2.buffTurns=(bm2.buffTurns==null?3:bm2.buffTurns)-1;
      if(bm2.buffTurns<=0){
        bm2.buffAll=0; bm2.buffTurns=0;
        blog('🛡 '+bm2.name+' の <b>防御アップ</b> の効果が切れた','sys');
        renderParty(-1);
      }
    }
  }
  tickDoom();
  battle.turn++; battle.commands=[]; battle.cur=0;
  recordBattleProgress('turn');
  await wait(400);
  nextCommand();
}

function lowestAlly(){
  var t=null; party.forEach(function(m){ if(m.alive&&(!t||m.hp/m.maxHp<t.hp/t.maxHp)) t=m; }); return t;
}
function winBattle(){
  if(!battle) return; battle.over=true;
  var exp=0, g=0;
  battle.foes.forEach(function(f){ exp+=f.exp; g+=f.gold; });

  var partyAvgLv=party.length? party.reduce(function(s,m){ return s+m.lv; },0)/party.length : 1;
  var infernoMultiLv=false;
  if(difficulty==='inferno'){
    if(partyAvgLv>10){
      var expRampT=(partyAvgLv-10)/20;
      exp=Math.round(exp*(1+3.5*expRampT*expRampT));
    }
    infernoMultiLv = partyAvgLv>=10;
  }
  gold+=g; seChest();
  blog('戦闘に勝利した！ <b>'+exp+' EXP</b> と <b>'+g+' G</b> を手に入れた。','gold');

  if(Math.random()<0.38){
    var dt=gainTreasure();
    blog('✦ 敵が 財宝 <b style="color:var(--gold)">『'+dt.name+'』</b>（'+dt.tier+'）を落とした！ 換金はクリア時のお楽しみ。','gold');
  }

  if(!battle.doomFoe && !battle.trueBoss && !(battle.mapFoe && battle.mapFoe.boss)){
    var pd=FOE_POTION_DROP[difficulty]||FOE_POTION_DROP.easy;
    var pChance=Math.min(0.60, pd.chance + Math.max(0, battle.foes.length-1)*0.03);
    if(Math.random()<pChance){
      var pg2=gainPotions(pd.count);
      if(pg2>0) blog('🧪 敵が <b>ポーション×'+pg2+'</b> を落とした！（'+potions+' / '+MAX_POTIONS+'）','good');
      else blog('🧪 敵がポーションを落としたが、もう満タンだった。（'+MAX_POTIONS+' / '+MAX_POTIONS+'）','good');
    }
  }

  if(battle.doomFoe && difficulty==='inferno'){
    treasures.push({name:'絶対者の宝玉', value:100000, tier:'神話級の財宝'});
    blog('👑☠ 絶対者は崩れ去った…！ 財宝 <b style="color:var(--gold)">『絶対者の宝玉』</b>（神話級の財宝）を手に入れた！ 換金はクリア時のお楽しみ。','gold');

    trueBossUnlocked=true;
    blog('🌑 ――その時、迷宮の最深部で、魔女モルガナの気配が異様に歪んだ。何かが、目覚めつつある…','bad');
  }

  if(battle.trueBoss){
    treasures.push({name:'砕けた月の心核', value:1000000, tier:'宇宙級の財宝'});
    blog('🌑☠ 終焉神は砕け、星屑となって崩れ落ちた…！ 財宝 <b style="color:var(--gold)">『砕けた月の心核』</b>（宇宙級の財宝）を手に入れた！！ 換金はクリア時のお楽しみ。','gold');
  }
  var wasBoss=battle.mapFoe&&battle.mapFoe.boss;
  var wasTrueBoss=!!battle.trueBoss;
  party.forEach(function(m){
    if(!m.alive) return;
    if(m.lv>=maxLevel()){ m.exp=0; return; }
    m.exp+=exp;

    var gainedLv=0;
    while(m.lv<maxLevel() && m.exp>=expNeed(m)){
      m.exp-=expNeed(m); m.lv++; gainedLv++;
      m.maxHp+=8; m.atk+=2; m.def+=1; m.tdef=(m.tdef||0)+1; m.mdef=(m.mdef||0)+1; m.agi=(m.agi||0)+2;
      if(!infernoMultiLv) break;
    }
    if(gainedLv>0){ m.hp=m.maxHp;
      if(gainedLv>=2) blog('✦ '+m.name+' は 一気に <b>'+gainedLv+'レベル</b> 上がって レベル'+m.lv+' に なった！ 全回復した！ 技防 <b>'+m.tdef+'</b>／魔防 <b>'+m.mdef+'</b> に上がった','gold');
      else blog('✦ '+m.name+' は レベル'+m.lv+' に あがった！ 全回復した！ 技防 <b>'+m.tdef+'</b>／魔防 <b>'+m.mdef+'</b> に上がった','gold');
      seHeal();
      if(m.lv>=maxLevel()) blog('　<b style="color:#ff5d73">'+m.name+' は最大レベル Lv'+maxLevel()+' に到達した！</b>','gold');
      if(m.multiHit){ var fr=fighterHitRange(m.lv); blog('　🥊 格闘家の連撃が伸びた！ たたかう が <b>'+fr.min+'〜'+fr.max+'回攻撃</b> になった！','gold'); blog('　💥 格闘家のクリティカルダメージが上がった！ 現在 <b>×'+fighterCritLabel(m.lv)+'倍</b>','gold'); }
      if(m.fireChase){ blog('　🔥 '+m.name+' の炎追撃の威力が上がった！（威力 <b>'+fireChasePower(m)+'</b>）','gold'); } }
  });
  checkDoomStart();
  if(battle.mapFoe){ battle.mapFoe.alive=false; if(battle.mapFoe.mesh) battle.mapFoe.mesh.visible=false; }
  renderParty(-1); drawMinimap();
  setTimeout(function(){
    if(wasTrueBoss){ showEnd(true, false, true); }
    else if(wasBoss){ showEnd(true); }
    else endBattle(true);
  }, 1400);
}
function loseBattle(){
  if(!battle) return; battle.over=true;
  recordBattleProgress('end', '全滅');
  blog('パーティは 全滅した… 闇がすべてを飲み込んでいく…','bad'); seDie();
  setTimeout(function(){ showEnd(false); },1500);
}
/* 戦闘DOMの後片付け（第6弾）：従来 endBattle 後も敵カード（SVG含む数百ノード）・
   戦闘ログ・コマンドボタンが非表示のままDOMに残り、次の戦闘開始まで保持された。
   オートで戦闘を繰り返す条件では、探索中も前戦闘分を抱えたままになるため、
   終了時点で明示的に空にする。FX削除キューもその場で流し切る */
function cleanupBattleDom(){
  try{
    var fw=el('foes'); if(fw) fw.innerHTML='';
    var bl=el('blog'); if(bl) bl.innerHTML='';
    blogHistory.length=0;
    var cm=el('cmds'); if(cm) cm.innerHTML='';
    var cf=el('cutinface'); if(cf) cf.innerHTML='';
    var ct=el('cutin'); if(ct) ct.classList.remove('show');
    var sp=el('sparkpop'); if(sp) sp.classList.remove('show');
    if(typeof fxCleanupQueue!=='undefined'&&fxCleanupQueue.length){
      fxCleanupQueue.forEach(function(e){
        if(e.node&&e.node.parentNode) e.node.remove();
        if(e.onRemove){ try{e.onRemove();}catch(err){} }
      });
      fxCleanupQueue=[];
    }
    if(typeof fxCleanupTimer!=='undefined'&&fxCleanupTimer){ clearTimeout(fxCleanupTimer); fxCleanupTimer=null; fxCleanupTimerAt=Infinity; }
    if(typeof liveFxEls!=='undefined') liveFxEls.length=0;
  }catch(e){}
}
function endBattle(won){
  if(autoTimer){ clearTimeout(autoTimer); autoTimer=null; }
  recordBattleProgress('end', won? '勝利' : '終了');
  stopBattleBGM(); battleTrueBoss=false; applyTrueBossAudioProfile(); hideTrueBg(); hideFoeSkill();
  if(typeof unlockMapAfterTrueBoss==='function') unlockMapAfterTrueBoss();
  battle=null; state='explore';
  updateDoomUI(); /* v22: 探索に戻ったらカウントダウン表示を復帰 */
  if(typeof applyMapVisibility==='function') applyMapVisibility();
  cleanupBattleDom();
  lastActionLabel='戦闘終了・探索へ戻った'; recordBattleProgress('explore');
  pruneDeadMapFoes();
  el('battleui').classList.remove('on'); el('foes').classList.remove('on');
  el('controls').style.visibility='visible';
  el('msglog').style.display=''; el('objbar').style.display='';

  var revivedNames=[];
  party.forEach(function(m){ if(!m.alive){ m.alive=true; m.hp=1; revivedNames.push(m.name); } });
  renderParty(-1); drawMinimap();
  if(won) msg('戦いは終わった。先へ進もう。');
  if(revivedNames.length) msg('倒れていた '+revivedNames.join('、')+' は、かろうじて息を吹き返した（<b>HP 1</b>）。','good');
  maybeSpawnDoom();
}
function showEnd(clear, escaped, trueEnd){
  if(autoTimer){ clearTimeout(autoTimer); autoTimer=null; }
  stopBattleBGM(); battleTrueBoss=false; applyTrueBossAudioProfile(); hideTrueBg(); hideFoeSkill();
  if(typeof unlockMapAfterTrueBoss==='function') unlockMapAfterTrueBoss();
  recordBattleProgress('end', clear? (trueEnd? '真ボス撃破・クリア' : (escaped? '脱出クリア' : 'ボス撃破・クリア')) : '全滅');
  if(clear&&trueEnd) unlockDebugAfterTrueBoss();
  var finalTimeMs=stopPlayTimer();
  state='end';
  if(typeof applyMapVisibility==='function') applyMapVisibility();
  cleanupBattleDom();
  el('battleui').classList.remove('on'); el('foes').classList.remove('on');
  el('controls').style.visibility='visible';
  el('msglog').style.display=''; el('objbar').style.display='';

  if(clear&&trueEnd){
    el('endart').innerHTML='<img src="assets/end-truth.webp" alt="砕けた赤い月と宇宙を背に、城門へ凱旋する傷だらけの3人の冒険者と、花びらで迎える民衆の劇画タッチのイラスト"/>';
  } else if(clear&&escaped){
    el('endart').innerHTML='<img src="assets/end-escape.webp" alt="迷宮の入口を背に、肩を落としてトボトボと荒野を歩いて帰る3人の冒険者の後ろ姿の劇画タッチのイラスト"/>';
  } else if(clear){
    el('endart').innerHTML='<img src="assets/end-triumph.webp" alt="城門へ凱旋し、花びらと歓声で民に祝われる3人の冒険者の劇画タッチのイラスト"/>';
  } else {
    el('endart').innerHTML='<img src="assets/end-gameover.webp" alt="迷宮の石床に骸骨となって横一列に並ぶ3人の冒険者の劇画タッチのイラスト"/>';
  }

  var treasureList='';
  if(clear&&!treasuresCashed){
    treasuresCashed=true;
    var treasureTotal=0;
    treasures.forEach(function(t){ treasureTotal+=t.value; });
    gold+=treasureTotal;
    if(treasures.length){
      treasureList='<br><br>💰 <b style="color:var(--gold)">財宝を換金した！</b><br>'
        +treasures.map(function(t){ return '『'+t.name+'』（'+t.tier+'）'+t.value+' G'; }).join('、')
        +'<br>財宝合計 <b style="color:var(--gold)">'+treasureTotal+' G</b> を所持金に加算！';
    } else {
      treasureList='<br><br>財宝は持ち帰れなかった…（宝箱や敵のドロップで集めよう）';
    }
  }

  var myRank=0;
  if(clear) myRank=recordRanking(gold, finalTimeMs, !!escaped);
  var timeTxt= clear
    ? 'クリアタイム：<b style="color:#aee6ff">'+fmtPlayTime(finalTimeMs)+'</b> ／ '
    : '探索時間：<b style="color:#aee6ff">'+fmtPlayTime(finalTimeMs)+'</b> ／ ';
  var diffTxt='難易度：<b style="color:#ff8f9d">'+DIFF().name+'</b> ／ '+timeTxt;
  if(clear&&escaped){
    el('endtitle').innerHTML='生<span style="color:#8affc1">還</span>';
    el('endtext').innerHTML='パーティは出口から這い出たものの、凱旋とはほど遠く――肩を落とし、武器を引きずりながら、トボトボと荒野を歩いて帰った。魔女モルガナはまだ闇の奥で笑っている。生きて帰れた。それだけが、せめてもの救いだった。'+diffTxt+'獲得ゴールド：<b style="color:var(--gold)">'+gold+' G</b> ／ パーティ：'+party.map(function(m){return m.name+'（'+m.cls+' Lv'+m.lv+'）';}).join('、')+treasureList;
    seChest();
  } else if(clear&&trueEnd){
    el('endtitle').innerHTML='終焉の<span style="color:#ff5d73">彼方</span>';
    el('endtext').innerHTML='砕けた赤い月が宇宙に散り、終焉神「月を砕きし者」は星屑となって崩れ落ちた。天そのものを砕くはずだった巨影は消え去り、戦場には静寂と、砕けた月の心核だけが残った。傷だらけのパーティが城門へ凱旋すると、民の歓声と花びらが夜明けの光に溶けていった――これは、神を殺した者たちだけが見た、真の結末である。'+diffTxt+'獲得ゴールド：<b style="color:var(--gold)">'+gold+' G</b> ／ 到達レベル：'+party.map(function(m){return m.name+' Lv'+m.lv;}).join('、')+treasureList;
    seChest();
  } else if(clear){
    el('endtitle').innerHTML='迷宮<span style="color:var(--blood)">制覇</span>';
    el('endtext').innerHTML='魔女モルガナは断末魔の悲鳴とともに霧へ溶けた。深淵のクリスタルを手にしたパーティは城へ凱旋し、花びらと歓声の中、民に英雄として迎えられた――。'+diffTxt+'獲得ゴールド：<b style="color:var(--gold)">'+gold+' G</b> ／ 到達レベル：'+party.map(function(m){return m.name+' Lv'+m.lv;}).join('、')+treasureList;
    seChest();
  } else {
    el('endtitle').innerHTML='全<span style="color:var(--blood)">滅</span>';
    el('endtext').innerHTML='冒険者たちの物語は、名もなき迷宮の闇の中で途絶えた。やがて彼らは、冷たい石床に並ぶ骸骨の列に加わるのだろう。松明の火だけが、今も静かに揺れている…。'+diffTxt+'あと一手、運良く強力な技を閃いていれば――。編成も運もリセットして、すぐ再挑戦できる。';
  }
  el('endov').style.display='flex';
  var rm=el('rankin-msg');
  if(rm){
    if(clear && typeof debugMode!=='undefined' && debugMode) rm.innerHTML='🛠 デバッグモードでクリアしたため、ランキングには記録されませんでした';
    else if(clear && myRank>0) rm.innerHTML='🏆 '+DIFF().name+' ランキング '+myRank+'位にランクイン！<br>（'+gold+' G ／ ⏱ '+fmtPlayTime(finalTimeMs)+'）';
    else if(clear) rm.innerHTML=DIFF().name+' ランキングは圏外でした（5位以内でランクイン）';
    else rm.innerHTML='';
  }
  var re=el('ranking-end');
  if(re){ re.style.display=''; re.innerHTML=rankingHTML(lastRankEntry); }
}

function bindHold(id, fn){
  var b=el(id); var iv=null;
  b.addEventListener('click',function(){ fn(); });
}

var mapVisible=true;

var trueBossMapLock=false;
var mapVisibleBeforeTrueBoss=true;
function applyMapVisibility(){
  /* ミニマップは探索専用。戦闘中は敵カード・ログに大きく重なるため隠し、
     探索に戻ったらユーザーの表示設定どおりに戻す */
  var exploring=(typeof state!=='undefined' && state==='explore');
  /* 戦闘中は3D canvasをコンポジット対象から完全に外す（第7弾）。
     描画停止だけでは最後のフレーム（巨大な魔女モデル含む）が
     全画面レイヤとして残り、敵カード14枚＋数字と重なっていた。
     背景はCSSの単色＋軽いグラデーションに置き換える */
  if(document.body) document.body.classList.toggle('inbattle', typeof state!=='undefined' && state==='battle');
  var eff=mapVisible && !trueBossMapLock && exploring;
  var mmEl=el('minimap'); if(mmEl) mmEl.classList.toggle('maphidden', !eff);
  if(document.body) document.body.classList.toggle('trueboss-maplock', !!trueBossMapLock);
  var mb=el('btn-maptoggle');
  if(mb){
    var pref=mapVisible && !trueBossMapLock;
    mb.setAttribute('aria-pressed', pref?'true':'false');
    mb.textContent=pref?'🗺 マップ':'🗺 マップ OFF';
    mb.disabled=!!trueBossMapLock;
    mb.title=trueBossMapLock? '真ボス戦の間はマップを表示できません' : 'マップ表示の切り替え（Mキーでも切替）';
  }
}
function setMapVisible(v){
  if(trueBossMapLock){ applyMapVisibility(); return; }
  mapVisible=!!v;
  applyMapVisibility();
}
function lockMapForTrueBoss(){
  if(!trueBossMapLock) mapVisibleBeforeTrueBoss=mapVisible;
  trueBossMapLock=true;
  applyMapVisibility();
}
function unlockMapAfterTrueBoss(){
  if(!trueBossMapLock) return;
  trueBossMapLock=false;
  mapVisible=mapVisibleBeforeTrueBoss;
  applyMapVisibility();
}
el('btn-maptoggle').addEventListener('click', function(){ setMapVisible(!mapVisible); });
bindHold('btn-fwd', function(){ tryMove(player.dir); });
bindHold('btn-back', function(){ tryMove((player.dir+2)%4); });
bindHold('btn-tl', function(){ turn(-1); });
bindHold('btn-tr', function(){ turn(1); });
el('btn-wait').addEventListener('click', doWait);
el('btn-heal').addEventListener('click', doRest);
el('btn-potion').addEventListener('click', usePotionExplore);
el('btn-auto').addEventListener('click', function(){ setAutoBattle(!autoBattle); });
updateAutoBtn();
el('btn-status').addEventListener('click', showStatus);
el('btn-status-close').addEventListener('click', function(){ el('statusov').style.display='none'; });
var sct=el('btn-status-close-top'); if(sct) sct.addEventListener('click', function(){ el('statusov').style.display='none'; });
el('btn-again').addEventListener('click', function(){ location.reload(); });

function buildDiffGrid(){
  var g=el('diffgrid'); if(!g) return; g.innerHTML='';
  Object.keys(DIFFS).forEach(function(did){
    var D=DIFFS[did];
    var b=document.createElement('button'); b.type='button'; b.className='diffcard'; b.id='diff-'+did; b.setAttribute('data-diff',did);
    b.innerHTML='<b>'+D.name+'</b><span>'+D.desc+'</span>';
    b.addEventListener('click', function(){ selectDiff(did); });
    g.appendChild(b);
  });
  selectDiff(difficulty);
}
function selectDiff(did){
  difficulty=did;
  Object.keys(DIFFS).forEach(function(k){
    var c=el('diff-'+k); if(c) c.classList.toggle('sel', k===did);
  });
  var dn=el('diffname'); if(dn) dn.textContent=DIFFS[did].name;
  if(typeof state==='undefined'||state!=='battle'){ var tlD=el('tracklabel'); if(tlD) tlD.textContent=exploreTrackLabel(); }

  var tbc=el('truebossdebug'), tbl=el('truebossbox');
  if(tbc){ var inf=(did==='inferno'); tbc.disabled=!inf; if(!inf) tbc.checked=false; if(tbl) tbl.classList.toggle('off', !inf); }
  if(typeof applyDiffTheme==='function') applyDiffTheme();
}

function buildJobGrid(){
  var g=el('jobgrid'); if(!g) return; g.innerHTML='';
  Object.keys(JOBS).forEach(function(jid){
    var J=JOBS[jid];
    var b=document.createElement('button'); b.type='button'; b.className='jobcard'; b.id='job-'+jid;
    b.innerHTML='<div class="jobfacewrap"></div><div class="jobmain"><b>'+J.cls+'<span class="jn"></span><span class="japp"></span></b><span>HP '+J.hp+'／攻撃 '+J.atk+'／防御 '+J.def+'／技防 '+J.tdef+'／魔防 '+J.mdef+'／素早さ '+J.agi+'／成長 '+(EXP_GROWTH[jid]?EXP_GROWTH[jid].label:'ふつう')+'<br>'+J.trait+'</span></div>';
    b.addEventListener('click', function(){ toggleJob(jid); });
    g.appendChild(b);
  });
  updateSelUI();
}
function toggleJob(jid){
  var i=selectedJobs.indexOf(jid);
  if(i>=0){ selectedJobs.splice(i,1); delete assignedNames[jid]; delete assignedAppearances[jid]; }
  else{
    if(selectedJobs.length>=3) return;
    selectedJobs.push(jid);
    assignedNames[jid]=randomName(Object.keys(assignedNames).map(function(k){ return assignedNames[k]; }));
    assignedAppearances[jid]=rollAppearance();
  }
  updateSelUI();
}
function updateSelUI(){
  Object.keys(JOBS).forEach(function(jid){
    var card=el('job-'+jid); if(!card) return;
    var sel=selectedJobs.indexOf(jid)>=0;
    card.classList.toggle('sel', sel);
    var jn=card.querySelector('.jn'); if(jn) jn.textContent=sel? '― '+assignedNames[jid] : '';
    var ja=card.querySelector('.japp'); if(ja) ja.textContent=sel? appearanceLabel(assignedAppearances[jid]) : '';
    var fw=card.querySelector('.jobfacewrap');
    if(fw){
      if(sel&&assignedAppearances[jid]) fw.innerHTML='<div class="jobface">'+partyFace(JOBS[jid].face, assignedAppearances[jid])+'</div>';
      else fw.innerHTML='<div class="jobface-empty">？</div>';
    }
    card.disabled=(!sel&&selectedJobs.length>=3);
  });
  el('selinfo').textContent = selectedJobs.length===3
    ? 'パーティ決定！ '+selectedJobs.map(function(j){ return assignedNames[j]+'（'+JOBS[j].cls+'／'+appearanceLabel(assignedAppearances[j])+'）'; }).join(' ／ ')
    : 'あと'+(3-selectedJobs.length)+'人 選んでください';
  el('btn-start').disabled = selectedJobs.length!==3;
}
el('btn-reroll').addEventListener('click', function(){
  var used=[];
  selectedJobs.forEach(function(jid){ assignedNames[jid]=randomName(used); used.push(assignedNames[jid]); assignedAppearances[jid]=rollAppearance(); });
  updateSelUI();
});
function buildPartyFromSelection(){
  party = selectedJobs.map(function(jid){
    var J=JOBS[jid];
    return {name:assignedNames[jid], appearance:assignedAppearances[jid]||rollAppearance(), jobId:jid, cls:J.cls, kind:J.face,
      hp:J.hp, maxHp:J.hp, atk:J.atk, def:J.def, tdef:J.tdef||0, mdef:J.mdef||0, agi:J.agi||8, defMult:J.defMult||1, cover:J.cover||0, coverDefMult:J.coverDefMult||1,
      healTurn:J.healTurn||0, fireChase:J.fireChase||0, fireChasePerLv:J.fireChasePerLv||0, steal:J.steal||0,
      noWaza:!!J.noWaza, multiHit:!!J.multiHit, atkMult:J.atkMult||1, wazaMult:J.wazaMult||1, wazaDouble:J.wazaDouble||0, wazaDoubleBroken:J.wazaDoubleBroken||0, extraAtk:J.extraAtk||0,
      sparkMult:J.sparkMult||1, evade:J.evade||0,
      lv:1, exp:0, alive:true, guard:false, buffAll:0, buffTurns:0, regenTurns:0, regenAmt:0, waza:[]};
  });
}

function applyDebugMode(trueBossDebug){
  refreshDebugUnlockUI();
  var cb=el('debugmode');
  debugMode=debugUnlocked && !!(cb&&cb.checked);
  if(!debugMode) return;
  var ml=maxLevel();
  party.forEach(function(m){
    var steps=ml-(m.lv||1);
    if(steps>0){
      m.maxHp+=steps*8; m.atk+=steps*2; m.def+=steps*1; m.tdef=(m.tdef||0)+steps*1; m.mdef=(m.mdef||0)+steps*1; m.agi=(m.agi||0)+steps*2;
      m.lv=ml;
    }
    m.hp=m.maxHp; m.exp=0;
    if(!m.noWaza){
      var pool=JOB_WAZA[m.jobId]||[];
      m.waza=pool.filter(function(w){ return w.rare||w.broken; });
    }
  });
  potions=MAX_POTIONS;

  /* デバッグ開始時は絶対者を即出現させず、全難易度で終末カウントダウン（15ターン）が始まった状態から始める。
     ただし真ボスデバッグではカウントダウンを始めない（v22） */
  if(trueBossDebug){ doomCountdown=-1; doomSpawned=false; doomPending=false; }
  else { doomCountdown=15; doomSpawned=false; doomPending=false; }
  updateDoomUI();
}
el('btn-heal-yes').addEventListener('click', function(){
  el('healov').style.display='none';
  if(fountainUsed) return;
  fountainUsed=true;
  party.forEach(function(m){ if(m.alive){ m.hp=m.maxHp; } });
  seHeal(); seDoor(); flashHealScreen();
  msg('蒼い泉の水が傷を癒した… <b>パーティ全回復！</b>（泉は枯れてしまった）','good');
  renderParty(-1); drawMinimap();
  maybeSpawnDoom();
});
el('btn-heal-no').addEventListener('click', function(){
  el('healov').style.display='none';
  msg('泉の回復を温存した。必要な時にまた来よう。');
  maybeSpawnDoom();
});
el('btn-escape').addEventListener('click', function(){
  el('exitov').style.display='none';
  showEnd(true, true);
});
el('btn-stay').addEventListener('click', function(){
  el('exitov').style.display='none';
  msg('脱出をやめ、迷宮の闇へ引き返した。出口の場所は覚えている。');
  maybeSpawnDoom();
});
el('btn-start').addEventListener('click', function(){
  if(selectedJobs.length!==3) return;

  refreshDebugUnlockUI();
  var tbDbg = debugUnlocked && difficulty==='inferno' && !!(el('truebossdebug')&&el('truebossdebug').checked);
  if(tbDbg){ var dcb=el('debugmode'); if(dcb) dcb.checked=true; }
  buildPartyFromSelection();
  applyDebugMode(tbDbg);
  if(!debugMode) potions = (difficulty==='inferno') ? 8 : 3;
  applyDifficultyRoster();
  topUpFoesForDifficulty();
  applyDiffTheme();
  initAudio(); startBGM();
  el('titleov').style.display='none';
  /* タイトル絵（1920×1280、デコード後約9MB）と紹介スクショ4枚（合計約14MB）は
     プレイ中不要なので解放する（第4弾）。タイトルへは location.reload で
     戻るため、ここで消しても表示は壊れない */
  var ta=el('titleart'); if(ta) ta.innerHTML='';
  document.querySelectorAll('.shots img').forEach(function(im){ im.removeAttribute('src'); });
  state='explore';
  applyMapVisibility();
  rankingRecorded=false; lastRankEntry=null;
  startPlayTimer();
  renderParty(-1);
  if(tbDbg){
    msg('🛠 <b>真ボスデバッグ</b> ― 全員 Lv'+maxLevel()+'／ポーション '+MAX_POTIONS+'個／伝説・壊れ技 習得済み。いきなり真ボス戦へ！','bad');
  } else if(debugMode){
    msg('🛠 <b>デバッグモード</b> ― 全員 Lv'+maxLevel()+'／ポーション '+MAX_POTIONS+'個／伝説・壊れ技 習得済み。☠ 絶対者の<b>カウントダウン（15ターン）</b>が始まった！','bad');
  } else {
    msg('迷宮に足を踏み入れた… '+party.map(function(m){ return m.name+'（'+m.cls+'）'; }).join('、')+' の3人が闇へ進む。難易度は <b style="color:#ff8f9d">'+DIFF().name+'</b>。クリアは <b>ボス撃破</b> か <b style="color:#8affc1">出口からの脱出</b>。','bad');
  }
  drawMinimap();
  if(tbDbg){

    trueBossUnlocked=true;
    startBattle(['trueboss'], null);
  }
});
document.addEventListener('keydown', function(e){
  if(state==='title'){ if(e.key==='Enter'||e.key===' '){ el('btn-start').click(); } return; }
  if(state!=='explore') return;
  var k=e.key.toLowerCase();
  if(k==='w'||e.key==='ArrowUp'){ tryMove(player.dir); e.preventDefault(); }
  else if(k==='s'||e.key==='ArrowDown'){ tryMove((player.dir+2)%4); e.preventDefault(); }
  else if(k==='a'||e.key==='ArrowLeft'){ tryMove((player.dir+3)%4); e.preventDefault(); }
  else if(k==='d'||e.key==='ArrowRight'){ tryMove((player.dir+1)%4); e.preventDefault(); }
  else if(k==='q'){ turn(-1); }
  else if(k==='e'){ turn(1); }
  else if(k==='m'){ setMapVisible(!mapVisible); }
});

var touchStartX=null, touchStartY=null;
document.getElementById('stage').addEventListener('touchstart', function(e){ touchStartX=e.touches[0].clientX; touchStartY=e.touches[0].clientY; }, {passive:true});
document.getElementById('stage').addEventListener('touchend', function(e){
  if(state!=='explore'||touchStartY===null) return;
  var dx=e.changedTouches[0].clientX-touchStartX;
  var dy=e.changedTouches[0].clientY-touchStartY;
  touchStartX=null; touchStartY=null;
  var adx=Math.abs(dx), ady=Math.abs(dy);
  if(adx<24&&ady<24) return;
  if(adx>=ady){ turn(dx>0?1:-1); }
  else if(dy<0){ tryMove(player.dir); }
  else{ tryMove((player.dir+2)%4); }
}, {passive:true});

refreshDebugUnlockUI();
buildDiffGrid();
buildJobGrid();
renderRankings();
renderLastBattleRec();
updatePlayTimerEl();
renderParty(-1);
drawMinimap();
msg('「迷宮に潜る」を押すと冒険が始まります。');

if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', function(){ initThree(); });
else initThree();
