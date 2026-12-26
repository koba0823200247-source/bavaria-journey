{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='bavaria-journey-1';
const DEF={start:'2027-02-15',order:ORDER0,done:{},fav:{},pack:{},spend:[],rate:'',budget:'',hotel:{name:'',addr:'',phone:''},wx:null,gift:{},buy:[],shot:{},found:{}};
let S=structuredClone(DEF), canSave=true;
try{const j=JSON.parse(localStorage.getItem(KEY)||'{}');S={...S,...j,hotel:{...DEF.hotel,...j.hotel}}}catch{canSave=false}
if(!Array.isArray(S.order)||S.order.length!==5||ORDER0.some(k=>!S.order.includes(k)))S.order=[...ORDER0];
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{canSave=false}};
/* icons */
const I={warn:'M12 5v9m0 4.500v.200',pin:'M12 3v3m0 12v3M3 12h3m12 0h3M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 3.500a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3Z',cam:'M4 8h3.500L9 5.500h6L16.500 8H20v11H4ZM12 10a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7Z',map:'M12 21s-6.500-6-6.500-11a6.500 6.500 0 0 1 13 0c0 5-6.500 11-6.500 11Zm0-13.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5Z',home:'M4 11 12 4l8 7v9h-5.500v-6h-5v6H4Z',cal:'M5 6h14v14H5zM5 10.500h14M9 3.500V8m6-4.500V8',train:'M7 4h10a1.500 1.500 0 0 1 1.500 1.500V15a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2V5.500A1.500 1.500 0 0 1 7 4ZM5.500 11h13M8.500 14h.1m6.800 0h.1M8 17l-2 3.500M16 17l2 3.500',eye:'M3 19 9.500 7l4 7 2-3L21 19ZM17 6.500h.1',more:'M4 7h16M4 12h16M4 17h16',food:'M7 3v7a2 2 0 0 0 4 0V3M9 3v18M17 21v-7h-2.500V8c0-3 1-5 2.500-5Z',talk:'M4 5h16v11h-9l-4.500 4V16H4Z',bag:'M5 8h14v12H5zM9 8V6a3 3 0 0 1 6 0v2',ball:'M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17Zm0 5 3.500 2.500-1.300 4H9.800L8.500 11Zm0 0V4M15.500 11l4.500-1M14.200 15l2.500 4M9.800 15l-2.500 4M8.500 11 4 10',wc:'M7 5.500h.1M17 5.500h.1M5 9h4l1.500 6H9v5H6v-5H4.500ZM15 9h4v6h-1v5h-2v-5h-1ZM12 4v16',gift:'M4 9h16v4H4zM5.500 13h13v7h-13zM12 9v11M12 9C9 9 7 8 7 6.300 7 4 11 4 12 9c1-5 5-5 5-2.700C17 8 15 9 12 9Z',next:'m9 5 7 7-7 7',up:'m6 14 6-6 6 6',down:'m6 10 6 6 6-6',check:'m5 12.500 4.500 4.500L19 7.500',x:'m6 6 12 12M18 6 6 18',heart:'M12 20S4 15 4 9.300C4 6.500 6 5 8 5c1.800 0 3.200 1 4 2.500C12.800 6 14.200 5 16 5c2 0 4 1.500 4 4.300C20 15 12 20 12 20Z'};
const ic=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${I[n]}"/></svg>`;
const x5='<div class="x5" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>',arrow='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12h19m-8-8 8 8-8 8"/></svg>';
const chars=(t,o=0,raw)=>{let i=o;const s=t.split('|').map(w=>`<span class="nb">${[...w].map(c=>`<span class="ch" style="--i:${i++}">${esc(c)}</span>`).join('')}</span>`).join('');return raw?s:`<span aria-hidden="true">${s}</span><span class="vh">${esc(t.replace(/\|/g,''))}</span>`};
const ext=(u,t,c='')=>`<a ${c?`class="${c}"`:''} href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`;
const gmap=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
const hotelQ=()=>S.hotel.addr||S.hotel.name||HBF;
const gdir=(o,d,m='transit')=>`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(o==='__hotel__'?hotelQ():o)}&destination=${encodeURIComponent(d)}&travelmode=${m}`;
const POS={frauenkirche:'94% 50%',mirabell:'88% 50%',festung:'62% 40%',marienbruecke:'30% 45%',salzburg:'78% 50%'};
const im=n=>window.IMGS?.[n]||`img/${n}.webp`;
const pic=(n,alt,eager,pos=POS[n])=>`<img src="${im(n)}" alt="${esc(alt)}" ${eager?'fetchpriority="high"':'loading="lazy"'} ${pos?`style="object-position:${pos}"`:''}>`;
const linksHTML=a=>`<div class="links">${a.map(([u,t])=>ext(u,t)).join('')}</div>`;
/* dates */
const WD='日月火水木金土';
const D=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(Date.UTC(y,m-1,d))};
const iso=d=>d.toISOString().slice(0,10);
const add=(s,n)=>{const d=D(s);d.setUTCDate(d.getUTCDate()+n);return iso(d)};
const fmt=s=>{const d=D(s);return `${d.getUTCMonth()+1}月${d.getUTCDate()}日（${WD[d.getUTCDay()]}）`};
const wkend=s=>[0,6].includes(D(s).getUTCDay());
const nowDE=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Berlin',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date()).map(x=>[x.type,x.value]));return{d:`${p.year}-${p.month}-${p.day}`,t:`${p.hour}:${p.minute}`}};
function days(){
  const L=[{k:'arrive',slug:'day-arrival',label:'到着日'},...S.order.map((k,i)=>({k,slug:'day-'+(i+1),label:`${i+1}日目`})),{k:'depart',slug:'day-departure',label:'帰国日'}];
  return L.map((x,i)=>{const date=add(S.start,i),w=wkend(date)?1:0,P=PLANS[x.k],isMatch=x.k==='fcb'&&date==='2027-02-20';
    const v=a=>Array.isArray(a)?a[w]:a;
    const items=(isMatch?P.match:P.items).map(([id,t,title,note,dur,o={}])=>({id,t:v(t),title:v(title),note:v(note),dur:v(dur),...o}));
    return{...x,...P,i,date,w,isMatch,items,fare:v(P.fare)}});
}
function warns(d){
  const W=[],dow=D(d.date).getUTCDay();
  if(d.k==='salzburg'&&d.date>='2027-02-08'&&d.date<='2027-07-09')W.push(['普段の直通列車は走りません','ローゼンハイム経由の線路は7月9日まで閉鎖中です。ミュールドルフ経由の列車に乗ります。',[['#route-salzburg','迂回ルートの乗り方']]]);
  if(d.k==='salzburg'&&d.date>='2027-01-11'&&d.date<='2027-03-14')W.push(['城塞のケーブルカーは運休です','3月14日まで点検中です。城塞へは坂道を歩いて上ります。',[[U.fest,'公式のお知らせ']]]);
  if(d.k==='neuschwanstein')W.push(['城のツアーは予約が先です','当日券は早くなくなることがあります。日程が決まったら、すぐに公式サイトで予約しましょう。',[[U.nswt,'公式チケット']]]);
  if(d.k==='zugspitze')W.push(['山の天気で決める日です','山頂はミュンヘンとまったく違う天気になります。視界が悪ければ、他の日と入れ替えましょう。',[[U.zugh,'山頂の天気']]]);
  if(d.isMatch)W.push(['この日はホームゲームです','アレーナツアーは試合日に行われません。券は公式の窓口だけで確認してください。',[['#bayern','観戦の準備']]]);
  if(d.k==='depart'&&d.date==='2027-02-21')W.push(['この日はS-Bahnの工事があります','6時30分から19時20分まで、S1などに影響が出ると報じられています。S8を選び、当日の朝に確認してください。',[['#route-airport','空港への行き方'],[U.sbahn,'S-Bahn公式']]]);
  if(dow===0&&!['arrive','depart','zugspitze'].includes(d.k))W.push(['日曜はほとんどの店が休みです','買い物はできません。レストラン、宮殿、駅の売店は開いているところがあります。',[]]);
  if(d.date==='2027-02-09'&&['munich','fcb'].includes(d.k))W.push(['謝肉祭の火曜日です','ニンフェンブルク宮殿など、州の宮殿は休みです。',[]]);
  return W;
}
const alertHTML=([h,p,l=[]])=>`<div class="alert"><h3>${h}</h3><p>${p}</p>${l.length?`<div class="links">${l.map(([u,t])=>u[0]==='#'?`<a href="${u}">${t}</a>`:ext(u,t)).join('')}</div>`:''}</div>`;
const CLOSE=['ザルツブルク行きの線路は閉鎖中','2027年2月7日の夜から7月9日まで、ローゼンハイムとフライラッシングの間は列車が走りません。迂回列車 RE 45 を使います。',[['#route-salzburg','迂回ルートを見る'],[U.sev,'DBの公式案内']]];
/* state helpers */
let view=null, preview=null, reg='all', vocab='レストラン', bcol=0;
function current(){
  const L=days(),n=nowDE(),i=L.findIndex(d=>d.date===n.d);
  if(preview!=null)return{d:L[preview],mode:i===preview?'live':'preview',n};
  if(i>=0)return{d:L[i],mode:'live',n};
  return n.d<L[0].date?{d:L[1],mode:'before',left:Math.round((D(L[0].date)-D(n.d))/864e5),n}:{d:L[6],mode:'after',n};
}
const ck=(id,t)=>`<button class="ck" role="checkbox" aria-checked="${!!S.done[id]}" data-act="done" data-id="${id}" aria-label="${esc(t)}を完了にする" type="button"><i>${ic('check')}</i></button>`;
const itemLinks=it=>{const a=[];
  if(it.route)a.push(`<a href="#route-${it.route}">乗り方を見る</a>`);if(it.map)a.push(ext(gmap(it.map),'地図'));if(it.url)a.push(ext(...it.url));
  if(it.spot)a.push(`<a href="#spot-${it.spot}">見どころ</a>`);if(it.food)a.push('<a href="#food">食事の候補</a>');const N=NEAR[it.id];if(N?.guide)a.push(`<a href="#at-${N.guide}"><b>現地で見るポイント</b></a>`);if(N?.shot)a.push(`<a href="#shot-${N.shot}">写真の撮り方</a>`);if(N?.walk)a.push(`<a href="#walk-${N.walk}">歩く地図</a>`);if(N?.shop)a.push(`<a href="#shop-${N.shop}">近くの買い物</a>`);if(N?.wc)a.push(`<a href="#wc-${N.wc}">トイレ</a>`);if(it.page)a.push(`<a href="#${it.page}">観戦と見学</a>`);
  return a.length?`<div class="links">${a.join('')}</div>`:''};
