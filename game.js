const canvas=document.getElementById('world'),ctx=canvas.getContext('2d');
let W,H,dpr=1;
function resize(){dpr=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;canvas.width=W*dpr;canvas.height=H*dpr;canvas.style.width=W+'px';canvas.style.height=H+'px';ctx.setTransform(dpr,0,0,dpr,0,0)}addEventListener('resize',resize);resize();
const state={started:false,x:280,y:380,dir:'down',step:0,paused:false,battle:false,story:0,hp:120,maxHp:120,ap:24,maxAp:24,gil:180,level:1,xp:0,potions:2,defeated:0};
const keys={};addEventListener('keydown',e=>{keys[e.key.toLower?e.key.toLowerCase():e.key]=true;if(['arrowup','arrowdown','arrowleft','arrowright',' ','enter'].includes(e.key.toLower()))e.preventDefault();if(e.key==='Enter'||e.key===' ')action()});addEventListener('keyup',e=>keys[e.key.toLower?e.key.toLowerCase():e.key]=false);
function rnd(seed){let x=Math.sin(seed*999)*10000;return x-Math.floor(x)}
function drawWorld(){ctx.clearRect(0,0,W,H);let t=performance.now()/1000;
  let sky=ctx.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#74aeb7');sky.addColorStop(.55,'#c1d0b2');sky.addColorStop(.551,'#5d8a75');sky.addColorStop(1,'#274e4b');ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
  // distant sea and layered islands
  ctx.fillStyle='#82aaa5';ctx.beginPath();ctx.moveTo(0,H*.50);ctx.quadraticCurveTo(W*.18,H*.43,W*.32,H*.51);ctx.quadraticCurveTo(W*.52,H*.42,W*.66,H*.50);ctx.quadraticCurveTo(W*.82,H*.43,W,H*.49);ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.fill();
  ctx.fillStyle='#315b55';for(let i=-1;i<6;i++){let x=i*260-((t*2)%260),y=H*.43+Math.sin(i)*18;ctx.beginPath();ctx.moveTo(x,y+35);ctx.quadraticCurveTo(x+90,y-80,x+180,y+35);ctx.fill()} 
  // village cobblestone
  ctx.fillStyle='#b9b08c';ctx.beginPath();ctx.moveTo(0,H*.58);ctx.lineTo(W,H*.52);ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.fill();ctx.globalAlpha=.18;ctx.strokeStyle='#52666a';ctx.lineWidth=1;for(let y=H*.58;y<H;y+=35){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y+Math.sin(y)*5);ctx.stroke()}ctx.globalAlpha=1;
  // buildings
  drawHouse(70,H*.38,150,150,'#d9cda7','#704c44');drawHouse(W-240,H*.43,180,140,'#c7bc98','#6a7b76');drawTower(W*.48,H*.28,90,220);
  // dock
  ctx.fillStyle='#725d49';ctx.fillRect(W*.52,H*.57,300,38);ctx.fillStyle='#4d4840';for(let x=W*.52;x<W*.52+300;x+=32)ctx.fillRect(x,H*.58,4,70);
  // boats
  drawBoat(W*.78,H*.69,1);drawBoat(W*.38,H*.64,.7);
  // palms/flowers
  for(let i=0;i<13;i++){let x=(i*137+35)%W,y=H*.66+(i%4)*32;drawPalm(x,y)}
  // player
  drawPlayer(state.x,state.y,t);
}
function drawHouse(x,y,w,h,wall,roof){ctx.fillStyle=wall;ctx.fillRect(x,y+h*.28,w,h*.72);ctx.fillStyle=roof;ctx.beginPath();ctx.moveTo(x-15,y+h*.32);ctx.lineTo(x+w*.5,y);ctx.lineTo(x+w+15,y+h*.32);ctx.fill();ctx.fillStyle='#e0aa62';ctx.fillRect(x+w*.42,y+h*.58,28,50);ctx.fillStyle='#4b6a75';ctx.fillRect(x+18,y+h*.48,24,28)}
function drawTower(x,y,w,h){ctx.fillStyle='#b8b8a1';ctx.fillRect(x,y+h*.22,w,h*.78);ctx.fillStyle='#7b5e48';ctx.beginPath();ctx.moveTo(x-16,y+h*.24);ctx.lineTo(x+w*.5,y);ctx.lineTo(x+w+16,y+h*.24);ctx.fill();ctx.fillStyle='#5d8d98';ctx.fillRect(x+w*.38,y+h*.36,18,42)}
function drawBoat(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#4e4a42';ctx.beginPath();ctx.moveTo(-50,10);ctx.lineTo(55,10);ctx.lineTo(35,28);ctx.lineTo(-28,28);ctx.fill();ctx.strokeStyle='#ddd0a1';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,8);ctx.lineTo(0,-55);ctx.stroke();ctx.fillStyle='#b7cbca';ctx.beginPath();ctx.moveTo(3,-52);ctx.lineTo(3,-5);ctx.lineTo(38,-10);ctx.fill();ctx.restore()}
function drawPalm(x,y){ctx.fillStyle='#7a633f';ctx.fillRect(x-3,y-35,6,35);ctx.strokeStyle='#4a7158';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x,y-34);ctx.quadraticCurveTo(x-20,y-58,x-38,y-48);ctx.moveTo(x,y-34);ctx.quadraticCurveTo(x+20,y-58,x+38,y-48);ctx.stroke()}
function drawPlayer(x,y,t){ctx.save();ctx.translate(x,y);ctx.fillStyle='rgba(5,20,25,.25)';ctx.beginPath();ctx.ellipse(0,4,18,7,0,0,Math.PI*2);ctx.fill();let walk=Math.sin(t*10)*3;if(state.step%2)walk=-walk;ctx.fillStyle='#d0aa72';ctx.fillRect(-10,-33,20,22);ctx.fillStyle='#26384a';ctx.beginPath();ctx.moveTo(-12,-12);ctx.lineTo(12,-12);ctx.lineTo(16,17);ctx.lineTo(-16,17);ctx.fill();ctx.fillStyle='#e5c79a';ctx.beginPath();ctx.arc(0,-44,11,0,Math.PI*2);ctx.fill();ctx.fillStyle='#a9c9d0';ctx.beginPath();ctx.moveTo(-11,-49);ctx.quadraticCurveTo(0,-68,12,-49);ctx.lineTo(9,-54);ctx.fill();ctx.fillStyle='#e7ece6';ctx.fillRect(-3,-24,6,34);ctx.strokeStyle='#c29b60';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(13,-19);ctx.lineTo(25,6);ctx.stroke();ctx.restore()}

