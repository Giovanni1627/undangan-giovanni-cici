import React,{useState,useEffect} from 'react';
import {supabase} from './supabase.js';
const h=React.createElement;
export default function Admin(){
 const [user,setUser]=useState(null),[email,setEmail]=useState(''),[pass,setPass]=useState(''),[rekap,setRekap]=useState(null),[info,setInfo]=useState('');
 useEffect(()=>{if(!supabase)return;const {data}=supabase.auth.onAuthStateChange((e,s)=>setUser(s?.user||null));return()=>data.subscription.unsubscribe()},[]);
 const admin=user?.app_metadata?.role==='admin';
 const muat=async()=>{setInfo('Memuat…');const {data,error}=await supabase.from('rekap_rsvp').select('*').single();setRekap(data);setInfo(error?'Rekap gagal dimuat.':'')};
 useEffect(()=>{setRekap(null);if(admin)muat()},[user?.id,admin]);
 const masuk=async()=>{const {error}=await supabase.auth.signInWithPassword({email,password:pass});setInfo(error?'Email atau kata sandi salah.':'')};
 const input=(type,v,set,label)=>h('input',{type,value:v,placeholder:label,'aria-label':label,onChange:e=>set(e.target.value)});
 let isi;
 if(!supabase)isi=h('p',null,'Database belum dikonfigurasi.');
 else if(!user)isi=h('div',null,input('email',email,setEmail,'Email admin'),input('password',pass,setPass,'Kata sandi'),h('button',{onClick:masuk},'Masuk'));
 else isi=h('div',null,!admin&&h('p',null,'Akun ini bukan admin.'),
  rekap&&[['total_konfirmasi','Total konfirmasi'],['total_hadir','Total hadir'],['total_tidak_hadir','Total tidak hadir'],['total_orang','Jumlah orang hadir']].map(([k,l])=>h('article',{key:k,className:'ucap'},h('h3',null,rekap[k]),h('p',null,l))),
  admin&&h('button',{onClick:muat},'Muat ulang'),h('button',{onClick:()=>supabase.auth.signOut()},'Keluar'));
 return h('main',null,h('section',null,h('h2',null,'Rekap RSVP'),isi,info&&h('p',{role:'alert'},info)));
}
