// MongoDB Atlas Integration
const{useState,useEffect,useRef,Fragment}=React;
const h=(t,p,...c)=>{if(p&&typeof t=='string'){p={...p};if('class'in p){p.className=p.class;delete p.class}if('for'in p){p.htmlFor=p.for;delete p.for}}return React.createElement(t,p,...c)};
const html=htm.bind(h);

// API base URL - will be same domain when deployed to Vercel
const API_BASE = window.location.hostname === 'localhost' ? 'http://localhost:3000' : '';

const P=16,CL=['#4f46e5','#0d9488','#e8590c','#d6336c','#1c7ed6','#b7791f'];
const AKUN={nim:'240511102',name:'Fairuz Triharyadi',pw:'Papoi123'};
const DOSEN={username:'Dosen101',password:'Dosenumc',name:'Dosen Pengampu'}; // Login dosen
const SOS=[{k:'in',n:'LinkedIn',u:'https://www.linkedin.com/in/muhammad-fairuz-triharyadi-93a541369'},{k:'ig',n:'Instagram',u:'https://www.instagram.com/pailatte1'},{k:'tt',n:'TikTok',u:'https://www.tiktok.com/@payaruz'}];
const APP_NAME='PayFlow';

const fmt=ts=>new Date(ts).toLocaleString('id-ID',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
const sz=b=>b>1e6?(b/1e6).toFixed(1)+' MB':Math.max(1,Math.round(b/1e3))+' KB';
const ago=ts=>{const m=Math.floor((Date.now()-ts)/6e4);return m<1?'baru saja':m<60?m+' menit lalu':m<1440?Math.floor(m/60)+' jam lalu':Math.floor(m/1440)+' hari lalu'};
const OKX=/\.(pdf|docx|pptx|xlsx|zip|jpe?g|png|txt)$/i;

const Check=()=>html`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
const Ico=({k})=>html`<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${k=='in'?html`<path d="M4 9h3v11H4zM5.5 4a1.7 1.7 0 110 3.4 1.7 1.7 0 010-3.4zM10 9h2.9v1.6c.5-.9 1.6-1.8 3.3-1.8 3.2 0 3.8 2.1 3.8 4.9V20h-3v-5.6c0-1.3 0-3-1.800-3s-2.100 1.400-2.100 2.900V20h-3z"/>`:k=='ig'?html`<g fill="none" stroke="currentColor" stroke-width="2"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/></g><circle cx="17.2" cy="6.8" r="1.2"/>`:html`<path d="M16.500 3c.3 2.300 1.700 3.800 4 4v3c-1.500 0-2.900-.5-4-1.3V15a6 6 0 11-6-6c.3 0 .7 0 1 .1v3.200a2.900 2.900 0 102 2.700V3z"/>`}</svg>`;

// API helpers
const apiCall = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// File to base64
const toBase64 = file => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.readAsDataURL(file);
  reader.onload = () => resolve(reader.result);
  reader.onerror = error => reject(error);
});

function Typing({text}){const[n,setN]=useState(-1);
 useEffect(()=>{let iv;const t=setTimeout(()=>{iv=setInterval(()=>setN(x=>{if(x+1>=text.length)clearInterval(iv);return x+1}),32)},1900);return()=>{clearTimeout(t);clearInterval(iv)}},[text]);
 return html`<div class="bub" aria-label=${text}><span class="av">T</span>${n<0?html`<span class="dots"><span></span><span></span><span></span></span>`:html`<span>${text.slice(0,n)}${n<text.length&&html`<i class="cr"></i>`}</span>`}</div>`}

function Modal({children,onClose,wide}){useEffect(()=>{const k=e=>e.key=='Escape'&&onClose();addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[]);
 return html`<div class="ov" onClick=${e=>e.target==e.currentTarget&&onClose()}><div class=${'md'+(wide?' wide':'')} role="dialog" aria-modal="true">${children}</div></div>`}

function Login({onViewer,onDos,onMhs}){const[r,setR]=useState(null),[n,setN]=useState(''),[p,setP]=useState(''),[e,setE]=useState('');
 const goMhs=()=>n.trim()!=AKUN.nim||p!=AKUN.pw?setE('NIM atau kata sandi salah. Periksa lagi lalu coba masuk kembali.'):onMhs();
 const goDos=()=>n.trim()!=DOSEN.username||p!=DOSEN.password?setE('Username atau password dosen salah. Coba lagi.'):onDos();
 const key=ev=>ev.key=='Enter'&&(r=='m'?goMhs():r=='d'?goDos():null);
 return html`<div class="lg"><section class="art"><div class="logo"><b>P</b>${APP_NAME}</div><div><h1>Kumpulkan tugas tepat waktu, tanpa ribet.</h1>
 <div style=${{marginTop:18}}><${Typing} text="Ini website pengumpulan tugas. Pilih semester, ketuk pertemuan, dan tugasmu langsung terkirim ke dosen."/></div>
 <div class="stack"><div class="sheet s1"><i></i><i></i><i></i></div><div class="sheet s2"><i></i><i></i><i></i></div><div class="sheet s3"><i></i><i></i><i></i><span class="stamp">Terkumpul</span></div></div></div><span></span></section>
 <section class="pn"><h2>Selamat datang</h2><p>Pilih peran untuk melanjutkan.</p>
 <div class="roles"><button class="role" onClick=${onViewer}><b>Viewer</b><span>Lihat tugas tanpa bisa edit</span></button>
 <button class="role" aria-pressed=${r=='d'} onClick=${()=>setR('d')}><b>Dosen Pengampu</b><span>Masuk dengan username dan password dosen</span></button>
 <button class="role" aria-pressed=${r=='m'} onClick=${()=>setR('m')}><b>Mahasiswa</b><span>Masuk dengan NIM dan kata sandi</span></button></div>
 ${(r=='m'||r=='d')&&html`<div class="f"><label for="lN">${r=='d'?'Username':'NIM'}</label><input id="lN" autofocus ${r=='m'?'inputmode="numeric"':''} autocomplete="username" value=${n} onChange=${x=>setN(x.target.value)} onKeyDown=${key}/></div>
 <div class="f"><label for="lP">${r=='d'?'Password':'Kata sandi'}</label><input id="lP" type="password" autocomplete="current-password" value=${p} onChange=${x=>setP(x.target.value)} onKeyDown=${key}/></div>
 <div class="err" role="alert">${e}</div><button class="btn" style=${{width:'100%'}} onClick=${r=='m'?goMhs:goDos}>Masuk</button>`}</section></div>`}

function PModal({mk,p,sub,stu,dos,allSubs,onClose,onSave,onDel,onSaveNilai}){
 const[files,setFiles]=useState([]),[note,setNote]=useState(sub?sub.note||'':''),[err,setErr]=useState(''),[on,setOn]=useState(false),[busy,setBusy]=useState(false),inp=useRef();
 const[selectedSub,setSelectedSub]=useState(sub||null);
 const[nilaiInput,setNilaiInput]=useState('');
 const[editMode,setEditMode]=useState(false);
 const[savingNilai,setSavingNilai]=useState(false);
 
 // Tanggal submit - default sekarang, tapi bisa diedit mahasiswa
 const[customDate,setCustomDate]=useState(()=>{
   if(sub&&sub.tanggal){
     const d=new Date(sub.tanggal);
     return d.toISOString().slice(0,16); // Format YYYY-MM-DDTHH:MM
   }
   return new Date().toISOString().slice(0,16);
 });
 
 // Filter submissions untuk pertemuan ini
 const pertemuanSubs = allSubs.filter(s=>s.mk==mk.id&&s.p==p);
 
 useEffect(()=>{
   if(selectedSub){
     setNilaiInput(selectedSub.nilai!=null?selectedSub.nilai.toString():'');
     setEditMode(false); // Reset edit mode saat ganti mahasiswa
   }
 },[selectedSub]);
 
 const pickFiles=fl=>{setErr('');const arr=Array.from(fl);for(const f of arr){if(f.size>10485760){setErr('Ukuran berkas melebihi 10 MB. Kompres lalu coba lagi.');return}if(!OKX.test(f.name)){setErr('Format tidak didukung. Gunakan PDF, DOCX, PPTX, XLSX, ZIP, JPG, PNG, atau TXT.');return}}setFiles(prev=>[...prev,...arr])};
 const rmFile=idx=>setFiles(prev=>prev.filter((_,i)=>i!==idx));
 const save=async()=>{
   if(!sub&&files.length===0)return setErr('Pilih berkas tugas terlebih dahulu.');
   if(!customDate)return setErr('Pilih tanggal pengumpulan.');
   console.log('🕐 Custom date from input:', customDate); // DEBUG
   const tanggalISO = new Date(customDate).toISOString();
   console.log('📆 Converted to ISO:', tanggalISO); // DEBUG
   setBusy(true);
   const e=await onSave(files,note,tanggalISO);
   if(e){setErr(e);setBusy(false)}
 };
 const preview=async(f)=>{const url=URL.createObjectURL(f);window.open(url,'_blank');setTimeout(()=>URL.revokeObjectURL(url),3000)};
 const previewSub=(fileData)=>{if(fileData.data){const b64=fileData.data.split(',')[1];const bytes=atob(b64);const arr=new Uint8Array(bytes.length);for(let i=0;i<bytes.length;i++)arr[i]=bytes.charCodeAt(i);const blob=new Blob([arr],{type:fileData.type});const url=URL.createObjectURL(blob);window.open(url,'_blank');setTimeout(()=>URL.revokeObjectURL(url),3000)}};
 const dlSub=(fileData)=>{if(fileData.data){const a=document.createElement('a');a.href=fileData.data;a.download=fileData.name;document.body.appendChild(a);a.click();a.remove()}};
 
 const saveNilai=async()=>{
   const nilai=parseInt(nilaiInput);
   if(isNaN(nilai)||nilai<0||nilai>100){
     setErr('Nilai harus angka 0-100');
     return;
   }
   setSavingNilai(true);
   setErr('');
   const e=await onSaveNilai(selectedSub._id,nilai);
   setSavingNilai(false);
   if(e){
     setErr(e);
   }else{
     setSelectedSub({...selectedSub,nilai,nilaiBy:DOSEN.name,nilaiAt:new Date().toISOString()});
     setEditMode(false);
   }
 };
 
 const getGrade=n=>{
   if(n>=85)return{grade:'A',class:'grade-a'};
   if(n>=70)return{grade:'B',class:'grade-b'};
   if(n>=60)return{grade:'C',class:'grade-c'};
   return{grade:'D',class:'grade-d'}
 };
 
 // Dosen view: sidebar + detail
 if(dos){
   return html`<${Modal} wide=${true} onClose=${onClose}><div class="dh"><h2>Pertemuan ${p}</h2><p>${mk.n}, semester ${mk.s}</p></div>
   ${pertemuanSubs.length===0?html`<div class="db"><div class="empty">Belum ada tugas yang dikumpulkan untuk pertemuan ini.</div></div>`:
   html`<div class="db" style=${{padding:0}}>
     <div class="detail-layout" style=${{padding:'20px 24px'}}>
       <div class="sidebar">
         ${pertemuanSubs.map(s=>html`<div key=${s._id} class=${'sub-card'+(selectedSub&&selectedSub._id==s._id?' active':'')} onClick=${()=>setSelectedSub(s)}>
           <div class="name">${s.nama||'Mahasiswa'} ${s.nilai!=null?html`<span style=${{marginLeft:'auto',fontSize:13,fontWeight:800,color:'var(--br)'}}>🎯 ${s.nilai}</span>`:''}</div>
           <div class="meta">NIM: ${s.nim||'-'} · ${fmt(s.tanggal)}</div>
           <div class="badges">
             <span class="badge uploaded">✓ ${s.files?.length||0} file</span>
             ${s.nilai!=null?html`<span class="badge graded">Dinilai</span>`:html`<span class="badge pending">Belum dinilai</span>`}
           </div>
         </div>`)}
       </div>
       <div class="detail-panel">
         ${selectedSub?html`<div>
           <h3 style=${{margin:0,fontSize:18}}>${selectedSub.nama||'Mahasiswa'}</h3>
           <p style=${{margin:'4px 0 16px',color:'var(--mu)',fontSize:14}}>NIM: ${selectedSub.nim||'-'} · Dikumpulkan ${fmt(selectedSub.tanggal)}</p>
           
           ${selectedSub.nilai!=null?(editMode?html`<div class="nilai-input">
             <label>Edit Nilai (0-100)</label>
             <div style=${{display:'flex',gap:10,alignItems:'center',flexWrap:'wrap'}}>
               <input type="number" min="0" max="100" value=${nilaiInput} onChange=${e=>setNilaiInput(e.target.value)} placeholder="85" disabled=${savingNilai}/>
               <button class="btn" onClick=${saveNilai} disabled=${savingNilai}>${savingNilai?'Menyimpan...':'Simpan'}</button>
               <button class="btn g" onClick=${()=>{setEditMode(false);setNilaiInput(selectedSub.nilai.toString())}} disabled=${savingNilai}>Batal</button>
             </div>
             ${savingNilai&&html`<p style=${{fontSize:13,color:'var(--br)',marginTop:8}}>⏳ Sedang menyimpan nilai...</p>`}
           </div>`:html`<div class="nilai-section">
             <div class="nilai-label">Nilai Akhir</div>
             <div class="nilai-display">${selectedSub.nilai}</div>
             <span class=${'nilai-grade '+getGrade(selectedSub.nilai).class}>${getGrade(selectedSub.nilai).grade}</span>
             <p style=${{marginTop:12,fontSize:13,color:'var(--mu)'}}>Dinilai oleh ${selectedSub.nilaiBy||'Dosen'} · ${fmt(selectedSub.nilaiAt)}</p>
             <button class="btn" style=${{marginTop:12}} onClick=${()=>setEditMode(true)}>Edit Nilai</button>
           </div>`):html`<div class="nilai-input">
             <label>Berikan Nilai (0-100)</label>
             <div style=${{display:'flex',gap:10,alignItems:'center',flexWrap:'wrap'}}>
               <input type="number" min="0" max="100" value=${nilaiInput} onChange=${e=>setNilaiInput(e.target.value)} placeholder="85" disabled=${savingNilai}/>
               <button class="btn" onClick=${saveNilai} disabled=${savingNilai}>${savingNilai?'Menyimpan...':'Simpan Nilai'}</button>
             </div>
             ${savingNilai&&html`<p style=${{fontSize:13,color:'var(--br)',marginTop:8}}>⏳ Sedang menyimpan nilai...</p>`}
           </div>`}
           
           ${selectedSub.note&&html`<div style=${{background:'#f9fafb',border:'1px solid var(--ln)',borderRadius:12,padding:'12px 14px',margin:'16px 0'}}>
             <b style=${{display:'block',marginBottom:6,fontSize:13}}>Catatan dari mahasiswa:</b>
             <p style=${{margin:0,fontSize:14,color:'var(--mu)'}}>${selectedSub.note}</p>
           </div>`}
           
           <h4 style=${{margin:'20px 0 10px',fontSize:15}}>Berkas Tugas (${selectedSub.files?.length||0})</h4>
           ${selectedSub.files&&selectedSub.files.length>0?selectedSub.files.map((f,i)=>html`<div key=${i} class="file-preview">
             <div class="info">
               <div class="name">${f.name}</div>
               <div class="size">${sz(f.size)}</div>
             </div>
             <div class="actions">
               <button class="icon-btn" onClick=${()=>previewSub(f)} title="Preview">👁</button>
               <button class="icon-btn download" onClick=${()=>dlSub(f)} title="Download">⬇</button>
             </div>
           </div>`):html`<p style=${{color:'var(--mu)',fontSize:14}}>Tidak ada berkas</p>`}
         </div>`:html`<div class="detail-empty">
           <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
           <p>Pilih mahasiswa di sebelah kiri untuk melihat detail tugas</p>
         </div>`}
       </div>
     </div>
     <div class="err" role="alert" style=${{padding:'0 24px 12px'}}>${err}</div>
   </div>`}
   <div class="df"><button class="btn g" onClick=${onClose}>Tutup</button></div><//>`
 }
 
 // Mahasiswa view: upload form
 return html`<${Modal} onClose=${onClose}><div class="dh"><h2>Pertemuan ${p}</h2><p>${mk.n}, semester ${mk.s}</p></div><div class="db">
 ${sub&&sub.files&&sub.files.length>0?html`<div class="cur"><b>${sub.files.length} berkas terkumpul</b><br/><small>dikumpulkan ${fmt(sub.tanggal)}</small>${sub.note&&html`<br/>Catatan: ${sub.note}`}
   ${sub.nilai!=null?html`<div class="nilai-section" style=${{marginTop:16}}>
     <div class="nilai-label">Nilai Kamu</div>
     <div class="nilai-display">${sub.nilai}</div>
     <span class=${'nilai-grade '+getGrade(sub.nilai).class}>${getGrade(sub.nilai).grade}</span>
   </div>`:''}
   <div style=${{marginTop:12,display:'flex',flexDirection:'column',gap:8}}>${sub.files.map((f,i)=>html`<div key=${i} class="file-preview">
     <div class="info"><div class="name">${f.name}</div><div class="size">${sz(f.size)}</div></div>
     <div class="actions">
       <button class="icon-btn" onClick=${()=>previewSub(f)}>👁</button>
       <button class="icon-btn download" onClick=${()=>dlSub(f)}>⬇</button>
     </div>
   </div>`)}</div></div>`:sub?html`<div class="cur">Berkas belum diupload</div>`:!stu&&html`<div class="cur">Belum ada tugas yang dikumpulkan untuk pertemuan ini.</div>`}
 ${stu&&html`<div class="f"><label>${sub?'Tambah berkas (opsional)':'Berkas tugas (bisa lebih dari 1)'}</label>
  ${files.length>0?html`<div style=${{display:'flex',flexDirection:'column',gap:8,marginBottom:10}}>${files.map((f,i)=>html`<div key=${i} class="file"><span>${f.name}, ${sz(f.size)}</span><button aria-label="Preview" onClick=${()=>preview(f)} style=${{marginLeft:8,fontSize:16}}>👁</button><button aria-label="Hapus" onClick=${()=>rmFile(i)}>×</button></div>`)}</div>`:null}
  <div class=${'drop'+(on?' on':'')} tabIndex="0" role="button" onClick=${()=>inp.current.click()} onKeyDown=${e=>(e.key=='Enter'||e.key==' ')&&(e.preventDefault(),inp.current.click())}
   onDragOver=${e=>{e.preventDefault();setOn(true)}} onDragLeave=${()=>setOn(false)} onDrop=${e=>{e.preventDefault();setOn(false);pickFiles(e.dataTransfer.files)}}><b>Pilih berkas</b> atau seret ke sini<br/><small>Bisa lebih dari 1 file · PDF, DOCX, PPTX, XLSX, ZIP, JPG, PNG, TXT · Max 10 MB/file</small></div>
  <input type="file" multiple hidden ref=${inp} accept=".pdf,.docx,.pptx,.xlsx,.zip,.jpg,.jpeg,.png,.txt" onChange=${e=>{pickFiles(e.target.files);e.target.value=''}}/></div>
 <div class="f"><label for="pk">Catatan untuk dosen (opsional)</label><textarea id="pk" rows="2" value=${note} onChange=${e=>setNote(e.target.value)}></textarea></div>
 <div class="f"><label for="dt">Tanggal & waktu pengumpulan</label><input id="dt" type="datetime-local" value=${customDate} onChange=${e=>setCustomDate(e.target.value)}/><small style=${{display:'block',marginTop:4,color:'var(--mu)',fontSize:12}}>💡 Bisa diubah sesuai waktu kamu kumpulkan tugas</small></div>`}
 <div class="err" role="alert">${err}</div></div>
 <div class="df" style=${{flexWrap:'wrap'}}>${stu&&sub&&html`<button class="btn r" style=${{marginRight:'auto'}} onClick=${onDel}>Hapus</button>`}<button class="btn g" onClick=${onClose}>Tutup</button>${stu&&html`<button class="btn" disabled=${busy} onClick=${save}>Simpan</button>`}</div><//>`}

