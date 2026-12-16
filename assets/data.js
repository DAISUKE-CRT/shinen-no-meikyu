var HAIR_PALETTES=[
  {main:'#ff8fb2',dark:'#d95d8a',light:'#ffc9dd'},
  {main:'#7cc7ff',dark:'#3f8fd2',light:'#c4e9ff'},
  {main:'#c9a7ff',dark:'#8f6fe8',light:'#e9ddff'},
  {main:'#ffd166',dark:'#d99a1f',light:'#ffedb0'},
  {main:'#ff9a62',dark:'#d95f22',light:'#ffd0ae'},
  {main:'#7fe8b0',dark:'#34b873',light:'#c9ffe0'},
  {main:'#f4f4f8',dark:'#b9b9cc',light:'#ffffff'},
  {main:'#2e2e42',dark:'#12121e',light:'#6a6a8a'},
  {main:'#b07a4a',dark:'#7a4a22',light:'#e0aa72'},
  {main:'#ff5d73',dark:'#c92a42',light:'#ffaab8'},
  {main:'#5eead4',dark:'#14b8a6',light:'#bafcf2'},
  {main:'#f9a8d4',dark:'#db2777',light:'#fbcfe8'}
];
var EYE_COLORS=['#ff5d8f','#38bdf8','#34d399','#f59e0b','#a78bfa','#fb923c','#f43f5e','#22d3ee','#e879f9','#84cc16'];
var SKIN_TONES=['#ffe9d2','#ffdfbd','#fcd7ac','#f3c48d','#fff1de'];
var JOB_CLOTH={warrior:'#b91c2e',knight:'#64748b',priest:'#fef3c7',mage:'#6d28d9',thief:'#047857',fighter:'#ea580c',samurai:'#1e40af',ninja:'#27272a'};
var JOB_CLOTH_DARK={warrior:'#7f1d1d',knight:'#334155',priest:'#d4a017',mage:'#3b1470',thief:'#064e3b',fighter:'#9a3412',samurai:'#172554',ninja:'#09090b'};
var PXDOT='<defs><pattern id="dt" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="none"/><rect width="5" height="5" fill="#000" opacity=".38"/><rect x="5" y="5" width="5" height="5" fill="#000" opacity=".38"/></pattern></defs>';
var DUNGEON_FILES={easy:'assets/dungeon1-loop.mp3', normal:'assets/dungeon2-loop.mp3', hard:'assets/dungeon3-loop.mp3', inferno:'assets/dungeon4-loop.mp3'};
var DUNGEON_LABELS={easy:'ダンジョン1', normal:'ダンジョン2', hard:'ダンジョン3', inferno:'ダンジョン4'};
var DIFFS={
  easy:   {name:'初級', hp:1.0, atk:1.0, defAdd:0, agiAdd:0, skillRate:0.45, foeDouble:0,    foeCount:8,  groupMax:1,  groupChance:0,    bossMinions:0, spawnEvery:10, sparkMult:1.0,  rareW:2, brokenW:1, lastBrokenW:1, expMult:1.0,  goldMult:1.0,  bossHp:1.1,  bossAtk:1.0,  extraSkills:false,
           desc:'敵は弱めの亡者たち'},
  normal: {name:'中級', hp:1.32, atk:1.20, defAdd:1, agiAdd:1, skillRate:0.60, foeDouble:0,    foeCount:10, groupMax:3,  groupChance:0.5,  bossMinions:1, spawnEvery:8,  sparkMult:1.2,  rareW:3, brokenW:1, lastBrokenW:1, expMult:1.2,  goldMult:1.15, bossHp:1.65, bossAtk:1.18, extraSkills:false,
           desc:'敵が少し強くなり、群れで襲ってくる'},
  hard:   {name:'上級', hp:1.55, atk:1.34, defAdd:2, agiAdd:2, skillRate:0.72, foeDouble:0.18, foeCount:12, groupMax:5,  groupChance:0.65, bossMinions:2, spawnEvery:7,  sparkMult:1.45, rareW:4, brokenW:2, lastBrokenW:2, expMult:1.45, goldMult:1.3,  bossHp:2.05, bossAtk:1.32, extraSkills:true,
           desc:'敵は強く、全体攻撃や連続攻撃も使う'},

  inferno:{name:'インフェルノ', hp:1.25, atk:1.12, defAdd:1, agiAdd:3, skillRate:0.65, foeDouble:0.15, foeCount:14, groupMax:14, groupChance:0.9, bossMinions:3, spawnEvery:5, sparkMult:1.8, rareW:5, brokenW:2, lastBrokenW:30, expMult:1.8, goldMult:1.6, bossHp:6.0, bossAtk:1.55, extraSkills:true,
           desc:'最凶の敵だけが現れる。閃きと運だけが頼り'}
};
var DIFF_ROSTERS={
  easy:   ['slime','ghost','zombie','skeleton','spider'],
  normal: ['cultist','hellhound','wraith','mimic'],
  hard:   ['vampire','gargoyle','lich','demon','reaper'],
  inferno:['fallen','archdemon','dragon','beholder']
};
var DIFF_MINIONS={
  easy:   [],
  normal: ['cultist','wraith'],
  hard:   ['vampire','lich','demon','reaper'],
  inferno:['fallen','archdemon','dragon','beholder']
};
var EXP_GROWTH={
  warrior:{mult:1.0, label:'ふつう'},
  knight:{mult:1.3, label:'少し遅い'},
  priest:{mult:0.75, label:'早め'},
  mage:{mult:0.75, label:'早め'},
  thief:{mult:0.55, label:'とても早い'},
  samurai:{mult:1.3, label:'少し遅い'},
  ninja:{mult:1.3, label:'少し遅い'},
  fighter:{mult:1.7, label:'かなり遅い'}
};
var DIFF_BGM={
  easy:   {drone:[[55,'sine',.20],[58.27,'sine',.10],[82.41,'triangle',.07],[110,'sine',.05]], scale:[146.83,155.56,174.61,196.0,220.0,233.08,293.66,311.13], phraseGap:5200, bell:0.5},
  normal: {drone:[[55,'sine',.22],[58.27,'sine',.13],[77.78,'triangle',.08],[110,'sine',.05]], scale:[138.59,146.83,155.56,185.0,207.65,220.0,277.18,293.66], phraseGap:4600, bell:0.55},
  hard:   {drone:[[55,'sine',.22],[65.41,'sine',.12],[82.41,'triangle',.08],[110,'sine',.05]], scale:[146.83,164.81,174.61,196.0,220.0,246.94,293.66,329.63], phraseGap:4400, bell:0.5},
  inferno:{organ:true, drone:[[65.41,'sine',.16],[130.81,'triangle',.07],[196,'sine',.05],[261.63,'sine',.035]], scale:[261.63,293.66,329.63,392.0,440.0,523.25], chords:[[130.81,164.81,196.0,261.63],[87.31,130.81,174.61,220.0],[98.0,146.83,196.0,246.94],[110.0,164.81,220.0,261.63],[130.81,164.81,196.0,329.63]], phraseGap:5200, bell:0.25}
};
var FOE_TYPES={
  ghost:   {name:'うらめしゴースト', hp:26, atk:9,  def:1, agi:11, exp:22, gold:14, skills:[{name:'怨念の爪',kind:'tech',mult:1.3},{name:'呪縛の囁き',kind:'magic',mult:1.2}]},
  skeleton:{name:'がしゃどくろ兵',   hp:34, atk:12, def:3, agi:9, exp:30, gold:20, skills:[{name:'骨剣・連斬',kind:'tech',mult:1.45},{name:'盾砕き',kind:'tech',mult:1.2}]},
  spider:  {name:'人面グモ',         hp:30, atk:13, def:2, agi:13, exp:34, gold:16, fast:true, skills:[{name:'毒牙',kind:'tech',mult:1.35},{name:'糸縫いの一刺し',kind:'tech',mult:1.5}]},
  cultist: {name:'呪詛の教徒',       hp:28, atk:10, def:2, agi:9, exp:40, gold:34, skills:[{name:'闇の呪文',kind:'magic',mult:1.5},{name:'血の呪詛',kind:'magic',mult:1.25,all:true}]},
  zombie:  {name:'腐乱ゾンビ',       hp:44, atk:11, def:1, agi:6, exp:28, gold:10, skills:[{name:'腐肉の抱擁',kind:'tech',mult:1.3}]},
  slime:   {name:'血溜まりスライム', hp:24, atk:10, def:0, agi:7, exp:20, gold:26, skills:[{name:'血飛沫',kind:'magic',mult:1.2}]},
  hellhound:{name:'地獄の猟犬',      hp:32, atk:15, def:2, agi:14, exp:38, gold:12, fast:true, skills:[{name:'火炎の牙',kind:'tech',mult:1.5},{name:'連続噛みつき',kind:'tech',mult:0.8,hits:2}]},
  wraith:  {name:'嘆きのレイス',     hp:30, atk:13, def:2, agi:12, exp:46, gold:22, skills:[{name:'魂喰らい',kind:'magic',mult:1.55},{name:'冷気の抱擁',kind:'magic',mult:1.3}]},
  mimic:   {name:'ミミック',         hp:40, atk:14, def:3, agi:8, exp:52, gold:90, skills:[{name:'貪り喰い',kind:'tech',mult:1.6}]},
  vampire: {name:'吸血貴族',         hp:46, atk:15, def:3, agi:11, exp:62, gold:70, skills:[{name:'血の宴（魔法）',kind:'magic',mult:1.5},{name:'貴族の薙ぎ払い',kind:'tech',mult:1.25,all:true}]},
  gargoyle:{name:'石像ガーゴイル',   hp:58, atk:14, def:6, agi:5, exp:58, gold:18, skills:[{name:'石化の重拳',kind:'tech',mult:1.5}]},
  lich:    {name:'死霊魔導リッチ',   hp:42, atk:16, def:2, agi:10, exp:74, gold:64, skills:[{name:'死の指先',kind:'magic',mult:1.7},{name:'アビスノヴァ',kind:'magic',mult:1.3,all:true}]},
  metal:   {name:'逃亡メタルスライム', hp:14, atk:7, def:11, agi:17, exp:320, gold:40, metal:true, skills:[{name:'ぬるぬる体当たり',kind:'tech',mult:0.9}]},
  demon:   {name:'大悪魔バルログ',   hp:66, atk:18, def:4, agi:10, exp:88, gold:60, skills:[{name:'火炎の爪',kind:'tech',mult:1.6},{name:'地獄の業火',kind:'magic',mult:1.5}]},
  reaper:  {name:'死神リーパー',     hp:58, atk:19, def:3, agi:13, exp:95, gold:45, skills:[{name:'魂刈りの大鎌',kind:'tech',mult:1.7},{name:'死の宣告',kind:'magic',mult:1.4,all:true}]},
  fallen:  {name:'堕天使セラフィム', hp:72, atk:20, def:5, agi:14, exp:120, gold:90, skills:[{name:'堕天の光槍',kind:'magic',mult:1.7},{name:'黒翼の薙ぎ払い',kind:'tech',mult:1.5,all:true}]},
  archdemon:{name:'魔神アスモデウス', hp:95, atk:22, def:6, agi:11, exp:150, gold:140, skills:[{name:'魔神の咆哮',kind:'magic',mult:1.5,all:true},{name:'粉砕の魔拳',kind:'tech',mult:1.8}]},
  dragon:  {name:'深淵邪龍ヴリトラ', hp:110, atk:21, def:5, agi:9, exp:160, gold:120, skills:[{name:'邪龍のブレス',kind:'magic',mult:1.6,all:true},{name:'噛み砕き',kind:'tech',mult:1.8}]},
  beholder:{name:'邪眼魔君オキュラス', hp:80, atk:20, def:4, agi:12, exp:135, gold:110, skills:[{name:'邪眼の死光線',kind:'magic',mult:1.8},{name:'石化光線',kind:'magic',mult:1.3,all:true}]},
  doom:    {name:'絶対者アビス・ジャッジ', hp:99999, atk:260, def:60, agi:30, exp:0, gold:0, boss:true, skills:[{name:'終末の審判',kind:'magic',mult:2.2,all:true},{name:'虚無の斬撃',kind:'tech',mult:2.5},{name:'絶対者の鉄槌',kind:'tech',mult:3.0}]},
  witch:   {name:'深淵の魔女モルガナ', hp:440, atk:18, def:4, agi:12, exp:220, gold:320, boss:true, skills:[{name:'深淵の雷',kind:'magic',mult:1.6},{name:'魔女の爪痕',kind:'tech',mult:1.5},{name:'クリスタルの暴走',kind:'magic',mult:1.35,all:true}]},

  trueboss:{name:'終焉神「月を砕きし者」', hp:35000, atk:0, def:42, agi:12, exp:0, gold:0, boss:true, skills:[]}
};
var TREASURE_TABLE=[
  {name:'錆びた銅貨', value:5, tier:'ハズレ'}, {name:'ガラクタの歯車', value:12, tier:'ハズレ'},
  {name:'ひび割れた陶器', value:18, tier:'ハズレ'}, {name:'色あせたガラス玉', value:25, tier:'ハズレ'},
  {name:'欠けた銀のスプーン', value:40, tier:'ハズレ'}, {name:'薄汚れた銅の指輪', value:55, tier:'ハズレ'},
  {name:'銀の燭台', value:120, tier:'ありふれた財宝'}, {name:'古びた金時計', value:180, tier:'ありふれた財宝'},
  {name:'象牙の小像', value:240, tier:'ありふれた財宝'}, {name:'真珠の首飾り', value:320, tier:'ありふれた財宝'},
  {name:'銀の聖杯', value:400, tier:'ありふれた財宝'}, {name:'古代の銀貨袋', value:480, tier:'ありふれた財宝'},
  {name:'エメラルドの原石', value:650, tier:'貴重な財宝'}, {name:'金の懐中時計', value:800, tier:'貴重な財宝'},
  {name:'ルビーのペンダント', value:1000, tier:'貴重な財宝'}, {name:'サファイアの宝冠', value:1300, tier:'貴重な財宝'},
  {name:'呪われた黄金の仮面', value:1600, tier:'貴重な財宝'}, {name:'古代王の宝玉', value:2000, tier:'貴重な財宝'},
  {name:'深淵の紅玉', value:3000, tier:'至宝'}, {name:'星屑ダイヤの原石', value:4200, tier:'至宝'},
  {name:'古代王の王冠', value:5500, tier:'至宝'}, {name:'魔女の秘宝・深淵の心臓', value:8000, tier:'至宝'}
];
var TREASURE_ODDS={
  easy:[0.34,0.76,0.95], normal:[0.26,0.68,0.92], hard:[0.18,0.58,0.88], inferno:[0.10,0.46,0.82]
};
var JOBS={
  warrior:{cls:'戦士', face:'warrior', hp:60, atk:16, def:7, tdef:6, mdef:3, agi:5, agiLabel:'遅い', trait:'たまに たたかうで追撃、技の威力がたまに2倍', wazaDouble:0.3, wazaDoubleBroken:0.7, extraAtk:0.3, sparkMult:1, evade:0},
  knight:{cls:'騎士', face:'knight', hp:78, atk:13, def:12, tdef:12, mdef:8, agi:3, agiLabel:'かなり遅い', trait:'かばう時に防御・技防・魔防2倍', coverDefMult:2, cover:0.5, sparkMult:1, evade:0},
  priest:{cls:'僧侶', face:'priest', hp:46, atk:11, def:5, tdef:4, mdef:7, agi:5, agiLabel:'遅い', trait:'ターン終了後、味方を回復', healTurn:1, sparkMult:1, evade:0},
  mage:{cls:'魔法使い', face:'mage', hp:32, atk:10, def:3, tdef:2, mdef:10, agi:5, agiLabel:'遅い', trait:'攻撃後に炎の魔法で追撃。レベルで威力が増える', fireChase:24, fireChasePerLv:4, sparkMult:1, evade:0},
  thief:{cls:'盗賊', face:'thief', hp:36, atk:13, def:4, tdef:4, mdef:4, agi:14, agiLabel:'かなり早い', trait:'攻撃後たまにお金を盗む、回避が高い', steal:0.42, sparkMult:1, evade:0.28},
  fighter:{cls:'格闘家', face:'fighter', hp:64, atk:14, def:5, tdef:3, mdef:3, agi:11, agiLabel:'早い', trait:'技なし。レベルで増える連撃／クリティカルダメージもレベルで上昇', noWaza:true, multiHit:true, sparkMult:0, evade:0},
  samurai:{cls:'侍', face:'samurai', hp:48, atk:15, def:6, tdef:6, mdef:3, agi:8, agiLabel:'ふつう', trait:'技の閃き確率1.5倍。強力な技を閃く', sparkMult:1.5, evade:0.05},
  ninja:{cls:'忍者', face:'ninja', hp:26, atk:14, def:3, tdef:3, mdef:4, agi:15, agiLabel:'かなり早い', trait:'技の閃き確率2倍、回避が高い', sparkMult:2, evade:0.3}
};
var NAME_POOL=['アレン','カイ','ルカ','セイ','レン','ユイ','ハル','ソラ','ジン','ミオ','タクミ','リオ','シオン','ケン','アキラ','ヒナ','リュウ','サラ','ノア','エマ','ガイ','リン','コウ','メイ','シン','ユウ','ラナ','トワ','イブキ','カナデ','ゼン','ミツキ',
'アカリ','ユキノ','サクラ','ルナ','ティア','ノエル','リリィ','モモ','コハク','ツバキ','アオイ','スズ','ハヅキ','チトセ','ミライ','ホタル','ナギサ','カエデ','スミレ','アンズ',
'ぽち','モフミ','にゃんた','ぽんすけ','ガルル','もちもち','フワリン','ぷりん','わたあめ','ゴロニャン','ぽてと','おもち','にゃんこ','わんた','もふもふ','ぽんぽこ','ちゅん','ぷにぷに','バナナ','メロン','おにぎり','たまご','ぴよこ','がおー','もぐもぐ','ふにゃ','どやお','へんてこ','ポンコツ','まめしば','コロッケ','シュークリーム','タピオカ','ずんだ','わらび','きなこ','あんこ','ちゃちゃ','ノンノ','ミケ','トラジロウ','ハチワレ','モフジロウ','ニャル','ルルル','ぺぺ','ボボ','ググ','ピピピ','ドドド','バブ','スヤスヤ','ヨチヨチ'];
var JOB_WAZA={

  warrior:[
    {id:'w_hayate', name:'風神哭く天翔旋風斬', mult:1.2, hits:1, all:true, desc:'全体技。哭く風神の如く敵全体を天翔の旋風で薙ぐ'},
    {id:'w_tachi', name:'断罪・鎧獄断ち割り', mult:2.3, hits:1, desc:'単体。鎧ごと地獄へ断ち割る重撃'},
    {id:'w_kabuto', name:'天覇・兜割り葬送', mult:2.5, hits:1, desc:'単体。頭上から兜ごと叩き割り葬る一撃'},
    {id:'w_gouha', name:'剛破・大地咆哮斬', mult:1.7, hits:1, all:true, desc:'全体技。大地の咆哮と共に敵全体を砕く剛剣'},
    {id:'w_shinku', name:'真空・虚無の牙', mult:1.4, hits:1, all:true, desc:'全体技。虚無の真空刃を敵全体へ飛ばす'},
    {id:'w_ryuu', name:'龍神咆哮・蒼天閃', mult:3.1, hits:1, desc:'単体。龍神の咆哮と共に放つ蒼天の奥義'},
    {id:'w_tenku', name:'天空審判・断頭落とし', mult:2.9, hits:1, desc:'単体。跳躍して天の審判を落とす一撃必殺'},
    {id:'w_issen', name:'一文字・無心断罪斬', mult:2.0, hits:1, desc:'単体。迷いなく振り抜く無心の断罪斬'},
    {id:'w_hissatsu', name:'死線・心臓貫き冥府送り', mult:3.4, hits:1, desc:'単体。急所の心臓を貫き冥府へ送る一撃必殺'},
    {id:'w_dankuu', name:'断空・虚空裂断斬', mult:1.8, hits:1, all:true, desc:'全体技。虚空ごと裂き断ち、敵全体を断ち割る'},
    {id:'w_gansai', name:'岩砕・地獄門破り', mult:1.6, hits:1, all:true, desc:'全体技。地獄の門すら砕く衝撃を敵全体へ'},
    {id:'w_senpuu', name:'旋風・天哭薙ぎ払い', mult:1.15, hits:1, all:true, desc:'全体技。天哭の旋風で敵全体を薙ぎ払う'},
    {id:'w_tenha', name:'天覇断空・世界断ち', mult:2.8, hits:1, all:true, rare:true, desc:'伝説の全体剣閃。世界そのものを断ち割る'},
    {id:'w_mugen', name:'無限斬・二十連冥牙', mult:1.0, hits:20, random:true, broken:true, desc:'【壊れ技】単体20連撃。ただし対象は一撃ごとに敵ランダムで、冥府の牙が襲い続ける'}
  ],

  knight:[
    {id:'k_bash', name:'聖盾轟撃・墓標バッシュ', mult:1.6, hits:1, buff:true, desc:'大盾で殴りつけ、使用後に防御・技防・魔防が上がる（3ターン）'},
    {id:'k_cross', name:'十字断罪・贖罪の刻印', mult:2.0, hits:1, healAfter:18, desc:'十字に斬り裂き、発動後に自身か味方の誰かを回復する'},
    {id:'k_lance', name:'騎槍突撃・天穿ち', mult:2.3, hits:1, buff:true, desc:'騎槍で天をも穿ち、使用後に防御・技防・魔防が上がる（3ターン）'},
    {id:'k_teppeki', name:'鉄壁崩し・絶望破砕', mult:2.4, hits:1, buff:true, desc:'鉄壁をも崩す一剣。使用後に防御・技防・魔防が上がる（3ターン）'},
    {id:'k_oath', name:'王国騎士の誓剣・血盟', mult:2.6, hits:1, healAfter:24, desc:'血盟の誓いを乗せた渾身の一剣。発動後に自身か味方の誰かを回復する'},
    {id:'k_daichi', name:'大地断ち・地獄裂き', mult:2.1, hits:1, buff:true, desc:'大地を割り地獄を裂く重撃。使用後に防御・技防・魔防が上がる（3ターン）'},
    {id:'k_tateku', name:'盾割り重撃・鉄屑葬', mult:1.9, hits:1, healAfter:20, desc:'盾ごと砕き鉄屑に葬る重撃。発動後に自身か味方の誰かを回復する'},
    {id:'k_seisen', name:'聖戦の号令・断罪斬', mult:1.9, hits:1, buff:true, desc:'聖戦の号令と共に放つ単体の断罪斬。使用後に防御・技防・魔防が上がる（3ターン）'},
    {id:'k_guard', name:'守護の薙ぎ・絶対防壁', mult:1.8, hits:1, healAfter:16, desc:'味方を守る絶対防壁の薙ぎ。発動後に自身か味方の誰かを回復する'},
    {id:'k_aegis', name:'アイギス天衝・神盾降臨', mult:4.1, hits:1, rare:true, buff:true, desc:'神盾の加護が降臨する伝説の一撃。使用後に防御・技防・魔防が上がる（3ターン）'},
    {id:'k_20bai', name:'神罰天誅・二十倍斬', mult:20, hits:1, broken:true, healAfter:30, desc:'【壊れ技】通常の20倍の威力で天誅を下す。発動後に自身か味方の誰かを大きく回復する'}
  ],

  priest:[
    {id:'p_sei', name:'聖撃・邪悪滅却', mult:1.8, hits:1, magic:true, healAfter:8, desc:'単体聖魔法。発動後、味方の誰かを少し回復する'},
    {id:'p_joka', name:'浄化の光・穢土葬送', mult:1.3, hits:1, all:true, magic:true, healAfter:9, desc:'全体聖魔法。穢れを葬る浄化の光。発動後、味方の誰かを少し回復する'},
    {id:'p_hammer', name:'神罰の鉄槌・天誅', mult:2.6, hits:1, healAfter:7, desc:'天誅の鉄槌を落とす。発動後、味方の誰かを少し回復する'},
    {id:'p_seikou', name:'聖光弾・天啓の雨', mult:1.35, hits:1, all:true, magic:true, regenAfter:true, desc:'全体聖魔法。天啓の雨の如き聖光。発動後、味方の誰かに毎ターン回復がつく（2ターン）'},
    {id:'p_daitui', name:'断罪の大槌・罪状粉砕', mult:2.5, hits:1, healAfter:7, desc:'罪状を粉砕する大槌の一撃。発動後、味方の誰かを少し回復する'},
    {id:'p_inori', name:'祈祷聖剣・天への祈り', mult:2.2, hits:1, magic:true, regenAfter:true, desc:'単体聖魔法。発動後、味方の誰かに毎ターン回復がつく（2ターン）'},
    {id:'p_yukou', name:'癒光の裁き・慈悲と断罪', mult:1.2, hits:1, all:true, magic:true, healAfter:14, desc:'全体聖魔法。慈悲と断罪の癒光。発動後、味方の誰かを回復する'},
    {id:'p_tenkei', name:'天啓の光柱・神の啓示', mult:1.5, hits:1, all:true, magic:true, healAfter:8, desc:'全体聖魔法。神の啓示の光柱。発動後、味方の誰かを少し回復する'},
    {id:'p_danzai', name:'断罪・最終審判', mult:2.4, hits:1, magic:true, healAfter:8, desc:'単体に最終審判の光。発動後、味方の誰かを少し回復する'},
    {id:'p_seraph', name:'熾天使降臨・セラフィム閃', mult:2.8, hits:1, all:true, magic:true, rare:true, healAfter:12, desc:'熾天使が舞い降りる伝説の全体聖技。発動後、味方の誰かを回復する'},
    {id:'p_20bai', name:'神罰降臨・二十倍天誅', mult:20, hits:1, all:true, magic:true, broken:true, healAfter:11, desc:'【壊れ技】神の怒りそのもの。威力20倍の聖光を敵全体へ。発動後、味方の誰かを回復する'}
  ],

  mage:[
    {id:'m_gouka', name:'業火球・煉獄爆ぜ', mult:1.6, hits:1, all:true, magic:true, desc:'敵全体を煉獄の業火で焼く'},
    {id:'m_hyou', name:'氷結閃・絶対零度', mult:1.8, hits:1, all:true, magic:true, desc:'敵全体を絶対零度の氷で貫く'},
    {id:'m_rairensa', name:'雷連鎖・天雷葬送', mult:1.7, hits:1, all:true, magic:true, desc:'連鎖する天雷で敵全体を葬る'},
    {id:'m_arashi', name:'嵐の呼び声・天災招来', mult:1.3, hits:1, all:true, magic:true, desc:'天災の魔風を敵全体に叩きつける'},
    {id:'m_meteor', name:'メテオ閃・星屑滅却', mult:2.6, hits:1, all:true, magic:true, desc:'星屑を敵全体に落とす禁断の奥義'},
    {id:'m_aurora', name:'極光閃・虹彩断罪', mult:2.2, hits:1, all:true, magic:true, desc:'極光の刃で敵全体を切り裂く'},
    {id:'m_seiun', name:'星屑乱舞・銀河葬', mult:1.5, hits:1, all:true, magic:true, desc:'星屑を敵全体に降らせ銀河に葬る'},
    {id:'m_endan', name:'炎弾乱舞・紅蓮雨', mult:1.4, hits:1, all:true, magic:true, desc:'紅蓮の炎弾を雨の如く敵全体にばらまく'},
    {id:'m_hyousou', name:'氷槍・氷獄葬送雨', mult:1.5, hits:1, all:true, magic:true, desc:'氷獄の槍を雨の如く敵全体へ降らせる'},
    {id:'m_abyssin', name:'深淵の炎・奈落業火', mult:1.8, hits:1, all:true, magic:true, desc:'奈落の業火で敵全体を焼き尽くす'},
    {id:'m_abyss', name:'アビスノヴァ・深淵爆誕', mult:3.6, hits:1, all:true, magic:true, rare:true, desc:'深淵の星が爆誕する伝説の全体魔法'},
    {id:'m_20ren', name:'深淵爆発・三十連星葬', mult:1.0, hits:30, random:true, magic:true, broken:true, desc:'【壊れ技】単体扱いの30連撃。星屑が一撃ごとに敵ランダムへ30連発で叩き込まれる禁断魔法'}
  ],

  thief:[
    {id:'t_kage', name:'影縫い・闇夜葬送', mult:1.1, hits:1, all:true, stun:true, desc:'全体技。闇夜に影を縫って全体を斬り、敵を行動不能にすることがある'},
    {id:'t_niren', name:'盗賊の二連牙・影牙', mult:0.85, hits:2, desc:'素早い影の二連撃'},
    {id:'t_dokuga', name:'毒塗り二連刺し・死毒牙', mult:0.9, hits:2, desc:'死毒を塗った刃の二連刺し'},
    {id:'t_renzan', name:'連続盗斬・欲望の牙', mult:0.8, hits:2, stealBonus:true, desc:'斬りながら二度盗む欲望の牙'},
    {id:'t_sanren', name:'三連牙・瞬影殺', mult:0.7, hits:3, desc:'目にも止まらぬ瞬影の三連撃'},
    {id:'t_goudatsu', name:'財宝強奪斬・強欲の一閃', mult:2.2, hits:1, stealTreasure:true, desc:'斬りながら敵の財宝を盗むことがある強欲の一閃'},
    {id:'t_shibire', name:'痺れ針・麻痺葬', mult:1.2, hits:1, stun:true, desc:'痺れ針で敵を行動不能にすることがある'},
    {id:'t_gold', name:'ゴールドラッシュ・黄金強奪', mult:2.0, hits:1, stealBonus:true, desc:'斬りながら金品もかっさらう黄金強奪'},
    {id:'t_mekura', name:'目潰し閃・闇落とし', mult:0.95, hits:1, all:true, stun:true, desc:'全体技。闇を落とす目潰しで全体を斬り、敵を行動不能にすることがある'},
    {id:'t_shikaku', name:'死角の一刺し・無音殺', mult:2.6, hits:1, desc:'数少ない大技。完全な死角からの無音の一刺し'},
    {id:'t_enmaku', name:'煙幕斬・朧闇薙ぎ', mult:1.1, hits:1, all:true, desc:'煙に紛れて全体を朧闇に斬る'},
    {id:'t_phantom', name:'ファントムスティール・幻影強奪', mult:4.0, hits:1, rare:true, stealTreasure:true, desc:'姿なき伝説の大盗賊の単体一閃。財宝を盗むことがある'},
    {id:'t_20ren', name:'千影・万牙葬送', mult:3.0, hits:10, all:true, broken:true, stealBonus:true, desc:'【壊れ技】千の影の万牙が敵全体を10波にわたって襲う全体連撃。1波×3.0の10連波で合計×30相当、敵が1体でも全員でも桁違いの威力で葬り去る'}
  ],

  samurai:[
    {id:'s_iai', name:'居合閃・月下無音', mult:1.9, hits:1, desc:'月下に無音で鞘走る一瞬の居合'},
    {id:'s_tsukikage', name:'月影斬・朧月葬', mult:2.2, hits:1, desc:'朧月をまとう単体斬撃'},
    {id:'s_mumei', name:'無明逆流れ・心無き剣', mult:2.9, hits:1, desc:'心なき剣の極致'},
    {id:'s_ryuusui', name:'流水斬・清流断ち', mult:1.8, hits:1, desc:'流れる水のような太刀筋で単体を断つ'},
    {id:'s_guren', name:'紅蓮居合・炎獄斬', mult:2.4, hits:1, desc:'紅蓮の炎獄をまとう居合'},
    {id:'s_shingan', name:'心眼一閃・見切り滅殺', mult:2.75, hits:1, desc:'心眼で見切る必中の滅殺一閃'},
    {id:'s_ittou', name:'一刀両断・運命断ち', mult:3.1, hits:1, desc:'運命ごと両断する渾身の一刀'},
    {id:'s_shippu', name:'疾風居合・風神斬', mult:2.0, hits:1, desc:'風神のごとき速さの居合'},
    {id:'s_ryuubi', name:'龍尾返し・龍尾断ち', mult:1.9, hits:1, desc:'単体を断つ龍の尾の一閃'},
    {id:'s_rangetsu', name:'嵐月斬・月嵐断罪', mult:2.0, hits:1, desc:'嵐の月光で単体を断罪する一太刀'},
    {id:'s_tenhamusou', name:'天覇無双斬・天下無双', mult:7.0, hits:1, rare:true, desc:'天下無双と謳われた伝説の太刀。戦士の伝説技を大きく上回る'},
    {id:'s_20bai', name:'無双・三十倍居合・神速', mult:30, hits:1, broken:true, desc:'【壊れ技】居合の極み。威力30倍、見切ることすら許さない'}
  ],

  ninja:[
    {id:'n_shuri', name:'手裏剣乱舞・影手裏剣雨', mult:0.7, hits:3, desc:'影の手裏剣の乱れ撃ち'},
    {id:'n_kage', name:'影分身斬・分身滅殺', mult:0.85, hits:2, fast:true, desc:'分身と共に斬る。使用後にファストアタックで追撃する'},
    {id:'n_doku', name:'毒牙閃・死毒葬', mult:1.8, hits:1, stun:true, desc:'死毒を塗った苦無の一閃。敵を行動不能にすることがある'},
    {id:'n_oboro', name:'朧月夜・月闇葬送', mult:1.25, hits:1, all:true, stun:true, desc:'全体技。朧月の闇で全体を斬り、敵を行動不能にすることがある'},
    {id:'n_bakuen', name:'忍法・爆炎陣地獄', mult:1.7, hits:1, all:true, magic:true, desc:'全体技。地獄の爆炎を仕掛ける忍法'},
    {id:'n_kunai4', name:'苦無・四連投死雨', mult:0.6, hits:4, desc:'苦無を死の雨の如く四連で投げ込む'},
    {id:'n_suijin', name:'水遁・水刃葬送', mult:1.35, hits:1, all:true, magic:true, stun:true, desc:'全体技。水の刃で全体を切り裂き、敵を行動不能にすることがある忍法'},
    {id:'n_raiton', name:'雷遁の術・天雷滅却', mult:1.45, hits:1, all:true, magic:true, fast:true, desc:'全体技。天雷を敵全体に落とす忍法。使用後にファストアタックで追撃する'},
    {id:'n_bunshinren', name:'分身連斬・影連殺', mult:0.9, hits:2, fast:true, desc:'分身と連係して斬る。使用後にファストアタックで追撃する'},
    {id:'n_dokumu', name:'毒霧爆ぜ・毒獄霧', mult:1.35, hits:1, all:true, magic:true, desc:'毒獄の霧を爆ぜさせ全体を包む'},
    {id:'n_tenma', name:'天魔滅殺・禁断解放', mult:2.6, hits:1, all:true, rare:true, fast:true, desc:'天魔すら滅する禁断解放の全体忍術。使用後にファストアタックで追撃する'},
    {id:'n_20ren', name:'天魔・二十五連滅殺葬', mult:1.0, hits:25, random:true, broken:true, desc:'【壊れ技】単体25連撃。ただし対象は一撃ごとに敵ランダムで、分身と共に滅殺し続ける禁断の奥義'}
  ]
};
var WAZA_TAUNT={
  w_issen:'一文字に斬る――迷いなど、とうに捨てた！', w_hissatsu:'必殺――心臓、貫いた！', w_dankuu:'断空の一閃、空気ごと両断だ！', w_gansai:'岩砕きの一撃、粉々になれ！',
  k_daichi:'大地よ裂けよ、この一撃に続け！', k_tateku:'盾ごと砕く――守りは俺が破る！',
  p_yukou:'癒しの光よ、裁きと共に降り注げ！',
  t_sanren:'三連牙、影より速く！', t_shibire:'痺れて眠れ、二度と動くな！', t_mekura:'目を潰した。次は命だ！',
  s_ittou:'一刀両断――分かたれたのは貴様の運命だ！', s_shippu:'疾風居合、風より先に斬る！',
  m_abyssin:'深淵の炎よ、奥底から焼き尽くせ！',
  w_nidan:'二段の牙、貴様に躱わせるか？', w_hayate:'風よ哭け――俺の剣は疾風より速い！', w_senpuu:'吹き荒れろ旋風、塵すら残すな！',
  w_tachi:'鎧？ 何だそれ、紙切れ同然だ！', w_gouha:'岩よ、砕ける覚悟はできているか！', w_ryuu:'吠えろ龍閃、蒼き天を裂け！',
  w_sandan:'三度の牙に、逃げ場など既に無い！', w_kabuto:'兜ごと逝け、武士の名において！', w_yokonagi:'一文字に薙ぐ――横たわるのは貴様だ！',
  w_renda:'烈火の如く！ 斬！ 斬！ 斬！', w_tenku:'天より落ちる審判、受けてみよ！', w_shinku:'刃は届くぞ、真空の彼方からでも！',
  w_tenha:'空そのものを断つ――天覇、降臨！', w_mugen:'二十の冥牙、標的は運命に委ねた！ 数える暇すら与えぬ！',
  k_bash:'この盾は壁にして、貴様の墓標だ！', k_guard:'仲間に指一本触れさせるな！ その首、守護の剣で落とす！', k_cross:'十字に刻め、断罪の刻印を！',
  k_oath:'この誓い、血で裏切るな――いざ、参る！', k_randa:'盾の連打、骨の髄まで響け！', k_lance:'騎槍一閃、貫け！ 貴様の心臓を！',
  k_seisen:'号令は下った。断罪の一閃、受けよ！', k_teppeki:'鉄壁？ 笑わせるな、豆腐同然だ！', k_aegis:'神盾よ落ちよ、天衝の裁きを下せ！',
  k_20bai:'天罰二十倍――神すら止められぬ！',
  p_sei:'聖光よ宿れ、邪悪を打ち砕け！', p_joka:'穢れよ消えよ、浄化の光に抱かれよ！', p_danzai:'裁きは下った。悔い改める暇はない！',
  p_hammer:'天の鉄槌、落ちよ！ 罪を砕け！', p_seikou:'聖光弾、闇を焼き払え！', p_daitui:'この大槌に、貴様の罪を量ろう！',
  p_tenkei:'天啓の光柱よ、すべてを白に染めよ！', p_inori:'祈りは届く――癒しと共に、貴様を討つ！', p_seraph:'熾天使よ舞い降りよ、伝説は今ここに！',
  p_20bai:'神罰降臨――二十倍の怒り、受けよ！',
  m_endan:'炎弾よ連なれ、紅蓮の雨となれ！', m_hyou:'凍てつけ、魂までも氷の刃で！', m_rai:'詠唱は不要。雷よ、俺より速く走れ！',
  m_arashi:'嵐よ来たれ、すべてを巻き上げろ！', m_meteor:'星屑よ落ちよ、禁断は今解き放たれる！', m_hyousou:'氷槍二連、骨まで凍らせてやる！',
  m_rairensa:'雷の連鎖、逃げ切れるものか！', m_gouka:'業火球よ爆ぜよ、灰すら残すな！', m_seiun:'星屑乱舞、夜空ごと降り注げ！',
  m_aurora:'極光の刃、虹色に貴様を裂く！', m_abyss:'深淵の星よ爆ぜよ――世界よ、震えよ！', m_20ren:'三十連星、深淵の爆発に沈め！',
  t_kage:'影を縫った。次は貴様の命だ。', t_niren:'盗賊の二連牙、目で追えるか？', t_enmaku:'煙に紛れて全員斬る。姿は見えまい！',
  t_gold:'命も金も、全部いただく！', t_shikaku:'死角は俺の庭だ。一刺しで終わりだ！', t_renzan:'斬って盗んで、もう一度盗む！',
  t_yamiuchi:'闇は俺の味方だ。気づいた時には遅い！', t_dokuga:'毒塗り二連、痺れて眠れ！', t_goudatsu:'財宝ごと強奪だ、文句はあの世で言え！',
  t_bunshin:'分身に惑わされろ、全員まとめて斬る！', t_phantom:'姿なき一閃――伝説は盗めない！', t_20ren:'千影の万牙、影に溺れて全員沈め！',
  s_iai:'居合一閃、鞘走る音が最期の音だ！', s_tsubame:'燕返し、二度の太刀に死角なし！', s_tsukikage:'月影をまとう太刀、静かに貴様を斬る！',
  s_ryuubi:'龍の尾が唸る、一刀で断つ！', s_mumei:'無明の剣に、心など要らぬ！', s_ryuusui:'流水の如く、淀みなく斬る！',
  s_guren:'紅蓮をまとう居合、燃えて散れ！', s_mikazuki:'三日月二連、夜空に描く死の弧！', s_rangetsu:'嵐月よ奔れ、月光で一太刀に裂け！',
  s_shingan:'心眼は見切った。必中の一閃！', s_tenhamusou:'天覇無双――天下に並ぶ者なし！', s_20bai:'三十倍居合、見切ることすら許さぬ！',
  n_shuri:'手裏剣乱舞、雨のように降れ！', n_kage:'影分身と共に斬る、どれが本物か？', n_doku:'毒牙一閃、苦無は既に届いている！',
  n_oboro:'朧月夜に消えよ、全員斬る！', n_bakuen:'忍法・爆炎陣、吹き飛べ！', n_kunai4:'苦無四連投、避け切れるか！',
  n_suijin:'水遁・水刃、流れに逆らうな！', n_raiton:'雷遁の術、天より落ちよ！', n_bunshinren:'分身連斬、本物は最後に斬る！',
  n_dokumu:'毒霧爆ぜ、息をするな！', n_tenma:'天魔すら滅する――禁断、解禁！', n_20ren:'二十五連滅殺、分身と共に地獄へ落ちよ！'
};
var DIFF_THEME={
  easy:   {bg:0x050408, fog:0x07050c, fogD:0.045, amb:0x7a7398, ambI:1.5,  hemi:0x8a84b8, wall:0xffffff, floor:0xffffff, ceil:0x17131f, torch:0xff8c3a, flame:0xffffff, plight:0xffb36b, crystal:0xff3d5e},
  normal: {bg:0x060410, fog:0x0c0618, fogD:0.052, amb:0x6a5f9e, ambI:1.35, hemi:0x7a6cc0, wall:0xcfc2e8, floor:0xd8d2ea, ceil:0x1b152e, torch:0xff7a4a, flame:0xffd8c8, plight:0xffa37a, crystal:0xff2d78},
  hard:   {bg:0x1a1410, fog:0x2a2018, fogD:0.034, amb:0xb8a888, ambI:1.85, hemi:0xd8c9a0, wall:0xffe9c4, floor:0xf5e6c8, ceil:0x4a3a28, torch:0xffa03a, flame:0xffffff, plight:0xffcf8a, crystal:0xff5040},
  inferno:{bg:0xd6c096, fog:0xe8dcbc, fogD:0.02, amb:0xffe9c4, ambI:2.0,  hemi:0xf3e3bc, wall:0xffffff, floor:0xffffff, ceil:0xffffff, torch:0xffc46a, flame:0xfff3d0, plight:0xffe2a8, crystal:0xffd34d}
};
var FX_KIND_BY_ID={
  w_nidan:'slash', w_hayate:'wind', w_senpuu:'wind', w_tachi:'slash', w_gouha:'dragon', w_ryuu:'dragon', w_tenha:'dragon', w_mugen:'slash',
  w_sandan:'slash', w_kabuto:'dragon', w_yokonagi:'wind', w_renda:'slash', w_tenku:'dragon', w_shinku:'wind',
  w_issen:'slash', w_hissatsu:'dragon', w_dankuu:'dragon', w_gansai:'dragon',
  k_daichi:'dragon', k_tateku:'slash',
  p_yukou:'holy',
  t_sanren:'slash', t_shibire:'poison', t_mekura:'shadow',
  s_ittou:'dragon', s_shippu:'wind',
  m_abyssin:'fire',
  k_bash:'slash', k_guard:'wind', k_cross:'holy', k_oath:'holy', k_aegis:'holy', k_20bai:'holy',
  k_randa:'slash', k_lance:'slash', k_seisen:'holy', k_teppeki:'dragon',
  p_sei:'holy', p_joka:'holy', p_danzai:'holy', p_hammer:'holy', p_seraph:'holy', p_20bai:'holy',
  p_seikou:'holy', p_daitui:'holy', p_tenkei:'holy', p_inori:'holy',
  m_endan:'fire', m_hyou:'ice', m_rai:'thunder', m_arashi:'wind', m_meteor:'meteor', m_abyss:'meteor', m_20ren:'meteor',
  m_hyousou:'ice', m_rairensa:'thunder', m_gouka:'fire', m_seiun:'meteor', m_aurora:'ice',
  t_kage:'shadow', t_niren:'slash', t_enmaku:'shadow', t_gold:'slash', t_shikaku:'shadow', t_phantom:'shadow', t_20ren:'shadow',
  t_renzan:'slash', t_yamiuchi:'shadow', t_dokuga:'poison', t_goudatsu:'slash', t_bunshin:'shadow',
  s_iai:'slash', s_tsubame:'wind', s_tsukikage:'shadow', s_ryuubi:'dragon', s_mumei:'dragon', s_tenhamusou:'dragon', s_20bai:'dragon',
  s_ryuusui:'wind', s_guren:'fire', s_mikazuki:'slash', s_rangetsu:'wind', s_shingan:'slash',
  n_shuri:'slash', n_kage:'shadow', n_doku:'poison', n_oboro:'shadow', n_bakuen:'fire', n_tenma:'shadow', n_20ren:'shadow',
  n_kunai4:'slash', n_suijin:'ice', n_raiton:'thunder', n_bunshinren:'shadow', n_dokumu:'poison',
  chase:'fire'
};
var FX_COLORS={slash:['#ffffff','#ffd34d','#ffb300'], dragon:['#ff5d3a','#ffd34d','#ffffff'], fire:['#ff9a3c','#ff3d2e','#ffd34d'],
  thunder:['#a8e2ff','#fff3a0','#ffffff'], holy:['#fff3a0','#8fd8ff','#ffffff'], wind:['#8affc1','#eafff2','#a8e2ff'], meteor:['#ffe98a','#ff5d73','#ff9a3c'],
  ice:['#ffffff','#7fd0ff','#a8e2ff'], poison:['#d8ffb0','#b6ff5e','#9d7bff'], shadow:['#c9b8ff','#9d7bff','#2a1050']};
