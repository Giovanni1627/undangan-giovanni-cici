import React,{useState,useEffect} from 'react';
import {supabase} from './supabase.js';
import {kirimRsvp,ambilBuku} from './rsvp.js';
const h=React.createElement;
// GANTI DATA DI SINI. Kosong = tampil sebagai "menyusul".
import pria from './assets/pria.jpg';
import wanita from './assets/wanita.jpg';
import g0 from './assets/g0.jpg';
import g1 from './assets/g1.jpg';
import g2 from './assets/g2.jpg';
import g3 from './assets/g3.jpg';
import g4 from './assets/g4.jpg';
const IMG={pria,wanita,g0,g1,g2,g3,g4};
const D={
 tanggal:'2027-07-18T08:00:00+07:00',
 akad:{jam:'Pukul 08.00 WIB',tempat:'Islamic Center',alamat:'Gang Baru, Kabupaten Bojonegoro, Provinsi Jawa Timur, Indonesia',maps:'https://www.google.com/maps/search/?api=1&query=Islamic+Center%2C+Gang+Baru%2C+Kabupaten+Bojonegoro%2C+Jawa+Timur%2C+Indonesia'},
 resepsi:{jam:'Pukul 09.00–13.00 WIB',tempat:'Islamic Center',alamat:'Gang Baru, Kabupaten Bojonegoro, Provinsi Jawa Timur, Indonesia',maps:'https://www.google.com/maps/search/?api=1&query=Islamic+Center%2C+Gang+Baru%2C+Kabupaten+Bojonegoro%2C+Jawa+Timur%2C+Indonesia'},
 pria:{panggil:'Giovanni',foto:IMG.pria,nama:'Giovanni Amanda Giantika,\u00a0S.E.',ortu:'Bapak Sugianto & Ibu Sri Yuliastuti, S.Sos.'},
 wanita:{panggil:'Cici',foto:IMG.wanita,nama:'Cici Dwi Jaya,\u00a0S.Pd.',ortu:'Bapak Maidi & Ibu Sriati'},
 bank:'BRI',rekening:'752201001056508',pemilik:'Giovanni Amanda Giantika',
 alamatKado:'Perum Griya Bukit Hibul Permai, No. A/8'
};
const tgl=D.tanggal?new Date(D.tanggal).toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Jakarta'}):'Tanggal menyusul';
function tamu(){let v=new URLSearchParams(location.search).get('to');if(!v&&location.hash.startsWith('#to-')){try{v=decodeURIComponent(location.hash.slice(4)).replace(/-/g,' ')}catch(e){}}return v||'Tamu Undangan'}

const P=(d,p)=>h('path',{d,...p});
const Cermin=(w,...k)=>[h('g',{key:'a'},...k),h('g',{key:'b',transform:`matrix(-1 0 0 1 ${w} 0)`},...k)];
const Gunungan=({c=''})=>h('svg',{className:'gun '+c,viewBox:'0 0 200 244','aria-hidden':true},
 P('M100 3C110 40 150 62 166 104C172 122 162 130 174 144C194 170 184 210 148 216H138V238H62V216H52C16 210 6 170 26 144C38 130 28 122 34 104C50 62 90 40 100 3Z',{fill:'currentColor'}),
 h('g',{fill:'none',style:{stroke:'var(--bg)'},strokeWidth:3.5,strokeLinecap:'round'},Cermin(200,
  P('M97 26C96 46 80 56 74 68C68 82 82 92 90 82C96 72 82 68 82 76M92 100C80 84 56 82 48 102C42 122 66 132 72 118C76 106 60 102 58 112M62 70C54 84 48 88 46 90M96 108C78 118 82 136 92 132M70 140C52 128 28 144 30 170C32 192 60 196 62 178C64 164 44 160 44 174M40 204C54 210 66 204 68 194M50 144C46 136 40 134 34 134'),
  P('M100 122C80 126 68 148 68 170V222H100M100 140C88 144 82 156 82 170V222M82 184H100M68 230H100'))),
 P('M100 30V118',{style:{stroke:'var(--bg)'},strokeWidth:2}));