function MkModal({sem,onClose,onAdd}){const[n,setN]=useState(''),[s,setS]=useState(sem),[e,setE]=useState('');
 return html`<${Modal} onClose=${onClose}><div class="dh"><h2>Tambah mata kuliah</h2><p>Langsung tersedia 16 pertemuan.</p></div><div class="db">
 <div class="f"><label for="mn">Nama mata kuliah</label><input id="mn" autofocus placeholder="Contoh: Struktur Data" value=${n} onChange=${x=>setN(x.target.value)}/></div>
 <div class="f"><label for="ms">Semester</label><select id="ms" value=${s} onChange=${x=>setS(+x.target.value)}>${[1,2,3,4,5,6,7,8].map(k=>html`<option key=${k} value=${k}>Semester ${k}</option>`)}</select></div><div class="err" role="alert">${e}</div></div>
 <div class="df"><button class="btn g" onClick=${onClose}>Batal</button><button class="btn" onClick=${()=>n.trim()?onAdd(n.trim(),s):setE('Nama mata kuliah wajib diisi.')}>Tambah</button></div><//>`}

function Comments({list,stu,onAdd,onDel}){const[name,setName]=useState(stu?AKUN.name:''),[text,setText]=useState(''),[e,setE]=useState(''),[cooldown,setCooldown]=useState(0);
 
 // ===== FILTER KATA KASAR - WORD BOUNDARY BASED =====
 const badWords=[
   'kontol','memek','ngentot','jembut','bangsat','bajingan','anjing','goblok','tolol','idiot','brengsek','asu','kampret','taik','keparat','monyet','perek','lonte','pelacur','bego','dungu','sampah',
   'pepek','puki','coli','colmek','kimak','eek','entot','sundal','anjir','njir','bangke','silit','pantek','kntl','itil','ajg','mmk',
   'perkosa','pemerkosa','perkosaan','lecehkan','pelecehan','cabul','pencabulan','rudapaksa','sodomi','pedofil','pedofilia','incest',
   'meraba','sange','nafsu','birahi','desah','orgasme','orgasm','onani','masturbasi','bokep','pornografi','porno','telanjang','bugil','sexx',
   'molest','molestation','grooming','sexting','nudes','mesum','selingkuh','zinah','berzina',
   'suicide','racist','rasisme','homophobia','transphobia','islamophobia','diskriminasi','teror','teroris','radikalisasi',
   'narkoba','drugs','sabu','marijuana','heroin','kokain','ekstasi','meth','overdosis','madat','opium','morphin',
   'fuck','fucking','motherfucker','bitch','asshole','bastard','dick','dickhead','cunt','shit','bullshit','dumbass','retard','stfu','gtfo',
   'rape','rapist','molest','pedophile','pedo','incest','grooming','porn','xxx','horny','orgasm','masturbate',
   'racist','nazi','fascist','terrorist','bomb','shoot','murder','genocide','drugs','cocaine','heroin','meth',
   'lotnok','koontooll','k0nt0l','kntol','koontol','kontoll','kontolll','memekk','m3m3k','ng3nt0t','b4ngs4t','g0bl0k','t0l0l',
   'sh1t','b1tch','a55h0le','p0rn','s3x','r4p3','k1ll'
 ];
 
 const allowList=['rangga','angga','jangga','mangga','tangga','halo','hello','hai','baik','bahagia','menabung','nabung','tabung','sholat','solat','salat','barudak','goreng','keren','kerja','paksa','dipaksa','memaksa','habibi','habib','nabi','sahabat','idaman','ideal','video','audio','stadium','makan','minangkabau'];
 
 const normalizeWord=w=>w.toLowerCase().replace(/4/g,'a').replace(/1/g,'i').replace(/3/g,'e').replace(/0/g,'o').replace(/5/g,'s').replace(/7/g,'t').replace(/8/g,'b').replace(/@/g,'a').replace(/\$/g,'s').replace(/(.)\1+/g,'$1');
 
 const tokenize=t=>{const tokens=t.toLowerCase().split(/[\s,.!?;:]+/).filter(w=>w.length>0);return tokens.flatMap(tk=>{const m=tk.match(/^([a-z@\$]+)(\d*)$/i);if(m&&m[2])return[m[1]];return[tk]})};
 
 const detectSpaced=t=>{const m=t.match(/\b([a-z])[\s.]+([a-z])[\s.]+([a-z])[\s.]+([a-z])[\s.]*([a-z])?[\s.]*([a-z])?[\s.]*([a-z])?\b/gi);if(!m)return null;for(const x of m){const c=x.replace(/[\s.]+/g,'').toLowerCase();const n=normalizeWord(c);if(badWords.includes(n))return n}return null};
 
 const hasBadWord=t=>{const words=tokenize(t);for(const w of words){if(allowList.includes(w))continue;const n=normalizeWord(w);if(badWords.includes(n))return true}if(detectSpaced(t))return true;const phrases=['bunuh diri','perbuatan cabul','mati aja','membunuh diri','sexual harassment','hate speech','dick pic','open bo','body shaming','wanita panggilan','kill yourself','free sex','one night stand'];for(const p of phrases)if(t.toLowerCase().includes(p))return true;return false};
 // ===== END FILTER =====
 
 useEffect(()=>{if(cooldown>0){const t=setTimeout(()=>setCooldown(c=>c-1),1000);return()=>clearTimeout(t)}},[cooldown]);
 const send=()=>{
   if(cooldown>0)return setE(`Tunggu ${cooldown} detik sebelum mengirim komentar lagi.`);
   if(!name.trim()||!text.trim())return setE('Nama dan komentar wajib diisi.');
   if(hasBadWord(name)||hasBadWord(text))return setE('Komentar mengandung kata tidak pantas. Gunakan bahasa yang sopan.');
   onAdd(name.trim(),text.trim());setText('');setE('');setCooldown(30)
 };
 return html`<section class="cm"><h2>Komentar</h2><p class="cs">Tinggalkan pesan atau saran untuk website ini.</p>
 <div class="two"><div class="f"><label for="cn">Nama</label><input id="cn" maxLength="40" value=${name} onChange=${x=>setName(x.target.value)}/></div></div>
 <div class="f"><label for="ct">Komentar</label><textarea id="ct" rows="3" maxLength="400" value=${text} onChange=${x=>setText(x.target.value)}></textarea></div>
 <div style=${{display:'flex',gap:12,alignItems:'center'}}><button class="btn" onClick=${send}>Kirim komentar</button><span class="err" role="alert" style=${{margin:0}}>${e}</span></div>
 <div class="cl">${list.length?list.slice().sort((a,b)=>b.at-a.at).map(c=>html`<div class="ci" key=${c._id}><span class="av" style=${{background:CL[c.name.length%6]}}>${c.name[0].toUpperCase()}</span><div style=${{flex:1}}><b>${c.name}</b><small>${ago(c.at)}</small><p>${c.text}</p></div>${stu&&html`<button class="x" aria-label="Hapus komentar" onClick=${()=>confirm('Hapus komentar ini?')&&onDel(c._id)}>×</button>`}</div>`):html`<p class="cs">Belum ada komentar. Jadilah yang pertama.</p>`}</div></section>`}


