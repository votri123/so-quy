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

/* ---------- Tài khoản, sổ, hũ ---------- */
const ACC={fun:{name:'FUNNIE DO',books:['fun'],icon:'jar'},duo:{name:'FUNNIE DO & VINCENT VO',books:['mani','trip','kid'],icon:'heart'},vcb:{name:'VCB – A MẬP',books:['vcb'],icon:'wallet'}};
const BOOK={fun:{acc:'fun',name:'FUNNIE DO'},save:{acc:'fun',em:'🏦',name:'QUỸ TIẾT KIỆM RIÊNG',short:'Tiết kiệm riêng'},mani:{acc:'duo',em:'✨',name:'MOMO: QUỸ MANIFEST',short:'Manifest'},trip:{acc:'duo',em:'✈️',name:'MOMO: QUỸ DU LỊCH',short:'Du lịch'},kid:{acc:'duo',em:'👶',name:'TP BANK: TIỀN NUÔI CON',short:'Nuôi con'},vcb:{acc:'vcb',name:'VCB – A MẬP'}};
const IDS=Object.keys(BOOK),FUNDS=ACC.duo.books,isFund=b=>BOOK[b].acc==='duo',isPot=b=>isFund(b)||b==='save',bName=b=>b==='save'?'Quỹ tiết kiệm riêng':(BOOK[b].em?BOOK[b].em+' ':'')+BOOK[b].name;
const SAVE={thu:'Nạp tiết kiệm',chi:'Rút tiết kiệm'};
const JARS=[['Nhu cầu thiết yếu',55],['Đầu tư sinh lợi',10],['Tiết kiệm',10],['Phát triển bản thân',10],['Hưởng thụ cuộc sống',10],['Từ thiện',5]];
// mỗi hũ một màu riêng (nhóm Hỏa và Thổ) và một nhãn: [đậm, nhạt, biểu tượng]
const JLOOK=[['#e5691f','#ffb27a','🏠'],['#d99a06','#ffdf7e','📈'],['#a8622a','#e0a972','🐷'],['#8a4fc4','#cfa6f5','📚'],['#dd3f80','#ff9fc4','🎉'],['#cf3030','#ff9488','❤️']];

/* ---------- Biểu tượng ---------- */
const P={wallet:'M4 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1zM4 7l11-3v3M20 12h-4a2 2 0 0 0 0 4h4',jar:'M8 3h8v3H8zM8 6c-3 2-3 3-3 5v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8c0-2 0-3-3-5M5 13h14',heart:'M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z',pen:'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3',swap:'M4 8h15l-4-4M20 16H5l4 4',home:'M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z',list:'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',chart:'M5 20v-8M12 20V4M19 20v-5',gear:'M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4',plus:'M12 5v14M5 12h14',x:'M6 6l12 12M18 6 6 18',find:'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l4 4',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',eyeoff:'M4 4l16 16M9.5 5.4A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3 3.6M6 7.5A17 17 0 0 0 2 12s4 7 10 7c1.700 0 3.200-.5 4.500-1.200',del:'M9 6h11v12H9l-6-6zM12 10l4 4M16 10l-4 4',
bolt:'M13 3 5 14h6l-1 7 8-11h-6z',drop:'M12 3s7 7 7 11a7 7 0 0 1-14 0c0-4 7-11 7-11z',food:'M7 3v7M4 3v4a3 3 0 0 0 6 0V3M7 10v11M17 21v-7M17 14c-2 0-3-3-3-6s1-5 3-5z',fuel:'M5 21V5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v16M3 21h13M5 11h9M14 13h2a1 1 0 0 1 1 1v3a2 2 0 0 0 4 0V9l-3-3',house:'M4 11 12 4l8 7v9H4zM10 20v-6h4v6',user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',bag:'M5 8h14l1 13H4zM9 8V7a3 3 0 0 1 6 0v1',health:'M9 4h6v5h5v6h-5v5H9v-5H4V9h5z',book:'M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z',phone:'M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2',truck:'M3 6h11v10H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',gift:'M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7S7 7 7 4.500 11 3 12 7c1-4 5-5 5-2.500S12 7 12 7z',out:'M7 17 17 7M9 7h8v8'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
// đoán biểu tượng từ mục đích chi (so theo từ, không dấu)
const GUESS=[['phone','dien thoai|internet|wifi|mang|4g'],['bolt','dien'],['drop','nuoc'],['fuel','xang|dau|do xe|gui xe'],['food','an|com|ca phe|cafe|cho|thuc pham|nhau|lien hoan|uong'],['house','nha|thue|mat bang|phong'],['user','luong|nhan cong|tho|nhan vien|thuong'],['health','thuoc|kham|benh vien|bao hiem|y te'],['book','hoc|sach|hoc phi|truong'],['gift','qua|cuoi|sinh nhat|hieu|hy|tang|ung ho'],['truck','ship|van chuyen|cuoc|giao hang|xe|taxi|grab'],['bag','mua|hang|vat tu|sam|van phong pham']].map(([i,w])=>[i,new RegExp('(^|[^a-z0-9])('+w+')([^a-z0-9]|$)')]);
const ava=x=>x.b==='save'&&!x.peer?`<span class="ava${x.type==='chi'?' o':''}">${ic(x.type==='thu'?'plus':'out')}</span>`:x.peer?`<span class="ava">${ic('swap')}</span>`:x.type==='thu'?`<span class="ava">${esc((x.who.trim().split(/\s+/).pop()||'?').charAt(0).toUpperCase())}</span>`:`<span class="ava o">${ic((GUESS.find(([,r])=>r.test(fold(x.who)))||['out'])[0])}</span>`;

/* ---------- Dữ liệu ----------
 v2: {v:2,name,books:{<sổ>:{opening,tx:{<id>:{type,date,amount,who,at,jar?,peer?}},goal?:{amount,date}}}}
 loans:{<id>:{who,date,due,amount,note,src,at}}   src 'quy': trích từ quỹ tiết kiệm riêng, 'ngoai': nguồn ngoài
 pays:{<id>:{loan,date,goc,lai,note,to,at}}       to 'quy': cộng vào quỹ tiết kiệm riêng, 'ngoai': chỉ ghi nhận
 debts, repays: khoản ĐI VAY và các lần trả, cùng cấu trúc với loans, pays (src 'quy': tiền vay cộng vào quỹ, to 'quy': trả bằng tiền quỹ)
 Dòng vay và trả trong sổ tiết kiệm được SUY RA từ bốn phần trên khi tính, không lưu thành giao dịch riêng.
 Chuyển nội bộ: hai dòng CÙNG id ở hai sổ, mỗi dòng ghi peer là sổ bên kia.
 Bản 1 (khóa so-quy-v1) được chép vào sổ VCB và giữ nguyên làm bản dự phòng. */
const KEY='so-quy-v2',KEY1='so-quy-v1',BK='so-quy-saoluu',HIDE='so-quy-an',THEME='so-quy-giaodien',TK='so-quy-tk',RECAP='so-quy-recap',NAME='Sổ Quỹ Nhà Funnie';
const get=k=>{try{return localStorage.getItem(k)}catch{return null}};
const put=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v);return true}catch{return false}};
const isDay=d=>/^\d{4}-\d\d-\d\d$/.test(d);
const valid=x=>x&&(x.type==='thu'||x.type==='chi')&&isDay(x.date)&&Number.isSafeInteger(x.amount)&&x.amount>0;
const strip=x=>({type:x.type,date:x.date,amount:x.amount,who:String(x.who??''),at:x.at||0,...(JARS[x.jar]?{jar:x.jar}:{}),...(BOOK[x.peer]?{peer:x.peer}:{})});
const clean=b=>({opening:Number.isSafeInteger(b?.opening)?b.opening:0,tx:Object.fromEntries(Object.entries(b?.tx||{}).filter(([,x])=>valid(x)).map(([i,x])=>[i,strip(x)])),...(b?.goal?.amount>0&&Number.isSafeInteger(b.goal.amount)?{goal:{amount:b.goal.amount,date:isDay(b.goal.date)?b.goal.date:''}}:{})});
const nat=n=>Number.isSafeInteger(n)&&n>=0,txt=s=>String(s??'').slice(0,200);
const okLoan=l=>!!l&&!!txt(l.who).trim()&&isDay(l.date)&&nat(l.amount)&&l.amount>0;
const okPay=p=>!!p&&typeof p.loan==='string'&&isDay(p.date)&&nat(p.goc)&&nat(p.lai)&&p.goc+p.lai>0;
const loanOf=l=>({who:txt(l.who).trim(),date:l.date,due:isDay(l.due)?l.due:'',amount:l.amount,note:txt(l.note),src:l.src==='quy'?'quy':'ngoai',at:l.at||0});
const payOf=p=>({loan:p.loan,date:p.date,goc:p.goc,lai:p.lai,note:txt(p.note),to:p.to==='quy'?'quy':'ngoai',at:p.at||0});
const pickOk=(o,ok,f)=>Object.fromEntries(Object.entries(o||{}).filter(([,x])=>ok(x)).map(([i,x])=>[i,f(x)]));
const normal=j=>{const loans=pickOk(j?.loans,okLoan,loanOf),debts=pickOk(j?.debts,okLoan,loanOf);return{v:2,name:String(j?.name||NAME).slice(0,40),books:Object.fromEntries(IDS.map(b=>[b,clean(j?.books?.[b])])),loans,pays:pickOk(j?.pays,p=>okPay(p)&&Object.hasOwn(loans,p.loan),payOf),debts,repays:pickOk(j?.repays,p=>okPay(p)&&Object.hasOwn(debts,p.loan),payOf)}};
let db,C={};
function load(){
 const raw=get(KEY);let j=null;
 if(raw){try{j=JSON.parse(raw)}catch{put(KEY+'-loi',raw)}}
 if(!j){let old=null;try{old=JSON.parse(get(KEY1))}catch{}j={books:{vcb:old||{}}}}
 db=normal(j);compute();
}
function commit(next){
 if(!put(KEY,JSON.stringify(next))){toast('Chưa lưu được: trình duyệt đang chặn hoặc đã hết chỗ lưu.');return false}
 const o=Sync.changes(db,next);db=next;Sync.push(o);compute();draw();return true;
}
// sửa trên một bản sao rồi mới lưu, nên hai dòng chuyển tiền luôn được lưu cùng lúc
const edit=fn=>{const n=structuredClone(db);fn(n.books,n);return commit(n)};
// hoàn tác chỉ đảo đúng phần vừa đổi, không đụng tới thay đổi mới về từ máy khác
const undo=msg=>{const old=db;return()=>{const back=Sync.changes(db,old);toast(msg,'Hoàn tác',()=>{commit(Sync.applyTo(db,back));if($('sheet').open)sheetState()})}};
const byTime=(x,y)=>x.date<y.date?-1:x.date>y.date?1:(x.at||0)-(y.at||0)||(x.id<y.id?-1:x.id>y.id?1:0);
// luôn tính lại toàn bộ: theo ngày, rồi theo thứ tự nhập
function compute(){
 loanCompute();
 for(const b of IDS){
  let n=db.books[b].opening;
  const list=Object.entries(db.books[b].tx).map(([id,x])=>({...x,id,b,label:x.peer?(x.type==='chi'?'Chuyển sang ':'Nhận từ ')+bName(x.peer)+(x.who?' · '+x.who:''):x.who||(b==='save'?SAVE[x.type]:'')})).concat(b==='save'?loanRows():[]).sort(byTime);
  for(const x of list)x.run=x.after=n+=S[x.type]*x.amount;
  C[b]={list,bal:n,opening:db.books[b].opening};
 }
}
/* L: các khoản cho vay, O: các khoản đi vay. Mỗi bên đã tính: list, left (gốc còn lại), back (gốc đã trả), lai, ppl (số người) */
let L={},O={};
function loanCompute(){L=loanSide(db.loans,db.pays);O=loanSide(db.debts,db.repays)}
function loanSide(loans,payments){
 const by={};for(const[id,p]of Object.entries(payments))(by[p.loan]??=[]).push({...p,id});
 const list=Object.entries(loans).map(([id,l])=>{
  const pays=(by[id]||[]).sort(byTime),goc=pays.reduce((t,p)=>t+p.goc,0),lai=pays.reduce((t,p)=>t+p.lai,0),left=Math.max(0,l.amount-goc);
  return{...l,id,pays,goc,lai,left,st:!left?'done':goc?'part':'open'};
 }).sort((a,b)=>(a.left?0:1)-(b.left?0:1)||byTime(b,a));
 const t=k=>list.reduce((s,l)=>s+l[k],0);
 return{list,left:t('left'),back:t('goc'),lai:t('lai'),ppl:new Set(list.filter(l=>l.left).map(l=>fold(l.who))).size};
}
// các dòng ra vào quỹ tiết kiệm riêng do cho vay, đi vay; gain là phần lãi, tức phần thật sự làm tổng quỹ tăng hay giảm
const sideRows=(side,k,out,back,t1,t2)=>side.list.flatMap(l=>[...(l.src==='quy'?[{type:out,date:l.date,amount:l.amount,who:'',at:l.at,id:l.id,b:'save',k,loan:'loan',gain:0,label:t1(l.who)+(l.note?' · '+l.note:'')}]:[]),
 ...l.pays.filter(p=>p.to==='quy').map(p=>({type:back,date:p.date,amount:p.goc+p.lai,who:'',at:p.at,id:p.id,b:'save',k,loan:'pay',gain:S[back]*p.lai,label:t2(l.who)+(p.note?' · '+p.note:'')}))]);
