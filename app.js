{
const $=id=>document.getElementById(id);
const num=n=>(n<0?'−':'')+String(Math.abs(n)).replace(/\B(?=(\d{3})+$)/g,'.');
const vnd=n=>num(n)+' ₫';
const parse=s=>{const d=s.replace(/\D/g,'').slice(0,13);return d?(/^\s*[-−]/.test(s)?-1:1)*Number(d):null};
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>iso(new Date());
const shift=(d,n)=>{const x=new Date(d+'T12:00');x.setDate(x.getDate()+n);return iso(x)};
const addMonth=(m,n)=>{const[y,k]=m.split('-').map(Number);return iso(new Date(y,k-1+n,1,12)).slice(0,7)};
const mName=m=>`Tháng ${+m.slice(5)}/${m.slice(0,4)}`;
const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d').toLowerCase().trim();
const short=n=>{const a=Math.abs(n),f=(v,u)=>String(Math.round(v*10)/10).replace('.',',')+u;return(n<0?'−':'')+(a>=1e9?f(a/1e9,' tỷ'):a>=1e6?f(a/1e6,' tr'):a>=1e3?f(a/1e3,' n'):a)};
const S={thu:1,chi:-1};

/* ---------- Biểu tượng ---------- */
const P={home:'M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z',list:'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',chart:'M5 20v-8M12 20V4M19 20v-5',gear:'M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4',plus:'M12 5v14M5 12h14',x:'M6 6l12 12M18 6 6 18',find:'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l4 4',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',eyeoff:'M4 4l16 16M9.5 5.4A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3 3.6M6 7.5A17 17 0 0 0 2 12s4 7 10 7c1.700 0 3.200-.5 4.500-1.200',del:'M9 6h11v12H9l-6-6zM12 10l4 4M16 10l-4 4',
bolt:'M13 3 5 14h6l-1 7 8-11h-6z',drop:'M12 3s7 7 7 11a7 7 0 0 1-14 0c0-4 7-11 7-11z',food:'M7 3v7M4 3v4a3 3 0 0 0 6 0V3M7 10v11M17 21v-7M17 14c-2 0-3-3-3-6s1-5 3-5z',fuel:'M5 21V5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v16M3 21h13M5 11h9M14 13h2a1 1 0 0 1 1 1v3a2 2 0 0 0 4 0V9l-3-3',house:'M4 11 12 4l8 7v9H4zM10 20v-6h4v6',user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',bag:'M5 8h14l1 13H4zM9 8V7a3 3 0 0 1 6 0v1',health:'M9 4h6v5h5v6h-5v5H9v-5H4V9h5z',book:'M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z',phone:'M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2',truck:'M3 6h11v10H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',gift:'M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7S7 7 7 4.500 11 3 12 7c1-4 5-5 5-2.500S12 7 12 7z',out:'M7 17 17 7M9 7h8v8'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
// đoán biểu tượng từ mục đích chi (so theo từ, không dấu)
const GUESS=[['phone','dien thoai|internet|wifi|mang|4g'],['bolt','dien'],['drop','nuoc'],['fuel','xang|dau|do xe|gui xe'],['food','an|com|ca phe|cafe|cho|thuc pham|nhau|lien hoan|uong'],['house','nha|thue|mat bang|phong'],['user','luong|nhan cong|tho|nhan vien|thuong'],['health','thuoc|kham|benh vien|bao hiem|y te'],['book','hoc|sach|hoc phi|truong'],['gift','qua|cuoi|sinh nhat|hieu|hy|tang|ung ho'],['truck','ship|van chuyen|cuoc|giao hang|xe|taxi|grab'],['bag','mua|hang|vat tu|sam|van phong pham']].map(([i,w])=>[i,new RegExp('(^|[^a-z0-9])('+w+')([^a-z0-9]|$)')]);
const ava=x=>x.type==='thu'?`<span class="ava">${esc((x.who.trim().split(/\s+/).pop()||'?').charAt(0).toUpperCase())}</span>`:`<span class="ava o">${ic((GUESS.find(([,r])=>r.test(fold(x.who)))||['out'])[0])}</span>`;

/* ---------- Dữ liệu: giữ nguyên khóa và cấu trúc của bản trước ---------- */
const KEY='so-quy-v1',BK='so-quy-saoluu',HIDE='so-quy-an',THEME='so-quy-giaodien';
const get=k=>{try{return localStorage.getItem(k)}catch{return null}};
const put=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v);return true}catch{return false}};
const valid=x=>x&&S[x.type]&&/^\d{4}-\d\d-\d\d$/.test(x.date)&&Number.isSafeInteger(x.amount)&&x.amount>0;
let db,book=[],bal=0;
function load(){let j=null;try{j=JSON.parse(get(KEY))}catch{}db={opening:Number.isSafeInteger(j?.opening)?j.opening:0,tx:j?.tx||{}};compute()}
function commit(next){
 if(!put(KEY,JSON.stringify(next))){toast('Chưa lưu được: trình duyệt đang chặn hoặc đã hết chỗ lưu.');return false}
 db=next;compute();draw();return true;
}
const setTx=(id,x)=>{const tx={...db.tx};x?tx[id]=x:delete tx[id];return commit({...db,tx})};
// luôn tính lại toàn bộ: theo ngày, rồi theo thứ tự nhập
function compute(){
 let b=db.opening;
 book=Object.entries(db.tx).filter(([,x])=>valid(x)).map(([id,x])=>({...x,id,who:String(x.who??'')}))
  .sort((x,y)=>x.date<y.date?-1:x.date>y.date?1:(x.at||0)-(y.at||0)||(x.id<y.id?-1:1));
 for(const x of book)x.after=b+=S[x.type]*x.amount;
 bal=b;
}
const sums=a=>a.reduce((s,x)=>(s[x.type]+=x.amount,s),{thu:0,chi:0});
const inMonth=m=>book.filter(x=>x.date.startsWith(m));
const strip=({type,date,amount,who,at})=>({type,date,amount,who,at:at||0});