function App(){
 const[session,setSession]=useState(null);
 const[subs,setSubs]=useState([]);
 const[comments,setComments]=useState([]);
 const[mk,setMk]=useState([
   {id:1,s:1,n:'Pengantar Teknologi Informasi',c:0},
   {id:2,s:1,n:'Matematika Dasar',c:1},
   {id:3,s:1,n:'Bahasa Inggris',c:2},
   {id:4,s:2,n:'Algoritma dan Pemrograman',c:3},
   {id:5,s:2,n:'Basis Data',c:4}
 ]);
 const[sem,setSem]=useState(1);
 const[modal,setModal]=useState(null);
 const[ts,setTs]=useState([]);
 const[loading,setLoading]=useState(true);

 // Load submissions, mata kuliah, and comments from MongoDB
 useEffect(()=>{
   const loadData=async()=>{
     try{
       const [subsData, mkData, commentsData]=await Promise.all([
         apiCall('/api/submissions'),
         apiCall('/api/matakuliah'),
         apiCall('/api/comments')
       ]);
       setSubs(subsData);
       if(mkData.length>0){
         setMk(mkData.map(m=>({id:m._id,s:m.s,n:m.n,c:m.c||0})));
       }
       setComments(commentsData);
     }catch(e){
       console.error('Failed to load data:',e);
     }finally{
       setLoading(false);
     }
   };
   loadData();
 },[]);

 const subOf=(m,p)=>subs.find(s=>s.mk==m&&s.p==p);
 const mkOf=i=>mk.find(m=>m.id==i);
 
 const notify=(title,body,kind='ok')=>{const id=Math.random();setTs(t=>[...t,{id,title,body,kind}]);setTimeout(()=>setTs(t=>t.filter(x=>x.id!=id)),4800)};
 const ok=(a,b)=>session&&session.role=='mhs'&&notify(a,b);
 
 const saveSub=async(m,p,files,note,tanggal)=>{
   console.log('💾 saveSub called with tanggal:', tanggal); // DEBUG
   try{
     const filesData=[];
     for(const file of files){
       const data=await toBase64(file);
       filesData.push({name:file.name,size:file.size,type:file.type,data});
     }
     
     const ex=subOf(m,p);
     const finalTanggal = tanggal || new Date().toISOString();
     console.log('📅 Final tanggal yang akan disave:', finalTanggal); // DEBUG
     
     if(ex){
       // Update existing
       const updatedFiles=[...(ex.files||[]),...filesData];
       await apiCall('/api/submissions',{
         method:'POST',
         body:JSON.stringify({...ex,files:updatedFiles,note,mk:m,p,tanggal:finalTanggal})
       });
     }else{
       // Create new
       await apiCall('/api/submissions',{
         method:'POST',
         body:JSON.stringify({mk:m,p,files:filesData,note,nim:AKUN.nim,nama:AKUN.name,tanggal:finalTanggal})
       });
     }
     
     // Reload submissions
     const data=await apiCall('/api/submissions');
     setSubs(data);
     setModal(null);
     ok(ex?'Perubahan disimpan':'Tugas berhasil dikumpulkan',mkOf(m).n+', pertemuan '+p);
   }catch(e){
     console.error('❌ Error saveSub:', e); // DEBUG
     return'Gagal menyimpan ke database. Coba lagi.';
   }
 };
 
 const del=async d=>{
   if(d.k=='sub'){
     try{
       await apiCall('/api/delete-submission',{method:'DELETE',body:JSON.stringify({id:d.id})});
       const data=await apiCall('/api/submissions');
       setSubs(data);
       ok('Pengumpulan dihapus','Berkas sudah dihapus dari pertemuan ini.');
     }catch(e){
       notify('Gagal menghapus','Coba lagi.','err');
     }
   }else{
     // Delete mata kuliah from MongoDB
     try{
       await apiCall('/api/matakuliah',{method:'DELETE',body:JSON.stringify({id:d.id})});
       const toDelete=subs.filter(x=>x.mk==d.id);
       for(const s of toDelete){
         try{await apiCall('/api/delete-submission',{method:'DELETE',body:JSON.stringify({id:s._id})})}catch(e){}
       }
       setMk(m=>m.filter(x=>x.id!=d.id));
       const data=await apiCall('/api/submissions');
       setSubs(data);
       ok('Mata kuliah dihapus','Beserta semua tugas di dalamnya.');
     }catch(e){
       notify('Gagal menghapus MK','Coba lagi.','err');
     }
   }
   setModal(null);
 };

 const addComment=async(name,text)=>{
   try{
     await apiCall('/api/comments',{method:'POST',body:JSON.stringify({name,text})});
     const data=await apiCall('/api/comments');
     setComments(data);
     ok('Komentar terkirim','Terima kasih sudah memberi masukan.');
   }catch(e){
     notify('Gagal mengirim komentar','Coba lagi.','err');
   }
 };

 const delComment=async(id)=>{
   try{
     await apiCall('/api/comments',{method:'DELETE',body:JSON.stringify({id})});
     const data=await apiCall('/api/comments');
     setComments(data);
   }catch(e){
     notify('Gagal menghapus komentar','Coba lagi.','err');
   }
 };
 
 const saveNilai=async(subId,nilai)=>{
   try{
     await apiCall('/api/nilai',{
       method:'POST',
       body:JSON.stringify({subId,nilai,nilaiBy:DOSEN.name})
     });
     // Reload submissions
     const data=await apiCall('/api/submissions');
     setSubs(data);
     notify('Nilai berhasil disimpan',`Nilai ${nilai} telah tersimpan`);
     return null; // Success, no error
   }catch(e){
     notify('Gagal menyimpan nilai','Terjadi kesalahan. Coba lagi.','err');
     return'Gagal menyimpan nilai. Coba lagi.';
   }
 };
 
 const T=html`<div class="tsts" aria-live="polite">${ts.map(t=>html`<div class=${'ts '+t.kind} key=${t.id}><span class="ti">${t.kind=='err'?'!':html`<${Check}/>`}</span><div><b>${t.title}</b><span>${t.body}</span></div><i></i></div>`)}</div>`;
 
 if(loading)return html`<div style=${{display:'flex',justifyContent:'center',alignItems:'center',height:'100vh'}}>Loading...</div>`;
 
 if(!session)return html`<${Fragment}><${Login} onViewer=${()=>setSession({role:'viewer'})} onDos=${()=>{setSession({role:'dos',name:DOSEN.name});notify('Berhasil masuk','Selamat datang, '+DOSEN.name+'.')}} onMhs=${()=>{setSession({role:'mhs'});notify('Berhasil masuk','Selamat datang kembali, '+AKUN.name.split(' ')[0]+'.')}}/>${T}<//>`;
 
 const list=mk.filter(m=>m.s==sem);
 const cnt=k=>subs.filter(x=>{const m=mkOf(x.mk);return m&&m.s==k}).length;
 const viewer=session.role=='viewer';
 const stu=session.role=='mhs';
 const dosen=session.role=='dos';
 const roleLabel=viewer?'Viewer':dosen?session.name||'Dosen':AKUN.name;
 
 return html`<${Fragment}><header><div class="wrap bar"><div class="logo"><b>P</b>${APP_NAME}</div><div class="who">${dosen&&html`<span class="user-badge"><span class="dot"></span>Login sebagai Dosen</span>`}<span>${roleLabel}</span><button class="btn g sm" onClick=${()=>setSession(null)}>Keluar</button></div></div></header>
 <main class="wrap"><section class="top"><h1>${stu?'Halo, '+AKUN.name.split(' ')[0]:viewer?'Dashboard Viewer':'Dashboard Dosen'}</h1>
 <p>${subs.length} tugas sudah dikumpulkan. ${stu?'Pilih semester, lalu ketuk nomor pertemuan untuk mengumpulkan tugas.':viewer?'Lihat tugas yang sudah dikumpulkan mahasiswa.':'Pilih semester, lalu ketuk nomor pertemuan yang berwarna untuk melihat dan memberikan nilai tugas mahasiswa.'}</p>
 <${Typing} text="Ini website pengumpulan tugas. Kumpulkan, cek, dan unduh tugas kuliah dengan mudah, semua dalam satu halaman."/></section>
 <nav class="sems">${[1,2,3,4,5,6,7,8].map(k=>html`<button key=${k} class="sem" aria-pressed=${sem==k} onClick=${()=>setSem(k)}>Semester ${k}${cnt(k)?html` <em>${cnt(k)}</em>`:''}</button>`)}</nav>
 <div class="grid">${list.length?list.map((m,i)=>{const n=subs.filter(s=>s.mk==m.id).length;return html`<section key=${m.id} class="mk" style=${{['--c']:CL[m.c],['--i']:i}}><div class="mh"><div><h3>${m.n}</h3><span>Semester ${m.s}</span></div>${stu&&html`<button class="x" aria-label=${'Hapus '+m.n} onClick=${()=>confirm('Yakin ingin hapus mata kuliah ini?')&&del({k:'mk',id:m.id})}>×</button>`}</div><div class="ps">${Array.from({length:P},(_,i)=>{const p=i+1,s=subOf(m.id,p),on=!!s;return html`<button key=${p} class=${'p'+(on?' on':'')} aria-label=${'Pertemuan '+p+(on?' (sudah ada tugas)':'')} onClick=${()=>setModal({t:'p',mk:m,p})}>${p}${on&&html`<${Check}/>`}</button>`})}</div>${n?html`<small class="inf" style=${{display:'block',marginTop:8,color:'var(--mu)',fontSize:13}}>${n} tugas sudah dikumpulkan</small>`:null}</section>`}):html`<p class="empty"><b>Belum ada mata kuliah di semester ${sem}</b>${stu?'Klik tombol di bawah untuk menambahkan mata kuliah.':'Mata kuliah akan muncul setelah mahasiswa menambahkannya.'}</p>`}</div>
 ${stu&&html`<button class="btn" style=${{marginTop:24}} onClick=${()=>setModal({t:'mk',sem})}>+ Tambah mata kuliah</button>`}
 ${modal&&modal.t=='p'&&html`<${PModal} mk=${modal.mk} p=${modal.p} sub=${subOf(modal.mk.id,modal.p)} stu=${stu} dos=${dosen} allSubs=${subs} onClose=${()=>setModal(null)} onSave=${(f,n,t)=>saveSub(modal.mk.id,modal.p,f,n,t)} onDel=${()=>confirm('Yakin ingin hapus?')&&del({k:'sub',id:subOf(modal.mk.id,modal.p)._id})} onSaveNilai=${saveNilai}/>`}
 ${modal&&modal.t=='mk'&&html`<${MkModal} sem=${modal.sem} onClose=${()=>setModal(null)} onAdd=${async(n,s)=>{const newMk={s,n,c:Math.floor(Math.random()*CL.length)};try{const result=await apiCall('/api/matakuliah',{method:'POST',body:JSON.stringify(newMk)});setMk(m=>[...m,{id:result._id,s:result.s,n:result.n,c:result.c}]);setModal(null);notify('Mata kuliah ditambahkan',n)}catch(e){notify('Gagal menambah MK','Coba lagi.','err')}}}/>`}
 <${Comments} list=${comments} stu=${stu} onAdd=${addComment} onDel=${delComment}/>
 </main><footer><div class="wrap fo"><div><div class="logo" style=${{marginBottom:8}}><b>P</b>${APP_NAME}</div><small>Website pengumpulan tugas kuliah oleh ${AKUN.name.split(' ')[0]}</small></div><div class="soc">${SOS.map(x=>html`<a key=${x.k} href=${x.u} target="_blank" rel="noopener" aria-label=${x.n}><${Ico} k=${x.k}/></a>`)}</div></div></footer>${T}<//>`;
}

ReactDOM.render(html`<${App}/>`,document.getElementById('root'));