const Trio=()=>h('div',{className:'trio'},h(Gunungan,{c:'side'}),h(Gunungan),h(Gunungan,{c:'side'}));
const Wayang=()=>h('svg',{viewBox:'0 0 100 160',fill:'currentColor','aria-hidden':true},
 P('M50 8C78 4 90 30 74 42C86 46 80 58 68 54L64 46L60 56L34 62L52 66L48 72L56 76V84C76 86 80 98 76 112L68 110L72 140L80 152H30L42 112L36 96C40 86 46 84 50 82V70C40 56 40 46 46 40C36 30 38 14 50 8Z'),
 P('M43 60L58 64L57 92H44Z'),P('M70 92L86 118L66 134M44 94L26 116L40 132M40 132L34 160M66 134L70 160',{fill:'none',stroke:'currentColor',strokeWidth:3}),
 P('M50 20q18-4 18 12M48 30q10-2 12 8M50 96q14 10 22 0M46 120l26 12M42 136l34 10',{fill:'none',style:{stroke:'#fffaf0'},strokeWidth:2}));
const bunga=(x,y,s)=>h('g',{key:x,transform:`translate(${x} ${y}) scale(${s})`},[0,60,120,180,240,300].map(a=>P('M0-4C-11-12-8-24 0-24C8-24 11-12 0-4Z',{key:a,transform:`rotate(${a})`,fillOpacity:.55,stroke:'currentColor'})),h('circle',{r:5}));
const Flora=({c})=>h('svg',{className:'flora '+c,viewBox:'0 0 400 90',fill:'currentColor','aria-hidden':true},Cermin(400,
 P('M0 62C40 58 50 20 100 22S160 34 196 10M0 30C30 34 56 62 96 52',{fill:'none',stroke:'currentColor',strokeWidth:1.5}),
 [[62,34,-40],[118,24,20],[150,28,-25],[24,54,65]].map(([x,y,r])=>h('ellipse',{key:x,cx:x,cy:y,rx:13,ry:5,opacity:.5,transform:`rotate(${r} ${x} ${y})`})),
 bunga(22,22,1.2),bunga(92,30,.8),bunga(166,30,.4)));
const Ukir=()=>h('svg',{className:'ukir',viewBox:'0 0 220 40',fill:'none',stroke:'currentColor',strokeWidth:1.6,'aria-hidden':true},Cermin(220,
 P('M110 30C96 30 90 12 72 12C54 12 52 34 66 34C76 34 76 22 68 23M84 17C74 0 40 6 34 22C30 34 46 36 46 27M38 16C26 14 16 22 2 20'),
 P('M110 4C102 14 102 22 110 30M98 26q-12 4-14 12q12 0 14-12',{fill:'currentColor',fillOpacity:.4})));
const S=({children,className='',id})=>h('section',{className,id},h(Flora,{c:'top'}),h(Gunungan,{c:'wm'}),h(Flora,{c:'bot'}),h('div',{className:'rv'},children,h(Ukir)));

