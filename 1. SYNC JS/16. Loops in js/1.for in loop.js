// ## For in loop
// --> it's madeup for iterate value from object.
//   Its also applicable in Array.

// let arr = [1, 2, 3, 4, 5];
// for (let r in arr) {
//   console.log(arr[r]);
// }

// let newarr = [];
// let obj = {
//   fname: "roopesh",
//   lname: "vishwakarma",
//   age: 22,
//   city: "Indore",
// };
// for (let data in obj) {
//   newarr.push(data);
//   //   newarr += data;
// }
// console.log(newarr);

// #length

// let fruit = [];
// fruit[123] = "choco";
// console.log(fruit.length);

// # can we call one function inside another function.

// function add(a, b) {
//   return a + b;
// }
// add(2, 3);
// function total(x) {
//   x + add();
// }
// console.log(total("second ", 5));

// function add(a, b) {
//   return a + b;
// }
// function total(x) {
//   return x + add(2, 3);
// }
// console.log(total("third ", 5));
