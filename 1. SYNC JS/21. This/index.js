// "use strict"

// function x(){
//   console.log(this)
// }
// window.x();


// const obj = {
//     a:10,
//     x:function(){
//         console.log(this);
//         console.log(this.a);
//     }
// }
// obj.x();


// const student = {
//   name: "Alok",
//   printName: function (age,school) {
//     console.log(this.name + " " + age+ " " + school); // Alok
//   },
// };
// student.printName();

// const student2 = {
//   name: "Kajal",
// };
// // student2.printName(); // error

// // let data = student.printName.bind(student2);
// // data();

// student.printName.apply(student2,[18,"deo-murlidhar"])

// function x(){
//  let name = "Roopesh"
//  getData = ()=> console.log(this.name);
// }
// x.getData();

// let name = "sakhi";

// let obj = {
//     name : "roopesh",
//     getName : ()=> console.log(this.name)
// }
// obj.getName();