const tl=items=>`<ol class="tl">${items.map(it=>`<li class="${S.done[it.id]?'done':''}">${ck(it.id,it.title)}<div class="t">${esc(it.t)}${it.dur?` <span class="dur">${esc(it.dur)}</span>`:''}</div><h3>${esc(it.title)}</h3><p>${esc(it.note)}</p>${itemLinks(it)}</li>`).join('')}</ol>`;
/* weather */
const live=()=>S.wx&&S.wx.at?S.wx:null;
function wxHTML(){
  const w=live();
  return `<div class="wx">${Object.entries(CLIM).map(([k,c])=>{const f=w?.d?.[k];return `<div class="${k==='zugspitze'?'cold':''}"><div><strong>${c[0]}</strong><br><span class="small">${c[1]}</span></div><b>${f?`${Math.round(f.max)}° / ${Math.round(f.min)}°`.replace(/-/g,'−'):`${c[2]}° / ${c[3]}°`.replace(/-/g,'−')}</b><p class="small">${f?`${f.day}の予報（最高／最低）。降水 ${f.rain}mm、風 最大${Math.round(f.wind)}km/h`:'2月の平年値（最高／最低）。予報ではありません。'}</p></div>`}).join('')}</div>
  <p class="small">${w?`予報：Open-Meteo。取得 ${esc(w.at)}（ミュンヘン時間）。${navigator.onLine?'':'保存した情報です。'}`:'この画面では予報を取得できていません。下の公式サイトで、当日の予報を確認してください。'}</p>
  ${linksHTML([[U.dwd,'ミュンヘンの予報（DWD）'],[U.geo,'ザルツブルクの予報（GeoSphere）'],[U.zugh,'山頂の天気とカメラ']])}`;
}
async function loadWx(){
  if(!navigator.onLine)return;
  const c=Object.values(CLIM),n=nowDE(),t=days().find(d=>d.date>=n.d)?.date||n.d,max=add(n.d,14),day=t>max?n.d:t;
  try{
    const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${c.map(x=>x[4])}&longitude=${c.map(x=>x[5])}&elevation=${c.map(x=>x[6])}&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max&timezone=Europe%2FBerlin&forecast_days=16`);
    if(!r.ok)return;const j=await r.json(),d={};
    Object.keys(CLIM).forEach((k,i)=>{const q=j[i].daily,x=q.time.indexOf(day);if(x>=0&&q.temperature_2m_max[x]!=null)d[k]={day:fmt(day),max:+q.temperature_2m_max[x],min:+q.temperature_2m_min[x],rain:+q.precipitation_sum[x],wind:+q.wind_speed_10m_max[x]}});
    if(Object.keys(d).length){S.wx={at:`${n.d} ${n.t}`,d};save();const b=$('#wx');if(b)b.innerHTML=wxHTML()}
  }catch{}
}
/* pages */
const P={};
P.home=()=>{
  const c=current(),d=c.d,todo=d.items.filter(i=>!S.done[i.id]);
  const timed=c.mode==='live'?todo.find(i=>/^\d/.test(i.t)&&i.t.padStart(5,'0')>=add5(c.n.t,-30)):null;
  const nx=timed||todo[0], L=days();
  const st={before:`出発まであと${c.left}日`,live:`${d.label}、${fmt(d.date)}`,preview:`${d.label}、${fmt(d.date)}`,after:'おかえりなさい'}[c.mode];
  const W=warns(d); if(d.k!=='salzburg')W.push(CLOSE);
  const on=['live','preview'].includes(c.mode),big=on?[`${d.label}は、`,d.name]:c.mode==='after'?['すてきな旅、','おつかれさま']:['白い山と、','お城の街へ'];
  const G=['mozartkugel','seife','brezel','markt','getreidegasse','weisswurst'];
  return `<section class="hero wrap"><h1 class="tag"><span>冬のバイエルンを、</span><span>列車でめぐる5日間。</span><span>${st}</span></h1><div class="stage" id="stage"><picture><source media="(max-width:700px)" srcset="${im('poster-m')}"><img src="${im('poster')}" alt="焼きたてのプレッツェルが暗い背景に浮かぶ立体の絵" fetchpriority="high" style="position:absolute;inset:0;height:100%;object-fit:cover"></picture><p class="hint" aria-hidden="true">つかんで投げる。押すと塩がふる</p><button class="pill bake" type="button" data-act="bake">もう一度焼く</button></div><div class="x5" aria-hidden="true"><i></i><i class="w"></i><span>下へスクロール</span><i class="w"></i><i></i></div></section>
  <section class="bold" id="bold"><svg aria-hidden="true"><path pathLength="1"/></svg><div class="wrap"><h2 class="disp" aria-label="${big.join('')}">${big.map((t,i)=>`<span class="l" aria-hidden="true">${chars(t,i*5,1)}</span>`).join('')}</h2>
  <div class="bold-g"><div class="now">${nx?`<p>${c.mode==='live'?'次にすること':`${d.label}の${todo.length===d.items.length?'はじまり':'次の予定'}`}${/^\d/.test(nx.t)?'':`、${esc(nx.t)}`}</p>${/^\d/.test(nx.t)?`<time>${esc(nx.t)}</time>`:''}${timed?`<p class="cd" id="cd" data-t="${esc(nx.t)}"></p>`:''}<h3>${esc(nx.title)}</h3><p>${esc(nx.note)}</p><div class="row">${nx.route?`<a class="btn main" href="#route-${nx.route}">乗り方を見る</a>`:NEAR[nx.id]?.guide?`<a class="btn main" href="#at-${NEAR[nx.id].guide}">現地で見るポイント</a>`:nx.map?ext(gmap(nx.map),'地図で開く','btn main'):`<a class="btn main" href="#${d.slug}">予定を見る</a>`}<button class="btn" type="button" data-act="done" data-id="${nx.id}">完了にする</button></div>`:`<h3>${d.label}の予定はすべて終わりました</h3><p>明日の列車を確認して、ゆっくり休みましょう。</p><a class="btn main" href="#itinerary">旅程を見る</a>`}</div>
  <div class="duo">${pic(on?d.img:'zugspitze','')}</div></div></div></section>
  <section class="wrap" style="padding-top:0">${x5}<button class="reel" type="button" data-act="reel" aria-label="旅の写真を順番に見る"><span class="ph3">${['marienbruecke','salzburg','gipfelkreuz'].map(n=>pic(n,'')).join('')}</span><b aria-hidden="true">旅を<i><svg viewBox="0 0 24 24"><path d="M5 2.500v19L22 12Z"/></svg></i>見る</b></button>${x5}</section>
  <section class="wrap"><div class="big-h"><h2>${chars('5日間')}</h2><p>写真を押すと、その日の予定、乗る列車、切符の案内がひらきます。</p></div>
  <div class="work">${[...L.slice(1,6).map(x=>[x.slug,x.img,x.pos,`${x.label}、${fmt(x.date)}`,x.name]),['explore','festung',POS.festung,'保存もできます','見どころ']].map(([h,im,po,s,t])=>`<a href="#${h}"><figure>${pic(im,'',0,po)}</figure><small>${s}</small><b>${arrow}<span>${esc(t)}</span></b></a>`).join('')}</div><div class="mid"><a class="btn" href="#itinerary">旅程をすべて見る</a></div></section>
  <section class="shots"><div class="wrap"><div class="big-h"><h2>${chars('写真の|宿題')}</h2><p>どこに立ち、どちらを向くか。${Object.keys(SHOTS).length}枚のうち${nShot()}枚が撮れました。横に動かして選べます。</p></div></div>
  <div class="strip" id="strip">${Object.entries(SHOTS).map(([k,x],i)=>`<a href="#shot-${k}" draggable="false" class="${S.shot[k]?'got':''}"><figure>${pic(k,'')}<i>${S.shot[k]?'撮れた':i+1}</i></figure><small>${AREAS[x.a].n}</small><b>${x.n}</b></a>`).join('')}</div><div class="wrap mid"><a class="btn" href="#walk">街歩きの地図をひらく</a></div></section>
  <section class="tun" id="tun"><div class="tun-in"><div class="fly" aria-hidden="true">${G.map((n,i)=>`<img src="${im(n)}" alt="" loading="lazy" style="--x:${[-30,27,-20,31,-34,24,-26][i]};--y:${[-20,16,26,-24,6,-8,-18][i]};--z:${500+i*560}">`).join('')}</div><div class="tun-t"><h2><span>何を持って</span><span>帰ろう</span></h2><p>贈る相手から選べます。日本に持ち込めない品も、買う前にわかります。</p><a class="btn" href="#shop">お土産を選ぶ</a></div></div></section>
  <div class="wrap"><section><div class="big-h"><h2>${c.mode==='live'?'今日の予定':`${d.label}の予定`}</h2><p>終わった予定は、丸を押すと印がつきます。</p></div><div class="chips" role="group" aria-label="表示する日" style="margin-bottom:22px">${L.map((x,i)=>`<button class="chip" type="button" data-act="prev" data-i="${i}" aria-pressed="${x.k===d.k}">${x.label}</button>`).join('')}</div>
  <div class="alerts">${W.slice(0,3).map(alertHTML).join('')}</div><div class="two"><div>${tl(d.items)}</div><aside class="side stack">${d.passport?'<div class="note"><strong>パスポートの原本を持つ日です。</strong></div>':''}<dl class="facts"><div><dt>所要時間</dt><dd>${esc(d.dur)}</dd></div><div><dt>乗り物</dt><dd>${esc(d.ride)}</dd></div></dl><div class="row"><a class="btn" href="#${d.slug}">${d.label}の切符と詳しい案内</a></div></aside></div></section>
  <nav class="quick" aria-label="すぐ使う案内">${[['tips','wc','トイレを探す'],['guide','pin','今いる場所の見どころ'],['phrases','talk','ドイツ語を見せる'],['shop','gift','お土産を選ぶ'],['rain','map','雪の日の行き先'],['now','eye','閉まっている所']].map(([h,i,t])=>`<a href="#${h}">${ic(i)}<b>${t}</b></a>`).join('')}</nav>
  <section><div class="head"><h2>3か所の天気は別々に見る</h2></div><div class="stack" id="wx">${wxHTML()}</div></section></div>
  <section class="end"><div class="wrap">${x5}<div><h2 class="disp" aria-label="準備は、できましたか">${['準備は、','できましたか'].map((t,i)=>`<span class="l" aria-hidden="true">${chars(t,i*4,1)}</span>`).join('')}</h2><a class="btn" href="#essentials">持ち物と予算を見る</a></div>${x5}</div></section>`;
};
const add5=(t,m)=>{let [h,k]=t.split(':').map(Number);let x=Math.max(0,h*60+k+m);return String(x/60|0).padStart(2,'0')+':'+String(x%60).padStart(2,'0')};
const routeList=()=>`<nav class="rl" aria-label="移動ガイド">${Object.entries(ROUTES).map(([k,r])=>`<a href="#route-${k}"><b>${r.name}</b><span class="small">${r.time}</span>${ic('next')}</a>`).join('')}</nav>`;
const pageH=(h,p)=>`<div class="page-h"><h1>${chars(h)}</h1><p>${p}</p>${x5}</div>`;
P.itinerary=slug=>{
  const L=days();let i=L.findIndex(x=>x.slug===slug);if(i<0){const c=current();i=L.findIndex(x=>x.k===c.d.k)}
  const d=L[i],n=d.items.filter(x=>S.done[x.id]).length,m=L.findIndex(x=>x.date==='2027-02-20');
  return `<div class="wrap">${pageH('5日間の旅程','到着日と帰国日を加えた7日間です。終わった予定は、丸を押すと印がつきます。')}
  <div class="chips" role="group" aria-label="日を選ぶ" style="margin-top:14px">${L.map(x=>`<a class="chip" style="display:inline-grid;align-content:center;text-decoration:none" href="#${x.slug}" ${x.k===d.k?'aria-current="true" aria-pressed="true" role="button"':''}>${x.label} ${D(x.date).getUTCMonth()+1}/${D(x.date).getUTCDate()}</a>`).join('')}</div>
  <div class="dayhead">${pic(d.img,d.name,1,d.pos)}<div><h2>${esc(d.title)}</h2><p>${d.label}、${fmt(d.date)}</p></div></div>
  ${warns(d).length?`<div class="alerts">${warns(d).map(alertHTML).join('')}</div>`:''}
  <div class="two"><div>${tl(d.items)}</div><aside class="side stack">
  ${d.passport?'<div class="note"><strong>パスポートの原本を持つ日です。</strong>国境を越えるため、2人とも必要です。</div>':''}
  <dl class="facts"><div><dt>進みぐあい</dt><dd>${d.items.length}件のうち${n}件が完了</dd></div><div><dt>所要時間</dt><dd>${esc(d.dur)}</dd></div><div><dt>乗り物</dt><dd>${esc(d.ride)}</dd></div><div><dt>切符</dt><dd>${esc(d.fare)}</dd></div></dl>
  <details ${S.start===DEF.start?'open':''}><summary>日付と順番を変える</summary><div class="stack"><label class="f" for="start">ミュンヘンに着く日<input id="start" type="date" value="${esc(S.start)}" min="2027-01-01" max="2027-12-31"></label><p class="small">2月15日の19時ごろに着き、21日に帰る予定で組んでいます。日付を変えると、曜日に合わせて列車と切符の案内も変わります。</p>
  <ol class="ord">${S.order.map((k,j)=>`<li><span>${j+1}日目 <strong>${PLANS[k].name}</strong></span><button type="button" data-act="mv" data-i="${j}" data-d="-1" ${j?'':'disabled'} aria-label="${PLANS[k].name}を前の日へ">${ic('up')}</button><button type="button" data-act="mv" data-i="${j}" data-d="1" ${j<4?'':'disabled'} aria-label="${PLANS[k].name}を次の日へ">${ic('down')}</button></li>`).join('')}</ol>
  <p class="small">${m<0?'この日程に2月20日のホームゲームは入りません。アレーナツアーの案内を表示します。':L[m].k==='fcb'?'2月20日（土）のホームゲームに合っています。':m>0&&m<6?`${L[m].label}がホームゲームの日です。「ミュンヘンとサッカー」をこの日に動かすと、試合の予定に変わります。`:'2月20日のホームゲームは、移動日と重なっています。'}</p></div></details></aside></div></div>`;
};
/* 現地ガイド：今いる場所で見るもの、時間に合わせた選び方、写真の目印、クイズ、音声 */
let gd='',gt=0,ans=null,hot=null,geo=null,talking=false;
const fk=(g,i)=>g+'-'+i,nf=g=>GUIDE[g].p.filter((_,i)=>S.found[fk(g,i)]).length,full=g=>nf(g)===GUIDE[g].p.length;
const firstPlace=()=>{const d=current().d,k=Object.keys(GUIDE).filter(g=>GUIDE[g].day===d.k);return k.find(g=>!full(g))||k[0]||'marienplatz'};
const pick=g=>{let t=0;return GUIDE[g].p.map((p,i)=>{if(!gt)return true;if(t+p[2]<=gt||(!t&&i===0)){t+=p[2];return true}return false})};
const dist=(a,b)=>{const R=Math.PI/180,x=(b[1]-a[1])*Math.cos((a[0]+b[0])/2*R),y=b[0]-a[0];return Math.hypot(x,y)*111195};
const far=m=>m<950?`約${Math.max(10,Math.round(m/10)*10)}m`:`約${(m/1000).toFixed(m<9500?1:0)}km`;
const stopTalk=()=>{if(talking){talking=false;try{speechSynthesis.cancel()}catch{}}};
const ptsHTML=()=>{const G=GUIDE[gd],ok=pick(gd),t=G.p.reduce((a,p,i)=>a+(ok[i]?p[2]:0),0);return `<div id="pts"><div class="chips in" role="group" aria-label="使える時間">${[[0,'ぜんぶ'],[10,'10分'],[20,'20分'],[40,'40分']].map(([m,l])=>`<button class="chip" type="button" data-act="gt" data-m="${m}" aria-pressed="${gt===m}">${l}</button>`).join('')}</div><p class="small" aria-live="polite">${gt?`${gt}分でまわるなら、この${ok.filter(Boolean).length}つ。`:''}合わせて約${t}分です。</p>
  <ol class="see">${G.p.map((p,i)=>`<li class="${ok[i]?'':'off'} ${S.found[fk(gd,i)]?'got':''}"><button type="button" data-act="found" data-i="${i}" role="checkbox" aria-checked="${!!S.found[fk(gd,i)]}" aria-label="${esc(p[0])}を見つけた"><i>${S.found[fk(gd,i)]?ic('check'):i+1}</i></button><div><h3>${p[0]}</h3><p>${p[1]}</p><small>約${p[2]}分${S.found[fk(gd,i)]?'、見つけた':''}</small></div></li>`).join('')}</ol></div>`};
const hotHTML=()=>{const G=GUIDE[gd];return `<div class="hs" id="hs"><div class="hi">${pic(G.img,G.n,1,'50% 50%')}${(G.h||[]).map((h,i)=>`<button type="button" class="hp" style="left:${h[0]}%;top:${h[1]}%" data-act="hot" data-i="${i}" aria-pressed="${hot===i}" aria-label="${esc(h[2])}"></button>`).join('')}</div>${G.h?`<div class="hc ${hot==null?'':'on'}" aria-live="polite">${hot==null?'光る丸を押すと、何が写っているかわかります':`<b>${G.h[hot][2]}</b>${G.h[hot][3]}`}</div>`:''}</div>`};
const quizHTML=()=>{const q=GUIDE[gd].q;return `<div class="qz" id="qz"><h3>${q[0]}</h3><div class="opts">${q[1].map((o,i)=>`<button class="chip ${ans!=null?(i===q[2]?'yes':i===ans?'no':''):''}" type="button" data-act="ans" data-i="${i}" ${ans!=null?'disabled':''}>${o}</button>`).join('')}</div><p aria-live="polite">${ans==null?'':`<strong>${ans===q[2]?'正解。':'残念。'}</strong>${q[3]}`}</p></div>`};
const geoHTML=()=>geo==null?'':typeof geo==='string'?`<p class="geo">${geo}</p>`:`<div class="geo"><p>近い順です。押すとその場所のガイドがひらきます。</p>${geo.slice(0,3).map(([k,m])=>`<a href="#at-${k}"><b>${GUIDE[k].n}</b><span>${far(m)}</span></a>`).join('')}</div>`;
const stamp=g=>`<a class="stp ${full(g)?'got':''}" href="#at-${g}"><svg viewBox="0 0 120 120" aria-hidden="true"><defs><path id="c-${g}" d="M60 60m-43 0a43 43 0 1 1 86 0a43 43 0 1 1-86 0"/></defs><circle cx="60" cy="60" r="56"/><circle cx="60" cy="60" r="32"/><text><textPath href="#c-${g}" textLength="262">${GUIDE[g].de.split(' & ')[0].toUpperCase()} 2027</textPath></text><text class="c" x="60" y="68" text-anchor="middle">${full(g)?'済':nf(g)+'/'+GUIDE[g].p.length}</text></svg><span>${GUIDE[g].n}</span></a>`;
P.guide=()=>{const G=GUIDE[gd],ks=Object.keys(GUIDE),day=days().find(d=>d.k===G.day);return `<div class="wrap">${pageH('現地|ガイド','着いたら開くページです。その場で見るものを、大事な順に並べました。')}
  <div class="loc"><button class="btn main" type="button" data-act="locate">今いる場所を探す</button><div id="geo">${geoHTML()}</div></div>
  <div class="chips" role="group" aria-label="場所" style="margin-block:14px 24px">${ks.map(k=>`<a class="chip" style="display:inline-grid;align-content:center;text-decoration:none" href="#at-${k}" ${k===gd?'aria-current="true" aria-pressed="true" role="button"':''}>${GUIDE[k].n}</a>`).join('')}</div>
  <div class="gd"><div class="gcol">${hotHTML()}<div class="gh"><h2>${G.n}</h2><p class="de" lang="de">${G.de}</p><p class="small">${day.label}、${fmt(day.date)}</p></div>
  <div class="row"><button class="btn" type="button" data-act="talk" id="talk">音声で聞く</button>${G.shot?`<a class="btn" href="#shot-${G.shot}">写真の撮り方</a>`:''}</div>
  <div class="note care"><strong>気をつけること</strong><p>${G.care}</p></div><details class="altd"><summary>閉まっている、天気が悪いとき</summary><p>${G.alt}</p></details>
  <div class="links">${ext(gmap(G.de.split(' & ')[0]+' '+(G.day==='salzburg'?'Salzburg':G.day==='munich'||G.day==='fcb'?'München':'')),'地図')}<a href="#wc-${G.wc}">近くのトイレ</a><a href="#phrases">ドイツ語を見せる</a></div></div>
  <div class="gr2"><h2 class="h3s">ここを見る</h2>${ptsHTML()}<h2 class="h3s">1問だけクイズ</h2>${quizHTML()}<a class="nx2" href="#at-${G.next}"><span><small>近くの次の場所</small>${GUIDE[G.next].n}</span>${arrow}</a></div></div>
  <section><div class="head"><h2>スタンプ帳</h2><p id="stn">${stN()}</p></div><div class="stps" id="stps">${ks.map(stamp).join('')}</div></section></div>`};
const stN=()=>{const n=Object.keys(GUIDE).filter(full).length;return n?`${Object.keys(GUIDE).length}か所のうち${n}か所を見終わりました。`:'「ここを見る」の番号をぜんぶ押すと、スタンプがつきます。'};
const locate=()=>new Promise(ok=>{if(!navigator.geolocation)return ok('この端末では位置を調べられません。下の一覧から選んでください。');navigator.geolocation.getCurrentPosition(p=>{const c=[p.coords.latitude,p.coords.longitude],L=Object.keys(GUIDE).map(k=>[k,dist(c,[GUIDE[k].la,GUIDE[k].lo])]).sort((a,b)=>a[1]-b[1]);ok(L)},()=>ok('位置を調べられませんでした。端末の設定で許可するか、下の一覧から選んでください。'),{enableHighAccuracy:true,timeout:12000,maximumAge:60000})});
const tick=()=>{const e=$('#cd');if(!e)return;const [h,m]=e.dataset.t.split(':').map(Number),[a,b]=nowDE().t.split(':').map(Number),d=h*60+m-a*60-b;e.textContent=d>59?`あと${d/60|0}時間${d%60}分`:d>0?`あと${d}分`:d>-5?'いまです':`${-d}分すぎています`};setInterval(tick,15000);
/* 街歩き：緯度経度から描く略図。太陽の向きは日付と時刻から計算する */
let area='munich',pin=0,kind='all',mins=660;const nShot=()=>Object.keys(SHOTS).filter(k=>S.shot[k]).length;
const KIND={all:'すべて',see:'見る',shot:'撮る',shop:'買う',eat:'食べる'};const kOf=p=>p[0].replace('2','');
const pinOf=p=>{const [t,a,b,c,d,e]=p;
  if(t==='shot'){const x=SHOTS[a];return{t,id:a,n:x.n,s:x.at,la:b,lo:c}}
  if(t==='shop'){const x=SHOPS.find(y=>y[0]===a);return{t,n:x[2],s:x[1],la:b,lo:c,d:x[6],h:x[7],u:x[8],q:x[1]+' '+x[4],more:'#shop-'+a}}
  if(t==='eat'){const x=RESTS.find(y=>y[0]===a);return{t,n:x[1],s:x[0],la:b,lo:c,d:x[4]+d,u:x[5],q:x[0]+' '+x[2]}}
  if(t==='see')return{t,n:a,s:b,la:c,lo:d,d:e,q:b+' '+AREAS[area].q};
  return{t:kOf(p),n:b,s:a,la:c,lo:d,d:e,h:p[6],u:p[7],q:a+' '+AREAS[area].q}};
Object.assign(AREAS.munich,{q:'München'});Object.assign(AREAS.market,{q:'Viktualienmarkt München'});Object.assign(AREAS.castle,{q:'Schwangau'});Object.assign(AREAS.fuessen,{q:'Füssen'});Object.assign(AREAS.mountain,{q:'Grainau'});Object.assign(AREAS.salzburg,{q:'Salzburg'});
const areaDate=()=>days().find(d=>d.k===AREAS[area].day).date;
function sun(date,min,la,lo){const R=Math.PI/180,n=D(date).getTime()/864e5+2440587.5-2451545+(min/60-1)/24,g=(357.529+.98560028*n)*R,q=280.459+.98564736*n,L=(q+1.915*Math.sin(g)+.02*Math.sin(2*g))*R,e=23.439*R,dec=Math.asin(Math.sin(e)*Math.sin(L)),ra=Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L))/R,gm=(280.46061837+360.98564736629*n)%360,H=((gm+lo-ra)%360)*R,f=la*R;
  const alt=Math.asin(Math.sin(f)*Math.sin(dec)+Math.cos(f)*Math.cos(dec)*Math.cos(H)),az=Math.atan2(-Math.sin(H),Math.tan(dec)*Math.cos(f)-Math.sin(f)*Math.cos(H));return{alt:alt/R,az:(az/R+360)%360}}
const brg=(a,b)=>{const R=Math.PI/180;return(Math.atan2((b[1]-a[1])*Math.cos(a[0]*R),b[0]-a[0])/R+360)%360};
const DIR=['北','北東','東','南東','南','南西','西','北西'];
const lightAt=(k,m)=>{const x=SHOTS[k],p=AREAS[x.a].p.find(q=>q[1]===k),s=sun(areaDate(),m,p[2],p[3]);if(s.alt<-6)return['夜','街の灯りだけ。手すりに置いて撮る','n'];if(s.alt<-.8)return['青い時間','空が濃い青。灯りがきれいに写る','b'];if(!x.to)return['昼の光','向きを選ばない場所です','s'];const d=Math.abs((s.az-brg([p[2],p[3]],x.to)+540)%360-180);return d>115?['順光','空が青く、色がはっきり写る','g']:d>62?['横からの光','凹凸が出て、立体的に写る','s']:['逆光','影が濃くなる。人を入れるなら明るさを上げる','x']};
const hm=m=>`${m/60|0}:${String(m%60).padStart(2,'0')}`;
const sunTimes=()=>{const p=pinOf(AREAS[area].p[0]);let a=0,b=0;for(let m=360;m<1200;m++){const v=sun(areaDate(),m,p.la,p.lo).alt>-.83;if(v&&!a)a=m;if(!v&&a&&!b)b=m}return[a,b]};
const goodRange=k=>{let a=0,b=0;for(let m=420;m<=1110;m+=10)if(lightAt(k,m)[2]==='g'){if(!a)a=m;b=m}return b-a>=30?`${hm(a)}〜${hm(b)}`:''};
const vf=k=>{const x=SHOTS[k],g=S.shot[k];return `<div class="vf ${g?'got':''}" id="vf"><button class="zoom" type="button" data-act="photo" data-n="${k}" data-t="${x.n}" aria-label="${x.n}の写真を大きく見る">${pic(k,x.n,1,'50% 50%')}</button><span class="fr1" aria-hidden="true"></span>${x.c.map(([a,b,t],i)=>`<span class="cp" style="left:${a}%;top:${b}%;--i:${i}"><i></i><em class="${a>50?'l':''}">${t}</em></span>`).join('')}<span class="fl" aria-hidden="true"></span><span class="st" aria-hidden="true">撮れた</span></div>
  <div class="row"><button class="btn" type="button" data-act="grid" aria-pressed="false">構図を見る</button><button class="btn ${g?'on':'main'}" type="button" data-act="shot" data-id="${k}">${g?'撮れました（取り消す）':'撮れたら押す'}</button></div>`};
const pinHTML=()=>{const p=pinOf(AREAS[area].p[pin]);if(p.t==='shot'){const x=SHOTS[p.id],l=lightAt(p.id,mins),g=goodRange(p.id),q=AREAS[area].p[pin];return `<div class="pc" id="pc">${vf(p.id)}<h3>${x.n}</h3><p class="de">立つ場所：${x.at}</p><p>${x.how}</p><div class="lt ${l[2]}" id="lt"><b>${hm(mins)}は${l[0]}</b><span>${l[1]}</span></div><dl class="facts">${x.to?`<div><dt>向く方角</dt><dd>${DIR[Math.round(brg([q[2],q[3]],x.to)/45)%8]}</dd></div><div><dt>順光</dt><dd>${g||'ほぼ1日中、横か逆からの光です'}</dd></div>`:''}<div><dt>コツ</dt><dd>${x.tip}</dd></div></dl><div class="links">${ext(gmap(p.la+','+p.lo),'立つ場所の地図')}${ext(x.u,'くわしい案内')}</div></div>`}
  return `<div class="pc" id="pc"><p class="tagk">${KIND[p.t]}</p><h3>${p.n}</h3><p class="de" lang="de">${p.s}</p><p>${p.d}</p>${p.h?`<p><strong>${p.h}</strong></p>`:p.t==='shop'?'<p class="small">営業時間は地図か公式サイトで確認してください。</p>':''}<div class="links">${ext(gmap(p.q),'地図')}${p.u?ext(p.u,'公式サイト'):''}${p.more?`<a href="${p.more}">お土産のページへ</a>`:''}</div></div>`};
const listPins=()=>AREAS[area].p.map((p,i)=>[pinOf(p),i]).filter(([p])=>kind==='all'||p.t===kind);
const pinList=()=>`<ol class="pl" id="pl">${listPins().map(([p,i])=>`<li><button type="button" data-act="pin" data-i="${i}" aria-pressed="${i===pin}"><i class="k-${p.t}">${i+1}</i><span><b>${p.n}</b><small>${KIND[p.t]}${p.t==='shot'?`、<u data-l="${p.id}">${lightAt(p.id,mins)[0]}</u>${S.shot[p.id]?'、撮れた':''}`:p.t==='see'?'':`、${p.s}`}</small></span></button></li>`).join('')}</ol>`;
P.walk=()=>{const A=AREAS[area],[sr,ss]=sunTimes(),L=days().find(d=>d.k===A.day);return `<div class="wrap">${pageH('街歩きと|写真','番号を押すと、店、見どころ、写真の撮り方が出ます。')}
  <div class="chips" role="group" aria-label="場所" style="margin-block:4px 18px">${Object.entries(AREAS).map(([k,a])=>`<a class="chip" style="display:inline-grid;align-content:center;text-decoration:none" href="#walk-${k}" ${k===area?'aria-current="true" aria-pressed="true" role="button"':''}>${a.n}</a>`).join('')}</div>
  <p class="lead2">${A.lead}</p>
  <div class="walk"><div class="wm"><div class="mapw" id="mapw"></div>
  <div class="sunb"><label for="sunr"><span>太陽を動かす</span><b id="sunt">${hm(mins)}</b></label><input type="range" id="sunr" min="420" max="1140" step="10" value="${mins}" aria-valuetext="${hm(mins)}"><p class="small">${L.label}、${fmt(L.date)}の日の出は${hm(sr)}、日没は${hm(ss)}です。計算した値で、山や建物の影は入っていません。</p></div>
  <div class="chips in" role="group" aria-label="種類">${Object.entries(KIND).map(([k,t])=>`<button class="chip" type="button" data-act="kind" data-k="${k}" aria-pressed="${k===kind}">${t}</button>`).join('')}</div>${pinList()}</div>
  <div class="wd" id="${view?.sel?'shot-'+view.sel:'pin'}">${pinHTML()}</div></div>
  <p class="small" style="margin-top:26px">地図は略図です。店の位置と時間は${CHECKED}に確かめた範囲で載せています。歩く道は地図アプリで見てください。</p>
  <section><div class="head"><h2>撮れた写真</h2><p>${Object.keys(SHOTS).length}枚のうち${nShot()}枚。灰色の写真は、これから撮る場所です。</p></div><div class="album">${Object.entries(SHOTS).map(([k,x])=>`<a class="${S.shot[k]?'got':''}" href="#shot-${k}">${pic(k,'')}<span>${x.n}</span></a>`).join('')}</div></section></div>`};
/* 地図を描く。重なる番号は少しずらし、線で本当の位置を示す */
function drawWalk(){const box=$('#mapw');if(!box)return;const A=AREAS[area],W=box.clientWidth,H=box.clientHeight,all=A.p.map(pinOf),far=p=>['garten','coloman'].includes(p.id),pts=[...all.filter(p=>!far(p)).map(p=>[p.la,p.lo]),...A.f.flatMap(f=>f[1])],cs=Math.cos(all[0].la*Math.PI/180),y0=Math.min(...pts.map(p=>p[0])),y1=Math.max(...pts.map(p=>p[0])),x0=Math.min(...pts.map(p=>p[1])),x1=Math.max(...pts.map(p=>p[1])),m=W<520?46:78,k=Math.min((W-2*m)/((x1-x0)*cs),(H-2*m)/(y1-y0)),X=lo=>W/2+(lo-(x0+x1)/2)*cs*k,Y=la=>H/2-(la-(y0+y1)/2)*k;
  const N=all.map((p,i)=>{let x=X(p.lo),y=Y(p.la);if(far(p)){const dx=x-W/2,dy=y-H/2,q=Math.min(1,(W/2-34)/Math.abs(dx),(H/2-50)/Math.abs(dy));x=W/2+dx*q;y=H/2+dy*q}return{x,y,ox:x,oy:y,i,p}}),mn=W<520?45:52;
  for(let t=0;t<160;t++){N.forEach(a=>N.forEach(b=>{if(a.i>=b.i)return;let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||.01;if(d<mn){if(d<.1){dx=1;dy=.3;d=1}const f=(mn-d)/2/d;a.x-=dx*f;a.y-=dy*f;b.x+=dx*f;b.y+=dy*f}}));N.forEach(a=>{a.x+=(a.ox-a.x)*.03;a.y+=(a.oy-a.y)*.03;a.x=Math.max(26,Math.min(W-26,a.x));a.y=Math.max(26,Math.min(H-26,a.y))})}
  const poly=f=>f[1].map(p=>`${X(p[1]).toFixed(1)},${Y(p[0]).toFixed(1)}`).join(' ');
  box.innerHTML=`<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs><radialGradient id="sg"><stop offset="0" stop-color="#fff3c4"/><stop offset=".35" stop-color="#ffd76a" stop-opacity=".8"/><stop offset="1" stop-color="#ffd76a" stop-opacity="0"/></radialGradient></defs>${A.f.map(f=>f[0]==='lake'?`<polygon class="lk" points="${poly(f)}"/>`:f[0]==='river'?`<polyline class="rv" points="${poly(f)}"/>`:`<polyline class="cb" points="${poly(f)}"/>`).join('')}${A.f.map(f=>`<text x="${X(f[4]).toFixed(0)}" y="${Y(f[3]).toFixed(0)}" text-anchor="middle">${f[2]}</text>`).join('')}<g id="rays"></g>${N.map(a=>`<path class="ld" d="M${a.x} ${a.y}L${a.ox} ${a.oy}"/><circle class="tp" cx="${a.ox}" cy="${a.oy}" r="3"/>`).join('')}<g id="cone"></g><g id="sunm"><circle r="74" fill="url(#sg)" stroke="none"/><circle r="13" fill="#fff" stroke="none"/></g></svg><span class="nr" aria-hidden="true">北 ↑</span>${N.map(a=>`<button type="button" data-act="pin" data-i="${a.i}" data-k="${a.p.t}" class="pn k-${a.p.t}" style="left:${a.x}px;top:${a.y}px" aria-label="${a.i+1} ${a.p.n}">${a.i+1}</button>`).join('')}${N.filter(a=>far(a.p)).map(a=>`<span class="fa" style="left:${a.x}px;top:${a.y+24}px">${a.p.id==='garten'?'約1.9km先':'約2.7km先'}</span>`).join('')}`;
  box.geo={N,X,Y,W,H};lightWalk()}
function lightWalk(){const box=$('#mapw');if(!box?.geo)return;const{N,W,H}=box.geo,p=N[pin].p,s=sun(areaDate(),mins,p.la,p.lo),a=s.az*Math.PI/180,mix=(c,d,t)=>c.map((v,i)=>Math.round(v+(d[i]-v)*t)),st=[[-9,[12,13,20]],[-3,[24,28,92]],[4,[70,52,170]],[10,[36,62,232]],[24,[26,47,251]]];let c=st[0][1];for(let i=1;i<st.length;i++){const[u,q]=st[i],[v,w]=st[i-1];if(s.alt>=u)c=q;else if(s.alt>v){c=mix(w,q,(s.alt-v)/(u-v));break}}
  box.style.background=`rgb(${c})`;const rx=W/2-24,ry=H/2-24,sx=W/2+Math.sin(a)*rx,sy=H/2-Math.cos(a)*ry,on=s.alt>-1;const g=$('#sunm');g.setAttribute('transform',`translate(${sx} ${sy})`);g.style.opacity=on?1:0;
  $('#rays').innerHTML=on?[-.16,0,.16].map(o=>`<line x1="${sx}" y1="${sy}" x2="${W/2-Math.sin(a+o)*rx*1.1}" y2="${H/2+Math.cos(a+o)*ry*1.1}"/>`).join(''):'';
  $$('.pn',box).forEach(b=>{const i=+b.dataset.i,q=N[i].p;b.classList.toggle('sel',i===pin);b.hidden=!(kind==='all'||kind===q.t||i===pin);if(q.t==='shot')b.dataset.lt=lightAt(q.id,mins)[2]});
  const n=N[pin];$('#cone').innerHTML=p.t==='shot'&&SHOTS[p.id].to?(()=>{const b=brg([p.la,p.lo],SHOTS[p.id].to)*Math.PI/180,r=Math.min(130,W*.3),q=o=>`${n.x+Math.sin(b+o)*r} ${n.y-Math.cos(b+o)*r}`;return `<path d="M${n.x} ${n.y}L${q(-.42)}A${r} ${r} 0 0 1 ${q(.42)}Z"/>`})():'';
  $('#sunt').textContent=hm(mins);$('#sunr').setAttribute('aria-valuetext',hm(mins));const l=$('#lt');if(l&&p.t==='shot'){const v=lightAt(p.id,mins);l.className='lt '+v[2];l.innerHTML=`<b>${hm(mins)}は${v[0]}</b><span>${v[1]}</span>`}$$('[data-l]').forEach(u=>u.textContent=lightAt(u.dataset.l,mins)[0])}
/* 印をつけたときに飛ぶ塩 */
function burst(x,y){if(calm)return;const d=document.createElement('div');d.className='bs';d.style.cssText=`left:${x}px;top:${y}px`;d.innerHTML=Array.from({length:16},(_,i)=>{const a=i/16*6.28+Math.random()*.3,r=40+Math.random()*60;return `<i style="--x:${(Math.cos(a)*r).toFixed(0)}px;--y:${(Math.sin(a)*r-26).toFixed(0)}px;--r:${(Math.random()*300)|0}deg"></i>`}).join('');document.body.append(d);setTimeout(()=>d.remove(),900);navigator.vibrate?.(12)}
const mid=b=>{const r=b.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
/* 横に流れる写真を、つかんで動かす */
function dragStrip(){const s=$('#strip');if(!s)return;let d=0,x=0,l=0,mv=0,v=0;s.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;d=1;x=e.clientX;l=s.scrollLeft;mv=0;s.classList.add('dr')});addEventListener('pointermove',e=>{if(!d)return;const n=l-(e.clientX-x);v=n-s.scrollLeft;s.scrollLeft=n;mv=Math.max(mv,Math.abs(e.clientX-x))});addEventListener('pointerup',()=>{if(!d)return;d=0;s.classList.remove('dr');const go=()=>{if(Math.abs(v)<.5||!s.isConnected||d)return;s.scrollLeft+=v;v*=.94;requestAnimationFrame(go)};if(!calm)go()});s.addEventListener('click',e=>{if(mv>6){e.preventDefault();e.stopPropagation()}},true)}
P.explore=()=>{
  const F=SPOTS.filter(s=>reg==='all'||(reg==='fav'?S.fav[s[0]]:s[1]===reg));
  return `<div class="wrap">${pageH('見どころ','ハートを押すと、行きたい場所として保存できます。')}
  <div class="row" style="margin-top:18px"><a class="btn" href="#now">今回閉まっている所</a><a class="btn" href="#rain">雪の日、時間があいた日の行き先</a></div>
  <div class="chips" role="group" aria-label="地域で絞り込む" style="margin-block:16px 28px">${[['all','すべて'],...Object.entries(REG),['fav','保存した場所']].map(([k,t])=>`<button class="chip" type="button" data-act="reg" data-k="${k}" aria-pressed="${reg===k}">${t}</button>`).join('')}</div>
  ${F.length?`<div class="cards">${F.map(([id,r,ja,de,img,sum,his,why,time,fee,go,tip,url,climb])=>`<article class="spot" id="spot-${id}">${img?`<figure><button class="zoom" type="button" data-act="photo" data-n="${img}" data-t="${ja}" aria-label="${ja}の写真を大きく見る">${pic(img,ja)}</button><button class="fav" type="button" data-act="fav" data-id="${id}" aria-pressed="${!!S.fav[id]}" aria-label="${ja}を保存">${ic('heart')}</button></figure>`:''}<h2 style="font-size:1.5rem">${ja}</h2><p class="de" lang="de">${de}</p>${climb?`<table class="tb"><thead><tr><th>上り方</th><th>時間</th><th>冬の注意</th></tr></thead><tbody><tr><th scope="row">徒歩</th><td>30〜40分</td><td>雪の日は60分</td></tr><tr><th scope="row">バス</th><td>約15分と徒歩</td><td>雪や氷で運休。往復5€</td></tr><tr><th scope="row">馬車</th><td>混雑で変動</td><td>降りてからも坂を歩く。料金は現地で</td></tr></tbody></table>`:`<p>${sum}</p>`}<p class="small">${REG[r]}、${time}、${fee}</p>
  <details><summary>くわしく</summary><dl>${[['歴史',his],['訪ねる理由',why],['行き方',go],['知っておくこと',tip]].filter(x=>x[1]).map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></details><div class="links">${ext(gmap(de.replace(/ & .*/,'')+' '+REG[r]),'地図')}${ext(url,'公式サイト')}</div></article>`).join('')}</div>`:'<div class="note"><strong>保存した場所はまだありません。</strong><br>写真の右上のハートを押すと、ここに並びます。</div>'}
  <p class="small" style="margin-top:32px">料金と時間は${CHECKED}に確認したものです。訪ねる前に公式サイトを見てください。</p></div>`;
};
/* 路線図：緯度経度から位置を計算。行き先を選ぶと列車が走る */
let rt='salzburg';const LINES={airport:['muc','air'],salzburg:['muc','mue','fre','sal'],zugspitze:['muc','gap','zug'],neuschwanstein:['muc','buc','fue']};
function mapSVG(){
  const pt={air:[48.354,11.786],muc:[48.140,11.558],mue:[48.245,12.522],ros:[47.850,12.119],fre:[47.837,12.977],sal:[47.813,13.046],gap:[47.491,11.097],zug:[47.421,10.985],buc:[48.024,10.717],fue:[47.569,10.697]};
  const X=a=>Math.round((a[1]-10.45)/(13.35-10.45)*860+30),Y=a=>Math.round((48.47-a[0])/(48.47-47.3)*500+20),q=k=>`${X(pt[k])},${Y(pt[k])}`;
  const ln=(a,c,w=7,x='')=>`<polyline points="${a.map(q).join(' ')}" style="stroke:var(${c});stroke-width:${w}${x}"/>`;
  const tx=(k,t,s,dx,dy,an='start')=>`<text x="${X(pt[k])+dx}" y="${Y(pt[k])+dy}" text-anchor="${an}">${t}</text><text class="s" x="${X(pt[k])+dx}" y="${Y(pt[k])+dy+20}" text-anchor="${an}">${s}</text>`;
  return `<figure class="mapbox" style="margin:0"><svg class="chart" viewBox="0 20 920 500" role="img" aria-label="ミュンヘンを中心とした路線図。ローゼンハイム経由は閉鎖、ミュールドルフ経由で迂回">
  ${ln(['muc','ros'],'--local',5)}${ln(['ros','fre'],'--red',7,';stroke-dasharray:3 15')}${Object.values(LINES).map(a=>ln(a,'--local',8)).join('')}<polyline id="run" pathLength="1" points="${LINES[rt].map(q).join(' ')}"/>
  ${Object.keys(pt).map(k=>`<circle cx="${X(pt[k])}" cy="${Y(pt[k])}" r="${k==='muc'?14:9}" style="fill:var(--card);stroke:var(--ink);stroke-width:4"/>`).join('')}
  ${tx('muc','ミュンヘン','München',-22,-22,'end')}${tx('air','空港','Flughafen',20,-6)}${tx('mue','ミュールドルフ','Mühldorf',0,-40,'middle')}${tx('sal','ザルツブルク','Salzburg',14,38,'end')}${tx('ros','ローゼンハイム','Rosenheim',34,36,'end')}${tx('gap','ガルミッシュ','Garmisch',20,4).replace('<text x','<text class="sm" x')}${tx('zug','ツークシュピッツェ','Zugspitze',22,24)}${tx('fue','フュッセン','Füssen（城の最寄り）',-10,36,'middle').replace('x="'+(X(pt.fue)-10),'x="'+(X(pt.fue)))}${tx('buc','ブーフローエ','Buchloe',0,-38,'middle')}
  <g id="train"><g><circle r="17"/><path d="M-6-7h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H-6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2ZM-8-1H8M-4 5l-2 4M4 5l2 4"/></g></g></svg><figcaption class="key"><span><i class="d"></i>選んだ経路</span><span><i class="x"></i>7月9日まで閉鎖</span><span><i></i>地域列車</span></figcaption></figure>`;
}
const mapPanel=()=>`<div id="map"><div class="chips" role="group" aria-label="行き先">${Object.keys(LINES).map(k=>`<button class="chip" type="button" data-act="rt" data-k="${k}" aria-pressed="${k===rt}">${{airport:'空港',salzburg:'ザルツブルク',zugspitze:'ツークシュピッツェ',neuschwanstein:'白鳥の城'}[k]}</button>`).join('')}</div>${mapSVG()}<div class="map-p" aria-live="polite"><div><h3>${ROUTES[rt].name}</h3><p>${ROUTES[rt].time}</p>${rt==='salzburg'?'<p class="small">2027年2月7日の夜から7月9日まで、ローゼンハイム経由の線路は工事で閉鎖されます。北を回る迂回列車に乗ります。</p>':''}</div><div class="row"><a class="btn main" href="#route-${rt}">乗り方を見る</a>${rt==='salzburg'?ext(U.sev,'DBの公式案内','btn'):''}</div></div></div>`;
const boardHTML=()=>`<div class="board" id="board"><table><thead><tr>${BEXP.map((b,i)=>`<th scope="col"><button type="button" data-act="col" data-i="${i}" aria-pressed="${bcol===i}">${b[0]}</button></th>`).join('')}</tr></thead><tbody>${BOARD.map(r=>`<tr><td class="${bcol===0?'hit':''}">${r[0]}${r[5]?`<small>${r[5]}</small>`:''}</td><td class="${bcol===1?'hit':''}">${r[1]}</td><td class="${bcol===2?'hit':''}">${r[2]}<small>${r[3]}</small></td><td class="${bcol===3?'hit':''}">${r[4]}</td></tr>`).join('')}</tbody></table><div class="exp" aria-live="polite"><strong>${BEXP[bcol][0]}（${BEXP[bcol][1]}）</strong><br>${BEXP[bcol][2]}</div></div>`;
P.transport=()=>`<div class="wrap">${pageH('移動ガイド','行き先を選ぶと、乗る列車、番線、降りる駅を順番に案内します。')}
  <section style="padding-top:26px"><div class="head"><h2>地図で列車を走らせる</h2><p>行き先を押すと、通る路線と時間が出ます。</p></div>${mapPanel()}</section>
  <section style="padding-top:0"><div class="head"><h2>すべての行き先</h2></div>${routeList()}</section>
  <section><div class="cols"><div><div class="head"><h2>発車標の読み方</h2><p>上の見出しを押すと、意味が出ます。</p></div>${boardHTML()}<p class="small" style="margin-top:10px">印刷時刻表をもとにした練習用の例です。実際の運行情報ではありません。</p></div>
  <div><div class="head"><h2>切符の買い方</h2></div><ol class="steps"><li><div><h3>言葉を英語に変える</h3><p>券売機の画面にある旗のマークを押します。DBの赤い機械と、MVVの青い機械があります。</p></div></li><li><div><h3>行き先と人数を選ぶ</h3><p>市内と近郊はMVV、遠くへ行く列車はDBです。2人なら、2〜5人用の「Gruppen-Tageskarte」が安いことが多いです。</p></div></li><li><div><h3>支払って、刻印する</h3><p>紙の切符に日時がなければ、乗る前に青い機械へ差し込みます。忘れると、切符がないのと同じ扱いになります。</p></div></li></ol></div></div></section>
  <section><div class="head"><h2>駅で見るドイツ語</h2></div><table class="tb"><thead><tr><th>ドイツ語</th><th>意味</th></tr></thead><tbody>${VOC.map(v=>`<tr><th scope="row" lang="de">${v[0]}<br><span class="small" lang="ja" style="font-weight:400">${v[1]}</span></th><td>${v[2]}</td></tr>`).join('')}</tbody></table></section>
  <section><div class="head"><h2>運行状況を公式で見る</h2></div><div class="row">${ext(U.db,'DB 時刻と切符','btn')}${ext(U.dbmap,'DB 運行障害の地図','btn')}${ext(U.mvv,'MVV 市内と近郊','btn')}${ext(U.oebb,'ÖBB オーストリア','btn')}</div></section></div>`;
P.route=k=>{const r=ROUTES[k];return `<div class="wrap"><div class="page-h long"><a href="#transport" style="min-height:44px;display:inline-flex;align-items:center">移動ガイドへ戻る</a><h1><span>${r.name}</span></h1><p>${r.time}<br><span lang="de">${r.de}</span></p></div>
  ${r.warn?`<div style="margin-top:18px">${alertHTML([r.warn[0],r.warn[1],k==='salzburg'?[[U.sev,'DBの公式案内'],[U.oebb,'ÖBB']]:[[U.sbahn,'S-Bahn公式']]])}</div>`:''}
  <section style="padding-top:30px"><div class="two"><div class="stack-l"><div><h2>乗る順番</h2><ol class="line">${r.line.map(([n,s,leg,walk])=>`<li class="${walk?'walk':''}" ><b>${n}</b><p class="small">${s}</p>${leg?`<p class="leg"><strong>${leg[0]}</strong>${leg[1]}</p>`:''}</li>`).join('')}</ol></div>
  <div><h2 style="margin-bottom:18px">くわしい手順</h2><ol class="steps">${r.steps.map(([h,p])=>`<li><div><h3>${h}</h3><p>${p}</p></div></li>`).join('')}</ol></div></div>
  <aside class="side stack"><div class="row">${ext(gdir(r.o,r.d,r.mode),'Google マップで経路を開く','btn main')}</div>
  <div><h3 style="margin-top:12px">切符と料金</h3><p>${r.ticket}</p></div>${r.back?`<div><h3 style="margin-top:8px">帰り</h3><p>${r.back}</p></div>`:''}
  ${r.table?`<table class="tb num"><caption class="small" style="text-align:start;padding-bottom:6px">${r.table.cap}</caption><thead><tr>${r.table.h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${r.table.r.map(x=>`<tr>${x.map((y,i)=>i?`<td>${y}</td>`:`<th scope="row">${y}</th>`).join('')}</tr>`).join('')}</tbody></table>`:''}
  ${linksHTML(r.links)}<p class="small">時刻と料金は${CHECKED}に確認しました。番線と時刻は変わるため、当日の発車標が正しい情報です。</p></aside></div></section>
  <section style="padding-top:0"><div class="head"><h2>列車が止まったら</h2></div><div class="row"><a class="btn" href="#em-cancelled">運休、遅れのとき</a><a class="btn" href="#em-missed">乗り遅れたとき</a><a class="btn" href="#phrases" data-voc="駅">駅員に聞くドイツ語</a></div></section></div>`};
P.food=()=>`<div class="wrap">${pageH('食べる','名前と写真がわかれば、注文は指さしで大丈夫です。')}
  <section style="padding-top:26px"><div class="cards">${DISHES.map(([img,ja,de,t,ing,pr])=>`<article class="dish"><button class="zoom" type="button" data-act="photo" data-n="${img}" data-t="${ja}" aria-label="${ja}の写真を大きく見る">${pic(img,ja)}</button><h2 style="font-size:1.5rem">${ja}</h2><p class="de" lang="de">${de}</p><p>${t}</p><p class="small">主な材料：${ing}</p><p class="price num">${pr}</p><button class="btn" type="button" data-act="show" data-g="${esc(de.split(' / ')[0])}, bitte." data-e="${ja}をお願いします。">注文の画面を見せる</button></article>`).join('')}</div><p class="small" style="margin-top:26px">値段は一般的なおおよその目安で、特定の店の価格ではありません。アレルギーのある方は、注文の前に必ず店に確認してください。</p></section>
  <section><div class="head"><h2>観光の近くで食べる</h2><p>営業時間は変わるため載せていません。公式サイトか地図で確認してください。</p></div>
  ${RESTS.map(([n,ja,ad,near,t,u,pr])=>`<article class="rest"><div><h3 lang="de">${n}</h3><p class="small">${ja}</p><p>${near}</p></div><div><p>${t}</p><p class="small">${ad}。${pr||'価格は公式メニューで確認'}</p></div>${`<div class="links">${ext(gmap(n+' '+ad),'地図')}${ext(u,'公式サイトとメニュー')}</div>`}</article>`).join('')}</section>
  <section><div class="head"><h2>お店での流れ</h2></div><ol class="steps"><li><div><h3>席は案内を待つ</h3><p>ビアホールでは、空いている席に「Ist hier noch frei?」と聞いて座ることもあります。「Stammtisch」と書かれた席は常連用です。</p></div></li><li><div><h3>水は有料が普通</h3><p>炭酸入りは「mit」、なしは「still」と言います。</p></div></li><li><div><h3>会計は席で</h3><p>「Zahlen, bitte」と声をかけます。チップは5〜10%ほどを目安に、払う合計額を伝えます。</p></div></li></ol></section></div>`;
P.help=()=>`<div class="wrap">${pageH('会話と|困ったとき','ドイツ語を大きく表示して、相手に見せることができます。')}
  <section style="padding-top:26px" id="emergency"><div class="head"><h2>緊急の電話</h2></div><div class="call"><a href="tel:112"><b>112</b><span>救急と消防<br>ドイツ、オーストリア共通</span></a><a href="tel:110"><b>110</b><span>警察（ドイツ）<br>オーストリアでは133</span></a></div>
  <div class="note" style="margin-top:14px"><strong>伝えること</strong><br>場所、何が起きたか、けが人の数。英語で「Ambulance, please」から始めて大丈夫です。</div></section>
  <section style="padding-top:0" id="trouble"><div class="head"><h2>こんなときは</h2></div>${EM.map(([id,t,st,x])=>`<details class="em" id="em-${id}"><summary>${t}</summary><ol class="steps" style="padding-block:8px 12px">${st.map(s=>`<li><p style="padding-top:6px">${s}</p></li>`).join('')}</ol>${x==='consulate'?consul():x==='112'?'<a class="btn" href="tel:112">112に電話する</a>':''}</details>`).join('')}</section>
  <section style="padding-top:0"><div class="head"><h2>日本の公館</h2></div>${consul()}</section>
  <section style="padding-top:0" id="phrases"><div class="head"><h2>指さし会話</h2></div><div class="chips" role="group" aria-label="場面">${Object.keys(PH).map(k=>`<button class="chip" type="button" data-act="ph" data-k="${k}" aria-pressed="${k===vocab}">${k}</button>`).join('')}</div>
  <div class="phs" style="margin-top:16px">${PH[vocab].map(([j,g,e,k])=>`<div class="ph"><p>${j}</p><p class="g" lang="de">${g}</p><p class="k">${k}</p><p class="de" lang="en">${e}</p><div class="row"><button class="btn main" type="button" data-act="show" data-g="${esc(g)}" data-e="${esc(e)}">相手に見せる</button><button class="btn" type="button" data-act="copy" data-t="${esc(g)}">コピー</button>${'speechSynthesis' in self?`<button class="btn" type="button" data-act="say" data-t="${esc(g)}">音声</button>`:''}</div></div>`).join('')}</div></section></div>`;
const consul=()=>`<div class="cols" style="gap:20px"><div class="note"><strong>在ミュンヘン日本国総領事館</strong><br>電話 <a href="tel:+49894176040">+49 89 417 6040</a><br><span lang="de">Friedenstraße 6, 81671 München</span><br>東駅（Ostbahnhof）の近く。窓口は予約制。${linksHTML([[U.con,'公式サイト'],[gmap('Friedenstraße 6, 81671 München'),'地図']])}</div><div class="note"><strong>在オーストリア日本国大使館（ウィーン）</strong><br>電話 <a href="tel:+431531920">+43 1 531 920</a><br><span lang="de">Heßgasse 6, 1010 Wien</span><br>緊急時は、夜間と休日も同じ番号です。${linksHTML([[U.emb,'公式サイト']])}</div></div>`;
P.essentials=()=>{
  const all=Object.values(PACK).flat(),n=all.filter(x=>S.pack[x]).length;
  return `<div class="wrap">${pageH('旅の準備','入力した内容は、この端末のブラウザだけに保存されます。')}
  <section style="padding-top:26px"><div class="head"><h2>先に予約するもの</h2></div><ol class="steps"><li><div><h3>ノイシュヴァンシュタイン城のツアー</h3><p>時間指定です。日程が決まったら最初に予約します。</p>${linksHTML([[U.nswt,'公式チケット']])}</div></li><li><div><h3>サッカーの券、またはアレーナツアー</h3><p>公式の窓口だけを使います。</p><div class="links"><a href="#bayern">観戦と見学の案内</a></div></div></li><li><div><h3>ツークシュピッツェの往復券</h3><p>天気を見てから、前日までにオンラインで買うと7.50€安くなります。</p>${linksHTML([[U.zug,'公式料金']])}</div></li></ol></section>
  <section style="padding-top:0"><div class="head"><h2>持ち物</h2><p class="num">${all.length}点のうち${n}点を用意しました</p><div class="bar" aria-hidden="true"><i style="transform:scaleX(${n/all.length})"></i></div></div><div class="cols">${Object.entries(PACK).map(([t,a])=>`<div><h3 style="margin-bottom:10px">${t}</h3><ul class="checks">${a.map(x=>`<li><label><input type="checkbox" data-pack="${esc(x)}" ${S.pack[x]?'checked':''}><span>${x}</span></label></li>`).join('')}</ul></div>`).join('')}</div></section>
  <section style="padding-top:0"><div class="head"><h2>2月の寒さに合わせた服</h2></div><div class="stack" id="wx">${wxHTML()}</div><table class="tb" style="margin-top:20px"><tbody><tr><th scope="row">街を歩く日</th><td>肌着、セーター、風を通さない上着。室内は暖かいので、脱ぎやすい重ね着にします。</td></tr><tr><th scope="row">城へ行く日</th><td>街の服に、滑りにくい靴と手袋。日陰の坂は凍ります。</td></tr><tr><th scope="row">山へ行く日</th><td>さらに中間着を1枚。帽子、厚い手袋、サングラス、日焼け止め。風があると、気温よりずっと寒く感じます。</td></tr></tbody></table></section>
  <section style="padding-top:0"><div class="cols"><div><div class="head"><h2>予算</h2></div><div class="stack"><div class="fg"><label class="f" for="budget">2人の予算（€）<input id="budget" inputmode="decimal" value="${esc(S.budget)}" placeholder="例 2000"></label><label class="f" for="rate">1€ は何円<input id="rate" inputmode="decimal" value="${esc(S.rate)}" placeholder="今日のレート"></label></div><p class="small">為替レートは自動では入りません。${ext('https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-jpy.en.html','欧州中央銀行の参考レート')}</p><div id="sum">${sumHTML()}</div>
  <form id="spend" class="stack"><div class="fg"><label class="f" for="sp-n">使ったもの<input id="sp-n" required maxlength="40" placeholder="例 昼食"></label><label class="f" for="sp-e">金額（€）<input id="sp-e" required inputmode="decimal" placeholder="例 34.50"></label></div><button class="btn main" type="submit">記録する</button></form><div id="led">${ledHTML()}</div></div></div>
  <div><div class="head"><h2>ユーロを円に直す</h2></div><div class="stack"><label class="f" for="conv">金額（€）<input id="conv" inputmode="decimal" placeholder="例 21"></label><p class="big" id="convo">– 円</p></div>
  <div class="head" style="margin-top:40px"><h2>ホテルの連絡先</h2></div><div class="stack"><label class="f" for="h-name">ホテルの名前<input id="h-name" data-h="name" value="${esc(S.hotel.name)}" autocomplete="off"></label><label class="f" for="h-addr">住所<input id="h-addr" data-h="addr" value="${esc(S.hotel.addr)}" autocomplete="off"></label><label class="f" for="h-phone">電話<input id="h-phone" data-h="phone" inputmode="tel" value="${esc(S.hotel.phone)}" autocomplete="off"></label><button class="btn" type="button" data-act="taxi">タクシーで見せる画面を開く</button></div></div></div></section>
  <section style="padding-top:0"><div class="head"><h2>入国、保険、通信、お金</h2></div>${[['入国の手続き','短期の観光にビザは不要です。入国時に、EESで顔写真と指紋を登録します。ETIAS（事前の渡航認証）は、2026年12月の時点で始まっておらず、申請も受け付けていません。申請できるとうたうサイトに注意してください。',[[U.ees,'EES公式'],[U.etias,'ETIAS公式']]],['外務省の「たびレジ」','旅行の予定を登録すると、現地の安全情報がメールで届きます。',[[U.tabi,'たびレジに登録']]],['旅行保険','治療費、救援費、携帯品、列車の遅れが含まれるかを確認します。雪の多い山へ行くことも伝えておくと安心です。',[]],['SIMとインターネット','ドイツとオーストリアの両方で使えるeSIMを選びます。山とトンネルでは通じないことがあるため、切符と地図は出かける前に保存します。',[]],['現金とカード','カードが使える店は多いものの、小さな店、市場、トイレでは現金が必要です。1人50〜100€ほどを、2人で分けて持つと安心です。アリアンツ・アレーナは現金を使えません。',[[U.pay,'アレーナの支払い方法']]]].map(([t,p,l])=>`<details class="em"><summary>${t}</summary><div class="stack" style="padding-bottom:14px"><p>${p}</p>${l.length?linksHTML(l):''}</div></details>`).join('')}</section></div>`};
const num=v=>{const n=parseFloat(String(v).normalize('NFKC').replace(/,/g,'.').replace(/[^\d.]/g,''));return isFinite(n)?n:0};
const yen=e=>num(S.rate)?Math.round(e*num(S.rate)).toLocaleString('ja-JP')+'円':'';
const eur=e=>e.toLocaleString('ja-JP',{minimumFractionDigits:2,maximumFractionDigits:2})+'€';
const sumHTML=()=>{const t=S.spend.reduce((a,x)=>a+x.e,0),b=num(S.budget);return `<p>使った合計</p><p class="big">${eur(t)}</p><p>${yen(t)}${b?`${yen(t)?'、':''}残り ${eur(b-t)}`:''}</p>${b?`<div class="bar" aria-hidden="true"><i style="transform:scaleX(${Math.min(1,t/b)})"></i></div>`:''}`};
const ledHTML=()=>S.spend.length?`<table class="tb led num"><tbody>${S.spend.map((x,i)=>`<tr><td>${esc(x.n)}</td><td>${eur(x.e)}</td><td><button class="x" type="button" data-act="rm" data-i="${i}" aria-label="${esc(x.n)}を消す">${ic('x')}</button></td></tr>`).join('')}</tbody></table>`:'<p class="small">まだ記録はありません。</p>';
P.bayern=()=>{
  const L=days(),a=L[0].date,b=L[6].date,m=MATCHES.filter(x=>x[0]>=a&&x[0]<=b),d=m[0]&&L.find(x=>x.date===m[0][0]);
  return `<div class="wrap">${pageH('FCバイエルン','1900年に生まれた、ドイツで最も多くの優勝を重ねてきたクラブです。')}
  <section style="padding-block:24px">${m.length?`<div class="match"><p>旅行中のホームゲーム</p><h2>FCバイエルン 対 ${m[0][2]}</h2><p class="num" style="font-size:1.25rem">${m[0][1]}、${m[0][3]}</p><p>${d.k==='fcb'?'旅程の5日目に入っています。':`旅程では${d.label}（${d.name}）にあたります。`}日時は公式発表済みですが、変わることがあります。</p><div class="row">${ext(U.fcb,'公式サイトで券を探す','btn main')}${ext(U.fcbs,'公式の日程','btn')}</div></div>`:`<div class="match"><p>旅行中の試合</p><h2>この日程にホームゲームはありません</h2><p>アレーナツアーとFCバイエルン・ミュージアムがおすすめです。</p><div class="row">${ext(U.aat,'公式ツアー','btn main')}${ext(U.fcbs,'公式の日程','btn')}</div></div>`}
  <p class="small" style="margin-top:12px">チャンピオンズリーグのプレーオフが2月16・17日と23・24日にあります。バイエルンが対象になるかは、1月27日の試合後に決まります。このページでは券の残りを表示していません。</p></section>
  <div class="wide">${pic('arena','雪の日のアリアンツ・アレーナ')}</div>
  <section><div class="cols"><div><div class="head"><h2>券を買うときの注意</h2></div><ol class="steps"><li><div><h3>公式の窓口だけを使う</h3><p>クラブの公式サイトと、公式の再販売だけです。ほかのサイトや路上で買った券は、入場できないおそれがあります。</p></div></li><li><div><h3>券はアプリに入る</h3><p>今季は、FC BayernまたはAllianz Arenaの公式アプリの券が使われると案内されています。画面の写しでは入れません。購入時に公式の説明を確認してください。</p></div></li><li><div><h3>2人とも先に準備する</h3><p>アプリとアカウントは、日本にいる間に用意します。当日はスマートフォンを満充電にします。</p></div></li></ol></div>
  <div><div class="head"><h2>試合の日の流れ</h2><p>15時30分開始の場合</p></div><table class="tb num"><tbody>${[['12:45','中心部を出る'],['13:15','開門（開始の2時間15分前）'],['14:45','席に着く'],['15:30','試合開始'],['17:15','試合終了、ミュージアムは2時間開館'],['18:30','混雑が落ち着くころに駅へ']].map(x=>`<tr><th scope="row">${x[0]}</th><td>${x[1]}</td></tr>`).join('')}</tbody></table><a class="btn" style="margin-top:16px" href="#route-arena">スタジアムへの行き方と帰り方</a></div></div></section>
  <section style="padding-top:0"><div class="head"><h2>持ち込めるもの、支払い</h2></div><table class="tb"><tbody><tr><th scope="row">かばん</th><td>A4の大きさまで。大きいものは外の預かり所へ。</td></tr><tr><th scope="row">持ち込めないもの</th><td>瓶、缶、飲み物、自撮り棒。大きなモバイルバッテリーも断られることがあります。</td></tr><tr><th scope="row">支払い</th><td>カードかスマートフォン決済だけです。現金は使えません。</td></tr><tr><th scope="row">寒さ</th><td>座ったままの2時間です。足元から冷えるため、厚い靴下と使い捨てカイロを。</td></tr></tbody></table><p class="small" style="margin-top:10px">規則は変わるため、試合前に${ext(U.aa,'アリアンツ・アレーナ公式')}で確認してください。</p></section>
  <section style="padding-top:0"><div class="head"><h2>試合がない日の見学</h2></div><table class="tb num"><thead><tr><th>内容</th><th>大人（2027年）</th></tr></thead><tbody><tr><th scope="row">アレーナツアーとミュージアム<br><span class="small" style="font-weight:400">約2時間半、ドイツ語か英語。試合日はなし</span></th><td>29€</td></tr><tr><th scope="row">ミュージアムと客席からの眺め</th><td>20.50€</td></tr></tbody></table><p style="margin-top:12px">ミュージアムは毎日10時から18時まで。最終入場は17時15分です。試合の日は、券を持つ人だけが入れます。</p><div class="row" style="margin-top:14px">${ext(U.aat,'公式で予約する','btn main')}${ext(U.mus,'料金と開館時間','btn')}</div></section></div>`};
/* 買い物 */
let who='all',city='all',carry=0,wcp='hbf',tax='DE',bk='all',bp=0,bc='all',sit='cold',sc={fest:1,geb:1},fm=0;
/* 値段と種類から品物を探す */
const PR=[[0,'いくらでも'],[5,'5€まで'],[15,'15€まで'],[30,'30€まで']];
const buyName=b=>`${b[1]}、${shopOf(b[0])[2]}`,inBuy=b=>S.buy.some(x=>x.n===buyName(b));
const bCard=(b,i,sh)=>{const on=inBuy(b);return `<li class="bi"><div><b>${b[1]}</b><span class="de" lang="de">${b[2]}</span><p>${b[6]}</p>${sh?`<a class="lk" href="#shop-${b[0]}">${shopOf(b[0])[2]}、${CITY[shopOf(b[0])[3]]}</a>`:''}</div><div class="bp"><strong class="num">${(b[4]||'値段は店で').replace(/（(.+)）/,'<small>$1</small>')}</strong><button class="btn ${on?'on':''}" type="button" data-act="want" data-i="${i}" aria-pressed="${on}" aria-label="${b[1]}を${on?'リストから外す':'リストに入れる'}">${on?'入れました':'入れる'}</button></div></li>`};
const findHTML=()=>{const R=BUY.map((b,i)=>[b,i]).filter(([b])=>(bk==='all'||b[5]===bk)&&(!bp||(b[3]!=null&&b[3]<=bp))&&(bc==='all'||shopOf(b[0])[3]===bc));const ch=(act,L,v)=>L.map(([k,t])=>`<button class="chip" type="button" data-act="${act}" data-k="${k}" aria-pressed="${String(v)===String(k)}">${t}</button>`).join('');
  return `<div id="find" class="find"><div class="chips" role="group" aria-label="値段">${ch('bp',PR,bp)}</div><div class="chips" role="group" aria-label="種類">${ch('bk',[['all','すべての種類'],...Object.entries(BKIND)],bk)}</div><div class="chips" role="group" aria-label="買う街">${ch('bc',[['all','どの街でも'],...Object.entries(CITY).filter(([k])=>BUY.some(b=>shopOf(b[0])[3]===k))],bc)}</div><p class="num" aria-live="polite">${R.length?`${R.length}品あります`:'合う品がありません。値段か種類を変えてください。'}</p><ul class="bl">${(fm?R:R.slice(0,8)).map(([b,i])=>bCard(b,i,1)).join('')}</ul>${!fm&&R.length>8?`<button class="btn" type="button" data-act="fmore">残りの${R.length-8}品も見る</button>`:''}</div>`};
const dayBuy=()=>`<ol class="bd">${BUYDAY.map(([k,t,sh,p])=>{const d=days().find(x=>x.k===k)||(k==='depart'?days()[6]:null);return d?`<li><p class="num">${d.label}、${fmt(d.date)}</p><h3>${t}</h3><p>${p}</p>${sh.length?`<div class="links">${sh.map(i=>`<a href="#shop-${i}">${shopOf(i)[2]}</a>`).join('')}</div>`:''}</li>`:''}).join('')}</ol>`;
const shopOf=id=>SHOPS.find(x=>x[0]===id);
const listHTML=()=>{const G=GIFTS.filter(g=>S.gift[g[0]]),n=G.length+S.buy.length,k=G.filter(g=>S.gift[g[0]]===2).length+S.buy.filter(b=>b.ok).length;
  return `<div class="list" id="list"><div class="list-h"><h2>買い物リスト</h2><p class="num">${n?`${n}点のうち${k}点を買いました`:'まだ空です'}</p></div>${n?`<ul class="checks">${G.map(g=>`<li><label><input type="checkbox" data-gift="${g[0]}" ${S.gift[g[0]]===2?'checked':''}><span>${g[1]}<small>${shopOf(g[5])[2]}、${CITY[shopOf(g[5])[3]]}</small></span></label><button class="x" type="button" data-act="gift" data-id="${g[0]}" aria-label="${g[1]}をリストから外す">${ic('x')}</button></li>`).join('')}${S.buy.map((b,i)=>`<li><label><input type="checkbox" data-buy="${i}" ${b.ok?'checked':''}><span>${esc(b.n)}</span></label><button class="x" type="button" data-act="unbuy" data-i="${i}" aria-label="${esc(b.n)}を消す">${ic('x')}</button></li>`).join('')}</ul>`:'<p>品物の「リストに入れる」を押すと、ここに並びます。</p>'}<form id="buyf"><label class="f" for="buy-n">自分で書き足す<input id="buy-n" required maxlength="40" placeholder="例 孫にTシャツ"></label><button class="btn" type="submit">足す</button></form></div>`};
const carryHTML=()=>{const c=CARRY[carry];return `<div id="carry" class="ask"><div class="opts" role="group" aria-label="品物">${CARRY.map((x,i)=>`<button class="chip" type="button" data-act="carry" data-i="${i}" aria-pressed="${i===carry}">${x[0]}</button>`).join('')}</div><div class="ans ${c[1]}" aria-live="polite">${ic({ok:'check',ng:'x',care:'eye'}[c[1]])}<div><h3>${c[2]}</h3><p>${c[3]}</p></div></div></div>`};
const taxHTML=v=>{const m={DE:50,AT:75}[tax],x=num(v||''),t=tax==='DE'?'ドイツ':'オーストリア';return x?(x>m?`<h3>免税の書類を頼めます</h3><p>${t}では、1枚のレシートで${m}€を超えると対象です。レジでパスポートを見せ、「Tax free, bitte」と言います。</p>`:`<h3>あと${eur(Math.max(.01,m-x+.01))}で対象です</h3><p>${t}では、1枚のレシートの合計が${m}€を超える必要があります。同じ店でまとめて買いましょう。</p>`):`<h3>金額を入れてください</h3><p>${t}は、1枚のレシートで${m}€を超えると対象です。</p>`};
P.shop=()=>{const G=GIFTS.filter(g=>who==='all'||g[4].split(' ').includes(who)),H=SHOPS.filter(x=>city==='all'||x[3]===city);
  return `<div class="wrap">${pageH('お土産と|買い物','贈る相手を選ぶと、合う品と買える店が出ます。')}
  <div class="jumps">${[['list','bag',`買い物リスト${Object.keys(S.gift).length+S.buy.length?` ${Object.keys(S.gift).length+S.buy.length}`:''}`],['find-s','gift','値段で探す'],['days-s','cal','日ごとの買い物'],['shops','gift','店ごとに見る'],['carry-s','check','日本に持って帰れる？'],['taxfree','eye','免税']].map(([k,i,t])=>`<button class="btn" type="button" data-act="jump" data-k="${k}">${ic(i)}${t}</button>`).join('')}</div>
  <div class="shop-g"><div><div class="chips" role="group" aria-label="贈る相手">${[['all','すべて'],...WHO.map(w=>[w,w==='職場'?'職場に配る':w==='自分'?'自分に':w+'に'])].map(([k,t])=>`<button class="chip" type="button" data-act="who" data-k="${k}" aria-pressed="${who===k}">${t}</button>`).join('')}</div>
  <div class="gifts">${G.map(g=>{const h=shopOf(g[5]);return `<article class="gift ${g[3]?'ph-g':''}">${g[3]?pic(g[3],g[1]):''}<div><h3>${g[1]}</h3><p class="de" lang="de">${g[2]}</p><p>${g[6]}</p><p class="small">${ic('bag')}${g[7]}</p><div class="row"><button class="btn ${S.gift[g[0]]?'on':''}" type="button" data-act="gift" data-id="${g[0]}" aria-pressed="${!!S.gift[g[0]]}">${ic(S.gift[g[0]]?'check':'heart')}${S.gift[g[0]]?'リストにあります':'リストに入れる'}</button><a class="lk" href="#shop-${h[0]}">${h[2]}</a></div></div></article>`}).join('')}</div></div><aside class="side">${listHTML()}</aside></div>
  <section id="find-s"><div class="head"><h2>何が買える？ 値段で探す</h2><p>店の公式オンラインショップで2026年12月に確かめた値段です。店頭では違うことがあります。</p></div>${findHTML()}</section>
  <section id="days-s" style="padding-top:0"><div class="head"><h2>日ごとの買い物</h2><p>重い物は後に、日もちの短い物は最後に買う順番です。</p></div>${dayBuy()}</section>
  <section id="shops" style="padding-top:0"><div class="head"><h2>店ごとに見る</h2><p>時間は${CHECKED}に公式の案内で確かめたものです。書いていない店は、地図で当日の時間を見てください。</p></div><div class="chips" role="group" aria-label="街">${[['all','すべて'],...Object.entries(CITY)].map(([k,t])=>`<button class="chip" type="button" data-act="city" data-k="${k}" aria-pressed="${city===k}">${t}</button>`).join('')}</div>
  <div class="shops">${H.map(([id,n,ja,c,ad,near,t,h,u])=>`<details class="em shop" id="shop-${id}"><summary><span>${ja}<small>${near}</small></span></summary><div class="stack"><div><p class="de" lang="de">${n}</p><p>${t}</p>${h?`<p class="num"><strong>${h}</strong></p>`:''}<p class="small" lang="de">${ad}</p></div>${BUY.some(b=>b[0]===id)?`<div><h3 class="wb">ここで買えるもの</h3><ul class="bl">${BUY.map((b,i)=>b[0]===id?bCard(b,i):'').join('')}</ul></div>`:''}<div class="links">${ext(gmap(n+' '+ad),'地図')}${ext(u,'公式の案内')}</div></div></details>`).join('')}</div></section>
  <section id="carry-s"><div class="head"><h2>日本に持って帰れる？</h2><p>品物を押すと答えが出ます。</p></div>${carryHTML()}${linksHTML([[U.aqs,'動物検疫所（肉、卵、乳製品）'],[U.jcus,'税関（免税の範囲）']])}</section>
  <section style="padding-top:0"><div class="head"><h2>値札のドイツ語</h2><p>札を押すと、裏に意味が出ます。</p></div><div class="signs">${SHOPW.map(([g,j,n])=>`<button class="sign" type="button" data-act="flip" aria-pressed="false" aria-label="${g}の意味を見る"><span class="fr" lang="de">${g}</span><span class="bk"><b>${j}</b><small>${n}</small></span></button>`).join('')}</div></section>
  <section id="taxfree" style="padding-top:0"><div class="head"><h2>免税になるか確かめる</h2><p>日本に住む人は、国外へ持ち出す買い物の税金が一部戻ります。</p></div><div class="cols"><div class="stack"><div class="chips" role="group" aria-label="買った国">${[['DE','ドイツで買う'],['AT','オーストリアで買う']].map(([k,t])=>`<button class="chip" type="button" data-act="tax" data-k="${k}" aria-pressed="${tax===k}">${t}</button>`).join('')}</div><label class="f" for="tax-v">レシート1枚の合計（€）<input id="tax-v" inputmode="decimal" placeholder="例 62"></label><div class="note" id="tax-a" aria-live="polite">${taxHTML()}</div></div>
  <ol class="steps"><li><div><h3>店で書類をもらう</h3><p>氏名と住所を書き、レシートと一緒に保管します。品物は使わずに残しておきます。</p></div></li><li><div><h3>空港の税関で印をもらう</h3><p>荷物を預ける前に、品物、書類、パスポート、搭乗券を見せます。オーストリアで買った品も、EUを出る空港で手続きします。第2ターミナルなら4階の出発階、G・H搭乗口側の税関です。スーツケースに入れる品は、保安検査の前に済ませます。</p></div></li><li><div><h3>払い戻しを受ける</h3><p>窓口で現金かカードに戻ります。第2ターミナルのGlobal Blueは毎日7〜21時です。手数料が引かれるため、税額の全部は戻りません。</p></div></li></ol></div>${linksHTML([[U.zoll,'ドイツ税関'],[U.bmf,'オーストリアの条件'],[U.gblue,'ミュンヘン空港の窓口']])}</section></div>`};
/* 旅の間のお知らせと、代わりの行き先 */
const altHTML=()=>{const L=ALT.filter(a=>a.w.includes(sit));return `<div id="alt"><div class="chips" role="group" aria-label="今の状況">${Object.entries(PLB).map(([k,t])=>`<button class="chip" type="button" data-act="sit" data-k="${k}" aria-pressed="${sit===k}">${t}</button>`).join('')}</div><p class="num" aria-live="polite" style="margin-block:14px">${L.length}か所あります</p><div class="alts">${L.map(a=>{const d=days().filter(x=>a.c==='munich'?/munich|fcb/.test(x.k):x.k===a.c).filter(x=>x.date),shut=(a.x||[]).length?d.filter(x=>a.x.includes(new Date(x.date+'T12:00').getDay())):[],op=d.filter(x=>!shut.includes(x));return `<article class="alt"><p class="small">${REG[a.c]}</p><h3>${a.n}</h3><p class="de" lang="de">${a.de}</p><p>${a.t}</p><ul>${a.s.map(x=>`<li>${x}</li>`).join('')}</ul><dl><div><dt>時間</dt><dd>${a.h}</dd></div><div><dt>料金</dt><dd>${a.p}</dd></div>${d.length?`<div><dt>この旅では</dt><dd>${op.length?op.map(x=>fmt(x.date)).join('、')+'に開いています':'開いている日がありません'}${shut.length?`。${shut.map(x=>fmt(x.date)).join('、')}は休み`:''}</dd></div>`:''}</dl><div class="links">${ext(gmap(a.de+' '+REG[a.c]),'地図')}${ext(a.u,'公式の案内')}</div></article>`}).join('')}</div></div>`};
const scHTML=()=>{const g=sc.geb&&sc.woh,t=SCARD.items.reduce((s,[k,,p])=>s+(sc[k]?p:0),0)-(g?11:0),d=t-SCARD.p;return `<div id="scard" class="ask"><ul class="checks">${SCARD.items.map(([k,n,p])=>`<li><label><input type="checkbox" data-sc="${k}" ${sc[k]?'checked':''}><span>${n}<small class="num">${eur(p)}</small></span></label></li>`).join('')}</ul><div class="ans ${d>0?'ok':'care'}" aria-live="polite">${ic(d>0?'check':'warn')}<div><h3>${!t?'行く所に印をつけてください':d>0?`カードが${eur(d)}得です`:`別々に買うほうが${eur(-d)}安く済みます`}</h3><p class="num">別々に買うと1人 ${eur(t)}、カードは1人 ${eur(SCARD.p)}（24時間）${g?'。モーツァルトの2か所は共通券25€で計算':''}</p></div></div></div>`};
P.now=()=>`<div class="wrap">${pageH('今回の|お知らせ','2027年2月に閉まっているもの、開いているもの、天気が悪い日の行き先です。')}
  <section style="padding-top:26px"><div class="head"><h2>行く前に知っておくこと</h2></div><ul class="nows">${NOW.map(([k,n,w,p,u])=>`<li class="${k}">${ic({ng:'x',care:'warn',ok:'check'}[k])}<div><p class="tag2">${{ng:'休み',care:'注意',ok:'楽しめます'}[k]}</p><h3>${n}</h3><p class="num"><strong>${w}</strong></p><p>${p}</p>${ext(u,'公式の案内','lk')}</div></li>`).join('')}</ul></section>
  <section style="padding-top:0" id="alt-s"><div class="head"><h2>予定を変えたいとき</h2><p>今の状況を選ぶと、近くで行ける場所が出ます。</p></div>${altHTML()}</section>
  <section style="padding-top:0"><div class="head"><h2>ザルツブルク・カードは得？</h2><p>主な見どころの入場とバスがまとまった券です。行く所に印をつけると計算します。</p></div>${scHTML()}<p class="small" style="margin-top:12px">カードの値段は2026年の冬のものです。2027年の値段は、12月の時点で発表されていません。買う前に公式サイトで確認してください。</p>${linksHTML([['https://www.salzburg.info/de/hotels-angebote/salzburg-card/preise','ザルツブルク・カード（公式）']])}</section></div>`;
/* トイレと便利情報 */
const wcHTML=()=>{const w=WC.find(x=>x[0]===wcp);return `<div id="wcbox"><div class="chips" role="group" aria-label="場所">${WC.map(x=>`<button class="chip" type="button" data-act="wc" data-k="${x[0]}" aria-pressed="${x[0]===wcp}">${x[1]}</button>`).join('')}</div><div class="wcc" aria-live="polite"><h3>${w[1]}</h3><ul>${w[2].map(([a,b])=>`<li><b>${a}</b><p>${b}</p></li>`).join('')}</ul><p class="wc-n">${w[3]}</p><div class="row">${ext(gmap(w[4]),'地図で開く','btn')}</div></div></div>`};
P.tips=()=>`<div class="wrap">${pageH('トイレと|便利情報','有料のトイレが多い国です。1€と50セントの硬貨を、いつも持っておきましょう。')}
  <section style="padding-top:26px" id="wc"><a class="near" href="${gmap('öffentliche Toilette')}" target="_blank" rel="noopener">${ic('wc')}<span><b>今いる所の近くで探す</b>地図アプリが開きます</span>${ic('next')}</a>${wcHTML()}
  <div class="row"><button class="btn main" type="button" data-act="show" data-g="Wo ist die Toilette, bitte?" data-e="トイレはどこですか。">「トイレはどこ？」を見せる</button></div>${linksHTML([[U.wcm,'ミュンヘン市の公衆トイレ地図'],[U.wcs,'ザルツブルク市の公衆トイレ一覧']])}</section>
  <section style="padding-top:0"><div class="head"><h2>どっちのドア？</h2><p>札を押すと、裏に意味が出ます。</p></div><div class="signs">${SIGNS.map(([g,j,n])=>`<button class="sign" type="button" data-act="flip" aria-pressed="false" aria-label="${g}の意味を見る"><span class="fr" lang="de">${g}</span><span class="bk"><b>${j}</b><small>${n}</small></span></button>`).join('')}</div></section>
  <section style="padding-top:0"><div class="head"><h2>知っていると楽なこと</h2></div>${TIPS.map(([t,p],i)=>`<details class="em"><summary>${t}</summary><p style="padding-bottom:10px">${p}</p>${i===2?linksHTML([[U.lock,'駅のロッカー（公式）']]):''}</details>`).join('')}</section></div>`;
/* router */
const NAV=[['home','ホーム','home'],['itinerary','旅程','cal'],['transport','移動','train'],['walk','街歩き','map'],['guide','現地','pin'],['shop','お土産','gift'],['explore','見どころ','eye'],['food','食事','food'],['now','お知らせ・雪の日','eye'],['tips','トイレ・便利','wc'],['help','会話','talk'],['essentials','準備','bag'],['bayern','FCバイエルン','ball']];
let vhash='';/* 別の画面の中で開かれ、URLを変えられないときの行き先 */
function parse(){
  const h=(vhash||location.hash).slice(1);let m;
  if(m=h.match(/^route-(\w+)$/))if(ROUTES[m[1]])return{p:'route',a:m[1],nav:'transport'};
  if(/^day-/.test(h))return{p:'itinerary',a:h,nav:'itinerary'};
  if(m=h.match(/^spot-(\w+)$/))return{p:'explore',nav:'explore',to:h,all:1};
  if((m=h.match(/^at-(\w+)$/))&&GUIDE[m[1]])return{p:'guide',nav:'guide',gd:m[1]};
  if((m=h.match(/^walk-(\w+)$/))&&AREAS[m[1]])return{p:'walk',nav:'walk',ar:m[1]};
  if((m=h.match(/^shot-(\w+)$/))&&SHOTS[m[1]])return{p:'walk',nav:'walk',ar:SHOTS[m[1]].a,sel:m[1],to:h};
  if((m=h.match(/^shop-(\w+)$/))&&shopOf(m[1]))return{p:'shop',nav:'shop',to:h,city:1};
  if((m=h.match(/^wc-(\w+)$/))&&WC.some(x=>x[0]===m[1]))return{p:'tips',nav:'tips',to:'wc',wc:m[1]};
  if(h==='alt-s'||h==='rain')return{p:'now',nav:'now',to:'alt-s'};
  if(/^em-/.test(h)||['emergency','phrases','trouble'].includes(h))return{p:'help',nav:'help',to:h};
  return P[h]&&h!=='route'?{p:h,nav:h}:{p:'home',nav:'home'};
}
function render(keep){
  const r=parse();view=r;if(r.all&&!keep)reg='all';if(r.city&&!keep)city='all';if(r.wc&&!keep)wcp=r.wc;if(r.gd&&!keep){gd=r.gd;gt=0;ans=null;hot=null}else if(r.p==='guide'&&!keep&&!gd)gd=firstPlace();stopTalk();if(r.ar&&!keep){area=r.ar;const k=AREAS[area].p.findIndex(p=>p[1]===r.sel);pin=Math.max(0,k)}
  if(r.to==='phrases'&&!keep&&!PH[vocab])vocab='駅';
  const y=scrollY,gx=keep?$('.gifts')?.scrollLeft:0,op=$$('details[open]').map(d=>d.id||$('summary',d)?.textContent+(d.closest('article')?.id||''));
  $('#main').innerHTML=`<div class="${keep?'':'view'}">${P[r.p](r.a)}</div>`;
  const cur=k=>k===r.nav?'aria-current="page"':'';
  $('#tabs').innerHTML=NAV.slice(0,5).map(([k,t,i])=>`<a href="#${k}" ${cur(k)}>${ic(i)}${t}</a>`).join('');$('#foot-l').innerHTML=NAV.map(([k,t])=>`<a href=\"#${k}\">${t}</a>`).join('');document.body.dataset.page=r.p;
  const ni=NAV.findIndex(x=>x[0]===r.nav),nn=NAV[(ni+1)%NAV.length];$('#nextp').innerHTML=r.p==='home'?'':`<a class=\"nextp\" href=\"#${nn[0]}\"><span><small>次のページ</small>${nn[1]}</span>${arrow}</a>`;
  if(keep){$$('details').forEach(d=>{const k=d.id||$('summary',d)?.textContent+(d.closest('article')?.id||'');d.open=op.includes(k)});scrollTo(0,y);if(gx&&$('.gifts'))$('.gifts').scrollLeft=gx}
  else if(r.to){const e=document.getElementById(r.to);if(e){const d=e.matches('details')?e:$('details',e);if(d&&r.to!=='emergency')d.open=true;e.scrollIntoView()}}
  else scrollTo(0,0);
  fx(keep);
  $('.chips [aria-pressed=true]')&&$$('.chips').forEach(c=>{const a=$('[aria-pressed=true]',c);if(a)c.scrollLeft=a.offsetLeft-c.offsetLeft-20});
}
$('#foot').innerHTML=`<div class="wrap"><div id="nextp"></div><div class="foot-g"><div class="stack"><p><strong>情報の確認日 ${CHECKED}</strong><br>時刻、料金、番線は変わります。乗る前、訪ねる前に公式サイトを見てください。</p><p class="small" id="net"></p></div><nav class="foot-l" id="foot-l" aria-label="すべてのページ"></nav><div><details><summary>写真の出典</summary><p class="small" data-credits>${CREDITS.map(c=>`${ext('https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(c[3].replace(/ /g,'_')),c[1])}（${c[2]}）`).join('、')}。Wikimedia Commonsより。大きさを変え、一部を切り抜いて使っています。</p></details></div></div></div>`;
const net=()=>{let sw=false;try{sw=!!navigator.serviceWorker?.controller}catch{}$('#net').textContent=(navigator.onLine?'オンラインです。':'オフラインです。保存した内容を表示しています。')+(sw?'旅程、移動ガイド、緊急時の案内は、この端末に保存済みです。':'')+(canSave?'':'この画面では、印や入力を保存できません。')};
let tt;const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2200)};
const showBig=(g,e)=>{const d=$('#show');d.innerHTML=`<p class="g" lang="de">${esc(g)}</p><p class="e">${esc(e)}</p><button class="btn main" type="button" data-act="close">閉じる</button>`;d.showModal()};
const A={
  rt(b){rt=b.dataset.k;const y=scrollY;$('#map').outerHTML=mapPanel();scrollTo(0,y);const n=$(`#map [data-k="${rt}"]`);n.parentNode.scrollLeft=n.offsetLeft-n.parentNode.offsetLeft-20;n.focus({preventScroll:true});run()},
  who(b){who=b.dataset.k;render(1);$('.gifts').scrollLeft=0}, city(b){city=b.dataset.k;render(1)},
  gift(b){const id=b.dataset.id;if(!S.gift[id])burst(...mid(b));S.gift[id]?delete S.gift[id]:S.gift[id]=1;save();render(1);$(`.gift [data-id="${id}"]`)?.focus({preventScroll:true});toast(S.gift[id]?'リストに入れました':'リストから外しました')},
  jump(b){document.getElementById(b.dataset.k).scrollIntoView({behavior:calm?'auto':'smooth'})},
  want(b){const i=+b.dataset.i,x=BUY[i],n=buyName(x),k=S.buy.findIndex(y=>y.n===n);if(k<0){S.buy.push({n});burst(...mid(b))}else S.buy.splice(k,1);save();const on=k<0;$$(`[data-act=want][data-i="${i}"]`).forEach(e=>{e.classList.toggle('on',on);e.setAttribute('aria-pressed',on);e.setAttribute('aria-label',`${x[1]}を${on?'リストから外す':'リストに入れる'}`);e.textContent=on?'入れました':'入れる'});$('#list').outerHTML=listHTML();toast(on?'買い物リストに入れました':'リストから外しました')},
  fmore(){fm=1;const n=$$('#find .bi').length;$('#find').outerHTML=findHTML();$$('#find .bi .lk')[n]?.focus({preventScroll:true})},
  bp(b){bp=+b.dataset.k;refind('bp')}, bk(b){bk=b.dataset.k;refind('bk')}, bc(b){bc=b.dataset.k;refind('bc')},
  sit(b){sit=b.dataset.k;const x=b.parentNode.scrollLeft;$('#alt').outerHTML=altHTML();const n=$(`#alt [data-k="${sit}"]`);n.parentNode.scrollLeft=x;n.focus({preventScroll:true})},
  unbuy(b){S.buy.splice(+b.dataset.i,1);save();render(1)},
  carry(b){carry=+b.dataset.i;$('#carry').outerHTML=carryHTML();$(`#carry [data-i="${carry}"]`).focus({preventScroll:true})},
  tax(b){tax=b.dataset.k;$$('[data-act=tax]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#tax-a').innerHTML=taxHTML($('#tax-v').value)},
  wc(b){wcp=b.dataset.k;const x=b.parentNode.scrollLeft;$('#wcbox').outerHTML=wcHTML();const n=$(`#wcbox [data-k="${wcp}"]`);n.parentNode.scrollLeft=x;n.focus({preventScroll:true});n.scrollIntoView({block:'nearest',inline:'center',behavior:calm?'auto':'smooth'})},
  flip(b){const o=b.getAttribute('aria-pressed')==='true';b.setAttribute('aria-pressed',!o)},
  photo(b){const c=CREDITS.find(x=>x[0]===b.dataset.n),d=$('#photo');d.innerHTML=`${pic(b.dataset.n,b.dataset.t,1)}<div><p><strong>${esc(b.dataset.t)}</strong>${c?`<br><small>写真 ${esc(c[1])}（${c[2]}）</small>`:''}</p><button class="btn" type="button" data-act="close">閉じる</button></div>`;d.showModal()},
  done(b){const id=b.dataset.id;if(!S.done[id])burst(...mid(b));S.done[id]?delete S.done[id]:S.done[id]=1;save();const top=b.getBoundingClientRect().top;render(1);if(b.role==='checkbox')$(`.ck[data-id="${id}"]`)?.focus({preventScroll:true});toast(S.done[id]?'完了にしました':'未完了に戻しました')},
  prev(b){preview=+b.dataset.i;render(1)}, reg(b){reg=b.dataset.k;render(1)}, ph(b){vocab=b.dataset.k;render(1)},
  fav(b){const id=b.dataset.id;S.fav[id]?delete S.fav[id]:S.fav[id]=1;save();if(reg==='fav')render(1);else b.setAttribute('aria-pressed',!!S.fav[id]);toast(S.fav[id]?'保存しました':'保存を外しました')},
  mv(b){const i=+b.dataset.i,j=i+ +b.dataset.d,o=[...S.order];[o[i],o[j]]=[o[j],o[i]];S.order=o;save();render(1)},
  col(b){bcol=+b.dataset.i;$('#board').outerHTML=boardHTML();$(`#board [data-i="${bcol}"]`).focus({preventScroll:true})},
  more(){const d=$('#more');d.innerHTML=NAV.map(([k,t])=>`<a href="#${k}" data-act="nav" ${view.nav===k?'aria-current="page"':''}>${k==='walk'?'街歩きと写真':k==='guide'?'現地ガイド':k==='help'?'会話と困ったとき':k==='essentials'?'準備と予算':t}</a>`).join('')+'<button class="btn" type="button" data-act="close">閉じる</button>';d.showModal()},
  async locate(b){b.textContent='探しています';b.disabled=true;geo=await locate();b.disabled=false;b.textContent='今いる場所を探す';const g=$('#geo');if(g)g.innerHTML=geoHTML()},
  gt(b){gt=+b.dataset.m;$('#pts').outerHTML=ptsHTML();$(`#pts [data-m="${gt}"]`).focus({preventScroll:true})},
  found(b){const i=+b.dataset.i,k=fk(gd,i),was=full(gd);S.found[k]?delete S.found[k]:S.found[k]=1;save();if(S.found[k])burst(...mid(b));$('#pts').outerHTML=ptsHTML();$(`.see [data-i="${i}"]`).focus({preventScroll:true});$('#stps').innerHTML=Object.keys(GUIDE).map(stamp).join('');$('#stn').textContent=stN();if(!was&&full(gd)){toast(`${GUIDE[gd].n}のスタンプがつきました`);navigator.vibrate?.([20,60,20])}},
  hot(b){const i=+b.dataset.i;hot=hot===i?null:i;const h=$('#hs'),t=document.createElement('div');t.innerHTML=hotHTML();$$('.hp',h).forEach((x,k)=>x.setAttribute('aria-pressed',k===hot));$('.hc',h).replaceWith($('.hc',t))},
  ans(b){ans=+b.dataset.i;if(ans===GUIDE[gd].q[2])burst(...mid(b));$('#qz').outerHTML=quizHTML()},
  talk(b){if(!('speechSynthesis' in window)){toast('この端末では音声を使えません');return}if(talking){stopTalk();b.textContent='音声で聞く';return}const G=GUIDE[gd],ok=pick(gd),L=[G.n+'。',...G.p.filter((_,i)=>ok[i]).map((p,i)=>`${i+1}つめ。${p[0]}。${p[1]}`),'気をつけること。'+G.care];speechSynthesis.cancel();talking=true;b.textContent='止める';L.forEach((t,i)=>{const u=new SpeechSynthesisUtterance(t.replace(/（[^）]*）/g,''));u.lang='ja-JP';u.rate=.95;const v=speechSynthesis.getVoices().find(x=>/^ja/i.test(x.lang));if(v)u.voice=v;if(i===L.length-1)u.onend=()=>{talking=false;const t=$('#talk');if(t)t.textContent='音声で聞く'};speechSynthesis.speak(u)})},
  pin(b){pin=+b.dataset.i;const d=$('.wd');d.innerHTML=pinHTML();const o=$('#pl');o.outerHTML=pinList();lightWalk();if(!b.isConnected)$(`#pl [data-i="${pin}"]`)?.focus({preventScroll:true});if(innerWidth<900)d.scrollIntoView({behavior:calm?'auto':'smooth',block:'start'})},
  kind(b){kind=b.dataset.k;$$('[data-act=kind]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#pl').outerHTML=pinList();lightWalk()},
  grid(b){const o=$('#vf').classList.toggle('gr');b.setAttribute('aria-pressed',o);b.textContent=o?'構図を消す':'構図を見る'},
  shot(b){const k=b.dataset.id,on=!S.shot[k];on?S.shot[k]=1:delete S.shot[k];save();const v=$('#vf'),done=()=>{$('.wd').innerHTML=pinHTML();$('#pl').outerHTML=pinList();$(`.album a[href="#shot-${k}"]`)?.classList.toggle('got',on);lightWalk();$('[data-act=shot]').focus({preventScroll:true})};if(on){v.classList.add('snap');burst(...mid(b));toast(`${nShot()}枚目が撮れました`);setTimeout(done,calm?0:650)}else done()},
  bake(b){if(!gl3)return;gl3.rebake();if(b)burst(...mid(b))},
  still(b){const v=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',v);b.setAttribute('aria-label',v?'立体を動かす':'立体の動きを止める');gl3?.pause(v)},
  reel(){const d=$('#reel'),F=days().slice(1,6);d.innerHTML=F.map(x=>`<figure>${pic(x.img,x.name,1,x.pos)}</figure>`).join('')+`<div class="cap" aria-live="polite"></div><div class="ctl"><button class="pill" type="button" data-act="reelgo" data-d="0">${calm?'つづける':'止める'}</button><button class="pill" type="button" data-act="reelgo" data-d="1">次へ</button><div class="prog" aria-hidden="true">${F.map(()=>'<i></i>').join('')}</div><button class="pill" type="button" data-act="close">閉じる</button></div>`;d.classList.toggle('stop',calm);d.showModal();reelAt(0)},
  reelgo(b){const d=$('#reel');if(b.dataset.d==='1')return reelAt((ri+1)%5);const s=d.classList.toggle('stop');b.textContent=s?'つづける':'止める';clearTimeout(rtm);if(!s)rtm=setTimeout(()=>reelAt((ri+1)%5),3000)},
  nav(){$('#more').close()}, close(b){b.closest('dialog').close()},
  show(b){showBig(b.dataset.g,b.dataset.e)},
  taxi(){S.hotel.addr||S.hotel.name?showBig(`Bitte zu dieser Adresse: ${[S.hotel.name,S.hotel.addr].filter(Boolean).join(', ')}`,`Please take us to this address. ${S.hotel.phone}`):(toast('先にホテルの名前と住所を入れてください'),$('#h-name').focus())},
  async copy(b){try{await navigator.clipboard.writeText(b.dataset.t);toast('コピーしました')}catch{toast('コピーできませんでした。文字を長押ししてください')}},
  say(b){const u=new SpeechSynthesisUtterance(b.dataset.t);u.lang='de-DE';u.rate=.85;speechSynthesis.cancel();speechSynthesis.speak(u)},
  rm(b){S.spend.splice(+b.dataset.i,1);save();money()}
};
const refind=a=>{fm=0;const X=$$('#find .chips').map(c=>c.scrollLeft);$('#find').outerHTML=findHTML();$$('#find .chips').forEach((c,i)=>c.scrollLeft=X[i]);$(`#find [data-act=${a}][aria-pressed=true]`).focus({preventScroll:true})};
let ri=0,rtm;const reelAt=i=>{const d=$('#reel'),x=days()[i+1];ri=i;clearTimeout(rtm);$$('figure',d).forEach((f,k)=>f.classList.toggle('on',k===i));$$('.prog i',d).forEach((f,k)=>f.className=k<i?'was':k===i?'now':'');$('.cap',d).innerHTML=`<p>${x.label}、${fmt(x.date)}</p><b>${esc(x.title)}</b>`;if(!d.classList.contains('stop'))rtm=setTimeout(()=>d.open&&reelAt((i+1)%5),5000)};
const money=()=>{const a=$('#sum'),b=$('#led');if(a)a.innerHTML=sumHTML();if(b)b.innerHTML=ledHTML();const c=$('#conv');if(c)$('#convo').textContent=num(S.rate)?(yen(num(c.value))||'0円'):'先に「1€ は何円」を入れてください'};
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b&&!(b.dataset.act==='nav'&&location.protocol==='about:')){A[b.dataset.act]?.(b);return}
  const a=e.target.closest('a[href^="#"]');if(a?.dataset.voc)vocab=a.dataset.voc;if(a&&location.protocol==='about:'){e.preventDefault();vhash=a.getAttribute('href');$$('dialog[open]').forEach(d=>d.close());render()}else if(a&&a.getAttribute('href')===location.hash){e.preventDefault();render()}
  if(e.target.matches('dialog'))e.target.close()});
