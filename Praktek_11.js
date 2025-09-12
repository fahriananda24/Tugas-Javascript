// === Perulangan / Looping === //
// # Perulangan akan membantu kita mengeksekusi kode yang berulang-ulang, berapapun yang kita mau. ada lima macam bentuk perulangan di JavaScript. Secara umum, perulangan ini dibagi dua. Yaitu: counted loop dan uncounted loop # //

// == Counted Loop dan uncounted loop == //
// # Counted loop merupakan perulangan yang jelas dan sudah jelas jumlah banyak perulangannya. # //
// # Sedangakan Uncounted loop merupakan perulangan yang tidak jelas berapa kali ia harus mengulang. # //

// = Perulangan yang termasuk dalam counted loop terdiri dari = //

// - Perulangan For - //
// - Perulangan Foreach - //
// - Perulangan Repeat - //

// = Perulangan yang termasuk dalam uncounted loop terdiri dari = //

// - Perulangan While - //
// - Perulangan DO/While - //

// console.log(1)
// console.log(2)
// console.log(3)
// console.log(4)
// console.log(5)

// % for loop % //
// digunakan jika jumlah perulangan sudah jelas. //
// for (let a = 0; a <= 10; a++ ) {
//     console.log("perulangan ke-" + a)
// }

// % While Loop % //
// Digunakan jika perulangan tergantung kondisi, dan kita belum tahu berapa kali akan mengulang. //
// let i = 5;
// while (i >= 2) {
//     console.log("angka: " + i);
//     i++;
// }

// Do...While loop //
// Hampir sama dengan while, tetapi minimal satu kali di jalankan meskipun kondisi salah. //
// let d = 6;
// do {
//     console.log("angka: " + d);
//     d++;
// } while (d >= 5 );

// let e = 6;
// do {
//     console.log("angka: " + e);
//     e++;
// } while (e <= 5 );

// For..of loop
// Digunakan untuk mengukan isi array

let buah = ["apel", "jeruk", "Mangga"];
for (let Buah of buah) {
  console.log("Ini adalah Buah " + Buah);
}

// For..in loop Digunakan untuk mengulang properti (key) dari object.
let siswa = { nama: "Fadli", umur: 17, jurusan: "RPL" };
for (let key in siswa) {
  console.log(key + ": " + siswa[key]);
}
let siswa2 = { nama: "Fahri", umur: 17, jurusan: "RPL" };
for (let key in siswa2) {
  console.log(key + ": " + siswa2[key]);
}
let siswa3 = { nama: "LEGS", umur: 17, jurusan: "Art" };
for (let key in siswa3) {
  console.log(key + ": " + siswa3[key]);
}
let siswa4 = { nama: "Zikri", umur: 17, jurusan: "RPL" };
for (let key in siswa4 ) {
  console.log(key + ": " + siswa4[key]);
}
