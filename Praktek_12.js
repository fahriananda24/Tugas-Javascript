// ===  Latihan === //

// -- 1 -- //
console.log("bilangan ganjil");
for (let ganjil = 1; ganjil <=10; ganjil +=2 ) {
    console.log(ganjil);
}

// -- 2 -- //
console.log("bilangan genap");
for (let genap = 2; genap <=10; genap +=2 ) {
    console.log(genap);
}

// -- 3 -- //
console.log("Identitas Murid");
let Siswa = ["Fadli", "Fahri", "Andrew"];
for (let siswa of Siswa) {
  console.log("Ini adalah Teman Saya " + siswa);
}


// -- 4 -- //
console.log("Bintang Kebawah")
for (let bintang = 1; bintang <=5; bintang++ ) {
    console.log( " * ")
}

// -- 5 -- //
console.log("bintang Sejajar")
for (let bintang = 1; bintang <=1; bintang++ ) {
    console.log( " ***** ")
}

// -- 6 -- //
console.log("Bintang Segitiga Menurun")
let bintang10 = 5;
for (let bintang = 1; bintang <= bintang10; bintang++ ) {
    let bintang10 ="";
    for (let bintang2 = 1; bintang2 <= bintang; bintang2++ ) {
        bintang10 += "*"
        }
    console.log(bintang10);
    }   


// -- 7 -- //
console.log("Bintang Segitiga keatas kebalik")
let BintangKecil = 5;
for (let Bintang = BintangKecil; Bintang >= 1; Bintang--) {
  let BintangKecil = "";
  for (let BintangBesar = 1; BintangBesar <= Bintang; BintangBesar++) {
    BintangKecil += "*";
  }
  console.log(BintangKecil);
}