document.addEventListener('input',e=>{const t=e.target;
  if(t.dataset.pack){t.checked?S.pack[t.dataset.pack]=1:delete S.pack[t.dataset.pack];save();render(1);$(`[data-pack="${CSS.escape(t.dataset.pack)}"]`)?.focus({preventScroll:true})}
  else if(t.dataset.gift){S.gift[t.dataset.gift]=t.checked?2:1;save();$('#list').outerHTML=listHTML();$(`[data-gift="${t.dataset.gift}"]`)?.focus({preventScroll:true})}
  else if(t.dataset.buy){S.buy[+t.dataset.buy].ok=t.checked;save();$('#list').outerHTML=listHTML();$(`[data-buy="${t.dataset.buy}"]`)?.focus({preventScroll:true})}
  else if(t.dataset.sc){sc[t.dataset.sc]=t.checked;const k=t.dataset.sc;$('#scard').outerHTML=scHTML();$(`[data-sc="${k}"]`).focus({preventScroll:true})}
  else if(t.id==='tax-v')$('#tax-a').innerHTML=taxHTML(t.value);
  else if(t.dataset.h){S.hotel[t.dataset.h]=t.value;save()}
  else if(t.id==='rate'||t.id==='budget'){S[t.id]=t.value;save();money()}
  else if(t.id==='sunr'){mins=+t.value;lightWalk()}
  else if(t.id==='conv')money()});
