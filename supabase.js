import {createClient} from '@supabase/supabase-js';
const url=import.meta.env.VITE_SUPABASE_URL,key=import.meta.env.VITE_SUPABASE_ANON_KEY;
const rahasia=k=>{if(k.startsWith('sb_secret_'))return true;try{return JSON.parse(atob(k.split('.')[1])).role==='service_role'}catch{return false}};
if(key&&rahasia(key))console.error('Kunci rahasia ditolak. Pakai anon/publishable key.');
export const supabase=url&&key&&!rahasia(key)?createClient(url,key):null;