function loop(){if(state.started&&!state.paused&&!state.battle)updatePlayer();drawWorld();requestAnimationFrame(loop)}
function updatePlayer(){let dx=0,dy=0;if(keys.arrowleft||keys.a||keys.dpadleft)dx=-1;if(keys.arrowright||keys.d||keys.dpadright)dx=1;if(keys.arrowup||keys.w||keys.dpadup)dy=-1;if(keys.arrowdown||keys.s||keys.dpaddown)dy=1;if(dx||dy){state.step++;let nx=state.x+dx*2.1,ny=state.y+dy*2.1;if(nx>24&&nx<W-24&&ny>H*.35&&ny<H*.78){state.x=nx;state.y=ny}if(Math.random()<.006&&state.step>120)startBattle()}}

const dialogue=document.getElementById('dialogue');let dialogueQueue=[];
function showDialogue(speaker,text,after){dialogueQueue=[{speaker,text,after}];nextDialogue()}
function showLines(lines,after){dialogueQueue=lines.map(x=>({speaker:x.s,text:x.text,after:x.after}));dialogueQueue.at(-1).after=after;nextDialogue()}
function nextDialogue(){if(!dialogueQueue.length){dialogue.classList.add('hidden');state.paused=false;return}let q=dialogueQueue.shift();dialogue.classList.remove('hidden');state.paused=true;document.getElementById('speaker').textContent=q.speaker;document.getElementById('dialogueText').textContent=q.text;dialogue.onclick=()=>{if(q.after)q.after();if(dialogueQueue.length)nextDialogue();else{dialogue.classList.add('hidden');state.paused=false}}}
function action(){if(state.battle||document.getElementById('title').style.display==='flex')return;if(document.querySelector('#menu:not(.hidden)'))return;if(!dialogue.classList.contains('hidden')){dialogue.click();return}let near=(x,y,d=65)=>Math.hypot(state.x-x,state.y-y)<d;
  if(near(W*.48,H*.55)){if(state.story===0){showLines([{s:'灯台の導師 エラ',text:'カイよ。東の砦から“蒼い輝石”が響いている。海の願いを取り戻さねば、潮の守りは消える。'},{s:'灯台の導師 エラ',text:'まずはこの薬を持って行きなさい。港の外れで深海獣を見つけたら、剣ではなく流剣を使うとよい。'}],()=>{state.story=1;document.getElementById('questText').textContent='港の外れで深海獣を倒せ';toast('霊薬を受け取った')})}else if(state.story===1)showDialogue('灯台の導師 エラ','港の東に深海獣が潜んでいる。まず一匹倒してみなさい。');else showDialogue('灯台の導師 エラ','よくぞ深海獣を退けた。次は、灯台の頂へ――星図が旅路を示してくれる。')}
}
document.getElementById('dialogue').addEventListener('click',()=>nextDialogue());