/* ---------- Thông báo, hỏi lại ---------- */
let tt;
function toast(msg,act,fn){
 const t=$('toast');clearTimeout(tt);t.textContent=msg;t.hidden=false;t.hidePopover?.();t.showPopover?.();
 if(act){const b=document.createElement('button');b.textContent=act;b.onclick=()=>{t.hidden=true;fn()};t.append(b)}
 tt=setTimeout(()=>t.hidden=true,act?8000:3500);
}
let onYes;
function ask(title,text,yes,bad,fn){$('askT').textContent=title;$('askP').textContent=text;const y=$('askY');y.textContent=yes;y.className='btn '+(bad?'bad':'main');onYes=fn;$('ask').showModal()}
$('fAsk').onsubmit=e=>{e.preventDefault();$('ask').close();onYes()};

/* ---------- Các màn hình ---------- */
const VIEWS={'tong-quan':['Tổng quan','home'],'lich-su':['Lịch sử','list'],'bao-cao':['Báo cáo','chart'],'cai-dat':['Cài đặt','gear']};
const f={type:'',month:'',q:'',n:60};      // bộ lọc lịch sử
let view='',pick=null,hide=get(HIDE)==='1';
const navs=Object.entries(VIEWS).map(([k,[t,i]])=>`<a href="#${k}">${ic(i)}<span>${t}</span></a>`);
$('nav').innerHTML='<h1>Sổ quỹ</h1>'+navs.slice(0,2).join('')+`<button id="plus" aria-label="Ghi giao dịch">${ic('plus')}<span>Ghi giao dịch</span></button>`+navs.slice(2).join('');
$('plus').onclick=()=>openSheet();
const fit=(s,min)=>`style="--n:${Math.max(min,s.length*.62).toFixed(2)}"`;
const mask=s=>hide?'••••••':s;
const row=(x,sub)=>`${ava(x)}<span class="n">${esc(x.who)}</span><span class="m ${x.type}">${x.type==='thu'?'+':'−'}${vnd(x.amount)}</span><span class="s">${sub}</span><span class="s r${x.after<0?' neg':''}">Dư ${vnd(x.after)}</span>`;
const dayName=d=>d===today()?'Hôm nay':d===shift(today(),-1)?'Hôm qua':['Chủ nhật','Thứ hai','Thứ ba','Thứ tư','Thứ năm','Thứ sáu','Thứ bảy'][new Date(d+'T12:00').getDay()]+', '+dmy(d);
const none=(t,s,b)=>`<div class="empty"><b>${t}</b>${s}${b?`<br><button class="btn main" data-do="add">${ic('plus')}Ghi giao dịch</button>`:''}</div>`;
// vân lưới kiểu tiền giấy
const wave=(()=>{let d='';for(let k=0;k<16;k++){for(let x=0;x<=400;x+=8){const y=100+Math.sin(x/62+k*.2)*(22+k*4.5)*Math.cos(x/170+k*.09);d+=(x?'L':'M')+x+' '+y.toFixed(1)}}return`<svg class="wave" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="g"><stop stop-color="#e9cb80" stop-opacity="0"/><stop offset="1" stop-color="#e9cb80"/></linearGradient></defs><path d="${d}" fill="none" stroke="url(#g)" stroke-width=".7"/></svg>`})();