document.addEventListener('change',e=>{if(e.target.id==='start'&&/^\d{4}-\d\d-\d\d$/.test(e.target.value)){S.start=e.target.value;save();render(1);toast('日程を更新しました')}});
document.addEventListener('submit',e=>{if(e.target.id==='buyf'){e.preventDefault();const n=$('#buy-n').value.trim();if(n){S.buy.push({n});save();$('#list').outerHTML=listHTML();$('#buy-n').focus({preventScroll:true})}return}if(e.target.id!=='spend')return;e.preventDefault();const n=$('#sp-n'),v=$('#sp-e'),x=num(v.value);if(!x){toast('金額を数字で入れてください');v.focus();return}S.spend.unshift({n:n.value.trim(),e:x});save();e.target.reset();money();n.focus()});
/* 動き */
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let ran=0;
function run(){ // 列車が線をなぞる
  const l=$('#run'),t=$('#train');if(!l)return;cancelAnimationFrame(ran);
  const n=l.getTotalLength(),put=p=>{const a=l.getPointAtLength(n*p);t.setAttribute('transform',`translate(${a.x} ${a.y})`);l.style.strokeDashoffset=1-p};
  if(calm)return put(1);const t0=performance.now(),T=1900,step=now=>{const p=Math.min(1,(now-t0)/T),e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;if(!l.isConnected)return;put(e);if(p<1)ran=requestAnimationFrame(step)};put(0);ran=requestAnimationFrame(step)}
