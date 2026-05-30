// # nested function

// function sayHiBye(firstname,lastname){
//     function getfullname(){
//         return firstname + " " +lastname;
//     }
//     console.log("hello" + " " + getfullname());
//     console.log("heyyy" + " " + getfullname());
// }
// sayHiBye("roopesh","vishwakarma")

// #confusing

function makecounter() {
  let count = 0;
  function XY() {
    count++;
    count++;
    count++;
    count++;
    count++;
    count++;
    count++;
    console.log(count);
  };
  XY()
  console.log(count);
}
makecounter()
// let counter = makecounter();
// console.log(counter);

// -----------------------------------------------------------------------------------------

// function getFullDetail(fName,lName){
//     function getFullName(){
//         return `${fName} & ${lName}`
//     }
//     console.log(`My name is ${getFullName()} and I am Software Developer`)
// }
// getFullDetail("chutiya","Vidhayak")