function home(){
 const s=sums(book),m=today().slice(0,7),p=addMonth(m,-1),a=sums(inMonth(m)),b=sums(inMonth(p));
 const last=get(BK),old=book.length>=5&&(!last||last<shift(today(),-7));
 const cmp=(k,t)=>{const mx=Math.max(a[k],b[k])||1,d=a[k]-b[k];return`<div><div class="top">${t}<b>${mask(vnd(a[k]))}</b></div><div class="bar"><i class="${k==='chi'?'o':''}" style="width:${a[k]/mx*100}%"></i></div><p class="mute">${!b[k]?`Tháng trước chưa có khoản ${k}`:d===0?'Bằng tháng trước':hide?(d>0?'Nhiều hơn':'Ít hơn')+' tháng trước':(d>0?'Nhiều hơn':'Ít hơn')+` tháng trước ${vnd(Math.abs(d))}`}</p></div>`};
 const B=mask(vnd(bal)),I=mask(vnd(s.thu)),O=mask(vnd(s.chi));
 return`<div class="view wide"><div class="head full" id="homeH"><h1>Sổ quỹ</h1></div>
 <section class="vault full">${wave}<div class="head"><span>Số dư hiện tại</span><button data-do="hide" aria-label="${hide?'Hiện':'Ẩn'} số tiền">${ic(hide?'eyeoff':'eye')}</button></div>
 <strong id="kBal" ${fit(B,8)}>${B}</strong><div class="duo"><span>Tổng thu<b id="kIn" ${fit(I,8)}>${I}</b></span><span>Tổng chi<b id="kOut" ${fit(O,8)}>${O}</b></span></div></section>
 ${old?`<div class="tip full"><span>${last?'Đã hơn một tuần bạn chưa sao lưu sổ.':'Bạn chưa sao lưu sổ lần nào.'}</span><button class="btn" data-do="backup">Sao lưu</button></div>`:''}
 <section class="panel"><h2>${mName(m)}</h2><div class="cmp">${cmp('thu','Thu')}${cmp('chi','Chi')}</div></section>
 <section class="panel"><div class="head"><h2>Giao dịch gần đây</h2>${book.length?'<a class="link" style="text-decoration:none;display:grid;align-items:center" href="#lich-su">Xem tất cả</a>':''}</div>
 ${book.length?`<div class="list">${book.slice(-5).reverse().map(x=>`<button class="row" data-edit="${esc(x.id)}" aria-label="Sửa ${esc(x.who)}">${hide?row(x,dmy(x.date)).replace(/[+−]?[\d.]+ ₫|Dư −?[\d.]+ ₫/g,'•••'):row(x,dmy(x.date))}</button>`).join('')}</div>`:none('Sổ chưa có giao dịch','Nhập số dư đầu kỳ trong Cài đặt, rồi ghi khoản đầu tiên.',1)}</section></div>`;
}
const filtered=()=>{const q=fold(f.q);return book.filter(x=>(!f.month||x.date.startsWith(f.month))&&(!f.type||x.type===f.type)&&(!q||fold(x.who).includes(q)))};
const isFiltered=()=>!!(f.type||f.month||f.q.trim());
const ph=()=>f.type==='thu'?'Tìm tên người nộp':f.type==='chi'?'Tìm mục đích chi':'Tên, mục đích';
function history(){
 const ms=[...new Set([...book.map(x=>x.date.slice(0,7)),...(f.month?[f.month]:[])])].sort().reverse();
 return`<div class="view"><div class="head"><h1>Lịch sử</h1></div>
 <div class="seg" role="group" aria-label="Loại">${[['','Tất cả'],['thu','Thu'],['chi','Chi']].map(([v,t])=>`<button data-type="${v}" aria-pressed="${f.type===v}">${t}</button>`).join('')}</div>
 <div class="find"><label>${ic('find')}<input id="q" type="search" aria-label="Tìm kiếm" placeholder="${ph()}" value="${esc(f.q)}"></label><select id="month" aria-label="Tháng"><option value="">Mọi tháng</option>${ms.map(m=>`<option value="${m}"${m===f.month?' selected':''}>${m.slice(5)}/${m.slice(0,4)}</option>`).join('')}</select></div>
 <div id="res" class="view" style="animation:none">${results()}</div></div>`;
}
function results(){
 const a=filtered(),s=sums(a),days=new Map();
 for(const x of [...a].reverse().slice(0,f.n))days.has(x.date)?days.get(x.date).push(x):days.set(x.date,[x]);
 const net=d=>{const t=sums(a.filter(x=>x.date===d));return t.thu-t.chi};
 return`<div class="tot" id="tot" aria-live="polite"><p><span>${isFiltered()?'Kết quả lọc: ':''}${num(a.length)} giao dịch</span>${isFiltered()?'<button class="link" data-do="clear">Xóa lọc</button>':''}</p><span>Tổng thu<b>${vnd(s.thu)}</b></span><span>Tổng chi<b>${vnd(s.chi)}</b></span><span>Chênh lệch<b>${vnd(s.thu-s.chi)}</b></span></div>
 ${a.length?`<div class="duo"><button class="btn" data-do="xlsx">Xuất Excel</button><button class="btn" data-do="csv">Xuất CSV</button></div>`:''}
 ${[...days].map(([d,xs])=>{const n=net(d);return`<section><p class="day"><b>${dayName(d)}</b><span>${n>0?'+':''}${vnd(n)}</span></p><div class="panel list" style="padding:4px 16px">${xs.map(x=>`<details name="tx"><summary class="row">${row(x,x.type==='thu'?'Thu':'Chi')}</summary><div class="more"><p>Số dư sau giao dịch: <b>${vnd(x.after)}</b></p><button class="btn" data-edit="${esc(x.id)}">Sửa</button><button class="btn bad" data-del="${esc(x.id)}">Xóa</button></div></details>`).join('')}</div></section>`}).join('')}
 ${a.length>f.n?'<button class="btn" data-do="more">Xem thêm</button>':''}
 ${a.length?'':none(...(isFiltered()?['Không có giao dịch nào khớp','Thử đổi tháng hoặc từ khóa.']:['Sổ chưa có giao dịch','Khoản đầu tiên bạn ghi sẽ hiện ở đây.',1]))}`;
}
function report(){
 if(!book.length)return`<div class="view"><div class="head"><h1>Báo cáo</h1></div><section class="panel">${none('Chưa có số liệu để báo cáo','Ghi vài khoản thu chi, biểu đồ sẽ tự hiện.',1)}</section></div>`;
 const now=today().slice(0,7),lastM=book.at(-1).date.slice(0,7),end=lastM>now?lastM:now;
 const ms=Array.from({length:6},(_,i)=>addMonth(end,i-5)),d=ms.map(m=>sums(inMonth(m))),mx=Math.max(1,...d.flatMap(x=>[x.thu,x.chi]));
 if(!ms.includes(pick))pick=now>=ms[0]&&now<=end?now:end;
 const s=d[ms.indexOf(pick)],g=new Map();
 for(const x of inMonth(pick))if(x.type==='chi'){const k=fold(x.who),o=g.get(k)||{n:x.who,v:0};o.v+=x.amount;g.set(k,o)}
 const all=[...g.values()].sort((a,b)=>b.v-a.v),top=all.slice(0,5),rest=all.slice(5).reduce((t,x)=>t+x.v,0);if(rest)top.push({n:`${all.length-5} mục khác`,v:rest});
 const tm=Math.max(1,...top.map(x=>x.v));
 return`<div class="view wide"><div class="head full"><h1>Báo cáo</h1></div>
 <section class="panel"><h2>Thu chi 6 tháng</h2><p class="key2" style="margin-top:6px"><span><i></i>Thu</span><span><i class="o"></i>Chi</span></p>
 <div class="cols">${ms.map((m,i)=>`<button data-m="${m}" aria-pressed="${m===pick}" aria-label="${mName(m)}: thu ${vnd(d[i].thu)}, chi ${vnd(d[i].chi)}"><span><i style="height:${d[i].thu/mx*100}%"></i><i class="o" style="height:${d[i].chi/mx*100}%"></i></span>T${+m.slice(5)}</button>`).join('')}</div>
 <div class="trio"><span>Thu T${+pick.slice(5)}<b>${vnd(s.thu)}</b></span><span>Chi T${+pick.slice(5)}<b>${vnd(s.chi)}</b></span><span>Chênh lệch<b>${vnd(s.thu-s.chi)}</b></span></div></section>
 <section class="panel"><h2>Chi nhiều nhất, ${mName(pick).toLowerCase()}</h2>${top.length?`<div class="rank">${top.map(x=>`<div style="display:block"><div><span>${esc(x.n)}</span><b>${vnd(x.v)}</b></div><p class="bar"><i class="o" style="width:${x.v/tm*100}%"></i></p></div>`).join('')}</div>`:'<p class="mute" style="margin-top:8px">Tháng này chưa có khoản chi. Chạm vào tháng khác trên biểu đồ để xem.</p>'}</section>
 <section class="panel full"><h2>Số dư theo thời gian</h2><p class="mute" id="lineT"></p><svg id="line" role="img" aria-label="Đường số dư 6 tháng, hiện tại ${vnd(bal)}"></svg></section></div>`;
}
/* đường số dư cuối ngày, dạng bậc thang vì số dư chỉ đổi khi có giao dịch */
let pts=[];
function drawLine(){
 const el=$('line');if(!el||!el.clientWidth)return;
 const w=el.clientWidth,h=190,now=today(),end=book.at(-1).date>now?book.at(-1).date:now,start=addMonth(end.slice(0,7),-5)+'-01';
 let b=db.opening;const m=new Map();for(const x of book){if(x.date<start)b=x.after;else m.set(x.date,x.after)}
 pts=[[start,b],...m];if(m.has(start))pts.shift();if(pts.at(-1)[0]<end)pts.push([end,bal]);
 const T=d=>Date.parse(d+'T00:00Z'),t0=T(start),t1=Math.max(T(end),t0+1),v=pts.map(p=>p[1]),hi=Math.max(0,...v),lo=Math.min(0,...v),R=hi-lo||1;
 const X=d=>4+(T(d)-t0)/(t1-t0)*(w-12),Y=n=>22+(hi-n)/R*(h-52);
 let d=`M${X(pts[0][0])} ${Y(pts[0][1])}`;for(const p of pts.slice(1))d+=`H${X(p[0])}V${Y(p[1])}`;
 const e=pts.at(-1),ticks=Array.from({length:6},(_,i)=>addMonth(start.slice(0,7),i));
 el.setAttribute('viewBox',`0 0 ${w} ${h}`);
 el.innerHTML=`<path d="${d}V${Y(0)}H${X(pts[0][0])}Z" fill="var(--cin)" opacity=".12"/><path d="M0 ${Y(0)}H${w}" stroke="var(--line)"/>${hi>0?`<text x="4" y="14">${short(hi)}</text>`:''}${lo<0?`<text x="4" y="${Y(lo)-6}">${short(lo)}</text>`:''}<path d="${d}" fill="none" stroke="var(--cin)" stroke-width="2" stroke-linejoin="round"/>${ticks.map(m=>`<text x="${X(m+'-01')}" y="${h-4}">T${+m.slice(5)}</text>`).join('')}<path id="lx" stroke="var(--mute)" stroke-dasharray="3 3"/><circle id="ld" r="5" fill="var(--cin)" stroke="var(--card)" stroke-width="2"/>`;
 const at=p=>{$('lineT').textContent=`${dmy(p[0])}: ${vnd(p[1])}`;$('ld').setAttribute('cx',X(p[0]));$('ld').setAttribute('cy',Y(p[1]))};
 at(e);
 el.onpointermove=el.onpointerdown=ev=>{const x=ev.clientX-el.getBoundingClientRect().left,p=pts.reduce((a,c)=>X(c[0])<=x+4?c:a,pts[0]);at(p);$('lx').setAttribute('d',`M${X(p[0])} 20V${h-24}`)};
 el.onpointerleave=()=>{at(e);$('lx').removeAttribute('d')};
}
const settings=()=>{const last=get(BK),t=get(THEME)||'';return`<div class="view wide"><div class="head full"><h1>Cài đặt</h1></div>
 <section class="panel set"><h2>Số dư đầu kỳ</h2><p class="mute">Số tiền có trong quỹ trước giao dịch đầu tiên.</p><form id="fOpen"><label class="field" for="opening">Số tiền (₫)<input id="opening" inputmode="numeric" autocomplete="off" placeholder="0" value="${db.opening?num(db.opening):''}"></label><button class="btn main">Lưu</button></form></section>
 <section class="panel set"><h2>Sao lưu</h2><p class="mute">Sổ chỉ nằm trên máy này. Hãy sao lưu thường xuyên và cất file ở nơi khác. ${last?`Lần gần nhất: ${dmy(last)}.`:'Bạn chưa sao lưu lần nào.'}</p><div class="duo"><button class="btn main" data-do="backup">Sao lưu</button><button class="btn" data-do="restore">Khôi phục</button></div></section>
 <section class="panel set"><h2>Giao diện</h2><div class="seg" role="group" aria-label="Giao diện">${[['','Theo máy'],['light','Sáng'],['dark','Tối']].map(([v,n])=>`<button data-theme-set="${v}" aria-pressed="${t===v}">${n}</button>`).join('')}</div></section>
 <section class="panel set"><h2>Xuất toàn bộ sổ</h2><p class="mute">Muốn xuất theo tháng hoặc theo người, hãy lọc trong Lịch sử rồi xuất ở đó.</p><div class="duo"><button class="btn" data-do="xlsxAll">Excel</button><button class="btn" data-do="csvAll">CSV</button></div></section></div>`};