/* 最初の画面の立体。使えない端末では静止画のまま */
let gl3=null,glt=0;function stage(){const h=$('#stage');$('#still').hidden=!h;if(!h)return;if(gl3)return gl3.mount(h);if(glt)return;glt=1;
  const go=()=>{const s=document.createElement('script');const up=()=>{try{gl3=window.bootPretzels();if(calm){gl3.pause(true);$('#still').setAttribute('aria-pressed','true')}const n=$('#stage');n&&gl3.mount(n)}catch{gl3=null;$('#still').hidden=true}};const t=$('#scene-src');if(t){s.textContent=t.textContent;document.body.append(s);up()}else{s.src='scene.js';s.onload=up;document.body.append(s)}};
  setTimeout(go,60)}
document.addEventListener('pointerdown',e=>{if(e.target.closest('#stage'))$('#stage').classList.add('touched')});
/* 見出しの間を通る青い線。文字の小さい所は避けて通す */
function ribbon(){const b=$('#bold');if(!b)return;const s=$('svg',b),W=b.clientWidth,H=b.clientHeight,o=b.getBoundingClientRect(),q=e=>{const r=$(e,b).getBoundingClientRect();return{x:r.left-o.left,y:r.top-o.top,w:r.width,h:r.height,b:r.bottom-o.top}},h=q('.disp'),d=q('.duo');s.setAttribute('viewBox',`0 0 ${W} ${H}`);
  $('path',s).setAttribute('d',W>=800?`M ${-W*.06} ${h.y-h.h*.12} C ${W*.2} ${h.y-h.h*.05}, ${W*.36} ${h.y+h.h*.55}, ${d.x+d.w*.72} ${d.y+30} S ${d.x+d.w*.3} ${d.b-40}, ${W*.46} ${d.b+(H-d.b)*.45} S ${W*.86} ${d.b+10}, ${W*1.08} ${H*.985}`:`M ${-40} ${h.y-46} C ${W*.5} ${h.y-50}, ${W*.62} ${h.y+h.h*.5}, ${W*.72} ${h.y+h.h*.86} S ${W*1.02} ${h.b+4}, ${W+60} ${h.b-30} M ${W+60} ${d.y-30} C ${W*.7} ${d.y+20}, ${W*.75} ${d.b-30}, ${W*.4} ${d.b+18} S ${W*.1} ${H*.97}, ${-50} ${H*.96}`)}
