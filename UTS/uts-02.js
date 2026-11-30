const mahasiswa = { nama: 'Siti Aminah', alamat: null};

//console.log(`Kota: ${mahasiswa.alamat ? mahasiswa.alamat.kota: 'kota tidak tercatat'}`);
console.log(`Kota: ${mahasiswa.alamat?.kota?? 'kota tidak tercatat'}`);
console.log(`Alamat: ${mahasiswa.alamat ??'Alamat tidak tercatat'}`);