const DRAW={'tong-quan':home,'lich-su':history,'bao-cao':report,'cai-dat':settings};
function draw(anim){
 const y=scrollY;$('app').innerHTML=DRAW[view]();if(!anim){$('app').firstElementChild.style.animation='none';scrollTo(0,y)}
 if(view==='bao-cao'&&book.length)drawLine();
}
function route(){
 const h=location.hash.slice(1);view=DRAW[h]?h:'tong-quan';
 for(const a of $('nav').querySelectorAll('a'))a.hash.slice(1)===view?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');
 document.title=view==='tong-quan'?'Sổ quỹ':VIEWS[view][0]+' · Sổ quỹ';draw(true);scrollTo(0,0);
}

/* ---------- Thao tác ---------- */
const save=(ext,all)=>{
 const a=all?book:filtered(),on=!all&&isFiltered(),s=sums(a);if(!a.length)return toast('Sổ chưa có giao dịch để xuất.');
 const t={head:['Ngày','Loại','Số tiền (VNĐ)','Của ai / Mục đích','Số dư sau giao dịch (VNĐ)'],
  rows:[...(on?[]:[['','Số dư đầu kỳ','','',db.opening]]),...a.map(x=>[{d:x.date},x.type==='thu'?'Thu':'Chi',x.amount,x.who,x.after])],
  foot:[['','Tổng thu',s.thu,'',''],['','Tổng chi',s.chi,'',''],on?['','Chênh lệch',s.thu-s.chi,'','']:['','Số dư hiện tại','','',bal]]};
 saveFile(ext==='csv'?new Blob([toCsv(t)],{type:'text/csv;charset=utf-8'}):toXlsx(t),`so-quy-${(!all&&f.month)||today()}.${ext}`);
};
const DO={add:()=>openSheet(),hide:()=>{hide=!hide;put(HIDE,hide?'1':null);draw()},
 clear:()=>{Object.assign(f,{type:'',month:'',q:'',n:60});draw()},more:()=>{f.n+=60;$('res').innerHTML=results()},
 xlsx:()=>save('xlsx'),csv:()=>save('csv'),xlsxAll:()=>save('xlsx',1),csvAll:()=>save('csv',1),
 backup:async()=>{if(await saveFile(new Blob([JSON.stringify({app:'so-quy',v:1,...db})],{type:'application/json'}),`sao-luu-so-quy-${today()}.json`)){put(BK,today());draw();toast('Đã tạo file sao lưu.')}},
 restore:()=>$('file').click()};
