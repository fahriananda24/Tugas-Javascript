// === Sturktur Data JavaScript === //
// == Struktur data adakah cara kita menyimoan dan mengatur data == //
// contoh : rak buku, lemari, atau daftar antrian //

// == struktur data javascript terdiri dari 2 yaitu == //
// 1. Array //
// 2. Object //

// === Array === //
// == Array adalah stuktur data yang digunakan untuk menyimpan sekumpulan data dalam saatu variable == //
// Contoh : Daftar Nama, daftar angka, daftar barang
// index array dimulai dari 0
var hewan = ['Ayam', 'Bebek', 'Kambing'];
let teman = ['Zikri', 'Fadli', 'Fadel', 'Fahri'];
// console.log(hewan);
// console.log(teman);

// Ini adalah cara menambahkan data di sebuah array
// teman.push("rahman");
// console.log(teman)

// ini adalah cara menghapus data di sebuah array
// hewan.pop()
// console.log(hewan);

// ini adalah cara menghapus tanpa menggunakan lifo sesuai dengan urutan index dan jumlah data
// teman.splice(1,2);
// console.log(teman);

// Array FIlter digunakan unuk memfilter apa saja yang akan ditampilkan dalam sebuah array //
// let angka = [1, 2, 3, 4, 5, 6, 7, 8, 9]

// genap = angka.filter((item) =>{
//     return item  % 2 === 0
// })
// console.log(genap)
// ganjil = angka.filter((Kucing) =>{
//     return Kucing % 2 !==0;
// })
// console.log(ganjil)


// metode include dalam javascript
// let buah = ["Jambu", "Rambutan", "Mangga", "Pisang"]
// var jikaada = buah.includes("Manggis")
// buah.push("Manggis")
// melakukan filter dalam sebuah array
// var jikaada = buah.includes("Manggis")
// menampilkan data jika ada data yang ditentukan
// console.log(jikaada);
// console.log(buah);
// memotong isi dalam array
// buah.splice(1,2);
// console.log(buah)


// cara merubah salah satu index yang ada di dalam array
let komputer = ["mouse", "keyboard", "speaker", "monitor"]
// merubah index ke 1 dalam array
komputer[1] = "CPU";
console.log(komputer);
