// This :- This is a special keyword in js. 
// The value of this depends on how the function is called and where it's exist.

/**
 * Implicit Binding :- Implicit binding mean that when we are invocking any function 
 *                     with any object using of dot(.) notation.
 * 
 * Ex:- let obj = {
 *        name : "Roopesh",
 *        function getName(){
 *          console.log(this.name);
 *        }
 *      }
 *      obj.getName() -> That is implicit binding and there this point to obj object.
 *                     
 * Explicit Binding :- When we are trying to bind any function with Object using any external
 *                     method like call,bind or apply.
 * 
 * Ex:- If we use any type of call,bind or Apply method.
 */

// 1-> (Jab This function me ho tab) ,This keyword non strict mode me undefined ya null ko global object de deta hai(window).
//     Wahi same yadi strict mode hota hai to undefined de deta hai isi ko This substitution kaha jata hai.

// 2-> Arrow function ka khud ka koi this nahi hota hai, vo apne paent ke refer karta.

// 3-> Normal function me this keyword iss tareeke se decide hota ki function ko kis tareeke 
//     se call liya ja raha hai.

// 4-> In globally it will return global Object.(window) -> in non-strict mode.
// console.log(this)

// "use strict"
// console.log(this)


// # This is mainly depend how it's called.
// . ke pehle jo bhi likh jayega wahi this banega. 


// CASES => 

// 01. Object se call kiya → this = wahi object
// obj.x();   // this = obj
// Jo bhi . ke pehle hai, wahi this banega.


// 02. Standalone call (bina kisi object ke) → this = global object (non-strict) / undefined (strict)
// function test(){ console.log(this) }
// test();   // non-strict: window | strict: undefined


// 03. Arrow function → apna this hota hi nahi

// Arrow function kabhi upar wale 2 rules follow nahi karta. Wo bas ek kaam karta hai: jahan likha gaya hai, wahan ka this uठा leta hai (lexical scope). Call kaise hua — arrow function ke liye irrelevant hai.

// const obj = {
//   x: () => console.log(this)  // yahan 'this' = obj nahi, balki jahan ye likha gaya uska this
// }


// 04. new se call kiya → this = naya bana object
// function Person(name){ this.name = name; }
// const p = new Person("Rahul");  // this = naya banaya gaya object

// 05. call, apply, bind se → this = jo tum manually doge
// js
// function test(){ console.log(this) }
// test.call({name: "Rahul"});   // this = {name: "Rahul"}
















