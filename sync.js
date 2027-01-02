/* Đồng bộ qua Firebase (tùy chọn). Máy nào cũng giữ bản đầy đủ trong localStorage nên mất mạng vẫn dùng được.
   Trên mạng: collection "soquy"
     thongtin        {v, name, b_<sổ>: JSON {opening, goal}}
     gd-YYYY-MM      {tx: {"<sổ>|<id>": JSON giao dịch, "loan|<id>", "pay|<id>", "debt|<id>", "repay|<id>"}}   (tháng TẠO giao dịch, lấy từ id, nên không đổi khi sửa ngày)
   Thay đổi được ghi vào "hàng chờ" trước, chỉ gỡ ra khi máy chủ đã nhận.
   Ai được đọc và ghi do Rules trong Firebase quyết định; cấu hình dưới đây không phải mật khẩu. */
const Sync=(()=>{
const CONFIG={apiKey:'AIzaSyCA2cd7Yg8DziAiiku7jF0-oq9QSAjjnSo',authDomain:'so-quy-bffe3.firebaseapp.com',projectId:'so-quy-bffe3',storageBucket:'so-quy-bffe3.firebasestorage.app',messagingSenderId:'434416183942',appId:'1:434416183942:web:1f9534d4703ec2edc97f07'};
const LINK='so-quy-dongbo',OUT='so-quy-cho',OLD='so-quy-truoc-dongbo';
const get=k=>{try{return localStorage.getItem(k)}catch{return null}},put=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v);return true}catch{return false}};

/* --- sổ <-> danh sách phẳng "tài liệu/trường" -> chuỗi --- */
const month=id=>{const t=parseInt(id.slice(0,8),36),d=new Date(t);return t>1.5e12&&t<4e12?'gd-'+d.toISOString().slice(0,7):'gd-khac'};
function flatten(db){
 const f={'thongtin/name':db.name};
 for(const[b,x]of Object.entries(db.books)){
  f['thongtin/b_'+b]=JSON.stringify({opening:x.opening,...(x.goal?{goal:x.goal}:{})});
  for(const[id,t]of Object.entries(x.tx))f[month(id)+'/'+b+'|'+id]=JSON.stringify(t);
 }
 for(const[k,o]of[['loan',db.loans],['pay',db.pays],['debt',db.debts],['repay',db.repays]])for(const[id,x]of Object.entries(o))f[month(id)+'/'+k+'|'+id]=JSON.stringify(x);
 return f;
}
function unflatten(f){
 const j={books:{},loans:{},pays:{},debts:{},repays:{}},bk=b=>j.books[b]??={opening:0,tx:{}},js=s=>{try{return JSON.parse(s)}catch{return null}};
 for(const[k,v]of Object.entries(f)){
  const i=k.indexOf('/'),n=k.slice(i+1);
  if(k==='thongtin/name')j.name=v;
  else if(k.startsWith('thongtin/b_'))Object.assign(bk(n.slice(2)),js(v)||{});
  else if(n.includes('|')){const p=n.indexOf('|'),h={loan:j.loans,pay:j.pays,debt:j.debts,repay:j.repays}[n.slice(0,p)];if(h)h[n.slice(p+1)]=js(v);else bk(n.slice(0,p)).tx[n.slice(p+1)]=js(v)}
 }
 return H.normal(j);
}
const diff=(a,b)=>{const o={};for(const k in b)if(a[k]!==b[k])o[k]=b[k];for(const k in a)if(!(k in b))o[k]=null;return o};
const merge=(f,o)=>{const r={...f};for(const k in o)o[k]===null?delete r[k]:r[k]=o[k];return r};
const changes=(a,b)=>diff(flatten(a),flatten(b)),applyTo=(db,o)=>unflatten(merge(flatten(db),o));

/* --- trạng thái --- */
let H,auth,fs,user=null,stop=null,sent={},state='off',err='';     // off | busy | live | wait | out | error
const linked=()=>get(LINK)==='1';
const queue=()=>{try{return JSON.parse(get(OUT))||{}}catch{return{}}};
const say=(s,e='')=>{if(s!==state||e!==err){state=s;err=e;H.status()}};
const why=e=>({'permission-denied':'Gmail này chưa được cho phép. Kiểm tra lại địa chỉ Gmail trong Rules của Firebase.','unavailable':'Chưa kết nối được máy chủ. Kiểm tra mạng rồi thử lại.','not-found':'Dự án Firebase chưa tạo Firestore Database.','resource-exhausted':'Đã hết lượt miễn phí hôm nay của Firebase. Sổ vẫn được lưu trên máy này.','auth/unauthorized-domain':'Chưa thêm tên miền '+location.hostname+' vào Authorized domains của Firebase.','auth/operation-not-allowed':'Chưa bật đăng nhập Google trong Firebase.','auth/configuration-not-found':'Chưa bật Authentication trong Firebase.','auth/popup-blocked':'Trình duyệt đã chặn cửa sổ đăng nhập. Hãy cho phép cửa sổ bật lên rồi thử lại.','auth/network-request-failed':'Mất mạng, chưa đăng nhập được.'}[e?.code]||'Có lỗi khi đồng bộ ('+(e?.code||e?.message||'không rõ')+').');