const loanRows=()=>[...sideRows(L,'cho','chi','thu',w=>'Cho '+w+' vay',w=>'Thu hồi từ '+w),...sideRows(O,'no','thu','chi',w=>'Vay của '+w,w=>'Trả nợ '+w)];
const actual=()=>C.save.bal+L.left-O.left;      // tổng quỹ thực tế = đang giữ + cho vay − đang nợ
// gộp nhiều sổ: after là số dư của riêng sổ đó, run là tổng của các sổ
function scope(ids){
 if(ids.length===1)return{ids,...C[ids[0]]};
 const opening=ids.reduce((t,b)=>t+C[b].opening,0);let n=opening;
 const list=ids.flatMap(b=>C[b].list).sort(byTime).map(x=>({...x,run:n+=S[x.type]*x.amount}));
 return{ids,list,bal:n,opening};
}
const sums=a=>a.reduce((s,x)=>(s[x.type]+=x.amount,s),{thu:0,chi:0});
// thu chi thật: chuyển nội bộ không phải thu nhập hay chi tiêu cá nhân; với quỹ thì tiền góp vào vẫn là thu của quỹ
// gốc cho vay và gốc thu hồi cũng không phải thu chi
const real=sc=>sc.list.filter(x=>!x.loan&&(!x.peer||(isPot(x.b)&&!sc.ids.includes(x.peer))));
const saveSums=a=>{const s=sums(a.filter(x=>!x.loan));s.lai=a.reduce((t,x)=>t+Math.max(0,x.gain||0),0);s.tra=a.reduce((t,x)=>t+Math.max(0,-(x.gain||0)),0);s.net=s.thu-s.chi+s.lai-s.tra;return s};
const inMonth=(a,m)=>a.filter(x=>x.date.startsWith(m));

/* ---------- Con giáp và màu của năm ----------
 Tự đổi theo năm dương lịch. Chủ sổ mệnh Thổ, nên mọi bảng màu chỉ dùng nhóm Hỏa (đỏ, cam, hồng, tím) và Thổ (vàng, nâu đất). */
