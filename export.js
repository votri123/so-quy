/* Tạo file Excel/CSV ngay trong trình duyệt, không cần thư viện. */
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const dmy=d=>d.split('-').reverse().join('/');
/* tabs: [{name,head,rows,foot}], mỗi bảng là một trang tính; với CSV thì nối nhau, cách một dòng trống */
function toCsv(tabs){
 const cell=v=>{if(v?.d)return dmy(v.d);if(typeof v==='number')return String(v);if(/^[=+\-@\t\r]/.test(v))v="'"+v;return /[",\r\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
 return '\ufeff'+tabs.map(({name,head,rows,foot},i)=>[...(i?[[name]]:[]),head,...rows,...foot].map(r=>r.map(cell).join(',')).join('\r\n')).join('\r\n\r\n');
}
function toXlsx(tabs){
 const X='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n',M='http://schemas.openxmlformats.org/',S=M+'spreadsheetml/2006/main',R=M+'officeDocument/2006/relationships',P=M+'package/2006/';
 const clean=s=>esc(s.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]/g,''));
 // kiểu ô: 0 thường, 1 tiêu đề, 2 ngày, 3 tiền, 4 chữ đậm, 5 tiền đậm
 const row=(r,i,b)=>`<row r="${i}">`+r.map((v,c)=>{const ref=`r="${String.fromCharCode(65+c)}${i}"`;
  if(v==='')return'';
  if(v.d){const[y,m,d]=v.d.split('-').map(Number);return`<c ${ref} s="2"><v>${Date.UTC(y,m-1,d)/864e5+25569}</v></c>`}
  if(typeof v==='number')return`<c ${ref} s="${b?5:3}"><v>${v}</v></c>`;
  return`<c ${ref} t="inlineStr" s="${b===2?1:b?4:0}"><is><t xml:space="preserve">${clean(v)}</t></is></c>`}).join('')+'</row>';
 const sheet=({head,rows,foot,w})=>{let i=1;const body=row(head,i++,2)+rows.map(r=>row(r,i++,0)).join('')+(i++,foot.map(r=>row(r,i++,1)).join(''));return`<worksheet xmlns="${S}"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${head.map((_,c)=>w?.[c]??[13,16,18,40,26,30][c]??20).map((w,c)=>`<col min="${c+1}" max="${c+1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>${body}</sheetData></worksheet>`};
 const files={
 '[Content_Types].xml':`<Types xmlns="${P}content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>${tabs.map((_,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`,
 '_rels/.rels':`<Relationships xmlns="${P}relationships"><Relationship Id="rId1" Type="${R}/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
 'xl/workbook.xml':`<workbook xmlns="${S}" xmlns:r="${R}"><sheets>${tabs.map((t,i)=>`<sheet name="${clean(t.name)}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets></workbook>`,
 'xl/_rels/workbook.xml.rels':`<Relationships xmlns="${P}relationships">${tabs.map((_,i)=>`<Relationship Id="rId${i+1}" Type="${R}/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('')}<Relationship Id="rId${tabs.length+1}" Type="${R}/styles" Target="styles.xml"/></Relationships>`,
 'xl/styles.xml':`<styleSheet xmlns="${S}"><numFmts count="1"><numFmt numFmtId="164" formatCode="dd/mm/yyyy"/></numFmts><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFFFD84A"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="6">${[[0,0,0],[0,1,2],[164,0,0],[3,0,0],[0,1,0],[3,1,0]].map(([n,f,l])=>`<xf numFmtId="${n}" fontId="${f}" fillId="${l}" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1"/>`).join('')}</cellXfs></styleSheet>`,
 ...Object.fromEntries(tabs.map((t,i)=>[`xl/worksheets/sheet${i+1}.xml`,sheet(t)]))};
 return zip(Object.entries(files).map(([n,t])=>[n,X+t]));
}
/* đóng gói .zip không nén, đủ cho định dạng .xlsx */
function zip(files){
 const T=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0});
 const enc=new TextEncoder(),parts=[],dir=[];let off=0,dl=0;
 const le=a=>{const b=new Uint8Array(a.reduce((s,x)=>s+x[1],0)),v=new DataView(b.buffer);let p=0;for(const[n,w]of a){w===2?v.setUint16(p,n,true):v.setUint32(p,n,true);p+=w}return b};
 for(const[name,text]of files){
  const n=enc.encode(name),d=enc.encode(text);let c=~0;for(const x of d)c=T[(c^x)&255]^(c>>>8);c=~c>>>0;
  const h=[[20,2],[0x800,2],[0,2],[0,2],[33,2],[c,4],[d.length,4],[d.length,4],[n.length,2],[0,2]];
  parts.push(le([[0x04034b50,4],...h]),n,d);
  dir.push(le([[0x02014b50,4],[20,2],...h,[0,2],[0,2],[0,2],[0,4],[off,4]]),n);
  off+=30+n.length+d.length;dl+=46+n.length;
 }
 return new Blob([...parts,...dir,le([[0x06054b50,4],[0,2],[0,2],[files.length,2],[files.length,2],[dl,4],[off,4],[0,2]])],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
}
/* iPhone mở từ màn hình chính thì dùng bảng Chia sẻ, còn lại tải thẳng */
async function saveFile(data,filename){
 const f=new File([data],filename,{type:data.type});
 if(navigator.standalone&&navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});return true}catch(e){if(e.name==='AbortError')return false}}
 const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);return true;
}