function push(o){
 if(!linked()||!Object.keys(o).length)return;
 put(OUT,JSON.stringify({...queue(),...o}));if(state==='live')say('wait');flush();
}
function flush(){
 if(!fs||!user||!linked()||!stop)return;
 const q=queue(),F=firebase.firestore.FieldValue,docs={},mine={};
 for(const k in q)if(sent[k]!==q[k]){const i=k.indexOf('/'),d=k.slice(0,i),n=k.slice(i+1);(docs[d]??={})[n]=q[k]===null?F.delete():q[k];mine[k]=sent[k]=q[k]}
 if(!Object.keys(mine).length)return;
 const b=fs.batch(),col=fs.collection('soquy');
 for(const d in docs)b.set(col.doc(d),d==='thongtin'?docs[d]:{tx:docs[d]},{merge:true});
 b.commit().then(()=>{
  const now=queue();for(const k in mine){if(now[k]===mine[k])delete now[k];if(sent[k]===mine[k])delete sent[k]}
  put(OUT,JSON.stringify(now));if(!Object.keys(now).length&&state==='wait')say('live');
 }).catch(e=>{for(const k in mine)if(sent[k]===mine[k])delete sent[k];say('error',why(e))});
}
const flat=snap=>{const f={};let ok=false;snap.forEach(d=>{const x=d.data();if(d.id==='thongtin'){ok=!!x.v;for(const k in x)if(k!=='v')f['thongtin/'+k]=x[k]}else for(const k in x.tx||{})f[d.id+'/'+k]=x.tx[k]});return{f,ok}};
function start(){
 if(stop)return;say('busy');
 stop=()=>{};flush();            // gửi hàng chờ trước, để ảnh chụp đầu tiên đã có thay đổi của máy này
 stop=fs.collection('soquy').onSnapshot({includeMetadataChanges:true},s=>{
  const{f,ok}=flat(s);
  if(!s.metadata.fromCache){
   if(!ok){say('error','Sổ chung trên mạng không còn. Sổ trên máy này vẫn giữ nguyên.');return}
   H.replace(unflatten(merge(f,queue())));
  }
  say(s.metadata.fromCache||Object.keys(queue()).length?'wait':'live');
 },e=>{stop=null;sent={};say('error',why(e))});
}
const blank=db=>!Object.keys(db.loans).length&&!Object.keys(db.debts).length&&Object.values(db.books).every(b=>!b.opening&&!b.goal&&!Object.keys(b.tx).length);
function upload(cloud){put(LINK,'1');put(OUT,null);push({...diff(cloud,flatten(H.db())),'thongtin/v':'2'});start()}
function useCloud(f){put(OLD,JSON.stringify(H.db()));put(LINK,'1');put(OUT,null);H.replace(unflatten(f));start()}
async function connect(){
 if(linked())return start();
 say('busy');
 try{
  const{f,ok}=flat(await fs.collection('soquy').get({source:'server'})),db=H.db();
  if(!ok){if(blank(db))return upload(f);const c=await H.choose('first',db);return c?upload(f):logout()}
  const cloud=unflatten(f);
  if(blank(db)||!Object.keys(changes(cloud,db)).length)return useCloud(f);
  const c=await H.choose('both',db,cloud);
  c==='cloud'?useCloud(f):c==='local'?upload(f):logout();
 }catch(e){const m=why(e);await auth.signOut().catch(()=>{});say('error',m)}
}
async function login(){
 if(!auth)return H.toast('Phần đồng bộ chưa tải xong. Kiểm tra mạng rồi mở lại trang.');
 try{const p=new firebase.auth.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});await auth.signInWithPopup(p)}
 catch(e){if(!/popup-closed|cancelled-popup/.test(e.code||''))say(linked()?'out':'error',why(e))}
}
async function logout(){if(stop)stop();stop=null;sent={};put(LINK,null);put(OUT,null);await auth?.signOut().catch(()=>{});say('off')}
function init(h){
 H=h;if(linked())state='busy';
 if(!window.firebase?.firestore){if(linked())say('error','Chưa tải được phần đồng bộ. Hãy mở lại trang khi có mạng.');return}
 try{
  firebase.initializeApp(CONFIG);auth=firebase.auth();auth.languageCode='vi';fs=firebase.firestore();
  if(location.hostname==='localhost'&&window.SOQUY_EMU){auth.useEmulator('http://localhost:9099',{disableWarnings:true});fs.useEmulator('localhost',8085)}
 }catch(e){auth=fs=null;return say(linked()?'error':'off',linked()?why(e):'')}
 auth.onAuthStateChanged(u=>{user=u;if(u)connect();else if(linked()){if(stop)stop();stop=null;sent={};say('out')}});
 addEventListener('online',()=>{if(state==='error'&&user&&linked()&&!stop)start();else flush()});
}
return{init,push,changes,applyTo,login,logout,linked,retry:()=>{if(user&&linked()){if(stop)stop();stop=null;sent={};start()}else login()},get state(){return state},get err(){return err},get email(){return user?.email||''},get waiting(){return Object.keys(queue()).length}};
})();