function toast(t){let el=document.getElementById('toast');el.textContent=t;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),1800)}

document.querySelectorAll('[data-dir]').forEach(b=>b.addEventListener('pointerdown',()=>keys['dpad'+b.dataset.dir]=true));document.querySelectorAll('[data-dir]').forEach(b=>b.addEventListener('pointerup',()=>keys['dpad'+b.dataset.dir]=false));document.querySelectorAll('[data-dir]').forEach(b=>b.addEventListener('pointercancel',()=>keys['dpad'+b.dataset.dir]=false));document.getElementById('actionBtn').onclick=action;

const battle=document.getElementById('battle'),enemyEl=document.getElementById('enemy');let enemy={hp:110,maxHp:110},turnBusy=false;
function startBattle(){if(state.battle)return;state.battle=true;state.paused=true;enemy={hp:110+state.level*10,maxHp:110+state.level*10};battle.classList.remove('hidden');document.getElementById('battleLog').textContent='深海獣が現れた！';updateBattleStatus();}
function updateBattleStatus(){document.getElementById('hpText').textContent=`HP ${state.hp}/${state.maxHp}`;document.getElementById('hpBar').style.width=(state.hp/state.maxHp*100)+'%';document.getElementById('mpText').textContent=`AP ${state.ap}/${state.maxAp}`;document.getElementById('mpBar').style.width=(state.ap/state.maxAp*100)+'%';document.getElementById('level').textContent=state.level;document.getElementById('level2').textContent=state.level;document.getElementById('potions').textContent='×'+state.potions}
document.querySelectorAll('[data-action]').forEach(b=>b.onclick=()=>battleAction(b.dataset.action));
function battleAction(act){if(turnBusy)return;let log=document.getElementById('battleLog');let dmg=0;
 if(act==='attack'){dmg=22+Math.floor(Math.random()*12);enemy.hp-=dmg;log.textContent=`カイの剣！ ${dmg}ダメージ。`;enemyEl.animate([{transform:'translateX(0)'},{transform:'translateX(-18px)'},{transform:'translateX(0)'}],{duration:300})}
 if(act==='skill'){if(state.ap<18)return log.textContent='APが足りない！';state.ap-=18;dmg=38+Math.floor(Math.random()*15);enemy.hp-=dmg;log.textContent=`流剣・蒼波！ ${dmg}ダメージ。`;enemyEl.animate([{filter:'brightness(2)',transform:'scale(.95)'},{filter:'brightness(1)',transform:'scale(1)'}],{duration:350})}
 if(act==='magic'){if(state.ap<12)return log.textContent='APが足りない！';state.ap-=12;let heal=48;state.hp=Math.min(state.maxHp,state.hp+heal);log.textContent=`癒水の祈り！ HPが${heal}回復。`}
 if(act==='item'){if(state.potions<1)return log.textContent='霊薬を持っていない！';state.potions--;state.hp=Math.min(state.maxHp,state.hp+70);log.textContent='霊薬を使った。HPが70回復！'}
 if(act==='guard'){state.guarding=true;log.textContent='カイは身を守った。'}
 updateBattleStatus();if(enemy.hp<=0){winBattle();return}turnBusy=true;setTimeout(enemyTurn,700)}
