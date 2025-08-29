
// tipe data ada dua tipe data primitif dan non primitif

// tipe data primitif (nomor {numbers},tulisan {strings},salah benar{boleam},tidak dijelaskan{undefined},tipe data kosong{null})
// tipe data non primitif (object,arrays)

// tipe data tulisan (strings)
let nama
nama="RPL itu mudah"
console.log('berikut adalah total teks:'+ nama.length)

// berikut adallah sintak untuk  mengambil teks dalam variabel
console.log(nama.slice(8,30))

// berikut adalah sintak untuk mengganti kalimat
let kalimat = 'saya suka apel';
console.log(kalimat.replaceAll('apel','jeruk'))

// berikut adalah kalimat sintak untuk membuat huruf kapital
let a = "ayam"
console.log(a.toLocaleUpperCase())


// berikut adalah kalimat sintak untuk membuat huruf kecil
let b ='KUCING'
console.log(b.toLowerCase())


// berikut adalah kalimat sintak untuk menghapus jarak diawal dan diakhir
let c ='    kambing  dan bebek        '
console.log(c.trim())

// merubah text menjadi array
let d = 'ayam-kucing-kambing-bebek'
console.log(d.split("-"))

// template literal
let e = ":andrew";
let umur = 16
let text= 'nama saya' + e +' umur saya' + umur
console.log(text)

// latihan
let kata = "ngoding sederhana"
let kata2 = "dan juga menyenangkan"
// ambil kata (ngoding)
// ambil kata di kata sederhana
// gabungkan kata dan kata2 jadi satu baris
// buat huruf besar semua kata

// jawaban
// no.1
let nama2
nama2="ngoding sederhana"
console.log(nama2.slice(0,7))

// no.2
let nama3
nama3="ngoding sederhana"
console.log(nama3.slice(13,30))

// no.3
let kata3 = kata + kata2;
console.log (kata3)


// no.4
let f = "ngoding sederhana"
console.log(f.toLocaleUpperCase())
let g = "dan juga menyenangkan"
console.log(g.toLocaleUpperCase())

