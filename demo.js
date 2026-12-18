const slices=[[0,0],[6,1],[11,2],[15,3],[19,4],[26,5],[34,11],[39,6],[41,14],[43,7],[46,8],[49,10],[52,15],[55,12],[58,13],[60,0]];


const $=(q,c=document)=>c.querySelector(q),all=(q,c=document)=>Array.from(c.querySelectorAll(q));
const p=(name,cls='')=>`<img draggable="false" alt="" src="art/${name}" class="${cls}">`;
const path={play:'M6 3 21 12 6 21Z',pause:'M7 4v16M17 4v16',prev:'M5 5v14 M19 5 9 12 19 19Z',next:'M19 5v14 M5 5 15 12 5 19Z',undo:'M4 10a8.2 8.2 0 1 1 1.5 7M4 4v6h6',expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',up:'M4 20 20 4M6 4h14v14',x:'M4 4l16 16M20 4 4 20'};
const ico=k=>`<svg viewBox="0 0 24 24"><path d="${path[k]}" fill="${['play','prev','next'].includes(k)?'currentColor':'none'}"/></svg>`;
const icons=(t,k,n)=>`<button type="button" class="ico" id="${t}" aria-label="${n}" title="${n}">${ico(k)}</button>`;
const nav=[['motion','兵种编辑','unit43.png'],['stage','关卡编排','range.png'],['battle','战斗回放','master.webp'],['ux','界面动效','open.png'],['fx','粒子特效','bag.png'],['money','战场经济','purse.png']];
const film=$('#cinema'),movie=$('video',film),work=$('#work'),links=$('#links');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const scrollToContent=() => $('#nav').scrollIntoView({behavior:reduce?'instant':'smooth',block:'start'});
const change=(n)=>{const key=({motion:'unit',ux:'motion',money:'economy'})[n]||n;if(location.hash==='#'+key){render(n);scrollToContent()}else location.hash=key}
$('#watch').onclick=()=>{film.showModal();movie.play().catch(()=>{})};
film.onclose=()=>movie.pause();
film.onclick=e=>{if(e.target===film)film.close()};
$('.sparks').innerHTML=Array.from({length:23},(_,i)=>`<i style="left:${3+i*4}%;--time:${4+i%7}s;animation-delay:-${i*1.32}s;width:${1+i%3}px"></i>`).join('');
links.innerHTML=nav.map(([id,title,file])=>`<button data-page="${id}">${p(file)}<span>${title}</span></button>`).join('');
all('#links button').forEach(b=>b.onclick=()=>change(b.dataset.page));
let leave=()=>{};
function render(name){
 leave();leave=()=>{};
 all('#links button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.page===name));
 work.className=name; work.replaceChildren();
 if(name==='cover')name='motion';
 ({motion,stage,battle:()=>media(false),ux:()=>media(true),money,fx}[name]||motion)();notes();
}
function go(){
 let n=location.hash.slice(1);
 if(n==='flow'){const detail=document.getElementById('flow');detail.open=true;detail.scrollIntoView({block:'center'});return}
 n=({unit:'motion',motion:'ux',economy:'money',top:'cover'})[n]||n;
 if(n==='cover'||!n){window.scrollTo({top:0,behavior:reduce?'instant':'smooth'});return}
 if(!nav.some(q=>q[0]===n))return;
 render(n);scrollToContent();
}
window.addEventListener('hashchange',go);
function sel(list,i){list.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))}
function fill(el){el.style.setProperty('--pct',(el.value-el.min)/(el.max-el.min)*100+'%')}
function tgl(el,run){el.innerHTML=ico(run?'pause':'play');el.title=run?'暂停':'播放';el.setAttribute('aria-label',el.title)}
function clock(sec){return Math.floor(sec/60).toString().padStart(2,0)+':'+String(sec%60).padStart(2,0)}
function grip(el,move){
 el.onpointerdown=e=>{if(e.button!==0)return;el.setPointerCapture(e.pointerId);move(e)}
 el.onpointermove=e=>{if(el.hasPointerCapture(e.pointerId))move(e)}
}
const stamp=(s)=>`<i class="seal">${s}</i>`;
const headed=(n,s='')=>`<h2>${n}${s?stamp(s):''}</h2>`;
const clipKeys=[[0,'起手'],[11,'举镐'],[26,'蓄力'],[39,'挥落'],[43,'落地'],[49,'收镐'],[58,'回正']];
const pose=f=>slices.filter(([n])=>n<=f).at(-1)[1];
const sprite=f=>`<div class="sprite" style="background-position:${pose(f)%6*20}% ${Math.floor(pose(f)/6)*50}%"></div>`;
const border='<i class="corner tl"></i><i class="corner tr"></i><i class="corner bl"></i><i class="corner br"></i>';
function motion(){
 let frame=43,fresh=true,run=false,speed=.5,point=false,x=.73,y=.98,raf;
 work.innerHTML=`<div class="desk">
 <div class="viewer">
 <div id="theatre" class="theatre">${border}
 <div class="tag">矿工鼠 <span> / </span> <b id="actionname">挥镐</b></div>
 <div class="shadow"></div><div id="actor">${sprite(frame)}</div>
 <div id="hitDust" aria-hidden="true"></div>
 <div id="origin" hidden><div class="axis"></div><button id="cross" aria-label="拖动发射点，方向键微调"><em id="xy"></em></button></div>
 <span id="out">第 43 帧</span></div>
 <div class="fieldplay">
 ${icons('play','play','播放')}${icons('prev','prev','上一帧')}
 <input type="range" id="track" aria-label="动画帧" min="0" max="60" value="43">${icons('next','next','下一帧')}
 <span id="clock">0.717 s</span><button id="rate">0.5×</button></div>
 <div class="strip">${clipKeys.map(([n,t])=>`<button data-f="${n}"><div>${sprite(n)}</div><span>${t}</span></button>`).join('')}</div>
 </div>
 <aside class="leaf">
 <div class="modes"><button id="anim">动画事件</button><button id="point">发射点</button></div>
 <div id="events">
 <div class="ledgerHead">${headed('动作时序')}<span>60 帧 / 秒</span></div>
 <div class="steps">${[[39,'挥镐','矿镐向下加速'],[43,'击中','攻击、特效、金币同步触发'],[60,'收招','恢复起手姿势']].map(([n,a,b])=>`<button data-f="${n}"><small>${n}<em> 帧</em></small><div><strong>${a}</strong><span>${b}</span></div></button>`).join('')}</div>
 </div>
 <div id="settings" hidden>
 <div class="ledgerHead">${headed('发射点')}<button id="resetPoint">${ico('undo')} 还原</button></div>
 <div id="coords">${['X','Y'].map((z,i)=>`<label>${z}<input type="number" step=".01" min="${i?-.1:-1.5}" max="${i?1.75:1.5}" value="${i?.98:.73}"></label>`).join('')}</div>
 <p class="instruction">拖动黄色十字，调整攻击起点。</p>
 <a class="source" target="_blank" rel="noopener noreferrer" href="https://cagefight-demo.rth1.xyz/#animation">查看 Unity 编辑器实拍 ${ico('up')}</a>
 </div>
 </aside></div>`;
 const slide=$('#track'),actor=$('#actor .sprite'),play=$('#play'),cross=$('#cross'),shadow=$('.shadow'),theatre=$('#theatre'),out=$('#out');
 const pts=all('#coords input'),bar=all('.strip button'),events=all('.steps button');
 const dust=$('#hitDust');
 dust.innerHTML=Array.from({length:17},(_,i)=>`<i style="--a:${(i*47)%158-80}deg;--l:${14+(i*73)%73}px;height:${3+i%9}px"></i>`).join('');
 function paint(f){
  const old=frame;frame=Math.round(Math.max(0,Math.min(60,f)));const k=pose(frame);
  actor.style.backgroundPosition=k%6*20+'% '+Math.floor(k/6)*50+'%';
  slide.value=frame;fill(slide);
  out.textContent=point?'局部坐标':'第 '+frame+' 帧';
  $('#clock').textContent=(frame/60).toFixed(3)+' s';
  sel(bar,clipKeys.filter(([n])=>n<=frame).length-1);sel(events,frame<39?-1:frame<43?0:frame<60?1:2);
  const on=frame>=43&&frame<49;
  dust.classList.toggle('on',on&&!point);dust.classList.toggle('live',run);
  if(old<43&&frame>=43&&!reduce&&run)shadow.animate([{opacity:1},{opacity:.35}],{duration:230});
 }
 function pause(){fresh=false;cancelAnimationFrame(raf);run=false;tgl(play,false);dust.classList.remove('live')}
 let last,acc;
 function advance(now){acc+=(now-last)*.06*speed;last=now;const f=Math.floor(acc)%61;if(f!==frame)paint(f);raf=requestAnimationFrame(advance)}
 play.onclick=()=>{if(run)return pause();run=true;tgl(play,true);last=performance.now();acc=fresh||frame===60?0:frame;fresh=false;raf=requestAnimationFrame(advance)};
 $('#rate').onclick=e=>{speed=speed===1?.25:speed===.25?.5:1;e.currentTarget.textContent=speed+'×'};
 slide.oninput=()=>{pause();paint(+slide.value)};
 all('[data-f]').forEach(b=>b.onclick=()=>{pause();paint(+b.dataset.f)});
 $('#prev').onclick=()=>{pause();paint(frame-1)};$('#next').onclick=()=>{pause();paint(frame+1)};
 function setXY(a,b,update=true){
  x=Math.round(Math.max(-1.5,Math.min(1.5,a))*100)/100;y=Math.round(Math.max(-.1,Math.min(1.75,b))*100)/100;
  cross.style.left=(50+x*160/283.333*36)+'%';cross.style.top=(83-y*160/300*74)+'%';
  $('#xy').textContent=x.toFixed(2)+' , '+y.toFixed(2);
  if(update){pts[0].value=x.toFixed(2);pts[1].value=y.toFixed(2)}
 }
 function mode(t){
  pause();point=t;theatre.classList.toggle('editing',t);$('#anim').setAttribute('aria-pressed',!t);$('#point').setAttribute('aria-pressed',t);
  $('#origin').hidden=$('#settings').hidden=!t;$('#events').hidden=t;
  $('#actionname').textContent=t?'发射点':'挥镐';paint(t?0:43);setXY(x,y)
 }
 $('#anim').onclick=()=>mode(false);$('#point').onclick=()=>mode(true);
 grip(cross,e=>{const r=theatre.getBoundingClientRect();setXY(((e.clientX-r.x)/r.width-.5)/(.36*160/283.333),(.83-(e.clientY-r.y)/r.height)/(.74*160/300))});
 cross.onkeydown=e=>{let d={ArrowUp:[0,.01],ArrowDown:[0,-.01],ArrowLeft:[-.01,0],ArrowRight:[.01,0]}[e.key];if(d){e.preventDefault();setXY(x+d[0],y+d[1])}};
 pts.forEach(i=>{i.oninput=()=>{if(i.value!=='')setXY(+pts[0].value,+pts[1].value,false)};i.onchange=()=>setXY(x,y)});
 $('#resetPoint').onclick=()=>setXY(.73,.98);
 mode(false);fresh=true;
 let det;
 if(!reduce && 'IntersectionObserver' in window){
  det=new IntersectionObserver(([ent])=>{
   if(!ent.isIntersecting||ent.intersectionRatio<.68)return;
   det.disconnect();
   if(!fresh)return;
   paint(0);
   const then=performance.now();
   function intro(now){
    if(!fresh||run)return;
    const f=Math.min(43,Math.floor((now-then)*.039));paint(f);
    if(f<43)raf=requestAnimationFrame(intro);
   }
   raf=requestAnimationFrame(intro)
  },{threshold:.69});
  det.observe(theatre)
 }
 leave=()=>{det?.disconnect();pause()}
}


