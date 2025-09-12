// === Latihan === //
// 1. Buatlah sebuah array yang menampilkan nama" yang ada di lab komputer minimal 5 //
// 2. Tampilan Index pertama dan terakhir //
// 3.  Hapus 2 buah nilai yang ada di tengah array //
// 4. Rubah nama array ke 3 //
// 5. Tambahkan 4 data baru di array tersebut //

// - 1 - //
let komponen = ["Mouse", "Keyboard", "SSD", "RAM", "CPU" ];
console.log(komponen);

// - 2 - //
console.log(komponen[0]);
console.log(komponen[komponen.length - 1]);

// - 3 - //
komponen.splice(1,2);
console.log(komponen);

// - 4 - //
komponen[3] = "GPU";
console.log(komponen);

// - 5 - //
komponen.push("LAN Card" , "SATA", "PSU", "Front Panel");
console.log(komponen);