const cl=x=>Math.max(0,Math.min(1,x));let ly=0;
function lines(){ // スクロールに合わせて動くもの
  const vh=innerHeight,y=scrollY,B=document.body,p=(e,v)=>e.style.setProperty('--p',v.toFixed(3));
  $$('.tl').forEach(e=>{const r=e.getBoundingClientRect();p(e,calm?1:cl((vh*.62-r.top)/r.height))});
  $$('.reel').forEach(e=>{const r=e.parentNode.getBoundingClientRect();p(e,calm?1:cl((vh-r.top)/(vh*.85)))});
  const b=$('#bold');if(b){const r=b.getBoundingClientRect();$('path',b).style.strokeDashoffset=calm?0:1-cl((vh*.72-r.top)/(r.height*.94))}
  const t=$('#tun');if(t&&!calm){const r=t.getBoundingClientRect(),v=cl(-r.top/(r.height-vh));p(t,v);t.style.setProperty('--q',cl((v-.72)*6).toFixed(2));if(r.top<vh&&r.bottom>0)$$('.fly img',t).forEach((e,i)=>{const z=v*5200-(500+i*560);e.style.opacity=cl((z+2600)/900)*cl((720-z)/260);e.style.visibility=z>740?'hidden':''})}
  B.classList.toggle('first',view?.p==='home'&&y<vh*.6);if(Math.abs(y-ly)>6||y<40){$('#top').classList.toggle('away',y>40);ly=y}}