const FX='so-quy-hieuung',CAN=['Giáp','Ất','Bính','Đinh','Mậu','Kỷ','Canh','Tân','Nhâm','Quý'];
const CHI=[['Tý','Chuột','🐀'],['Sửu','Trâu','🐃'],['Dần','Hổ','🐅'],['Mão','Mèo','🐈'],['Thìn','Rồng','🐉'],['Tỵ','Rắn','🐍'],['Ngọ','Ngựa','🐎'],['Mùi','Dê','🐐'],['Thân','Khỉ','🐒'],['Dậu','Gà','🐓'],['Tuất','Chó','🐕'],['Hợi','Heo','🐖']];
// hai năm liền nhau cùng hàng can một màu: Giáp Ất hồng, Bính Đinh đỏ cam, Mậu Kỷ vàng đất, Canh Tân tím, Nhâm Quý san hô
const HUE=[['#7a1746','#b82a63','#ff8fb8'],['#7d1626','#b8321f','#ff8a4c'],['#5f3410','#8f550f','#f2b134'],['#4b1d66','#7d3a96','#d79bf0'],['#6e2a1c','#a8452b','#ff9f7a']];
const zodiac=y=>{const c=((y-4)%10+10)%10,[chi,name,em]=CHI[((y-4)%12+12)%12];return{y,ten:CAN[c]+' '+chi,name,em,hue:HUE[c>>1]}};
const year=()=>+today().slice(0,4),fxOn=()=>get(FX)!=='0';
function paintYear(){const s=document.documentElement,h=zodiac(year()).hue;h.forEach((c,i)=>s.style.setProperty('--y'+(i+1),c));s.dataset.fx=fxOn()?'on':'off'}
// pháo giấy và đồng vàng khi có tiền vào
function party(big){
 if(!fxOn()||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const z=zodiac(year()),box=document.createElement('div'),W=innerWidth,H=innerHeight,cols=['#ffd27a','#f2b134',...z.hue.slice(1),'#ffe9c2'],R=(a,b)=>a+Math.random()*(b-a);
 box.className='party';box.setAttribute('aria-hidden','true');document.body.append(box);
 const fly=(el,x,y,t,o)=>{box.append(el);return el.animate([{transform:`translate(${W/2}px,${H*.62}px) scale(.3)`,opacity:1},{transform:`translate(${W/2+x}px,${H*.62-y}px) rotate(${o}deg) scale(1)`,opacity:1,offset:.35,easing:'cubic-bezier(.4,0,.9,.6)'},{transform:`translate(${W/2+x*1.35}px,${H+60}px) rotate(${o*3}deg) scale(1)`,opacity:.9}],{duration:t,easing:'cubic-bezier(.1,.8,.3,1)',fill:'forwards'})};
 for(let i=0;i<(big?70:34);i++){const e=document.createElement('i');e.className=i%3?'bit':'coin';e.style.background=i%3?cols[i%cols.length]:'';fly(e,R(-.5,.5)*Math.min(W,760),R(H*.12,H*.56),R(1300,2100),R(-260,260))}
 const pet=document.createElement('b');pet.textContent=z.em;box.append(pet);
 pet.animate([{transform:`translate(${W/2-36}px,${H*.66}px) scaleX(-1) scale(.4)`,opacity:0},{transform:`translate(${W/2-36}px,${H*.3}px) scaleX(-1) scale(1.15)`,opacity:1,offset:.35},{transform:`translate(${W/2-36}px,${H*.36}px) scaleX(-1) scale(1)`,opacity:1,offset:.7},{transform:`translate(${W/2+40}px,${H*.26}px) scaleX(-1) scale(.9)`,opacity:0}],{duration:1700,easing:'ease-out',fill:'forwards'});
 setTimeout(()=>box.remove(),2200);
}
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
const f={type:'',month:'',q:'',jar:'',n:60};      // bộ lọc lịch sử
let view='',pick=null,hide=get(HIDE)==='1',acc=ACC[get(TK)]?get(TK):'fun',only='';   // only: quỹ đang chọn, rỗng là cả 3 quỹ
const books=()=>only&&BOOK[only].acc===acc?[only]:ACC[acc].books;
const M=n=>hide?'••••••':vnd(n);
const navs=Object.entries(VIEWS).map(([k,[t,i]])=>`<a href="#${k}">${ic(i)}<span>${t}</span></a>`);
$('nav').innerHTML='<h1 id="navName"></h1>'+navs.slice(0,2).join('')+`<button id="plus" aria-label="Ghi giao dịch">${ic('plus')}<span>Ghi giao dịch</span></button>`+`<a href="#tiet-kiem" id="navSave">${ic('jar')}<span>Tiết kiệm riêng</span></a>`+navs.slice(2).join('')+`<button class="btn" id="navMove">${ic('swap')}Chuyển nội bộ</button>`;
$('plus').onclick=()=>openSheet();$('navMove').onclick=()=>openSheet(null,'chuyen');
$('acc').innerHTML=Object.entries(ACC).map(([k,a])=>`<button data-acc="${k}">${ic(a.icon)}<span>${esc(a.name.replace('A MẬP','A\u00a0MẬP'))}</span></button>`).join('');
function setAcc(k){acc=k;only='';pick=null;Object.assign(f,{type:'',month:'',q:'',jar:'',n:60});put(TK,k);frame();if(inSavings()){location.hash='tong-quan';return}draw(true);scrollTo(0,0)}
$('acc').onclick=e=>{const b=e.target.closest('button');if(b&&b.dataset.acc!==acc)setAcc(b.dataset.acc)};
function frame(){document.documentElement.dataset.acc=acc;for(const b of $('acc').children)b.setAttribute('aria-pressed',b.dataset.acc===acc)}
const fit=(s,min)=>`style="--n:${Math.max(min,s.length*.62).toFixed(2)}"`;
const eye=()=>`<button class="ib" data-do="hide" aria-label="${hide?'Hiện':'Ẩn'} số tiền">${ic(hide?'eyeoff':'eye')}</button>`;
const head=(t,x='')=>`<div class="head full"><h1>${t}</h1><div style="display:flex;gap:8px;align-items:center">${x}${eye()}</div></div>`;
const row=(x,sub)=>`${ava(x)}<span class="n">${esc(x.label)}</span><span class="m ${x.type}">${hide?'•••':(x.type==='thu'?'+':'−')+vnd(x.amount)}</span><span class="s">${sub}</span><span class="s r${x.after<0?' neg':''}">Dư ${hide?'•••':vnd(x.after)}</span>`;
const dayName=d=>d===today()?'Hôm nay':d===shift(today(),-1)?'Hôm qua':['Chủ nhật','Thứ hai','Thứ ba','Thứ tư','Thứ năm','Thứ sáu','Thứ bảy'][new Date(d+'T12:00').getDay()]+', '+dmy(d);
const none=(t,s,b)=>`<div class="empty"><b>${t}</b>${s}${b?`<br><button class="btn main" data-do="add">${ic('plus')}Ghi giao dịch</button>`:''}</div>`;
// vân lưới kiểu tiền giấy
const wave=(()=>{let d='';for(let k=0;k<16;k++){for(let x=0;x<=400;x+=8){const y=100+Math.sin(x/62+k*.2)*(22+k*4.5)*Math.cos(x/170+k*.09);d+=(x?'L':'M')+x+' '+y.toFixed(1)}}return`<svg class="wave" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="g"><stop style="stop-color:var(--wave)" stop-opacity="0"/><stop offset="1" style="stop-color:var(--wave)"/></linearGradient></defs><path d="${d}" fill="none" stroke="url(#g)" stroke-width=".7"/></svg>`})();

const inOut=(sc,big)=>{const s=sums(sc.list),I=M(s.thu),O=M(s.chi);return`<div class="duo"><span>Tổng thu<b${big?' id="kIn"':''} ${fit(I,8)}>${I}</b></span><span>Tổng chi<b${big?' id="kOut"':''} ${fit(O,8)}>${O}</b></span></div>`};
function monthCmp(sc){
 const m=today().slice(0,7),r=real(sc),a=sums(inMonth(r,m)),b=sums(inMonth(r,addMonth(m,-1)));
 const cmp=(k,t)=>{const mx=Math.max(a[k],b[k])||1,d=a[k]-b[k],w=d>0?'Nhiều hơn':'Ít hơn';return`<div><div class="top">${t}<b>${M(a[k])}</b></div><div class="bar"><i class="${k==='chi'?'o':''}" style="width:${a[k]/mx*100}%"></i></div><p class="mute">${!b[k]?`Tháng trước chưa có khoản ${k}`:d===0?'Bằng tháng trước':w+' tháng trước'+(hide?'':' '+vnd(Math.abs(d)))}</p></div>`};
 return`<section class="panel"><h2>${mName(m)}</h2><div class="cmp">${cmp('thu','Thu')}${cmp('chi','Chi')}</div>${moved(sc,m)}</section>`;
}
function moved(sc,m){const s=sums(inMonth(sc.list,m).filter(x=>x.peer&&!isPot(x.b)));return s.thu+s.chi?`<p class="mute" style="margin-top:10px">Chuyển nội bộ, không tính vào thu chi:${s.chi?` ra ${M(s.chi)}`:''}${s.chi&&s.thu?',':''}${s.thu?` vào ${M(s.thu)}`:''}.</p>`:''}
const recent=(sc,n)=>`<section class="panel"><div class="head"><h2>Giao dịch gần đây</h2>${sc.list.length?`<a class="link" href="#lich-su"${isFund(sc.ids[0])?` data-only="${sc.ids[0]}"`:''}>${n<5?'Tất cả':'Xem tất cả'}</a>`:''}</div>
 ${sc.list.length?`<div class="list">${sc.list.slice(-n).reverse().map(x=>`<button class="row" data-edit="${esc(x.id)}" data-b="${x.b}" aria-label="Sửa ${esc(x.label)}">${row(x,dmy(x.date))}</button>`).join('')}</div>`:isFund(sc.ids[0])?'<p class="mute">Quỹ chưa có giao dịch.</p>':none('Sổ chưa có giao dịch','Nhập số dư đầu kỳ trong Cài đặt, rồi ghi khoản đầu tiên.',1)}</section>`;

/* --- 6 hũ: % = chi của hũ trong tháng / tổng thu trong tháng --- */
function jars(m){
 const l=inMonth(C.fun.list,m),thu=l.reduce((t,x)=>t+(x.type==='thu'&&!x.peer?x.amount:0),0);
 const a=JARS.map(([name,std],i)=>{const v=l.reduce((t,x)=>t+(x.type==='chi'&&x.jar===i?x.amount:0),0),p=thu?v/thu*100:null;
  const st=p===null?'none':p>std+1e-9?'over':p>=std*.9?'warn':'ok';
  const cap=Math.round(thu*std/100);return{i,name,std,v,p,st,cap,rest:thu?(v>cap?`Vượt <em>${M(v-cap)}</em>`:`Còn <em>${M(cap-v)}</em>`):'',txt:p===null?'--%':(p>0&&p<.1?'<0,1':String(Math.round(p*10)/10).replace('.',','))+'%',say:{none:'Chưa có thu, chuẩn',ok:'Dưới chuẩn',warn:'Chạm ngưỡng',over:'Vượt chuẩn'}[st]}});
 return{thu,a,loose:l.reduce((t,x)=>t+(x.type==='chi'&&!x.peer&&x.jar===undefined?x.amount:0),0)};
}
// vạch chuẩn nằm ở 75% chiều cao lọ; nước ngang vạch là vừa đúng chuẩn
// nước trong lọ là tiền đã chi; quá chuẩn thì nắp bật, nước tràn ra ngoài
function jarSvg(j){
 const H=80,top=22,y=top+H*(1-Math.min(1,(j.p||0)/j.std*.75)),sy=top+H*.25,[c,lt,em]=JLOOK[j.i],g='jg'+j.i,wv=(a,y)=>`M-48 ${y}`+`q12 ${-a} 24 0t24 0`.repeat(4)+'V112H-48z',over=j.st==='over',body='M20 20h44c10 6 13 11 13 20v50q0 12-12 12H19Q7 102 7 90V40c0-9 3-14 13-20z';
 return`<svg class="jar ${j.st}" viewBox="0 0 84 112" aria-hidden="true" style="--jc:${c}"><defs><clipPath id="jc"><path d="${body}"/></clipPath><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${lt}"/><stop offset="1" stop-color="${c}"/></linearGradient><linearGradient id="jl" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffe9ae"/><stop offset=".55" stop-color="#d9a13a"/><stop offset="1" stop-color="#a86e17"/></linearGradient></defs>
 <ellipse cx="42" cy="105" rx="33" ry="5" fill="${c}" opacity=".22"/><path class="glass" d="${body}"/><g clip-path="url(#jc)">${j.p?`<g class="wv b"><path d="${wv(5,y-2)}" fill="${lt}" opacity=".65"/></g><g class="wv"><path d="${wv(4,y)}" fill="url(#${g})"/></g>${[[24,2.2,0],[58,1.7,1.3],[44,1.4,2.3]].map(([x,r,d])=>`<circle class="bub" cx="${x}" cy="100" r="${r}" style="--up:${-(98-y)}px;animation-delay:${d}s"/>`).join('')}`:''}<path class="std" d="M7 ${sy}H77"/></g>
 <path d="M15 44v32" stroke="#fff" stroke-opacity=".75" stroke-width="4" stroke-linecap="round"/><circle cx="42" cy="72" r="15" fill="#fffaf2" stroke="${c}" stroke-width="2"/><text x="42" y="78" text-anchor="middle" font-size="16">${em}</text>
 ${over?`<path class="spill" d="M12 23q-7 8-5 20 1 6-2 11-5-2-5-9 0-16 12-22zM72 23q7 7 5 17-1 6 2 10 5-2 5-9 0-13-12-18z" fill="${c}"/>`:''}<g class="lid"><rect x="16" y="7" width="52" height="14" rx="5" fill="url(#jl)"/><path d="M18 14h48" stroke="#8a5a12" stroke-opacity=".5" stroke-width="1.5"/></g></svg>`;
}
const income=(y,upto)=>real(C.fun).length?C.fun.list.filter(x=>x.type==='thu'&&!x.peer&&x.date.slice(0,4)===y&&x.date.slice(0,7)<=upto):[];
const total=a=>a.reduce((t,x)=>t+x.amount,0);

/* --- mục tiêu của quỹ --- */
const upK=n=>Math.ceil(n/1000)*1000;
function goalOf(b){
 const g=db.books[b].goal;if(!g)return null;
 const bal=C[b].bal,left=Math.max(0,g.amount-bal),p=Math.max(0,bal/g.amount*100),m=today().slice(0,7);
 const s=sums(inMonth(C[b].list,m)),net=s.thu-s.chi,out={...g,left,p,done:left===0,late:!!g.date&&g.date<today()&&left>0,per:0,need:0};
 if(g.date&&left){ // chia đều phần còn thiếu từ đầu tháng cho số tháng còn lại
  const [y,k]=g.date.split('-').map(Number),[Y,K]=m.split('-').map(Number),n=Math.max(1,(y-Y)*12+k-K);
  out.per=upK(Math.max(0,g.amount-(bal-net))/n);out.need=Math.min(left,Math.max(0,out.per-net));
 }
 return out;
}
function goalBox(b){
 const g=goalOf(b);
 if(!g)return`<div class="goal"><button class="set1" data-goal="${b}">${ic('pen')}Đặt mục tiêu tích lũy</button></div>`;
 const pt=g.done?'100':String(Math.floor(g.p*10)/10).replace('.',',');
 return`<div class="goal${g.done?' done':''}"><div class="bar" role="progressbar" aria-label="Mục tiêu" aria-valuenow="${Math.min(100,Math.round(g.p))}" aria-valuemin="0" aria-valuemax="100"><i style="width:${Math.min(100,g.p)}%"></i></div>
 ${g.done?`<span class="badge">Đã hoàn thành 🎯</span> Mục tiêu ${M(g.amount)}`:`<b>${pt}%</b> của ${M(g.amount)}<br>Còn thiếu <b>${M(g.left)}</b>${g.date?`<br>${g.late?`Đã quá hạn ${dmy(g.date)}`:`Nên góp <b>${M(g.per)}</b>/tháng<br>Hạn ${dmy(g.date)}`}`:''}`}</div>`;
}

/* --- tổng kết cuối tháng: hiện ngày 30, 31 (hoặc ngày cuối tháng 2), và 3 ngày đầu tháng sau nếu chưa đóng --- */
// chỉ số của riêng tài khoản đang mở, không gộp tài khoản khác
const savedIn=m=>{if(acc==='fun')return saveSums(inMonth(C.save.list,m)).net;const s=sums(inMonth(real(scope(ACC[acc].books)),m));return s.thu-s.chi};
function recap(){
 const t=today(),d=+t.slice(8),last=shift(t,1).slice(0,7)!==t.slice(0,7),m=d>=30||last?t.slice(0,7):d<=3?addMonth(t.slice(0,7),-1):'';
 if(!m||get(RECAP+'-'+acc)===m)return'';
 const s=sums(inMonth(real(scope(ACC[acc].books)),m)),sv=savedIn(m);
 if(!(s.thu+s.chi)&&!sv)return'';
 const[a,b,c]=acc==='duo'?['Góp vào 3 quỹ','Rút ra','3 quỹ tăng thêm']:['Tổng thu','Tổng chi',acc==='fun'?'Tiết kiệm riêng':'Thu trừ chi'];
 return`<section class="recap full"><div class="head"><h2>Tổng kết ${mName(m).toLowerCase()}</h2><button class="ib" data-recap="${m}" aria-label="Đóng tổng kết">${ic('x')}</button></div>
 <div class="quick" style="margin-top:2px"><span>${a}<b>${M(s.thu)}</b></span><span>${b}<b>${M(s.chi)}</b>${s.thu&&acc!=='duo'?`bằng ${Math.round(s.chi/s.thu*100)}% số thu`:''}</span><span>${c}<b>${M(sv)}</b></span></div></section>`;
}
/* --- hành trình 12 tháng của năm: con giáp leo núi, tháng nào để dành được thì đèn tháng đó sáng --- */
function journey(){
 const y=year(),z=zodiac(y),now=+today().slice(5,7),a=Array.from({length:12},(_,i)=>savedIn(`${y}-${String(i+1).padStart(2,'0')}`)),sum=a.reduce((t,n)=>t+n,0),lit=a.filter(n=>n>0).length,ok=a[now-1]>0;
 const X=i=>(i+.5)/12*100,Y=i=>62-46*i/11-(i%2?5:0),pts=a.map((_,i)=>X(i)+','+Y(i)).join(' ');
 const say=ok?(lit>1?`Đã sáng ${lit} tháng. Giữ nhịp nhé!`:`Tháng ${now} đã sáng đèn. Giữ nhịp nhé!`):{fun:`Để dành một khoản trong tháng ${now} để thắp đèn.`,duo:`Góp quỹ trong tháng ${now} để thắp đèn.`,vcb:`Tháng ${now} thu nhiều hơn chi thì đèn sáng.`}[acc];
 return`<section class="year full"><div class="yh"><span class="medal" aria-hidden="true">${z.em}</span><div><h2>${z.ten} ${y}<span class="tl">, năm con ${z.name}</span></h2><p>${{fun:'Để dành trong năm',duo:'3 quỹ tăng trong năm',vcb:'Thu trừ chi trong năm'}[acc]} <b id="ySum">${signed(sum)}</b></p></div></div>
 <div class="trail" role="img" aria-label="${lit} trong 12 tháng của năm ${y} đã sáng đèn"><svg viewBox="0 0 100 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0,80 L0,${Y(0)+6} ${pts.replaceAll(' ',' L')} L100,${Y(11)} L100,80Z" fill="#ffffff14"/><polyline points="${pts}" fill="none" stroke="#ffe9c2" stroke-opacity=".5" stroke-width="2" stroke-dasharray="5 5" vector-effect="non-scaling-stroke"/></svg>
 ${a.map((n,i)=>`<i class="${n>0?'lit':''}${i+1===now?' now':''}" style="left:${X(i)}%;top:${Y(i)}px"></i><em style="left:${X(i)}%"${i+1===now?' class="now"':''}>${i+1}</em>`).join('')}<span class="pet" style="left:${X(now-1)}%;top:${Y(now-1)}px" aria-hidden="true"><b>${z.em}</b></span></div>
 <p class="ys">${say}</p></section>`;
}
const quickVcb=()=>{
 const m=today().slice(0,7),r=real(scope(['vcb'])),a=inMonth(r,m),t=sums(a).thu,p=sums(inMonth(r,addMonth(m,-1))).thu,big=a.filter(x=>x.type==='chi').reduce((o,x)=>!o||x.amount>o.amount?x:o,null),pc=p?Math.round((t-p)/p*100):0;
 return`<section class="panel full"><div class="head"><h2>Báo cáo nhanh</h2><a class="link" href="#bao-cao">Báo cáo tổng quát</a></div><div class="quick"><span>Tổng thu tháng này<b>${M(t)}</b>${p?(pc>0?'+':pc<0?'−':'')+Math.abs(pc)+'% so với tháng trước':'Tháng trước chưa có khoản thu'}</span><span>Khoản chi lớn nhất tháng<b>${big?M(big.amount):'Chưa có'}</b>${big?esc(big.label)+', '+dmy(big.date):''}</span><span>Số giao dịch trong tháng<b>${num(inMonth(C.vcb.list,m).length)}</b></span></div></section>`;
};
const quickFun=()=>{
 const t=today(),j=jars(t.slice(0,7));
 return`<section class="panel full"><div class="head"><h2>6 hũ tháng này</h2><a class="link" href="#bao-cao">Báo cáo tổng quát</a></div><p class="mute">${j.thu?`${j.a.filter(x=>x.st!=='over').length}/6 hũ đang trong chuẩn. Bấm vào hũ để xem các khoản chi.`:'Ghi khoản thu đầu tiên của tháng để chia tiền vào 6 hũ.'}</p><div class="quick six jt">${j.a.map(x=>`<button data-jar="${x.i}" data-month="${t.slice(0,7)}" style="--jc:${JLOOK[x.i][0]}">${jarSvg(x)}<span class="jn">${x.name}</span><b>${x.txt}</b><span class="js"><i class="dot st-${x.st}"></i>${x.say} ${x.std}%</span><span class="ja">${M(x.v)}${x.cap?` / ${M(x.cap)}`:''}</span>${x.rest?`<span class="jr${x.st==='over'?' neg':''}">${x.rest}</span>`:''}</button>`).join('')}</div><p class="mute" style="margin-top:12px">Thu nhập tích lũy từ đầu năm ${t.slice(0,4)}: <b style="color:var(--ink)">${M(total(income(t.slice(0,4),t.slice(0,7))))}</b></p></section>`;
};
const quickDuo=()=>{
 const m=today().slice(0,7),n=FUNDS.map(b=>{const s=sums(inMonth(C[b].list,m));return[b,s.thu-s.chi]}).sort((a,b)=>b[1]-a[1])[0],gs=FUNDS.map(goalOf),need=gs.reduce((t,g)=>t+(g?.need||0),0),has=gs.some(g=>g?.date);
 return`<section class="panel full"><div class="head"><h2>Báo cáo nhanh</h2><a class="link" href="#bao-cao">Báo cáo tổng quát</a></div><div class="quick"><span>Tổng tài sản cả 3 quỹ<b>${M(scope(FUNDS).bal)}</b></span><span>Quỹ tăng nhanh nhất tháng này<b>${n[1]>0?bName(n[0]):'Chưa có quỹ nào tăng'}</b>${n[1]>0?'+'+M(n[1]):''}</span><span>Cần góp thêm tháng này<b>${has?M(need):'Chưa đặt hạn'}</b>${has?(need?'để kịp các mục tiêu có hạn':'Đã góp đủ cho tháng này'):'Đặt ngày hoàn thành cho mục tiêu để xem'}</span></div></section>`;
};
const SAY={off:['','Chưa bật'],busy:['warn','Đang kết nối…'],live:['ok','Đã đồng bộ'],wait:['warn','Đang chờ mạng để gửi'],out:['over','Cần đăng nhập lại'],error:['over','Đang gặp lỗi']};
function syncBox(){
 const s=Sync.state,on=Sync.linked(),[c,t]=SAY[s],w=Sync.waiting;
 return`<p style="font-weight:600">${c?`<i class="dot st-${c}"></i>`:''}${t}${on&&w&&s!=='live'?` (${num(w)} thay đổi)`:''}</p>${Sync.err?`<p class="neg">${esc(Sync.err)}</p>`:''}
 <p class="mute">${on?(Sync.email?`Đăng nhập: ${esc(Sync.email)}. `:'')+'Ghi ở máy nào, các máy khác cũng tự cập nhật.':'Đăng nhập cùng sổ trên máy tính và điện thoại để hai nơi luôn giống nhau.'}</p>
 <div class="duo">${on?(s==='out'?'<button class="btn main" data-do="login">Đăng nhập lại</button>':s==='error'?'<button class="btn main" data-do="retry">Thử lại</button>':'')+'<button class="btn" data-do="logout">Tắt trên máy này</button>':s==='busy'?'':'<button class="btn main" data-do="login" style="grid-column:1/-1">Đăng nhập Google</button>'}</div>`;
}
const syncTip=()=>Sync.linked()&&/out|error/.test(Sync.state)?`<div class="tip full" id="syncTip"><span>${Sync.state==='out'?'Đồng bộ đang dừng, cần đăng nhập lại.':'Đồng bộ đang gặp lỗi. Sổ vẫn được lưu trên máy này.'}</span><button class="btn" data-do="${Sync.state==='out'?'login':'retry'}">${Sync.state==='out'?'Đăng nhập':'Thử lại'}</button></div>`:'<div id="syncTip" hidden></div>';
function home(){
 const last=get(BK),count=IDS.reduce((t,b)=>t+C[b].list.length,0),old=count>=5&&(!last||last<shift(today(),-7));
 const tip=old?`<div class="tip full"><span>${last?'Đã hơn một tuần bạn chưa sao lưu sổ.':'Bạn chưa sao lưu sổ lần nào.'}</span><button class="btn" data-do="backup">Sao lưu</button></div>`+syncTip():syncTip();
 const move=`<button class="btn full phone" data-do="move">${ic('swap')}Chuyển tiền nội bộ</button>`;
 if(acc==='duo')return`<div class="view wide">${head('Tổng quan')}${recap()}${tip}${journey()}<div class="funds full" id="funds">${FUNDS.map(b=>{const sc=scope([b]),B=M(sc.bal);return`<div class="fund"><section class="vault">${wave}<div class="head"><span>${bName(b)}</span><button data-goal="${b}" aria-label="Sửa mục tiêu ${esc(BOOK[b].name)}">${ic('pen')}</button></div><span class="lab">Số dư hiện tại</span><strong ${fit(B,8)}>${B}</strong>${goalBox(b)}${inOut(sc)}</section>${monthCmp(sc)}${recent(sc,3)}</div>`}).join('')}</div>${move}${quickDuo()}</div>`;
 const sc=scope([acc]),B=M(sc.bal);
 return`<div class="view wide">${recap()}
 <section class="vault full">${wave}<div class="head"><span>Số dư hiện tại</span>${eye()}</div><strong id="kBal" ${fit(B,8)}>${B}</strong>${inOut(sc,1)}</section>
 ${tip}${move}${journey()}${acc==='fun'?saveCard():''}${monthCmp(sc)}${recent(sc,5)}${acc==='vcb'?quickVcb():quickFun()}</div>`;
}
/* ---------- Quỹ tiết kiệm riêng: sổ 'save', tách khỏi số dư, thu chi và 6 hũ của FUNNIE DO ---------- */
let sMonth=null;
const signed=n=>hide?M(n):(n>0?'+':'')+vnd(n);
const inSavings=()=>view==='tiet-kiem'||view==='cho-vay'||view==='vay-no';
function saveCard(full){
 const sc=C.save,now=today().slice(0,7),m=sMonth||now,s=saveSums(inMonth(sc.list,m)),T=M(actual()),B=M(sc.bal),V=M(L.left),W=M(O.left),N=signed(s.net);
 const ms=[...new Set([now,m,...sc.list.map(x=>x.date.slice(0,7))])].sort().reverse();
 return`<section class="save full"><div class="head"><h2>🏦 Quỹ tiết kiệm riêng <span class="tl">(tích lũy)</span></h2>${full?'':'<a class="link" href="#tiet-kiem">Xem lịch sử</a>'}</div>
 <div class="save2"><div><p>Tổng quỹ tiết kiệm thực tế</p><strong id="sTot" ${fit(T,8)}>${T}</strong>
 <div class="parts"><div><span>Tiết kiệm riêng (đang giữ)</span><b id="sBal" ${fit(B,8)}>${B}</b></div><a href="#cho-vay"><span>Đang cho vay</span><b id="sLent" ${fit(V,8)}>${V}</b><span>${L.ppl?num(L.ppl)+' người đang vay':'Chưa có ai đang vay'}</span></a><a href="#vay-no"><span>Đang vay nợ</span><b id="sOwe" ${fit(W,8)}>${W}</b><span>${O.ppl?'Nợ '+num(O.ppl)+' người':'Không nợ ai'}</span></a></div></div>
 <div><p><label for="sMonth">Tiết kiệm trong tháng</label> <select id="sMonth">${ms.map(k=>`<option value="${k}"${k===m?' selected':''}>${k.slice(5)}/${k.slice(0,4)}</option>`).join('')}</select></p><strong id="sNet" class="sm" ${fit(N,8)}>${N}</strong><p>${s.thu||s.chi||s.lai||s.tra?`Nạp ${M(s.thu)}, rút ${M(s.chi)}${s.lai?`, lãi thu ${M(s.lai)}`:''}${s.tra?`, lãi trả ${M(s.tra)}`:''}`:'Tháng này chưa có khoản nạp hay rút'}</p><button class="prev" data-do="saveOpen">${ic('pen')}<span>Số dư tiết kiệm trước đó: <b>${M(sc.opening)}</b></span></button></div></div>
 <div class="four"><button class="btn main" data-do="saveIn">${ic('plus')}<span>Nạp<span class="tl"> tiết kiệm</span></span></button><button class="btn" data-do="saveOut">${ic('out')}<span>Rút<span class="tl"> tiết kiệm</span></span></button><button class="btn" data-do="lend">${ic('plus')}<span>Ghi cho vay</span></button><button class="btn" data-do="owe">${ic('plus')}<span>Ghi vay nợ</span></button></div></section>`;
}
const savings=()=>`<div class="view wide">${head('Tiết kiệm riêng')}${saveCard(1)}
 <div class="seg full" id="saveTabs" role="group" aria-label="Khu vực">${[['tiet-kiem','Nạp và rút'],['cho-vay','Cho vay'],['vay-no','Vay nợ']].map(([v,t])=>`<button data-tab="${v}" aria-pressed="${view===v}">${t}</button>`).join('')}</div>
 ${view==='tiet-kiem'?saveLog():loansBox(view==='vay-no'?'no':'cho')}</div>`;
function saveLog(){
 const sc=C.save,by=new Map();let first='';
 for(const x of [...sc.list].reverse()){const m=x.date.slice(0,7);by.has(m)?by.get(m).push(x):by.set(m,[x]);first=x.date}
 const kindOf=x=>x.loan?{cho:{loan:'Cho vay −',pay:'Thu hồi +'},no:{loan:'Vay +',pay:'Trả nợ −'}}[x.k][x.loan]:x.type==='thu'?'Nạp +':'Rút −';
 const btns=x=>{const i=esc(x.id),k=x.loan==='loan'?['ledit','ldel']:x.loan?['pedit','pdel']:['edit','del'];return`<button class="btn" data-${k[0]}="${i}" data-b="save">Sửa</button><button class="btn bad" data-${k[1]}="${i}" data-b="save">Xóa</button>`};
 const rows=[...by].map(([m,xs])=>`<tr class="mo"><th colspan="4" scope="rowgroup">${mName(m)}: ${signed(saveSums(xs).net)}</th><th class="r">${M(xs[0].after)}</th><th></th></tr>`+xs.map(x=>`<tr><td class="d">${dmy(x.date)}</td><td class="t">${kindOf(x)}</td><td class="r a ${x.type==='thu'?'thu':''}">${hide?'•••':(x.type==='thu'?'+':'−')+vnd(x.amount)}</td><td class="w">${esc(x.label)}${x.gain?` (lãi ${M(Math.abs(x.gain))})`:''}</td><td class="r s${x.after<0?' neg':''}">${M(x.after)}</td><td class="x">${btns(x)}</td></tr>`).join('')).join('');
 return`<section class="panel full"><div class="head"><h2>Lịch sử nạp và rút</h2></div>
 <div class="svBox"><table class="sv"><thead><tr><th>Ngày</th><th>Loại</th><th class="r">Số tiền</th><th>Ghi chú</th><th class="r">Tổng lũy kế sau giao dịch</th><th><span class="sr">Thao tác</span></th></tr></thead><tbody>${rows}<tr class="op"><td class="d">${first?'Trước '+dmy(first):'Kỳ trước'}</td><td class="t"></td><td class="r a"></td><td class="w">Số dư tiết kiệm trước đó</td><td class="r s">${M(sc.opening)}</td><td class="x"><button class="btn" data-do="saveOpen">Sửa</button></td></tr></tbody></table></div>
 ${sc.list.length?'':'<p class="mute" style="margin-top:12px">Chưa có khoản nạp hay rút nào. Bấm Nạp tiết kiệm để ghi khoản đầu tiên.</p>'}
 <div class="two" style="margin-top:16px"><button class="btn" data-do="xlsxSave">Xuất Excel</button><button class="btn" data-do="csvSave">Xuất CSV</button></div></section>
 <p class="mute full">Lũy kế trong bảng là tiền đang giữ. Tiền gốc cho vay, đi vay, thu hồi và trả nợ không tính vào tiết kiệm trong tháng, chỉ tính phần lãi.</p>
 <p class="mute full">Nạp và rút ở đây không đổi số dư, thu chi hay 6 hũ của FUNNIE DO. Muốn trừ tiền từ FUNNIE DO cùng lúc, hãy dùng Chuyển nội bộ sang Quỹ tiết kiệm riêng, và không ghi thêm khoản nạp.</p>`;
}
/* ---------- Khoản cho vay ('cho') và khoản đi vay ('no'): cùng một bộ khung, khác chữ và chiều tiền ---------- */
const KD={
 cho:{side:()=>L,loans:'loans',pays:'pays',title:'Khoản cho vay',add:'Ghi cho vay',edit:'Sửa khoản cho vay',pay:'Thu hồi nợ',payEdit:'Sửa lần thu hồi',hist:'Lịch sử thu hồi',
  st:{open:'Đang vay',part:'Trả một phần',done:'Đã thu hồi hết'},src:{quy:'Trích từ quỹ tiết kiệm riêng',ngoai:'Nguồn ngoài'},to:{quy:'Cộng vào quỹ tiết kiệm riêng',ngoai:'Chỉ ghi nhận'},
  sum:['Đang cho vay (gốc còn lại)','Đã thu hồi về (gốc)','Tổng lãi đã thu'],fig:['Tiền cho vay','Đã thu hồi (gốc)','Còn nợ (gốc)','Lãi đã thu'],none:['Chưa có khoản cho vay nào. Bấm Ghi cho vay để thêm khoản đầu tiên.','Không còn ai đang vay.','Chưa có khoản nào thu hồi hết.'],
  form:{who:['Cho ai vay','Tên người vay'],amt:'Số tiền cho vay (₫)',day:'Ngày cho vay',src:['Nguồn tiền',['Ghi nhận khoản đã cho vay / Nguồn ngoài','Chỉ cộng vào Đang cho vay'],['Trích từ Quỹ tiết kiệm riêng','Trừ ở Tiết kiệm riêng, tổng quỹ giữ nguyên']],
   goc:'Tiền gốc thu hồi (₫)',pday:'Ngày thu hồi',to:['Nơi nhận tiền',['Cộng vào Quỹ tiết kiệm riêng','Cộng cả gốc và lãi'],['Chỉ ghi nhận đã thu hồi','Không cộng vào quỹ']]},
  say:['Đã ghi khoản cho vay.','Đã sửa khoản cho vay.','Đã xóa khoản cho vay.'],left:'Đang cho vay',once:'lần thu hồi',did:'Đã thu hồi'},
 no:{side:()=>O,loans:'debts',pays:'repays',title:'Khoản vay nợ',add:'Ghi vay nợ',edit:'Sửa khoản vay nợ',pay:'Trả nợ',payEdit:'Sửa lần trả nợ',hist:'Lịch sử trả nợ',
  st:{open:'Đang nợ',part:'Trả một phần',done:'Đã trả hết'},src:{quy:'Tiền vay cộng vào quỹ tiết kiệm riêng',ngoai:'Tiền vay dùng việc khác'},to:{quy:'Trả bằng quỹ tiết kiệm riêng',ngoai:'Chỉ ghi nhận'},
  sum:['Đang nợ (gốc còn lại)','Đã trả (gốc)','Tổng lãi đã trả'],fig:['Tiền vay','Đã trả (gốc)','Còn nợ (gốc)','Lãi đã trả'],none:['Chưa có khoản vay nợ nào. Bấm Ghi vay nợ để thêm khoản đầu tiên.','Không còn nợ ai.','Chưa có khoản nào trả hết.'],
  form:{who:['Vay của ai','Tên người hoặc nơi cho vay'],amt:'Số tiền vay (₫)',day:'Ngày vay',src:['Tiền vay đi đâu',['Ghi nhận khoản đã vay / Dùng việc khác','Chỉ cộng vào Đang vay nợ, tổng quỹ giảm'],['Cộng vào Quỹ tiết kiệm riêng','Tiết kiệm riêng tăng, tổng quỹ giữ nguyên']],
   goc:'Tiền gốc trả (₫)',pday:'Ngày trả',to:['Trả bằng tiền nào',['Trích từ Quỹ tiết kiệm riêng','Trừ cả gốc và lãi'],['Chỉ ghi nhận đã trả','Không trừ vào quỹ']]},
  say:['Đã ghi khoản vay nợ.','Đã sửa khoản vay nợ.','Đã xóa khoản vay nợ.'],left:'Đang vay nợ',once:'lần trả nợ',did:'Đã trả'}};
const sideOf=id=>db.debts[id]||db.repays[id]?'no':'cho';
let lf='';const opened=new Set();
function loanItem(l,K){
 const i=esc(l.id),late=l.left&&l.due&&l.due<today(),fig=(t,n)=>`<span>${t}<b>${M(n)}</b></span>`;
 return`<article class="loan"><div class="head"><h3>${esc(l.who)}</h3><span class="tag ${l.st}">${K.st[l.st]}</span></div>
 <p class="mute">Vay ngày ${dmy(l.date)}${l.due?`, hẹn trả ${dmy(l.due)}`:''}${late?' <b class="neg">Quá hạn</b>':''}<br>${K.src[l.src]}</p>${l.note?`<p class="note">${esc(l.note)}</p>`:''}
 <div class="bar" role="img" aria-label="Đã trả ${Math.floor(Math.min(1,l.goc/l.amount)*100)}% tiền gốc"><i style="width:${Math.min(100,l.goc/l.amount*100)}%"></i></div>
 <div class="figs">${fig(K.fig[0],l.amount)}${fig(K.fig[1],l.goc)}${fig(K.fig[2],l.left)}${l.lai?fig(K.fig[3],l.lai):''}</div>
 <div class="ops">${l.left?`<button class="btn main" data-collect="${i}">${K.pay}</button>`:''}<button class="btn" data-ledit="${i}">Sửa</button><button class="btn bad" data-ldel="${i}">Xóa</button></div>
 ${l.pays.length?`<details data-l="${i}"${opened.has(l.id)?' open':''}><summary>${K.hist} (${l.pays.length} lần)</summary>${[...l.pays].reverse().map(p=>`<div class="pay"><div><b>${dmy(p.date)}</b><p>Gốc ${M(p.goc)}${p.lai?`, lãi ${M(p.lai)}`:''}</p><p class="mute">${K.to[p.to]}${p.note?' · '+esc(p.note):''}</p></div><div class="ops"><button class="btn" data-pedit="${esc(p.id)}">Sửa</button><button class="btn bad" data-pdel="${esc(p.id)}">Xóa</button></div></div>`).join('')}</details>`:''}</article>`;
}
function loansBox(k){
 const K=KD[k],X=K.side(),on=X.list.filter(l=>l.left),off=X.list.filter(l=>!l.left),a=lf==='open'?on:lf==='done'?off:X.list;
 return`<section class="panel full"><div class="head"><h2>${K.title}</h2><button class="btn main" data-do="${k==='no'?'owe':'lend'}">${ic('plus')}${K.add}</button></div>
 <div class="quick lsum"><span>${K.sum[0]}<b id="lLeft">${M(X.left)}</b></span><span>${K.sum[1]}<b id="lBack">${M(X.back)}</b></span><span>${K.sum[2]}<b id="lLai">${M(X.lai)}</b></span></div>
 ${X.list.length?`<div class="seg" role="group" aria-label="Lọc khoản vay">${[['','Tất cả',X.list],['open',K.st.open,on],['done',K.st.done,off]].map(([v,t,x])=>`<button data-lf="${v}" aria-pressed="${lf===v}">${t} (${x.length})</button>`).join('')}</div>
 ${a.length?a.map(l=>loanItem(l,K)).join(''):`<p class="mute" style="padding:20px 0">${K.none[lf==='open'?1:2]}</p>`}`:`<p class="mute" style="padding:12px 0">${K.none[0]}</p>`}</section>`;
}
const fundPick=()=>acc==='duo'?`<div class="pick3 full" role="group" aria-label="Quỹ">${[['','Cả 3 quỹ'],...FUNDS.map(b=>[b,BOOK[b].em+' '+BOOK[b].short])].map(([b,t])=>`<button data-fund="${b}" aria-pressed="${only===b}">${t}</button>`).join('')}</div>`:'';
const filtered=()=>{const q=fold(f.q);return scope(books()).list.filter(x=>(!f.month||x.date.startsWith(f.month))&&(!f.type||x.type===f.type)&&(f.jar===''||x.jar===+f.jar)&&(!q||fold(x.label).includes(q)))};
const isFiltered=()=>!!(f.type||f.month||f.q.trim()||f.jar!=='');
const ph=()=>f.type==='thu'?'Tìm tên người nộp':f.type==='chi'?'Tìm mục đích chi':'Tên, mục đích';
function history(){
 const ms=[...new Set([...scope(books()).list.map(x=>x.date.slice(0,7)),...(f.month?[f.month]:[])])].sort().reverse();
 return`<div class="view">${head('Lịch sử')}${fundPick()}
 <div class="seg" role="group" aria-label="Loại">${[['','Tất cả'],['thu','Thu'],['chi','Chi']].map(([v,t])=>`<button data-type="${v}" aria-pressed="${f.type===v}">${t}</button>`).join('')}</div>
 <div class="find"><label>${ic('find')}<input id="q" type="search" aria-label="Tìm kiếm" placeholder="${ph()}" value="${esc(f.q)}"></label><select id="month" aria-label="Tháng"><option value="">Mọi tháng</option>${ms.map(m=>`<option value="${m}"${m===f.month?' selected':''}>${m.slice(5)}/${m.slice(0,4)}</option>`).join('')}</select></div>
 ${acc==='fun'?`<select id="fJar" class="pill" aria-label="Hũ chi"><option value="">Tất cả các hũ</option>${JARS.map(([n],i)=>`<option value="${i}"${f.jar===String(i)?' selected':''}>${n}</option>`).join('')}</select>`:''}
 <div id="res" class="view" style="animation:none">${results()}</div></div>`;
}
function results(){
 const a=filtered(),s=sums(a),days=new Map(),net=new Map();
 for(const x of a)net.set(x.date,(net.get(x.date)||0)+S[x.type]*x.amount);
 for(const x of [...a].reverse().slice(0,f.n))days.has(x.date)?days.get(x.date).push(x):days.set(x.date,[x]);
 const sub=x=>(x.type==='thu'?'Thu':'Chi')+(isFund(x.b)&&!only?' · '+BOOK[x.b].em+' '+BOOK[x.b].short:JARS[x.jar]?' · '+JARS[x.jar][0]:'');
 return`<div class="tot" id="tot" aria-live="polite"><p><span>${isFiltered()?'Kết quả lọc: ':''}${num(a.length)} giao dịch</span>${isFiltered()?'<button class="link" data-do="clear">Xóa lọc</button>':''}</p><span>Tổng thu<b>${M(s.thu)}</b></span><span>Tổng chi<b>${M(s.chi)}</b></span><span>Chênh lệch<b>${M(s.thu-s.chi)}</b></span></div>
 ${a.length?`<div class="duo"><button class="btn" data-do="xlsx">Xuất Excel</button><button class="btn" data-do="csv">Xuất CSV</button></div>`:''}
 ${[...days].map(([d,xs])=>{const n=net.get(d);return`<section><p class="day"><b>${dayName(d)}</b><span>${n>0&&!hide?'+':''}${M(n)}</span></p><div class="panel list" style="padding:4px 16px">${xs.map(x=>`<details name="tx"><summary class="row">${row(x,sub(x))}</summary><div class="more"><p>${dmy(x.date)}. Số dư sau giao dịch: <b>${M(x.after)}</b></p><button class="btn" data-edit="${esc(x.id)}" data-b="${x.b}">Sửa</button><button class="btn bad" data-del="${esc(x.id)}" data-b="${x.b}">Xóa</button></div></details>`).join('')}</div></section>`}).join('')}
 ${a.length>f.n?'<button class="btn" data-do="more">Xem thêm</button>':''}
 ${a.length?'':none(...(isFiltered()?['Không có giao dịch nào khớp','Thử đổi tháng hoặc từ khóa.']:['Sổ chưa có giao dịch','Khoản đầu tiên bạn ghi sẽ hiện ở đây.',1]))}`;
}
function report(){
 const sc=scope(books()),r=real(sc),now=today().slice(0,7);
 if(!sc.list.length)return`<div class="view">${head('Báo cáo')}${fundPick()}<section class="panel">${none('Chưa có số liệu để báo cáo','Ghi vài khoản thu chi, biểu đồ sẽ tự hiện.',1)}</section></div>`;
 const lastM=sc.list.at(-1).date.slice(0,7),maxM=lastM>now?lastM:now,all0=[...new Set([now,...sc.list.map(x=>x.date.slice(0,7))])].sort().reverse();
 if(!pick||pick>maxM)pick=now;
 let end=maxM;while(addMonth(end,-5)>pick)end=addMonth(end,-1);
 const ms=Array.from({length:6},(_,i)=>addMonth(end,i-5)),opts=[...new Set([...all0,pick])].sort().reverse(),d=ms.map(m=>sums(inMonth(r,m))),mx=Math.max(1,...d.flatMap(x=>[x.thu,x.chi]));
 const s=d[ms.indexOf(pick)],g=new Map();
 for(const x of inMonth(r,pick))if(x.type==='chi'){const k=fold(x.label),o=g.get(k)||{n:x.label,v:0};o.v+=x.amount;g.set(k,o)}
 const all=[...g.values()].sort((a,b)=>b.v-a.v),top=all.slice(0,5),rest=all.slice(5).reduce((t,x)=>t+x.v,0);if(rest)top.push({n:`${all.length-5} mục khác`,v:rest});
 const tm=Math.max(1,...top.map(x=>x.v));
 return`<div class="view wide">${head('Báo cáo',`<select id="rMonth" class="pill" aria-label="Tháng xem báo cáo">${opts.map(m=>`<option value="${m}"${m===pick?' selected':''}>${m.slice(5)}/${m.slice(0,4)}</option>`).join('')}</select>`)}${fundPick()}
 <section class="panel"><h2>Thu chi 6 tháng</h2><p class="key2" style="margin-top:6px"><span><i></i>Thu</span><span><i class="o"></i>Chi</span></p>
 <div class="cols">${ms.map((m,i)=>`<button data-m="${m}" aria-pressed="${m===pick}" aria-label="${mName(m)}: thu ${M(d[i].thu)}, chi ${M(d[i].chi)}"><span><i style="height:${d[i].thu/mx*100}%"></i><i class="o" style="height:${d[i].chi/mx*100}%"></i></span>T${+m.slice(5)}</button>`).join('')}</div>
 <div class="trio"><span>Thu T${+pick.slice(5)}<b>${M(s.thu)}</b></span><span>Chi T${+pick.slice(5)}<b>${M(s.chi)}</b></span><span>Chênh lệch<b>${M(s.thu-s.chi)}</b></span></div>${moved(sc,pick)}</section>
 <section class="panel"><h2>Chi nhiều nhất, ${mName(pick).toLowerCase()}</h2>${top.length?`<div class="rank">${top.map(x=>`<div style="display:block"><div><span>${esc(x.n)}</span><b>${M(x.v)}</b></div><p class="bar"><i class="o" style="width:${x.v/tm*100}%"></i></p></div>`).join('')}</div>`:'<p class="mute" style="margin-top:8px">Tháng này chưa có khoản chi. Chọn tháng khác để xem.</p>'}</section>
 <section class="panel full"><h2>Số dư theo thời gian</h2><p class="mute" id="lineT"></p><svg id="line" role="img" aria-label="Đường số dư 6 tháng, hiện tại ${M(sc.bal)}"></svg></section>${acc==='fun'?jarReport():''}</div>`;
}
function jarReport(){
 const j=jars(pick),y=pick.slice(0,4),inc=income(y,pick);let run=0;
 const ms=[...new Set(inc.map(x=>x.date.slice(0,7)))].map(m=>{const g=new Map();for(const x of inMonth(inc,m)){const k=fold(x.who),o=g.get(k)||{n:x.who,v:0};o.v+=x.amount;g.set(k,o)}const t=total(inMonth(inc,m));run+=t;return{m,t,run,items:[...g.values()]}});
 return`<section class="panel full" id="jars"><h2>6 hũ tài chính, ${mName(pick).toLowerCase()}</h2><p class="mute">Mỗi hũ = số tiền chi vào hũ chia cho tổng thu trong tháng (${M(j.thu)}). Vạch đứt trên lọ là mức chuẩn.</p>
 <div class="jars">${j.a.map(x=>`<div>${jarSvg(x)}<b>${x.txt}</b><span>${x.name}</span><p>${M(x.v)}</p><p><i class="dot st-${x.st}"></i>${x.say} ${x.std}%</p>${x.rest?`<p class="${x.st==='over'?'neg':''}">${x.rest}</p>`:''}</div>`).join('')}</div>
 ${j.loose?`<p class="mute" style="margin-top:12px">Còn ${M(j.loose)} đã chi nhưng chưa chọn hũ. Vào Lịch sử, bấm Sửa để chọn.</p>`:''}</section>
 <section class="panel full"><h2>Thu nhập năm ${y}, tính đến tháng ${+pick.slice(5)}</h2>${ms.length?`<div class="inc">${ms.map(x=>`<div><h3>Tháng ${+x.m.slice(5)}</h3>${x.items.map(i=>`<p><span>${esc(i.n)}</span><b>${M(i.v)}</b></p>`).join('')}<p class="sum"><span>Tổng tháng</span><b>${M(x.t)}</b></p><p><span>Tích lũy từ đầu năm</span><b>${M(x.run)}</b></p></div>`).join('')}</div>`:'<p class="mute" style="margin-top:8px">Năm này chưa có khoản thu nào.</p>'}</section>`;
}
/* đường số dư cuối ngày, dạng bậc thang vì số dư chỉ đổi khi có giao dịch */
let pts=[];
function drawLine(){
 const el=$('line'),sc=scope(books());if(!el||!el.clientWidth||!sc.list.length)return;
 const w=el.clientWidth,h=190,now=today(),last=sc.list.at(-1).date,end=last>now?last:now,start=addMonth(end.slice(0,7),-5)+'-01';
 let b=sc.opening;const m=new Map();for(const x of sc.list){if(x.date<start)b=x.run;else m.set(x.date,x.run)}
 pts=[[start,b],...m];if(m.has(start))pts.shift();if(pts.at(-1)[0]<end)pts.push([end,sc.bal]);
 const T=d=>Date.parse(d+'T00:00Z'),t0=T(start),t1=Math.max(T(end),t0+1),v=pts.map(p=>p[1]),hi=Math.max(0,...v),lo=Math.min(0,...v),R=hi-lo||1;
 const X=d=>4+(T(d)-t0)/(t1-t0)*(w-12),Y=n=>22+(hi-n)/R*(h-52);
 let d=`M${X(pts[0][0])} ${Y(pts[0][1])}`;for(const p of pts.slice(1))d+=`H${X(p[0])}V${Y(p[1])}`;
 const e=pts.at(-1),ticks=Array.from({length:6},(_,i)=>addMonth(start.slice(0,7),i));
 el.setAttribute('viewBox',`0 0 ${w} ${h}`);
 el.innerHTML=`<path d="${d}V${Y(0)}H${X(pts[0][0])}Z" fill="var(--cin)" opacity=".12"/><path d="M0 ${Y(0)}H${w}" stroke="var(--line)"/>${hi>0&&!hide?`<text x="4" y="14">${short(hi)}</text>`:''}${lo<0&&!hide?`<text x="4" y="${Y(lo)-6}">${short(lo)}</text>`:''}<path d="${d}" fill="none" stroke="var(--cin)" stroke-width="2" stroke-linejoin="round"/>${ticks.map(m=>`<text x="${X(m+'-01')}" y="${h-4}">T${+m.slice(5)}</text>`).join('')}<path id="lx" stroke="var(--mute)" stroke-dasharray="3 3"/><circle id="ld" r="5" fill="var(--cin)" stroke="var(--card)" stroke-width="2"/>`;
 const at=p=>{$('lineT').textContent=`${dmy(p[0])}: ${M(p[1])}`;$('ld').setAttribute('cx',X(p[0]));$('ld').setAttribute('cy',Y(p[1]))};
 at(e);
 el.onpointermove=el.onpointerdown=ev=>{const x=ev.clientX-el.getBoundingClientRect().left,p=pts.reduce((a,c)=>X(c[0])<=x+4?c:a,pts[0]);at(p);$('lx').setAttribute('d',`M${X(p[0])} 20V${h-24}`)};
 el.onpointerleave=()=>{at(e);$('lx').removeAttribute('d')};
}
const settings=()=>{const last=get(BK),t=get(THEME)||'';return`<div class="view wide">${head('Cài đặt')}
 <section class="panel set"><h2>Số dư đầu kỳ</h2><p class="mute">Số tiền có sẵn trước giao dịch đầu tiên của ${esc(ACC[acc].name)}.</p>${hide?'<button class="btn" data-do="hide">Hiện số tiền để sửa</button>':[...ACC[acc].books,...(acc==='fun'?['save']:[])].map(b=>`<form data-open="${b}"><label class="field" for="open-${b}">${isFund(b)?bName(b):b==='save'?'Số dư tiết kiệm trước đó':'Số tiền'} (₫)<input id="open-${b}" class="money" inputmode="numeric" autocomplete="off" placeholder="0" value="${db.books[b].opening?num(db.books[b].opening):''}"></label><button class="btn main">Lưu</button></form>`).join('')}</section>
 <section class="panel set"><h2>Đồng bộ máy tính và điện thoại</h2><div class="set" id="syncBox">${syncBox()}</div></section>
 <section class="panel set"><h2>Tên ứng dụng</h2><p class="mute">Hiện ở góc trên bên trái, dùng chung cho cả 3 tài khoản.</p><form data-name="1"><label class="field" for="appNameIn">Tên<input id="appNameIn" maxlength="40" autocomplete="off" value="${esc(db.name)}"></label><button class="btn main">Lưu</button></form></section>
 <section class="panel set"><h2>Sao lưu cả 3 tài khoản</h2><p class="mute">${Sync.linked()?'Đồng bộ không thay cho sao lưu: xóa nhầm ở một máy thì các máy khác cũng mất.':'Sổ chỉ nằm trên máy này.'} Hãy sao lưu thường xuyên và cất file ở nơi khác. ${last?`Lần gần nhất: ${dmy(last)}.`:'Bạn chưa sao lưu lần nào.'}</p><div class="duo"><button class="btn main" data-do="backup">Sao lưu</button><button class="btn" data-do="restore">Khôi phục</button></div></section>
 <section class="panel set"><h2>Giao diện</h2><div class="seg" role="group" aria-label="Giao diện">${[['','Theo máy'],['light','Sáng'],['dark','Tối']].map(([v,n])=>`<button data-theme-set="${v}" aria-pressed="${t===v}">${n}</button>`).join('')}</div>
 <p class="mute">Hiệu ứng năm con ${zodiac(year()).name}: pháo giấy khi có tiền vào, ánh sáng chuyển động.</p><div class="seg" role="group" aria-label="Hiệu ứng">${[['1','Bật hiệu ứng'],['0','Tắt']].map(([v,n])=>`<button data-fx-set="${v}" aria-pressed="${fxOn()===(v==='1')}">${n}</button>`).join('')}</div></section>
 <section class="panel set"><h2>Xuất toàn bộ ${esc(ACC[acc].name)}</h2><p class="mute">Muốn xuất theo tháng hoặc theo người, hãy lọc trong Lịch sử rồi xuất ở đó.</p><div class="duo"><button class="btn" data-do="xlsxAll">Excel</button><button class="btn" data-do="csvAll">CSV</button></div></section></div>`};
const DRAW={'tong-quan':home,'lich-su':history,'bao-cao':report,'cai-dat':settings,'tiet-kiem':savings,'cho-vay':savings,'vay-no':savings};
function draw(anim){
 const y=scrollY,x=$('funds')?.scrollLeft||0;$('appName').textContent=$('navName').textContent=db.name;$('app').innerHTML=DRAW[view]();if(x&&$('funds'))$('funds').scrollLeft=x;if(!anim){$('app').firstElementChild.style.animation='none';scrollTo(0,y)}
 if(view==='bao-cao')drawLine();
}
function route(){
 const was=inSavings(),h=location.hash.slice(1);view=DRAW[h]?h:'tong-quan';
 if(inSavings()&&acc!=='fun'){acc='fun';only='';put(TK,acc);frame()}
 for(const a of $('nav').querySelectorAll('a'))a.hash.slice(1)===(inSavings()?'tiet-kiem':view)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');
 document.title=(view==='tong-quan'?'':(VIEWS[view]?.[0]||({'cho-vay':'Khoản cho vay','vay-no':'Khoản vay nợ'}[view]||'Tiết kiệm riêng'))+' · ')+db.name;
 if(was&&inSavings())return draw();        // đổi khu vực trong cùng trang: giữ nguyên chỗ đang xem
 draw(true);scrollTo(0,0);if(view==='cho-vay'||view==='vay-no')$('saveTabs').scrollIntoView();
}

/* ---------- Thao tác ---------- */
const HEAD=['Ngày','Loại','Số tiền (VNĐ)','Của ai / Mục đích','Số dư sau giao dịch (VNĐ)'];
function saveTable(m){
 const sc=C.save,a=m?inMonth(sc.list,m):sc.list,s=saveSums(a),q=sums(a.filter(x=>x.k==='cho')),o=sums(a.filter(x=>x.k==='no')),any=L.list.length+O.list.length;
 return{name:'Tiết kiệm riêng',head:['Ngày','Loại','Số tiền (VNĐ)','Ghi chú','Tổng lũy kế sau giao dịch (VNĐ)'],
  rows:[...(m?[]:[['','Số dư trước đó','','Số dư tiết kiệm trước đó',sc.opening]]),...a.map(x=>[{d:x.date},x.loan?{cho:{loan:'Cho vay',pay:'Thu hồi nợ'},no:{loan:'Đi vay',pay:'Trả nợ'}}[x.k][x.loan]:SAVE[x.type],x.amount,x.label+(x.gain?` (lãi ${vnd(Math.abs(x.gain))})`:''),x.after])],
  foot:[['','Tổng nạp',s.thu,'',''],['','Tổng rút',s.chi,'',''],...(q.thu||q.chi?[['','Cho vay từ quỹ',q.chi,'',''],['','Thu hồi về quỹ (gốc và lãi)',q.thu,'','']]:[]),...(o.thu||o.chi?[['','Đi vay cộng vào quỹ',o.thu,'',''],['','Trả nợ từ quỹ (gốc và lãi)',o.chi,'','']]:[]),
   ...(m?[['','Tiết kiệm trong tháng',s.net,'','']]:[['',any?'Tiết kiệm riêng đang giữ':'Tổng đến hiện tại','','',sc.bal],...(any?[['','Đang cho vay (gốc còn lại)','','',L.left],['','Đang vay nợ (gốc còn lại)','','',O.left],['','Tổng quỹ tiết kiệm thực tế','','',actual()]]:[])])]};
}
const loanTabs=()=>['cho','no'].flatMap(k=>{
 const K=KD[k],X=K.side(),no=k==='no',who=no?'Vay của':'Người vay';if(!X.list.length)return[];
 return[{name:K.title,w:[13,24,20,22,20,20,18,13,36,36],head:['Ngày vay',who,K.fig[0]+' (VNĐ)',(no?'Đã trả':'Đã thu hồi')+' gốc (VNĐ)','Còn nợ gốc (VNĐ)',K.fig[3]+' (VNĐ)','Trạng thái','Hẹn trả',no?'Tiền vay đi đâu':'Nguồn tiền','Ghi chú'],
  rows:X.list.map(l=>[{d:l.date},l.who,l.amount,l.goc,l.left,l.lai,K.st[l.st],l.due?{d:l.due}:'',K.src[l.src],l.note]),foot:[['','Tổng',X.list.reduce((t,l)=>t+l.amount,0),X.back,X.left,X.lai]]},
 ...(X.list.some(l=>l.pays.length)?[{name:K.pay,w:[13,24,20,16,30,36],head:[no?'Ngày trả':'Ngày thu',who,no?'Gốc đã trả (VNĐ)':'Gốc thu hồi (VNĐ)','Lãi (VNĐ)',no?'Trả bằng':'Nơi nhận tiền','Ghi chú'],rows:X.list.flatMap(l=>l.pays.map(p=>({...p,w:l.who}))).sort(byTime).map(p=>[{d:p.date},p.w,p.goc,p.lai,K.to[p.to],p.note]),foot:[['','Tổng',X.back,X.lai]]}]:[])];
});
const give=(ext,tabs,slug,m)=>saveFile(ext==='csv'?new Blob([toCsv(tabs)],{type:'text/csv;charset=utf-8'}):toXlsx(tabs),`so-quy-${slug}-${m||today()}.${ext}`);
const save=(ext,all)=>{
 const sc=scope(all?ACC[acc].books:books()),a=all?sc.list:filtered(),on=!all&&isFiltered(),s=sums(a),extra=acc==='fun'?'Hũ chi':acc==='duo'?'Quỹ':'',E=v=>extra?[v]:[];
 // kèm quỹ tiết kiệm riêng khi xuất cả sổ hoặc chỉ lọc theo tháng
 const more=acc==='fun'&&(!on||(f.month&&!f.type&&f.jar===''&&!f.q.trim()))&&(C.save.list.length||C.save.opening||L.list.length||O.list.length)?[saveTable(on?f.month:''),...(on?[]:loanTabs())]:[];
 if(!a.length&&!more.length)return toast('Sổ chưa có giao dịch để xuất.');
 const t={name:'Sổ quỹ',head:[...HEAD,...E(extra)],
  rows:[...(on?[]:sc.ids.map(b=>['','Số dư đầu kỳ','','',C[b].opening,...E(isFund(b)?bName(b):'')])),...a.map(x=>[{d:x.date},x.type==='thu'?'Thu':'Chi',x.amount,x.label,x.after,...E(isFund(x.b)?bName(x.b):JARS[x.jar]?.[0]||'')])],
  foot:[['','Tổng thu',s.thu,'',''],['','Tổng chi',s.chi,'',''],on?['','Chênh lệch',s.thu-s.chi,'','']:['','Số dư hiện tại','','',sc.bal]]};
 give(ext,[t,...more],{vcb:'vcb',fun:'funnie-do',duo:'3-quy'}[acc],!all&&f.month);
};
const DO={lend:()=>openLoan('cho'),owe:()=>openLoan('no'),add:()=>openSheet(),move:()=>openSheet(null,'chuyen'),saveIn:()=>openSheet(null,'thu',1),saveOut:()=>openSheet(null,'chi',1),xlsxSave:()=>give('xlsx',[saveTable(),...loanTabs()],'tiet-kiem-rieng'),csvSave:()=>give('csv',[saveTable(),...loanTabs()],'tiet-kiem-rieng'),
 saveOpen:()=>{$('pAmt').value=db.books.save.opening?num(db.books.save.opening):'';$('prev').showModal()},hide:()=>{hide=!hide;put(HIDE,hide?'1':null);draw()},
 clear:()=>{Object.assign(f,{type:'',month:'',q:'',jar:'',n:60});draw()},more:()=>{f.n+=60;$('res').innerHTML=results()},
 xlsx:()=>save('xlsx'),csv:()=>save('csv'),xlsxAll:()=>save('xlsx',1),csvAll:()=>save('csv',1),
 backup:async()=>{if(await saveFile(new Blob([JSON.stringify({app:'so-quy',...db})],{type:'application/json'}),`sao-luu-so-quy-${today()}.json`)){put(BK,today());draw();toast('Đã tạo file sao lưu.')}},
 restore:()=>$('file').click(),login:()=>Sync.login(),retry:()=>Sync.retry(),
 logout:()=>ask('Tắt đồng bộ trên máy này?',(Sync.waiting?`Còn ${num(Sync.waiting)} thay đổi chưa gửi lên mạng, các máy khác sẽ không nhận được. `:'')+'Sổ trên máy này được giữ lại, nhưng sẽ không còn cập nhật cùng các máy khác.','Tắt đồng bộ',1,()=>Sync.logout().then(()=>draw()))};
$('app').addEventListener('click',e=>{
 const o=e.target.closest('a[data-only]');if(o){only=o.dataset.only;return}
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.do)DO[d.do]();
 else if(d.edit)openSheet(C[d.b].list.find(x=>x.id===d.edit));
 else if(d.del){const x=C[d.b].list.find(x=>x.id===d.del);ask('Xóa giao dịch này?',`${x.type==='thu'?'Thu':'Chi'} ${vnd(x.amount)}, ngày ${dmy(x.date)}, ${x.label}. ${x.peer?'Dòng tương ứng ở '+bName(x.peer)+' cũng sẽ bị xóa. ':''}Số dư các dòng sau sẽ được tính lại.`,'Xóa',1,()=>{const u=undo('Đã xóa.');if(edit(B=>drop(B,x)))u()})}
 else if(d.tab){if(d.tab!==view){lf='';location.hash=d.tab}}
 else if('lf'in d){lf=d.lf;draw()}
 else if(d.ledit)openLoan(sideOf(d.ledit),d.ledit);
 else if(d.collect)openPay(sideOf(d.collect),d.collect);
 else if(d.pedit){const k=sideOf(d.pedit);openPay(k,db[KD[k].pays][d.pedit].loan,d.pedit)}
 else if(d.ldel){const k=sideOf(d.ldel),K=KD[k],l=K.side().list.find(l=>l.id===d.ldel);ask(k==='no'?'Xóa khoản vay nợ này?':'Xóa khoản cho vay này?',`${k==='no'?'Vay của '+l.who:l.who+' vay'} ${vnd(l.amount)}, ngày ${dmy(l.date)}.${l.pays.length?` ${l.pays.length} ${K.once} của khoản này cũng bị xóa.`:''}${l.src==='quy'||l.pays.some(p=>p.to==='quy')?' Các dòng tương ứng trong Tiết kiệm riêng cũng mất và số dư được tính lại.':''}`,'Xóa',1,()=>{const u=undo(K.say[2]);if(edit((B,j)=>{delete j[K.loans][l.id];for(const p of l.pays)delete j[K.pays][p.id]}))u()})}
 else if(d.pdel){const K=KD[sideOf(d.pdel)],p=db[K.pays][d.pdel];ask(`Xóa ${K.once} này?`,`Gốc ${vnd(p.goc)}${p.lai?`, lãi ${vnd(p.lai)}`:''}, ngày ${dmy(p.date)}, ${db[K.loans][p.loan].who}. Số gốc còn nợ${p.to==='quy'?' và số dư Tiết kiệm riêng':''} sẽ được tính lại.`,'Xóa',1,()=>{const u=undo(`Đã xóa ${K.once}.`);if(edit((B,j)=>{delete j[K.pays][d.pdel]}))u()})}
 else if(d.jar){Object.assign(f,{type:'',month:d.month,q:'',jar:d.jar,n:60});location.hash='lich-su'}
 else if('fund'in d){only=d.fund;f.n=60;draw()}
 else if(d.goal)openGoal(d.goal);
 else if(d.recap){put(RECAP+'-'+acc,d.recap);draw()}
 else if('type'in d&&view==='lich-su'){f.type=d.type;f.n=60;for(const c of b.parentNode.children)c.setAttribute('aria-pressed',c===b);$('q').placeholder=ph();$('res').innerHTML=results()}
 else if(d.m){pick=d.m;draw()}
 else if(d.fxSet){put(FX,d.fxSet==='0'?'0':null);paintYear();draw();if(d.fxSet==='1')party()}
 else if('themeSet'in d){put(THEME,d.themeSet||null);d.themeSet?document.documentElement.dataset.theme=d.themeSet:delete document.documentElement.dataset.theme;draw()}
});
$('app').addEventListener('toggle',e=>{const k=e.target.dataset?.l;if(k)e.target.open?opened.add(k):opened.delete(k)},true);
$('app').addEventListener('input',e=>{
 if(e.target.id==='q'){f.q=e.target.value;f.n=60;$('res').innerHTML=results()}
 else if(e.target.id==='month'){f.month=e.target.value;f.n=60;$('res').innerHTML=results()}
 else if(e.target.id==='fJar'){f.jar=e.target.value;f.n=60;$('res').innerHTML=results()}
 else if(e.target.id==='sMonth'){sMonth=e.target.value;draw()}
 else if(e.target.id==='rMonth'){pick=e.target.value;draw()}
 else if(e.target.classList.contains('money'))money(e.target,true);
});
$('app').addEventListener('submit',e=>{
 e.preventDefault();const b=e.target.dataset.open;
 if(b){const v=parse($('open-'+b).value)||0;if(edit(B=>{B[b].opening=v}))toast('Đã lưu số dư đầu kỳ '+vnd(v)+'.')}
 else{const n=$('appNameIn').value.trim();if(!n)return toast('Nhập tên ứng dụng.');if(edit((B,j)=>{j.name=n}))toast('Đã đổi tên ứng dụng.')}
});
$('file').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;
 try{
  const j=JSON.parse(await file.text()),bad=b=>!b||!Number.isSafeInteger(b.opening)||!Object.values(b.tx).every(valid);if(j.app!=='so-quy')throw 0;
  let next,msg;const n=o=>num(Object.keys(o.tx).length);
  if(j.books){const miss=!j.books.save;if(miss)j.books.save=db.books.save;const noLoan=!j.loans,noDebt=!j.debts;if(noLoan){j.loans=db.loans;j.pays=db.pays}if(noDebt){j.debts=db.debts;j.repays=db.repays}if(IDS.some(b=>bad(j.books[b]))||!Object.values(j.loans).every(okLoan)||!Object.values(j.pays||{}).every(okPay)||!Object.values(j.debts).every(okLoan)||!Object.values(j.repays||{}).every(okPay))throw 0;next=normal(j);const keep=[miss?'Quỹ tiết kiệm riêng':'',noLoan&&Object.keys(db.loans).length?'Khoản cho vay':'',noDebt&&Object.keys(db.debts).length?'Khoản vay nợ':''].filter(Boolean).join(' và ');msg=`File có: ${IDS.map(b=>bName(b)+' '+n(next.books[b])+' giao dịch').join(', ')}${noLoan?'':`, ${num(Object.keys(next.loans).length)} khoản cho vay`}${noDebt?'':`, ${num(Object.keys(next.debts).length)} khoản vay nợ`}. ${keep?`Các phần khác sẽ bị thay thế; ${keep} giữ như hiện tại vì file chưa có phần này.`:'Toàn bộ sổ đang có ở cả 3 tài khoản sẽ bị thay thế.'}`}
  else{if(bad(j))throw 0;next=structuredClone(db);const one=clean(j);
   // bản cũ chỉ có một sổ: thay sổ VCB, bỏ các dòng chuyển tiền đang nối với nó ở sổ khác
   for(const b of IDS)if(b!=='vcb')for(const[i,x]of Object.entries(next.books[b].tx))if(x.peer==='vcb')delete next.books[b].tx[i];
   next.books.vcb=one;msg=`Đây là bản sao lưu cũ, có ${n(one)} giao dịch. Chỉ sổ ${BOOK.vcb.name} bị thay thế, cùng các khoản chuyển tiền đang nối với sổ này.`}
  ask('Thay sổ đang có bằng bản sao lưu?',msg+(Sync.linked()?' Việc này áp dụng cho mọi máy đang đồng bộ.':''),'Khôi phục',0,()=>{const u=undo('Đã khôi phục sổ.');if(commit(next))u()});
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
let kind='thu',cur=null,inSave=false;      // inSave: đang ghi vào quỹ tiết kiệm riêng
const drop=(B,x)=>{delete B[x.b].tx[x.id];if(x.peer&&B[x.peer].tx[x.id]?.peer===x.b)delete B[x.peer].tx[x.id]};
const bookOpts=IDS.map(b=>`<option value="${b}">${isFund(b)?BOOK[b].em+' '+(b==='kid'?'Tiền nuôi con':'Quỹ '+BOOK[b].short):b==='save'?'🏦 '+BOOK[b].short:BOOK[b].name}</option>`).join('');
$('from').innerHTML=$('to').innerHTML=bookOpts;$('fund').innerHTML=FUNDS.map(b=>$('from').querySelector(`[value=${b}]`).outerHTML).join('');
const target=()=>inSave?'save':acc==='duo'?$('fund').value:acc;       // sổ đang ghi vào
$('keys').innerHTML=['1','2','3','4','5','6','7','8','9','000','0','del'].map(k=>`<button type="button" class="key" data-k="${k}"${k==='del'?' aria-label="Xóa số"':''}>${k==='del'?ic('del'):k}</button>`).join('');
$('sheet').querySelector('[data-close]').innerHTML=ic('x');
function sheetState(){
 const mv=kind==='chuyen',fj=mv?$('from').value==='fun'&&isPot($('to').value):acc==='fun'&&kind==='chi'&&!inSave;
 const KN=inSave?{thu:'Nạp tiết kiệm +',chi:'Rút tiết kiệm −'}:{thu:'Tiền vào (Thu)',chi:'Tiền ra (Chi)'};
 for(const b of $('sheet').querySelectorAll('[data-kind]')){if(KN[b.dataset.kind])b.textContent=KN[b.dataset.kind];b.setAttribute('aria-pressed',b.dataset.kind===kind);b.hidden=!!cur&&!!cur.peer!==(b.dataset.kind==='chuyen')}
 $('rowMove').hidden=!mv;$('fundF').hidden=mv||acc!=='duo';$('jarF').hidden=!fj;
 $('rowDay').style.gridTemplateColumns=$('fundF').hidden&&$('jarF').hidden?'minmax(0,1fr)':'minmax(0,1.35fr) minmax(0,1fr)';
 if(fj&&$('jar').dataset.mv!==String(mv)){const v=$('jar').value;$('jar').dataset.mv=mv;$('jar').innerHTML=`<option value="">${mv?'Không tính vào hũ':'Chọn hũ…'}</option>`+JARS.map(([n,s],i)=>`<option value="${i}">${i+1}. ${n} (${s}%)</option>`).join('');$('jar').value=v}
 $('jarL').textContent=mv?'Tính vào hũ':'Hũ chi';
 $('whoL').textContent=mv||inSave?'Ghi chú (không bắt buộc)':kind==='thu'?'Của ai':'Mục đích chi';$('who').placeholder=inSave&&!mv?`Ví dụ: Tiết kiệm tháng ${+today().slice(5,7)}/${today().slice(0,4)}`:mv?'Ví dụ: góp tháng này':kind==='thu'?'Tên người nộp':'Chi cho việc gì';
 // số dư nếu bỏ tác động cũ (khi sửa) rồi cộng tác động mới
 const a=parse($('amt').value)||0,base=b=>C[b].bal-(!cur?0:cur.b===b?S[cur.type]*cur.amount:cur.peer===b?-S[cur.type]*cur.amount:0);
 const box=(t,n)=>`<span>${t}<b class="${n<0?'neg':''}">${M(n)}</b></span>`;let over;
 if(mv){const x=$('from').value,y=$('to').value,p=base(x)-a,q=base(y)+a;over=a>0&&p<0;$('after').innerHTML=x===y?'<span>Chọn hai nơi khác nhau</span>':box(over?'Chuyển vượt số dư':'Nơi chuyển còn',p)+box('Nơi nhận có',q)}
 else{const b=target(),n=base(b)+S[kind]*a;over=kind==='chi'&&a>0&&n<0;$('after').innerHTML=box(inSave?'Tổng tiết kiệm hiện tại':'Số dư hiện tại',C[b].bal)+box(over?(inSave?'Rút quá số tiết kiệm':'Chi vượt quá số dư'):'Sau khi lưu',n)}
 $('after').classList.toggle('warn',over);
}
function chips(){
 const q=fold($('who').value),c=new Map();
 if(kind!=='chuyen')for(const x of scope(inSave?['save']:ACC[acc].books).list)if(x.type===kind&&!x.peer&&x.who){const k=fold(x.who);c.set(k,{name:x.who,n:(c.get(k)?.n||0)+1})}
 const o=[...c].filter(([k])=>k.includes(q)&&k!==q).sort((a,b)=>b[0].startsWith(q)-a[0].startsWith(q)||b[1].n-a[1].n).slice(0,10);
 $('chips').innerHTML=o.map(([,x])=>`<button type="button">${esc(x.name)}</button>`).join('');$('chips').hidden=!o.length;$('chips').scrollLeft=0;
}
function openSheet(x,k,sv){
 cur=x||null;inSave=x?x.b==='save'&&!x.peer:!!sv||(inSavings()&&k!=='chuyen');if(!x&&inSave&&!k)k='thu';kind=x?(x.peer?'chuyen':x.type):k||'chi';$('shT').textContent=(x?'Sửa ':'Ghi ')+(inSave?'tiết kiệm':'giao dịch');$('again').hidden=!!x;$('save').style.gridColumn=x?'1/-1':'';$('save').textContent=x?'Lưu thay đổi':'Lưu';
 $('amt').value=x?num(x.amount):'';$('who').value=x?x.who:'';$('day').value=x?x.date:today();
 const out=x?.peer?(x.type==='chi'?x.b:x.peer):acc==='duo'?'vcb':acc,into=x?.peer?(x.type==='chi'?x.peer:x.b):acc==='duo'?only||FUNDS[0]:inSave||inSavings()?'save':FUNDS[0];
 $('from').value=out;$('to').value=into;$('fund').value=x&&isFund(x.b)?x.b:only||FUNDS[0];$('jar').dataset.mv='';
 const j=x?.peer&&x.type==='thu'?db.books[x.peer].tx[x.id]?.jar:x?.jar;
 sheetState();$('jar').value=j===undefined?'':String(j);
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
for(const i of ['from','to','fund'])$(i).addEventListener('change',sheetState);
$('keys').addEventListener('mousedown',e=>e.preventDefault());
$('amt').addEventListener('input',e=>{money(e.target);sheetState()});
$('amt').addEventListener('focus',()=>$('fTx').classList.remove('typing'));
$('who').addEventListener('focus',()=>{if(matchMedia('(pointer:coarse)').matches)$('fTx').classList.add('typing')}); // nhường chỗ cho bàn phím chữ
$('who').addEventListener('input',chips);
const goalsDone=()=>FUNDS.filter(b=>goalOf(b)?.done).length;
function submit(again){
 const amount=parse($('amt').value),who=$('who').value.trim(),date=$('day').value,mv=kind==='chuyen',jar=$('jarF').hidden||$('jar').value===''?undefined:+$('jar').value,from=$('from').value,to=$('to').value;
 const need=(id,m)=>{toast(m);$(id).focus()};
 if(!amount)return need('amt','Nhập số tiền lớn hơn 0.');
 if(mv&&from===to)return need('to','Nơi chuyển và nơi nhận phải khác nhau.');
 if(!mv&&!inSave&&!who)return need('who',kind==='thu'?'Nhập tên người nộp.':'Nhập mục đích chi.');
 if(!mv&&!$('jarF').hidden&&jar===undefined)return need('jar','Chọn 1 trong 6 hũ cho khoản chi này.');
 if(!date)return need('day','Chọn ngày giao dịch.');
 const x={date,amount,who,at:cur?cur.at||0:Date.now()},old=cur,id=cur?.id||Date.now().toString(36)+Math.random().toString(36).slice(2,8),b=target();
 const win=goalsDone();
 const u=undo(old?'Đã sửa.':mv?`Đã chuyển ${M(amount)} sang ${bName(to)}.`:inSave?`Đã ${kind==='thu'?'nạp':'rút'} ${M(amount)}.`:`Đã ghi ${kind} ${M(amount)}.`);
 if(!edit(B=>{
  if(old)drop(B,old);
  if(mv){B[from].tx[id]=strip({...x,type:'chi',peer:to,jar});B[to].tx[id]=strip({...x,type:'thu',peer:from})}
  else B[b].tx[id]=strip({...x,type:kind,jar});
 }))return;
 if(again){$('amt').value='';$('who').value='';if(!mv)$('jar').value='';sheetState();chips();$('amt').focus()}else $('sheet').close();
 u();const goal=goalsDone()>win;if(goal||(!old&&(kind==='thu'||(mv&&isPot(to)))))party(goal);
}
/* ---------- Số dư tiết kiệm trước đó ---------- */
$('pAmt').addEventListener('input',e=>money(e.target));
$('fPrev').onsubmit=e=>{e.preventDefault();const v=parse($('pAmt').value)||0,u=undo('Đã lưu số dư tiết kiệm trước đó.');if(edit(B=>{B.save.opening=v})){$('prev').close();u()}};
/* ---------- Ghi cho vay, thu hồi nợ ---------- */
const newId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const radio=(n,v)=>{for(const r of document.getElementsByName(n))if(v===undefined){if(r.checked)return r.value}else r.checked=r.value===v};
let K=KD.cho;       // bảng nhập đang mở cho bên nào: cho vay hay đi vay
const owing=()=>K===KD.no;
const preview=(el,bal,left,over)=>{const s=(t,n)=>`<span>${t}<b class="${n<0?'neg':''}">${M(n)}</b></span>`;$(el).innerHTML='<p>Sau khi lưu</p>'+s(over?'Vượt số đang giữ':'Tiết kiệm riêng',bal)+s(K.left,left)+s('Tổng thực tế',bal+(owing()?L.left-left:left-O.left));$(el).classList.toggle('warn',over)};
const stop1=(id,m)=>{toast(m);$(id).focus()};
const opts=(id,[t,...o])=>{const e=$(id);e.querySelector('legend').textContent=t;e.querySelectorAll('label span').forEach((s,i)=>s.innerHTML=`<b>${o[i][0]}</b>${o[i][1]}`)};
let lId='',yLoan='',yId='';
function loanState(){
 const a=parse($('lAmt').value)||0,l=K.side().list.find(l=>l.id===lId),q=radio('src')==='quy',sg=owing()?1:-1,bal=C.save.bal-(l?.src==='quy'?sg*l.amount:0)+(q?sg*a:0);
 preview('lAfter',bal,K.side().left-(l?.left||0)+Math.max(0,a-(l?.goc||0)),q&&a>0&&bal<0);
}
function openLoan(k,id){
 K=KD[k];const l=db[K.loans][id],F=K.form;lId=l?id:'';$('loanT').textContent=l?K.edit:K.add;$('lWhoL').textContent=F.who[0];$('lWho').placeholder=F.who[1];$('lAmtL').textContent=F.amt;$('lDayL').textContent=F.day;opts('lSrc',F.src);
 $('lWho').value=l?.who||'';$('lAmt').value=l?num(l.amount):'';$('lDay').value=l?.date||today();$('lDue').value=l?.due||'';$('lNote').value=l?.note||'';radio('src',l?.src||'ngoai');
 $('lNames').innerHTML=[...new Map([...L.list,...O.list].map(x=>[fold(x.who),x.who])).values()].map(w=>`<option value="${esc(w)}">`).join('');
 loanState();$('loan').showModal();$('loan').scrollTop=0;$('lWho').focus();
}
$('lAmt').addEventListener('input',e=>money(e.target));$('fLoan').addEventListener('input',loanState);
$('fLoan').onsubmit=e=>{
 e.preventDefault();const who=$('lWho').value.trim(),amount=parse($('lAmt').value),date=$('lDay').value,due=$('lDue').value,l=K.side().list.find(l=>l.id===lId),no=owing();
 if(!who)return stop1('lWho',no?'Nhập tên người hoặc nơi cho bạn vay.':'Nhập tên người vay.');
 if(!amount)return stop1('lAmt',no?'Nhập số tiền vay lớn hơn 0.':'Nhập số tiền cho vay lớn hơn 0.');
 if(!date)return stop1('lDay',no?'Chọn ngày vay.':'Chọn ngày cho vay.');
 if(due&&due<date)return stop1('lDue',`Ngày hẹn trả phải từ ${no?'ngày vay':'ngày cho vay'} trở đi.`);
 if(l&&amount<l.goc)return stop1('lAmt',`Khoản này đã ${no?'trả':'thu hồi'} ${vnd(l.goc)} tiền gốc, số tiền vay không được nhỏ hơn.`);
 if(l?.pays.length&&date>l.pays[0].date)return stop1('lDay',`Ngày vay phải trước ${K.once} đầu tiên, ${dmy(l.pays[0].date)}.`);
 const id=lId||newId(),u=undo(K.say[lId?1:0]);
 if(edit((B,j)=>{j[K.loans][id]=loanOf({who,amount,date,due,note:$('lNote').value.trim(),src:radio('src'),at:db[K.loans][id]?.at||Date.now()})})){$('loan').close();u()}
};
const payOld=()=>db[K.pays][yId];
const rest=()=>{const l=K.side().list.find(l=>l.id===yLoan);return l?l.left+(payOld()?.goc||0):0};      // gốc còn lại nếu bỏ lần trả đang sửa
function payState(){
 const g=parse($('yGoc').value)||0,i=parse($('yLai').value)||0,o=payOld(),sg=owing()?-1:1,q=radio('to')==='quy',bal=C.save.bal-(o?.to==='quy'?sg*(o.goc+o.lai):0)+(q?sg*(g+i):0);
 preview('yAfter',bal,K.side().left+(o?.goc||0)-g,owing()&&q&&g+i>0&&bal<0);
}
function openPay(k,loan,id){
 K=KD[k];const p=db[K.pays][id],F=K.form;yLoan=loan;yId=p?id:'';$('payT').textContent=(p?K.payEdit:K.pay)+': '+db[K.loans][loan].who;$('yGocL').textContent=F.goc;$('yDayL').textContent=F.pday;opts('yTo',F.to);
 $('yGoc').value=num(p?p.goc:rest());$('yLai').value=num(p?.lai||0);$('yDay').value=p?.date||today();$('yNote').value=p?.note||'';radio('to',p?.to||'quy');
 $('yLeft').textContent=`Gốc còn lại ${vnd(rest())}. Nếu mới trả một phần, sửa lại số này.`;
 payState();$('pay').showModal();$('pay').scrollTop=0;$('yGoc').focus();
}
for(const i of['yGoc','yLai'])$(i).addEventListener('input',e=>money(e.target));$('fPay').addEventListener('input',payState);
$('fPay').onsubmit=e=>{
 e.preventDefault();const goc=parse($('yGoc').value)||0,lai=parse($('yLai').value)||0,date=$('yDay').value,l=db[K.loans][yLoan],no=owing();
 if(!l){$('pay').close();return toast('Khoản vay này đã bị xóa ở máy khác.')}
 if(goc>rest())return stop1('yGoc',`Tiền gốc chỉ còn ${vnd(rest())}. Phần trả thêm hãy ghi vào ô Tiền lãi.`);
 if(!(goc+lai))return stop1('yGoc','Nhập tiền gốc hoặc tiền lãi lớn hơn 0.');
 if(!date)return stop1('yDay',`Chọn ngày ${no?'trả':'thu hồi'}.`);
 if(date<l.date)return stop1('yDay',`Ngày ${no?'trả':'thu hồi'} phải từ ngày vay, ${dmy(l.date)}, trở đi.`);
 const was=yId,clear=no&&goc===rest(),id=yId||newId(),u=undo(yId?`Đã sửa ${K.once}.`:`${K.did} ${M(goc+lai)}.`);
 if(edit((B,j)=>{j[K.pays][id]=payOf({loan:yLoan,goc,lai,date,note:$('yNote').value.trim(),to:radio('to'),at:db[K.pays][id]?.at||Date.now()})})){$('pay').close();u();if(!was)party(clear)}
};
/* ---------- Mục tiêu của quỹ ---------- */
let gBook;
function openGoal(b){gBook=b;const g=db.books[b].goal;$('goalT').textContent='Mục tiêu: '+bName(b);$('gAmt').value=g?num(g.amount):'';$('gDay').value=g?.date||'';$('gDel').hidden=!g;$('goal').showModal()}
$('gAmt').addEventListener('input',e=>money(e.target));
$('fGoal').onsubmit=e=>{e.preventDefault();const amount=parse($('gAmt').value),date=$('gDay').value;
 if(!amount){toast('Nhập số tiền mục tiêu lớn hơn 0.');return $('gAmt').focus()}
 if(edit(B=>{B[gBook].goal={amount,date}})){$('goal').close();toast('Đã lưu mục tiêu.')}};
$('gDel').onclick=()=>{const u=undo('Đã bỏ mục tiêu.');if(edit(B=>{delete B[gBook].goal})){$('goal').close();u()}};
$('fTx').onsubmit=e=>{e.preventDefault();submit()};
for(const d of document.querySelectorAll('dialog')){d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientY<r.top||e.clientX<r.left||e.clientX>r.right||e.clientY>r.bottom)d.close()}});for(const b of d.querySelectorAll('[data-close]'))b.onclick=()=>d.close()}
const vv=window.visualViewport;
// bàn phím điện thoại: bảng nhập chỉ cao bằng phần màn hình còn nhìn thấy, và ô đang gõ luôn nằm trong phần đó
function seeField(){
 const e=document.activeElement,d=e?.closest?.('dialog[open]');if(!d||!/INPUT|SELECT/.test(e.tagName))return;
 const r=(e.closest('.field')||e).getBoundingClientRect(),b=d.getBoundingClientRect(),low=Math.min(b.bottom,d.querySelector('.acts')?.getBoundingClientRect().top??b.bottom)-8;
 if(r.top<b.top+8)d.scrollTop-=b.top+8-r.top;else if(r.bottom>low)d.scrollTop+=Math.min(r.bottom-low,r.top-b.top-8);
}
if(vv){
 const k=()=>{if(vv.scale>1.01)return;const s=document.documentElement.style;s.setProperty('--kb',Math.max(0,innerHeight-vv.height-vv.offsetTop)+'px');s.setProperty('--vt',Math.max(0,vv.offsetTop)+'px');s.setProperty('--vh',vv.height+'px');seeField()};
 vv.addEventListener('resize',k);vv.addEventListener('scroll',k);
}
document.addEventListener('focusin',()=>setTimeout(seeField,60));

