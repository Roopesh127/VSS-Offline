// 1.--> Arrow function is introduced in ES6, inside it there is no This binding.

// 2.--> If we are returning in single line then we have not need of curly baces and return keyword
//      that's called implicit return.
//       const add = (a,b) => a + b;

// 3.--> if there is only one parameter then we also not need of parathesis.
//       const add = a => a*a;

// 4.--> Zero parameter ho to bracket zaroori hai:
//       const log = () => console.log("Hello")

// 5.--> implicit object return karne me always, () ka use kiya jana cahiye nahi to function body samjh leta hai.
//       const returnObj = () => {name:"Roopesh",age :25} -> it's throw error
//       const returnObj = () => ({name:"Roopesh",age :25});

// 6.--> Arrow function me new keyword ka use nahi hota mean that ham constuctor nahi bana sakte

// const obj = {
//   name : "Rahul",
//   greet : function(){
//     setTimeout(function(){
//       console.log(this.name);
//     },2000);
//   },
// };
// obj.greet();


const counter = {
    count: 0,
    increment: function() {
        setTimeout(() => {
            this.count++;
            console.log(this.count);
        }, 1000);
    }
};
counter.increment();

// console.log("execution is start now.")

// function add1(a,b){
//   {
//     let i = 10;
//     const y = 20;
//     var z = 30;
//   }
// }
// console.log(add1(4,5));

// const add = (a,b) =>{
//   return a + b;
// }
// console.log(add(3,2))