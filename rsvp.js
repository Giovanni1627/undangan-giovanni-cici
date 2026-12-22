const perlu=db=>{if(!db)throw Error('Database belum dikonfigurasi.')};
export function siapkan(f){
 const nama=f.nama.trim(),wa=f.whatsapp.trim(),ucapan=f.ucapan.trim(),hadir=f.hadir==='ya',jumlah=hadir?Number(f.jumlah):0;
 if(!nama||nama.length>80)throw Error('Nama wajib diisi (maksimal 80 karakter).');
 if(wa&&!/^[+0-9 ()-]{8,20}$/.test(wa))throw Error('Nomor WhatsApp tidak valid.');
 if(f.hadir!=='ya'&&f.hadir!=='tidak')throw Error('Pilih konfirmasi kehadiran.');
 if(hadir&&![1,2,3,4].includes(jumlah))throw Error('Jumlah tamu harus 1 sampai 4.');
 if(ucapan.length>500)throw Error('Ucapan maksimal 500 karakter.');
 return {nama,whatsapp:wa||null,hadir,jumlah,ucapan};
}
export async function kirimRsvp(db,f){
 const data=siapkan(f);perlu(db);
 const {error}=await db.from('rsvp').insert(data);
 if(error)throw Error('Gagal terkirim. Silakan coba lagi.');
}
export async function ambilBuku(db){
 perlu(db);
 const {data,error}=await db.from('buku_tamu').select('nama,ucapan,created_at').order('created_at',{ascending:false}).limit(100);
 if(error)throw Error('Buku tamu belum bisa dimuat.');
 return data;
}