/* ---------- Khởi động ---------- */
load();paintYear();frame();route();
/* ---------- Nhận sổ từ máy khác ---------- */
let later=false;
const typing=()=>{const a=document.activeElement;return a&&$('app').contains(a)&&/INPUT|SELECT/.test(a.tagName)||[...$('app').querySelectorAll('form input')].some(i=>i.value!==i.defaultValue)};
function softDraw(){
 if(typing()){later=true;if(view==='lich-su')$('res').innerHTML=results();return}
 later=false;const open=$('app').querySelector('details[open] [data-edit]')?.dataset.edit;draw();
 if(open)for(const b of $('app').querySelectorAll('details [data-edit]'))if(b.dataset.edit===open){b.closest('details').open=true;break}
}
$('app').addEventListener('focusout',()=>{if(later)setTimeout(()=>{if(later)softDraw()},500)});
let pickLink=null;
$('link').addEventListener('close',()=>{pickLink?.(null);pickLink=null});
$('link').addEventListener('click',e=>{const v=e.target.closest('[data-pick]')?.dataset.pick;if(v&&pickLink){const p=pickLink;pickLink=null;$('link').close();p(v)}});
const count=d=>num(IDS.reduce((t,b)=>t+Object.keys(d.books[b].tx).length,0))+' giao dịch'+(Object.keys(d.loans).length?`, ${num(Object.keys(d.loans).length)} khoản cho vay`:'')+(Object.keys(d.debts).length?`, ${num(Object.keys(d.debts).length)} khoản vay nợ`:'');
Sync.init({normal,toast,db:()=>db,
 replace(n){if(!Object.keys(Sync.changes(db,n)).length)return;put(KEY,JSON.stringify(n));db=n;compute();softDraw();if($('sheet').open)sheetState();if($('loan').open)loanState();if($('pay').open)payState()},
 status(){const e=$('syncBox');if(e)e.innerHTML=syncBox();const t=$('syncTip');if(t)t.outerHTML=syncTip()},
 choose:(k,local,cloud)=>new Promise(ok=>{
  pickLink=ok;$('linkT').textContent=k==='first'?'Đưa sổ trên máy này lên mạng?':'Máy này và sổ chung đang khác nhau';
  $('linkP').textContent=k==='first'?`Sổ trên máy này có ${count(local)}. Đây sẽ là sổ chung cho mọi máy đăng nhập sau.`:`Sổ chung trên mạng có ${count(cloud)}. Sổ trên máy này có ${count(local)}. Chỉ giữ được một trong hai. Nếu chưa chắc, bấm Để sau rồi Sao lưu trước.`;
  $('linkB').innerHTML=k==='first'?'<button type="button" class="btn main" data-pick="local">Đưa lên làm sổ chung</button>':'<button type="button" class="btn main" data-pick="cloud">Dùng sổ chung trên mạng</button><button type="button" class="btn bad" data-pick="local">Lấy sổ máy này thay sổ chung</button>';
  $('link').showModal()})});
addEventListener('hashchange',route);
addEventListener('storage',e=>{if(e.key===KEY||e.key===null){load();softDraw()}});
let seen=today();addEventListener('visibilitychange',()=>{if(!document.hidden&&seen!==today()){seen=today();paintYear();draw()}});
let rw=innerWidth;addEventListener('resize',()=>{if(rw!==innerWidth){rw=innerWidth;drawLine()}});
navigator.storage?.persist?.().catch(()=>{});
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
}