$('app').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.do)DO[d.do]();
 else if(d.edit)openSheet(book.find(x=>x.id===d.edit));
 else if(d.del){const x=book.find(x=>x.id===d.del);ask('Xóa giao dịch này?',`${x.type==='thu'?'Thu':'Chi'} ${vnd(x.amount)}, ngày ${dmy(x.date)}, ${x.who}. Số dư các dòng sau sẽ được tính lại.`,'Xóa',1,()=>{if(setTx(x.id,null))toast('Đã xóa.','Hoàn tác',()=>setTx(x.id,strip(x)))})}
 else if('type'in d&&view==='lich-su'){f.type=d.type;f.n=60;for(const c of b.parentNode.children)c.setAttribute('aria-pressed',c===b);$('q').placeholder=ph();$('res').innerHTML=results()}
 else if(d.m){pick=d.m;draw()}
 else if('themeSet'in d){put(THEME,d.themeSet||null);d.themeSet?document.documentElement.dataset.theme=d.themeSet:delete document.documentElement.dataset.theme;draw()}
});
$('app').addEventListener('input',e=>{
 if(e.target.id==='q'){f.q=e.target.value;f.n=60;$('res').innerHTML=results()}
 else if(e.target.id==='month'){f.month=e.target.value;f.n=60;$('res').innerHTML=results()}
 else if(e.target.id==='opening')money(e.target,true);
});
$('app').addEventListener('submit',e=>{e.preventDefault();const v=parse($('opening').value)||0;if(commit({...db,opening:v}))toast('Đã lưu số dư đầu kỳ '+vnd(v)+'.')});
$('file').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;
 try{
  const j=JSON.parse(await file.text()),es=Object.entries(j.tx);if(j.app!=='so-quy'||!Number.isSafeInteger(j.opening)||!es.every(([,x])=>valid(x)))throw 0;
  const next={opening:j.opening,tx:Object.fromEntries(es.map(([id,x])=>[id,{...strip(x),who:String(x.who??'')}]))},old=db;
  ask('Thay sổ đang có bằng bản sao lưu?',`File có ${num(es.length)} giao dịch, số dư đầu kỳ ${vnd(j.opening)}. Sổ đang có ${num(book.length)} giao dịch sẽ bị thay thế.`,'Khôi phục',0,()=>{if(commit(next))toast('Đã khôi phục sổ.','Hoàn tác',()=>commit(old))});
 }catch{toast('File này không phải bản sao lưu của sổ quỹ, hoặc đã bị hỏng.')}
 finally{e.target.value=''}
};