function enemyTurn(){let dmg=14+Math.floor(Math.random()*14);if(state.guarding){dmg=Math.floor(dmg*.35);state.guarding=false}state.hp=Math.max(1,state.hp-dmg);document.getElementById('battleLog').textContent=`深海獣の逆鱗！ カイは${dmg}ダメージ。`;updateBattleStatus();turnBusy=false;if(state.hp<=0){state.hp=state.maxHp;state.ap=state.maxAp;battle.classList.add('hidden');state.battle=false;state.paused=false;toast('拠点の祈りで立ち上がった')}}
function winBattle(){state.defeated++;let xp=35+state.level*8;state.xp+=xp;state.gil+=75;state.ap=Math.min(state.maxAp,state.ap+8);document.getElementById('battleLog').textContent=`勝利！ ${xp}XPと75星貨を得た。`;updateBattleStatus();setTimeout(()=>{battle.classList.add('hidden');state.battle=false;state.paused=false;if(state.xp>=75){state.level++;state.xp-=75;state.maxHp+=25;state.hp=state.maxHp;state.maxAp+=6;state.ap=state.maxAp;toast('レベルアップ！ 星盤の力が開かれた')};if(state.defeated===1&&state.story===1){state.story=2;document.getElementById('questTitle').textContent='灯台への帰還';document.getElementById('questText').textContent='灯台の導師に報告せよ'}},1100)}

// menu
const menu=document.getElementById('menu'),menuContent=document.getElementById('menuContent');document.getElementById('menuBtn').onclick=openMenu;document.getElementById('closeMenu').onclick=()=>menu.classList.add('hidden');
function openMenu(){menu.classList.remove('hidden');renderMenu('party')}
document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>{document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));t.classList.add('active');renderMenu(t.dataset.tab)});
function renderMenu(tab){if(tab==='party')menuContent.innerHTML=`<div class="party-row"><div class="portrait">⚔</div><div><b>カイ</b><br><small>剣士／旅人</small></div></div><div class="stat-grid"><div><small>レベル</small>${state.level}</div><div><small>体力</small>${state.hp}</div><div><small>星貨</small>${state.gil}</div></div>`;if(tab==='sphere')menuContent.innerHTML=`<p>星盤の結晶が輝いている。</p><div class="sphere"><div class="sphere-node on" style="left:120px;top:118px">核</div><div class="sphere-node on" style="left:66px;top:75px">剣</div><div class="sphere-node" style="left:174px;top:72px">術</div><div class="sphere-node" style="left:65px;top:170px">守</div><div class="sphere-node" style="left:175px;top:170px">海</div></div>`;if(tab==='system')menuContent.innerHTML=`<p>セーブデータを記録できます。</p><div class="save-row"><button id="saveBtn">セーブ</button><button id="loadBtn">ロード</button></div>`;let s=document.getElementById('saveBtn'),l=document.getElementById('loadBtn');if(s)s.onclick=()=>{localStorage.setItem('seikai-save',JSON.stringify(state));toast('旅の記録を保存した')};if(l)l.onclick=()=>{let v=localStorage.getItem('seikai-save');if(v){Object.assign(state,JSON.parse(v));toast('旅の記録を読み込んだ');menu.classList.add('hidden')}else toast('記録が見つからない')}}

// title
const title=document.getElementById('title');document.getElementById('startBtn').onclick=()=>{title.style.display='none';state.started=true;showLines([{s:'カイ',text:'この港は、海の匂いと灯台の鐘で眠っていた。'},{s:'カイ',text:'だけど今夜は違う。星が、私を呼んでいる。'}],()=>{toast('矢印キー・WASD・画面ボタンで移動')})};
loop();
