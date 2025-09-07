// 1-masala
let number =15; // ixtiyoriy butun sonni yozish mumkin, butun sondan boshqa son tanlanganda usha sonni uzi taqdim etiladi

if (number > 0) {
  number = number + 1;
}

console.log("Natija:", number);


// 2-masala
let number1 = -4; // istalgan butun sonni kiriting

if (number1 > 0) {
  number1 = number1 + 1;
} else {
  number1 = number1 - 2;
}

console.log("Natija:", number1);


// 3-masala
let number2 = 10; //  bu yerda istalgan butun sonni kiritish mumkin

if (number2 > 0) {
  number2 = number2 + 1;
} else if (number2 < 0) {
  number2 = number2 - 2;
} else {
  number2 = 10;
}

console.log("Natija:", number2);


//4-masala
let a = 4;
let b = -2;
let c = 0;

let musbatlarSoni = 0;

if (a > 0) musbatlarSoni++;
if (b > 0) musbatlarSoni++;
if (c > 0) musbatlarSoni++;

console.log("Musbat sonlar soni:", musbatlarSoni);


//5-masala
let a1 = 4;
let b1 = -1000;
let c1 = 89;

let musbatlarSoni1 = 0;
let manfiylarSoni1 = 0;

if (a1 > 0) musbatlarSoni1++;
else if (a < 0) manfiylarSoni1++;

if (b1 > 0) musbatlarSoni1++;
else if (b1 < 0) manfiylarSoni1++;

if (c1 > 0) musbatlarSoni1++;
else if (c1 < 0) manfiylarSoni1++;

console.log("Musbat sonlar soni:", musbatlarSoni1);
console.log("Manfiy sonlar soni:", manfiylarSoni1);


//6-masaala
let a2 = 10;
let b2 = 25;

if (a2 > b2) {
  console.log("Katta son:", a2);
  console.log("Kichik son:", b2);
} else if (b2 > a2) {
  console.log("Katta son:", b2);
  console.log("Kichik son:", a2);
} else {
  console.log("Ikkala son teng:", a2);
}


//7-masala
let a3 = 8;
let b3 = 15;

if (a3 < b3) {
  console.log("Kichik son:", a3);
} else if (b3 < a3) {
  console.log("Kichik son:", b3);
} else {
  console.log("Ikkala son teng:", a3);
}


//8-masala
let a4 = 14;
let b4 = 7;

if (a4 < b) {
  console.log("Kichik son:", a4);
  console.log("Katta son:", b4);
} else if (b4 < a4) {
  console.log("Kichik son:", b4);
  console.log("Katta son:", a4);
} else {
  console.log("Ikkala son teng:", a4);
}

//9-masala
let a5 = 10;
let b5 = 5;

if (a5 < b5) {
  console.log(a5);
  console.log(b5);
} else if (b5 < a5) {
  console.log(b5);
  console.log(a5);
} else {
  console.log("Ikkala son teng:", a5);
}

//10-masala
let A = 5;
let B = 3;

if (A !== B) {
  let sum = A + B;
  A = sum;
  B = sum;
} else {
  A = 0;
  B = 0;
}

console.log("A:", A);
console.log("B:", B);