/* ---------- Bảng nhập ---------- */
function money(el,neg){
 const right=el.value.slice(el.selectionStart).replace(/\D/g,'').length,minus=neg&&/^\s*[-−]/.test(el.value)?'−':'',n=parse(el.value);
 el.value=n===null?minus:minus+num(Math.abs(n));
 let p=el.value.length,c=0;while(p>0&&c<right)if(/\d/.test(el.value[--p]))c++;
 if(document.activeElement===el)el.setSelectionRange(p,p);
}
let kind='thu',cur=null;
$('keys').innerHTML=['1','2','3','4','5','6','7','8','9','000','0','del'].map(k=>`<button type="button" class="key" data-k="${k}"${k==='del'?' aria-label="Xóa số"':''}>${k==='del'?ic('del'):k}</button>`).join('');
$('sheet').querySelector('[data-close]').innerHTML=ic('x');
function sheetState(){
 for(const b of $('sheet').querySelectorAll('[data-kind]'))b.setAttribute('aria-pressed',b.dataset.kind===kind);
 $('whoL').textContent=kind==='thu'?'Của ai':'Mục đích chi';$('who').placeholder=kind==='thu'?'Tên người nộp':'Chi cho việc gì';
 // khi sửa: bỏ tác động cũ rồi cộng tác động mới
 const base=bal-(cur?S[cur.type]*cur.amount:0),a=parse($('amt').value)||0,after=base+S[kind]*a,over=kind==='chi'&&a>0&&after<0;
 $('after').innerHTML=`<span>Số dư hiện tại<b class="${bal<0?'neg':''}">${vnd(bal)}</b></span><span>${over?'Chi vượt quá số dư':'Sau khi lưu'}<b class="${after<0?'neg':''}">${vnd(after)}</b></span>`;
 $('after').classList.toggle('warn',over);
}
function chips(){
 const q=fold($('who').value),c=new Map();
 for(const x of book)if(x.type===kind){const k=fold(x.who);c.set(k,{name:x.who,n:(c.get(k)?.n||0)+1})}
 const o=[...c].filter(([k])=>k.includes(q)&&k!==q).sort((a,b)=>b[0].startsWith(q)-a[0].startsWith(q)||b[1].n-a[1].n).slice(0,10);
 $('chips').innerHTML=o.map(([,x])=>`<button type="button">${esc(x.name)}</button>`).join('');$('chips').hidden=!o.length;$('chips').scrollLeft=0;
}
function openSheet(x){
 cur=x||null;kind=x?.type||'chi';$('shT').textContent=x?'Sửa giao dịch':'Ghi giao dịch';$('again').hidden=!!x;$('save').style.gridColumn=x?'1/-1':'';$('save').textContent=x?'Lưu thay đổi':'Lưu';
 $('amt').value=x?num(x.amount):'';$('who').value=x?x.who:'';$('day').value=x?x.date:today();
 $('fTx').classList.remove('typing');sheetState();chips();$('sheet').showModal();$('amt').focus();
}
$('sheet').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.kind){kind=b.dataset.kind;sheetState();chips()}
 else if(b.dataset.k){
  const a=$('amt'),k=b.dataset.k,d=a.value.replace(/\D/g,''),n=k==='del'?d.slice(0,-1):d+k;
  if(n.length>13)return;a.value=n?num(Number(n)):'';sheetState();
 }else if(b.closest('#chips')){$('who').value=b.textContent;chips()}
 else if(b.id==='again')submit(true);
});
$('keys').addEventListener('mousedown',e=>e.preventDefault());
$('amt').addEventListener('input',e=>{money(e.target);sheetState()});
$('amt').addEventListener('focus',()=>$('fTx').classList.remove('typing'));
$('who').addEventListener('focus',()=>{if(matchMedia('(pointer:coarse)').matches)$('fTx').classList.add('typing')}); // nhường chỗ cho bàn phím chữ
$('who').addEventListener('input',chips);
function submit(again){
 const amount=parse($('amt').value),who=$('who').value.trim(),date=$('day').value;
 const need=(id,m)=>{toast(m);$(id).focus()};
 if(!amount)return need('amt','Nhập số tiền lớn hơn 0.');
 if(!who)return need('who',kind==='thu'?'Nhập tên người nộp.':'Nhập mục đích chi.');
 if(!date)return need('day','Chọn ngày giao dịch.');
 const x={type:kind,date,amount,who,at:cur?cur.at||0:Date.now()},old=cur,id=cur?.id||Date.now().toString(36)+Math.random().toString(36).slice(2,8);
 if(!setTx(id,x))return;
 if(again){$('amt').value='';$('who').value='';sheetState();chips();$('amt').focus()}else $('sheet').close();
 toast(old?'Đã sửa.':`Đã ghi ${kind} ${vnd(amount)}.`,'Hoàn tác',()=>{setTx(id,old?strip(old):null);if($('sheet').open)sheetState()});
}
$('fTx').onsubmit=e=>{e.preventDefault();submit()};
for(const d of document.querySelectorAll('dialog')){d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientY<r.top||e.clientX<r.left||e.clientX>r.right||e.clientY>r.bottom)d.close()}});for(const b of d.querySelectorAll('[data-close]'))b.onclick=()=>d.close()}
const vv=window.visualViewport;
if(vv){const k=()=>document.documentElement.style.setProperty('--kb',Math.max(0,innerHeight-vv.height-vv.offsetTop)+'px');vv.addEventListener('resize',k);vv.addEventListener('scroll',k)}

/* ---------- Khởi động ---------- */
load();route();
addEventListener('hashchange',route);
addEventListener('storage',e=>{if(e.key===KEY||e.key===null){load();draw()}});
let seen=today();addEventListener('visibilitychange',()=>{if(!document.hidden&&seen!==today()){seen=today();draw()}});
let rw=innerWidth;addEventListener('resize',()=>{if(rw!==innerWidth){rw=innerWidth;drawLine()}});
navigator.storage?.persist?.().catch(()=>{});
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
}