let lt=0;addEventListener('scroll',()=>{if(!lt)lt=requestAnimationFrame(()=>{lt=0;lines()})},{passive:true});addEventListener('resize',()=>{ribbon();lines();drawWalk()});document.fonts?.ready.then(()=>{ribbon();lines()});
/* 見出しの文字が順に起き上がる */
const hs=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on-ch');hs.unobserve(e.target)}}),{threshold:.3});
let seen;function fx(keep){tick();ribbon();lines();stage();drawWalk();dragStrip();if(!calm&&!keep)$$('h1,h2').forEach(h=>$('.ch',h)&&hs.observe(h));const m=$('#run');if(m){run();seen?.disconnect();seen=new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){run();o.disconnect()}},{threshold:.4});seen.observe($('#map'))}}
/* 開いた最初だけ、数字を数える */
function loader(){let k=0;try{k=sessionStorage.getItem('bj-in');sessionStorage.setItem('bj-in',1)}catch{}if(k||calm||(location.hash&&location.hash!=='#home'))return;const d=document.createElement('div');d.id='load';d.setAttribute('aria-hidden','true');d.textContent='000';document.body.append(d);const t0=performance.now(),T=900,iv=setInterval(()=>{const p=cl((performance.now()-t0)/T);d.textContent=String(Math.round((1-(1-p)**3)*100)).padStart(3,'0');if(p>=1){clearInterval(iv);d.classList.add('off');setTimeout(()=>d.remove(),850)}},30)}
addEventListener('hashchange',()=>{$$('dialog[open]').forEach(d=>d.close());render()});
addEventListener('online',()=>{net();loadWx()});addEventListener('offline',net);
loader();render();net();loadWx();
if('serviceWorker' in navigator&&self===top&&/^https?:$/.test(location.protocol)&&!/claude/.test(location.hostname)){navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(()=>setTimeout(net,800)).catch(()=>{})}
}