const bag=o=>new Date(D.tanggal).toLocaleDateString('id-ID',{...o,timeZone:'Asia/Jakarta'});
function Countdown(){
 const [now,set]=useState(Date.now());useEffect(()=>{const t=setInterval(()=>set(Date.now()),1000);return()=>clearInterval(t)},[]);
 let s=D.tanggal?Math.max(0,(new Date(D.tanggal)-now)/1000|0):null;
 const v=s===null?['--','--','--','--']:[s/86400|0,(s/3600|0)%24,(s/60|0)%60,s%60];
 return h('div',{className:'cd'},['Hari','Jam','Menit','Detik'].map((l,i)=>h('div',{key:l},h('b',null,v[i]),l)));
}
function Nama({t,tag='h1'}){
 const r=React.useRef();
 useEffect(()=>{const e=r.current,fit=()=>{e.style.fontSize='';let s=parseFloat(getComputedStyle(e).fontSize);while(e.scrollWidth>e.clientWidth&&s>14)e.style.fontSize=(--s)+'px'};fit();if(document.fonts)document.fonts.load("40px 'Alex Brush'").then(fit,fit);addEventListener('resize',fit);return()=>removeEventListener('resize',fit)},[]);
 return h(tag,{ref:r,className:'nm'},t);
}
const Pasangan=()=>h('div',{className:'pasangan'},h(Nama,{t:D.pria.nama}),h('div',{className:'dan'},'&'),h(Nama,{t:D.wanita.nama}));
function Rsvp({toast}){
 const awal={nama:tamu()==='Tamu Undangan'?'':tamu(),whatsapp:'',hadir:'',jumlah:'1',ucapan:''};
 const [f,setF]=useState(awal),[list,setList]=useState([]),[kirim,setKirim]=useState(false),[info,setInfo]=useState(''),[buku,setBuku]=useState('Memuat ucapan…');
 const muat=()=>ambilBuku(supabase).then(d=>{setList(d);setBuku('')},e=>setBuku(e.message));
 useEffect(()=>{muat();const t=setInterval(muat,30000);return()=>clearInterval(t)},[]);
 const isi=(k,extra)=>({...extra,'aria-label':extra.placeholder||k,value:f[k],onChange:e=>setF({...f,[k]:e.target.value})});
 const submit=async()=>{
  setInfo('');setKirim(true);
  try{await kirimRsvp(supabase,f);setF(awal);toast('Konfirmasi berhasil terkirim');await muat()}
  catch(e){setInfo(e.message)}
  setKirim(false);
 };
 const pesan=list.filter(u=>u.ucapan||u.w);
 return h(React.Fragment,null,
  h(S,{id:'rsvp'},h('h2',null,'RSVP'),h('form',{noValidate:true,onSubmit:e=>e.preventDefault()},
   h('input',isi('nama',{placeholder:'Nama tamu',maxLength:80})),
   h('input',isi('whatsapp',{placeholder:'Nomor WhatsApp (opsional)',type:'tel',inputMode:'tel',maxLength:20})),
   h('select',isi('hadir',{placeholder:''}),h('option',{value:'',disabled:true},'Konfirmasi kehadiran'),h('option',{value:'ya'},'Hadir'),h('option',{value:'tidak'},'Tidak dapat hadir')),
   f.hadir==='ya'&&h('select',isi('jumlah',{placeholder:''}),[1,2,3,4].map(x=>h('option',{key:x,value:String(x)},x+' orang'))),
   h('textarea',isi('ucapan',{placeholder:'Ucapan dan doa',rows:4,maxLength:500})),
   info&&h('p',{role:'alert'},info),
   h('button',{type:'button',disabled:kirim,onClick:submit},kirim?'Mengirim…':'KIRIM KONFIRMASI'))),
  h(S,null,h('h2',null,'Buku Tamu'),buku&&h('p',{role:'status'},buku),pesan.length?pesan.map((u,i)=>h('article',{key:u.id||i,className:'ucap'},h('h3',null,u.nama),u.created_at&&h('small',null,new Date(u.created_at).toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})),h('p',null,u.ucapan||u.w))):!buku&&h('p',null,'Belum ada ucapan. Jadilah yang pertama mengirim doa.')));
}
function App(){
 const [open,setOpen]=useState(false),[msg,setMsg]=useState(''),[pic,setPic]=useState(null),[gift,setGift]=useState(false),[,hash]=useState(0);
 useEffect(()=>{const c=()=>hash(x=>x+1);addEventListener('hashchange',c);return()=>removeEventListener('hashchange',c)},[]);
 useEffect(()=>{document.body.style.overflow=open?'':'hidden';if(!open)return;const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.08});document.querySelectorAll('.rv').forEach(e=>o.observe(e));return()=>o.disconnect()},[open]);
 useEffect(()=>{if(!msg)return;const t=setTimeout(()=>setMsg(''),2800);return()=>clearTimeout(t)},[msg]);
 const btn=(t,fn)=>h('button',{type:'button',onClick:fn},t);
 const copy=()=>{if(!D.rekening)return setMsg('Nomor rekening belum diisi');(navigator.clipboard?navigator.clipboard.writeText(D.rekening):Promise.reject()).then(()=>setMsg('Nomor rekening disalin'),()=>setMsg('Salin manual: '+D.rekening))};
 const acara=(judul,a)=>h('div',{className:'card acara',id:judul.split(' ')[0]},h('svg',{className:'mini',viewBox:'-30 -30 60 60','aria-hidden':true},bunga(0,0,1)),h('h3',null,judul),h('div',{className:'tg'},h('span',null,bag({weekday:'long'})),h('b',null,bag({day:'2-digit'}),h('small',null,bag({year:'numeric'}))),h('span',null,bag({month:'long'}))),h('p',null,a.jam),h('p',null,h('b',null,a.tempat||'Lokasi menyusul'),h('br'),a.alamat),h('a',{className:'btn',href:a.maps,target:'_blank',rel:'noopener noreferrer'},'Lihat Lokasi'));
 const orang=(p,s)=>h('div',{className:'who'},h('div',{className:'oval '+s+(p.foto?' isi':'')},p.foto?h('img',{src:p.foto,alt:'Foto '+p.nama}):h(Wayang)),h(Nama,{t:p.nama,tag:'h3'}),h('p',null,s,' dari',h('br'),p.ortu));
 const foto=[IMG.g0,IMG.g1,IMG.g2,IMG.g3,IMG.g4];
 return h(React.Fragment,null,
 h('div',{className:'cover'+(open?' go':'')},h('div',{className:'door l'}),h('div',{className:'door r'}),h('div',{className:'inner'},h(Flora,{c:'top'}),h(Flora,{c:'bot'}),h('div',{className:'frame'}),h(Trio),h('div',null,'The Wedding of'),h(Pasangan),h(Ukir),h('p',null,tgl),h('p',null,'Kepada Yth. Bapak/Ibu/Saudara/i',h('br'),h('b',null,tamu())),btn('BUKA UNDANGAN',()=>{scrollTo(0,0);setOpen(true)}))),
 h('main',{inert:open?undefined:''},
  h(S,{id:'awal'},h(Trio),h('p',null,'The Wedding of'),h(Pasangan),h('p',null,tgl)),
  h(S,null,h('h2',null,h('i',null,'“Witing tresna jalaran saka kulina”')),h('p',null,'Cinta tumbuh karena kebersamaan. Semoga kasih ini terus bertumbuh sepanjang usia.'),h('p',null,'Pepatah Jawa')),
  h(S,{id:'mempelai'},h('h2',null,'Kedua Mempelai'),h('p',null,'Dengan memohon rahmat Tuhan, kami mengundang Anda untuk hadir di hari bahagia kami.'),orang(D.pria,'Putra'),h('h1',null,'&'),orang(D.wanita,'Putri')),
  h(S,null,h('h2',null,'Menuju Hari Bahagia'),h(Countdown)),
  h(S,null,h('h2',null,'Rangkaian Acara'),acara('Akad Nikah',D.akad),acara('Resepsi',D.resepsi)),
  h(S,null,h('h2',null,'Galeri'),h('div',{className:'gal'},foto.map((x,i)=>h('button',{key:i,className:'ph','aria-label':'Perbesar foto '+(i+1),onClick:()=>setPic(i)},h('img',{src:x,alt:'Foto kami '+(i+1)}))))),
  h(S,null,h('h2',null,'Kisah Kami'),h('div',{className:'story'},['Pertama bertemu','Menjalin kasih','Lamaran','Menuju pelaminan'].map(x=>h('div',{key:x},h('h3',null,x),'Cerita menyusul dari kedua mempelai.')))),
  h(S,null,h('h2',null,'Wedding Gift'),h('p',null,'Doa restu Anda adalah hadiah terindah. Bila ingin memberi tanda kasih, silakan lewat amplop digital.'),btn(gift?'Tutup amplop':'Buka amplop',()=>setGift(!gift)),gift&&h('div',{className:'card'},h('h3',null,D.bank||'Nama bank menyusul'),h('p',null,D.rekening||'Nomor rekening menyusul',h('br'),'a.n. '+(D.pemilik||'(pemilik rekening)')),btn('Salin nomor',copy)),gift&&h('div',{className:'card'},h('h3',null,'Kirim Kado'),h('p',null,D.alamatKado,h('br'),'Rumah Giovanni'),btn('Salin alamat',()=>(navigator.clipboard?navigator.clipboard.writeText(D.alamatKado+' (Rumah Giovanni)'):Promise.reject()).then(()=>setMsg('Alamat disalin'),()=>setMsg('Tekan lama alamat untuk menyalin'))))),
  h(Rsvp,{toast:setMsg}),
  h(S,{className:'end'},h(Gunungan),h('h2',null,'Matur Nuwun'),h('p',null,'Merupakan kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.'),h(Pasangan),btn('Kembali ke atas',()=>scrollTo({top:0,behavior:'smooth'})))),
 open&&h('nav',null,[['awal','⌂','Pembuka'],['mempelai','♡','Mempelai'],['Akad','◈','Akad'],['Resepsi','❀','Resepsi'],['rsvp','✉','RSVP']].map(([id,i,l])=>h('button',{key:id,onClick:()=>document.getElementById(id).scrollIntoView({behavior:'smooth'})},h('b',null,i),l))),
 pic!==null&&h('div',{className:'lb',role:'dialog'},h('img',{className:'besar',src:foto[pic],alt:'Foto kami '+(pic+1)}),h('div',null,btn('Sebelumnya',()=>setPic((pic+foto.length-1)%foto.length)),btn('Berikutnya',()=>setPic((pic+1)%foto.length)),btn('Tutup',()=>setPic(null)))),
 msg&&h('div',{className:'toast',role:'status'},msg));
}

export default App;
