// Array destructuring :- Destructuring is a method in js where we can access array and object data inside one variable.

// ---> 01

// let arr = ["Roopesh", "Sachin", "Vishal", "Pankaj"];

// let a = arr[3];
// console.log(a);

// const [a, b] = arr;
// const [a, , , b] = arr;
// console.log(a);
// console.log(b);

// ---> 02

// let arr = ["aalu","pyaj","bhata","bhata","tamatar","lehsun","adrak","dhniya","bhaji"];
// let [one,two,three,four,five,six,seven,eight,nine] = arr;
// console.log(one)
// console.log(two)
// console.log(nine)

// ---> 03

// let arr = ["aalu","pyaj","bhata","bhata","tamatar","lehsun","adrak","dhniya","bhaji"];

// let[one , ...rest] = arr;
// console.log(rest)

// Q1>

// getColor()
// function getColor(){
// console.log("blue")
//  }

// console.log(x)
// var x =4

// Output
// ”Blue”
// 4

// Q2>
// {
//    var x = 40
//    let y = 50
// }

// console.log(x)
// console.log(y)

// Output :-
// 40
// Reference error

// Q3>
// a();
// function a() {
//   var x = 40;
//   let y = 50;
// }

// console.log(x);
// console.log(y);

// Output
// 40
// 50

// q4>

// const d = () =>{
//    var x = 40
//    let y = 50
// }

// console.log(x)
// console.log(y)

// Output
// 40
// Reference error

// ########### Again by JS Info ##############

// ----> 01

// let arr = ["Roopesh", "Vishwakarma"];
// const [firstName, LastName] = arr;
// console.log(firstName);
// console.log(LastName);

// ----> 02

// let [first, , last] = ["roopesh", "kumar", "vishwakarma"];
// let [first, , last] = ["roopesh", "kumar", , , , , , "vishwakarma"];

console.log(first);
console.log(last);