function stage(){
 let t=110,delay=110,raf,running=false,slots=[[55,3],[58,6]],ch=0;
 work.innerHTML=`<div class="desk">
 <div class="viewer">
 <div id="map" class="map">${border}<div class="tag">第二章 <span>/</span> 第七关</div><output id="mapTime"></output>
 <div class="grid"></div>
 <div class="objects">${p('base.webp','castle')}
 <div id="arrive">${p('bell.webp')}<span>三更</span></div>
 ${slots.map(([x,y],i)=>`<button class="camp" aria-label="拖动兵营 ${i+1}">${p('camp.webp')}<span></span></button>`).join('')}</div>
 </div>
 <div class="fieldplay">${icons('go','play','预演')}<input type="range" id="time" aria-label="开战时间" min="0" max="150" step="1" value="110"><span id="tmm"></span><b>10×</b></div>
 <div class="stageEvents">${['猫子解锁','喵僧解锁','三更登场'].map((n,i)=>`<button>${p(['kitten.png','monk.png','bell.webp'][i])}<span>${n}<b></b></span></button>`).join('')}</div>
 </div>
 <aside class="leaf">
 <div class="modes"><button id="setup">关卡配置</button><button id="beat">错拍集结</button></div>
 <div id="setupView"><div class="ledgerHead">${headed('猫族营地')}<button id="resetMap">${ico('undo')} 还原</button></div>
 <div class="mapSetting"><div>首领登场 <b id="dl"></b></div><input type="range" id="delay" min="40" max="140" value="110" aria-label="首领登场秒数">
 <div>兵营位置<span id="pos"></span></div><p class="tip">拖动地图上的兵营调整位置。</p></div>
 <button id="toReal" class="source">${ico('play')} 三更实机回放</button></div>
 <div id="rhythm" hidden><div class="ledgerHead">${headed('学徒猫咪')}${p('mage.webp')}</div>
 <div class="beats"><div>首批出兵<b>14 秒</b></div><div>每批数量<b>2 只</b></div><div>维护费<b>30 金币 / 秒</b></div></div>
 <p id="difference"></p><a class="source" target="_blank" rel="noopener noreferrer" href="https://cagefight-demo.rth1.xyz/#cases">第二章规则示例 ${ico('up')}</a></div>
 </aside></div>`;
 const m=$('#map'),slider=$('#time'),input=$('#delay'),s=all('.stageEvents button'),d=$('#go');
 function draw(){
  $('#dl').textContent=delay+' 秒';$('#mapTime').textContent=clock(t);$('#tmm').textContent=clock(t);
  input.value=delay;fill(input);slider.value=t;fill(slider);$('#arrive').hidden=t<delay;
  s.forEach((b,i)=>{let z=[0,30,delay][i];b.classList.toggle('known',t>=z);b.onclick=()=>{stop();t=z;draw()};$('b',b).textContent=clock(z)});sel(s,t>=delay?2:t>=30?1:0);
 }
 function stop(){cancelAnimationFrame(raf);running=false;tgl(d,false)}
 d.onclick=()=>{if(running)return stop();running=true;tgl(d,true);if(t===150)t=0;const z=performance.now()-t*100;function loop(ts){t=Math.min(150,Math.floor((ts-z)/100));draw();if(t>=150)return stop();raf=requestAnimationFrame(loop)}raf=requestAnimationFrame(loop)};
 input.oninput=()=>{stop();delay=+input.value;draw()};
 slider.oninput=()=>{stop();t=+slider.value;draw()};
 const camps=all('.camp');function move(i,x,y){
  x=Math.max(46,Math.min(59,x));y=Math.max(0,Math.min(6,y));
  if((Math.abs(slots[1-i][0]-x)<2&&Math.abs(slots[1-i][1]-y)<2)||(Math.abs(x-47)<3&&Math.abs(y-3)<3)||(x>=58&&Math.abs(y-3)<3))return;
  slots[i]=[x,y];const b=camps[i];b.style.left=(7+(x-45)*5.4)+'%';b.style.top=(85-y*5.2)+'%';
  $('span',b).textContent=x+' , '+y;$('#pos').textContent=slots.map(e=>'('+e.join(', ')+')').join('　')
 }
 camps.forEach((b,i)=>{
  grip(b,e=>{const rect=m.getBoundingClientRect();move(i,Math.round(((e.clientX-rect.left)/rect.width*100-7)/5.4+45),Math.round((85-(e.clientY-rect.top)/rect.height*100-3.5)/5.2))});
  b.onkeydown=e=>{let a={ArrowUp:[0,1],ArrowDown:[0,-1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(a){e.preventDefault();move(i,slots[i][0]+a[0],slots[i][1]+a[1])}}
 });
 $('#resetMap').onclick=()=>{stop();t=delay=110;slots=[[55,3],[58,6]];slots.forEach((e,i)=>move(i,...e));draw()};
 $('#toReal').onclick=()=>change('battle');
 const demo=document.createElement('div');
 demo.className='rhythmDemo';demo.hidden=true;
 $('.viewer').after(demo);
 demo.innerHTML=`<div class="parade">${border}
  <div class="tag">第二章<span>/</span>错拍集结</div>
  <output id="rt"></output>
  ${p("camp.webp","homecamp")}
  <div class="duet one">${p('mage.webp')}${p('mage.webp')}<b>首批</b></div>
  <div class="duet two">${p('mage.webp')}${p('mage.webp')}<b>第二批</b></div>
 </div><div class="fieldplay">${icons('rehearse','play','播放出兵示意')}<input aria-label="训练时间" id="interval" type="range" min="0" max="35" step="0.1"><span id="ct"></span><b>5×</b></div>
 <div class="trackRows">${['提前 25%','常规','延后 25%'].map((n,i)=>`<button data-i="${i}"><strong>${n}</strong><i><em>14 s</em><span style="width:${[30,40,50][i]}%">${[10.5,14,17.5][i]} s</span></i><time>${[24.5,28,31.5][i]} s</time></button>`).join('')}</div>`;
 const range=$('#interval'),rb=$('#rehearse'),startList=[24.5,28,31.5];
 let timer,playing=false,at=0;
 function update(atTime){
  at=Math.min(35,Math.max(0,atTime));
  range.value=at;fill(range);$('#ct').textContent=at.toFixed(1)+' s';
  $('#rt').textContent=at.toFixed(1)+' s';
  all('.duet').forEach((el,i)=>{const z=i?startList[ch]:14;el.hidden=at<z;el.style.left=(i?Math.max(41,58-(at-z)*1.62):Math.max(4,58-(at-z)*2.7))+'%'})
 }
 function halt(){cancelAnimationFrame(timer);playing=false;tgl(rb,false)}
 rb.onclick=()=>{if(playing)return halt();playing=true;tgl(rb,true);if(at>=startList[ch])update(0);const base=performance.now()-at*200;function run(ms){update((ms-base)/200);if(at>=35)halt();else timer=requestAnimationFrame(run)}timer=requestAnimationFrame(run)};
 range.oninput=()=>{halt();update(+range.value)};
 all('.trackRows button').forEach((b,i)=>b.onclick=()=>beat(i));
 function beat(q){ch=q;halt();update(startList[q]);sel(all('.trackRows button'),q);$('#difference').innerHTML='第二批出兵　<b>'+[24.5,28,31.5][q]+' 秒</b>'}
 beat(0);
 const modes=all('.modes button');modes.forEach((b,i)=>b.onclick=()=>{sel(modes,i);$('#setupView').hidden=!!i;$('#rhythm').hidden=!i;stop();halt();$('.viewer').hidden=!!i;demo.hidden=!i;if($('#inspect'))$('#inspect').hidden=!!i});
 $('#setup').click();$('#resetMap').click();leave=()=>{stop();halt()}
}


const fights=[
['chime','三更','bell.webp',0,[['一震',1.63],['二震',2.57],['三震',3.55],['力竭',4.67]],'三震相隔 0.9 秒。力竭 3 秒内，承伤提高 30%。'],
['claw','巴巴博士','unit2.png',1,[['蓄力',1.90],['重击',2.19],['击飞',2.43],['收招',2.61]],'矿工鼠和妙算被掀飞，大卫-戴还剩 700 点生命。'],
['soul','黑暗大法师','unit28.png',1,[['法阵',1.8],['现身',6.55],['时停',9.53],['交锋',14.06]],'法阵亮起，结界兽现身。时停结束后恢复全彩。'],
['steel','Y-3','unit52.png',1,[['起步',.25],['横扫',1.46],['落位',3.6],['增援',7.96]],'晶刺横扫前排，转身后攻击范围和击退方向随之反转。'],
['surge','混编团战','unit6.png',2,[['列阵',.11],['接敌',2.49],['天陨',5.59],['落点',6.19]],'双方各九种兵。前排接敌，后排施放范围法术。'],
['walls','堡垒攻城','unit26.png',2,[['布防',.28],['开火',2.51],['命中',3.13],['冰封',6.42]],'堡垒只攻击建筑。炮弹越过守军，命中哨塔。']];
const motions=[
['crate','水晶宝箱','open.png',2,[['按下',1.42],['确认',2.28],['蓄光',5.16],['领奖',7.85]],'按下时缩至 97%，松开弹出确认框。确认后扣 1 把钥匙。'],
['gold','矿场收取','nugget.png',2,[['矿场',1.77],['收取',2.3],['飞入',2.8],['入账',4.98]],'金币和钻石分别飞入对应的资源栏。'],
['book','图鉴翻页','journal.png',1,[['展开',1.06],['翻页',2.97],['三只手',5.41]],'翻页时固定书脊，换角色时对齐脚底。'],
['map','章节选择','range.png',1,[['地图',1.73],['卷轴',3.73],['选择',5.89]],'展开卷轴，底图变暗，保留章节入口。'],
['rune','法术配置','bag.png',2,[['配置',1.46],['点选',2.94],['详情',3.91]],'点选法术槽，选框和技能说明一起更新。'],
['home','营地主页','unit43.png',1,[['待机',.59],['持械',1.93]],'主角居中，左侧配置，右下出战。']];
const layers=[['货架','3f18ea6afb95'],['宝箱','0938b90f0239'],['边框','7fd5a9eaba27'],['奖励预览','90f5c47217ae'],['开启按钮','e34acfe7dbd0']];
function media(ui){
 const list=ui?motions:fights;
 work.innerHTML=`<div class="collection">${list.map(l=>`<button>${l[1]}</button>`).join('')}</div><div id="moviezone"></div>`;
 const tabs=all('.collection button');let vid;
 function switchTo(i){
  if(vid){vid.pause();vid.removeAttribute('src');vid.load()}
  const [id,n,pic,initial,cues,note]=list[i];
  sel(tabs,i);
  $('#moviezone').innerHTML=`<div class="desk">
   <div class="viewer"><div class="movie">${border}<video playsinline preload="auto" poster="${id}.jpg" src="${id}.mp4"></video></div>
   <div class="fieldplay">${icons('play','play','播放')}<input type="range" id="track" min="0" max="1" step="0.001" aria-label="视频进度"><span id="clock"></span><button id="rate">1×</button>${icons('expand','expand','全屏')}</div>
   <div class="cues">${cues.map(([label,t])=>`<button><strong>${label}</strong><time>${t.toFixed(2)} s</time></button>`).join('')}</div></div>
   <aside class="leaf portrait">${p(pic,'portraitPic')}${headed(n)}<p>${note}</p></aside></div>
   ${id!=='crate'?'':`<section id="gui"><h3>FairyGUI 组件分层</h3><div id="parts">${layers.map(([n,f],k)=>`<button aria-pressed="true"><div class="part p${k}"><div class="tex">${p(f+'.webp')}</div></div>${n}</button>`).join('')}<span>＝</span><div class="combo"><div class="part">${layers.map(([n,f],k)=>`<div class="p${k}"><div class="tex">${p(f+'.webp')}</div></div>`).join('')}</div>合成预览</div></div></section>`}`;
  const v=vid=$('video',work),range=$('#track'),clockEl=$('#clock'),play=$('#play'),buttons=all('.cues button');
  function time(){if(v!==vid||!v.duration)return;range.max=v.duration;range.value=v.currentTime;fill(range);clockEl.textContent=v.currentTime.toFixed(2)+' / '+v.duration.toFixed(2)+' s';sel(buttons,cues.filter(e=>e[1]<=v.currentTime+.005).length-1)}
  let first=true,target=null;function seek(t){first=false;v.pause();target=t;if(v.readyState>=1)v.currentTime=t;time()}
  buttons.forEach((b,j)=>b.onclick=()=>seek(cues[j][1]));
  v.onloadedmetadata=()=>{if(v!==vid)return;if(target!==null)v.currentTime=target;else if(v.paused&&first)v.currentTime=cues[initial][1];time()};v.ontimeupdate=time;v.onseeked=time;v.onplay=()=>tgl(play,true);v.onpause=()=>tgl(play,false);v.onended=()=>tgl(play,false);
  v.onclick=play.onclick=()=>{if(v.paused){if(v.ended||first){target=0;v.currentTime=0}first=false;v.play().catch(()=>{v.controls=true})}else v.pause()};
  range.oninput=()=>seek(+range.value);range.onmousedown=()=>v.pause();
  $('#expand').onclick=()=>{if(v.requestFullscreen)v.requestFullscreen().catch(()=>v.controls=true);else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen();else v.controls=true};
  v.onfullscreenchange=()=>v.controls=!!document.fullscreenElement;
  $('#rate').onclick=e=>{v.playbackRate=v.playbackRate===1?.25:v.playbackRate===.25?.5:1;e.currentTarget.textContent=v.playbackRate+'×'};
  all('#parts button').forEach((b,k)=>b.onclick=()=>{const before=b.getAttribute('aria-pressed')==='true';b.setAttribute('aria-pressed',!before);$('.combo .p'+k).hidden=before})
 }
 tabs.forEach((b,i)=>b.onclick=()=>switchTo(i));switchTo(0);leave=()=>{if(vid){vid.pause();vid.removeAttribute('src');vid.load();vid=null}}
}
function fx(){
 work.innerHTML=`<div class="fxtitle">${p('unit41.png')}<div>${headed('妙算','粒子')}<p>连续命中 8 次 · 同步慢放</p></div></div><div id="duo">${['dense','sparse'].map((n,i)=>`<figure><figcaption>${i?'间隔 45 毫秒':'连续发射'}<strong>峰值 ${i?9:24} 粒</strong></figcaption><div class="magnify"><video src="${n}.mp4" poster="${n}.jpg" muted playsinline preload="auto"></video></div></figure>`).join('')}</div><div class="fieldplay">${icons('duoPlay','play','同步慢放')}<input type="range" id="both" min="0" max="1" step=".001" value=".35" aria-label="同步预览"><span id="instant"></span><button id="fxrate">0.25×</button></div>`;
 const [a,b]=all('#duo video'),slider=$('#both'),button=$('#duoPlay');let frame,speed=.25,pristine=true;
 function update(v){slider.value=v;fill(slider);$('#instant').textContent=v.toFixed(2)+' s'}
 function tick(){if(Math.abs(a.currentTime-b.currentTime)>.014)b.currentTime=a.currentTime;update(a.currentTime);if(a.ended||a.currentTime>=.45){stop();seek(13/60);pristine=true}else frame=requestAnimationFrame(tick)}
 function stop(){a.pause();b.pause();cancelAnimationFrame(frame);tgl(button,false)}
 function seek(v){stop();a.currentTime=b.currentTime=v;update(v)}
 slider.max=.45;function pairReady(){if(a.readyState&&b.readyState&&pristine)seek(13/60)}a.onloadedmetadata=b.onloadedmetadata=pairReady;
 slider.oninput=()=>{pristine=false;seek(+slider.value)};
 button.onclick=()=>{if(!a.paused)return stop();if(pristine||a.ended||a.currentTime>=.435)seek(0);pristine=false;a.playbackRate=b.playbackRate=speed;Promise.all([a.play(),b.play()]).then(()=>{tgl(button,true);tick()}).catch(stop)};
 $('#fxrate').onclick=e=>{speed=speed===1?.25:speed*2;a.playbackRate=b.playbackRate=speed;e.currentTarget.textContent=speed+'×'};
 leave=stop
}
function money(){
 const men=[['矿工鼠',43,30,'14 秒出 3 只'],['拾荒鼠',45,35,'14 秒出 2 只'],['妙算',41,45,'10 秒出 1 只']];
 work.innerHTML=`<div id="accountbar"><b>开战时间</b><input id="seconds" type="range" min="0" max="50" step="10" value="0" aria-label="开战时间"><time>0 秒</time><button id="clear">${ico('undo')} 重置</button></div>
 <div class="book">
 <div class="folio"><h3>兵营训练</h3>${men.map(([n,id,c,s],i)=>`<button class="troop" role="switch" aria-checked="${i!==2}">${p('unit'+id+'.png')}<div><strong>${n}</strong><span>${s}</span><p>维护费 <b>${c}</b> 金币 / 秒</p></div><i></i></button>`).join('')}</div>
 <div class="folio"><h3>每秒收支</h3><div class="cost">${['基础产出','兵营维护费','实际入账'].map(e=>`<p>${e}<i></i><strong></strong></p>`).join('')}</div><div class="sum">${p('purse.png')}<div>未来 10 秒入账<strong></strong></div></div><p class="balance"></p></div></div>`;
 const slider=$('#seconds'),btns=all('.troop'),values=all('.cost strong'),cash=$('.sum strong');
 function calc(){let base=100+ +slider.value,expenses=btns.reduce((v,b,i)=>v+(b.getAttribute('aria-checked')==='true'?men[i][2]:0),0),net=Math.max(base-expenses,0);fill(slider);$('#accountbar time').textContent=slider.value+' 秒';[base,'−'+expenses,'+'+net].forEach((t,i)=>values[i].textContent=t);cash.textContent='+'+net*10+' 金币';if(!reduce)cash.animate([{transform:'translateY(5px)',opacity:.45},{transform:'none',opacity:1}],{duration:225});$('.balance').textContent=net===0?'维护费已抵消产出，现有金币不倒扣。':btns[2].getAttribute('aria-checked')==='true'?'暂停妙算，每秒多攒 45 金币。':'同时训练妙算，未来 10 秒入账 '+Math.max(0,net-45)*10+' 金币。'}
 slider.oninput=calc;btns.forEach(b=>b.onclick=()=>{b.setAttribute('aria-checked',b.getAttribute('aria-checked')!=='true');calc()});$('#clear').onclick=()=>{slider.value=0;btns.forEach((b,i)=>b.setAttribute('aria-checked',i!==2));calc()};calc()
}
render('motion');if(location.hash)go();


function notes(){
 const pane=$('.leaf');if(!pane||!['motion','stage'].includes(work.className))return;
 const unit=work.className==='motion';
 const file=unit?'Miner rat-attack.anim':'Stage1007.asset';
 const info=unit?[['0.650 s','BeginPickSwing','挥镐'],['0.717 s','GainCoin','金币'],['0.717 s','PlayEffect','特效'],['0.717 s','ShootProjectile','攻击'],['1.000 s','StopShoot','收招']]:[['00:00','Cat son','猫子解锁'],['00:30','Cat Bonze','喵僧解锁'],['01:50','BellCat','三更登场'],['(47, 3)','bossGridPosition','首领坐标'],['(60, 3)','homeGridPosition','猫族基地']];
 const wrap=document.createElement('div');wrap.className='paperWrap';pane.replaceWith(wrap);wrap.appendChild(pane);
 wrap.insertAdjacentHTML('beforeend',`<button id="inspect"><span>Unity 原始配置</span>${ico('up')}<small>${file}</small></button>
 <dialog id="spec"><form method="dialog"><button aria-label="关闭配置">${ico('x')}</button></form><h3>${file}</h3>${info.map(([t,f,n])=>`<div><time>${t}</time><code>${f}</code><span>${n}</span></div>`).join('')}</dialog>`);
 const plain=$('#spec').innerHTML;
 if(unit){
  for(const id of ['anim','point'])$('#'+id).addEventListener('click',()=>{
   const pt=id==='point';
   $('#inspect small').textContent=pt?'Miner rat.prefab':file;
   $('#spec').innerHTML=pt?`<form method="dialog"><button aria-label="关闭配置">${ico('x')}</button></form><h3>Miner rat.prefab</h3><div><time>X</time><code>ShootPoint</code><span>0.73</span></div><div><time>Y</time><code>ShootPoint</code><span>0.98</span></div><div><time>Z</time><code>ShootPoint</code><span>0.00</span></div><div><time>缩放</time><code>Scale</code><span>1, 1, 1</span></div>`:plain;
  })
 }
 $('#inspect').onclick=()=>$('#spec').showModal()
}

