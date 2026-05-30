// function wishHappyNewYear(){
//     return "Happy New Year";
// }
// function wishmessage(wish,name){
//     // console.log(wish()+name+"!!!")
//     console.log(`${wish()} ${name} !!!`)
// }
// wishmessage(wishHappyNewYear,"Robin")


function giveNameWithProfile(name,profile){
  return `My name is ${name()} and I am ${profile}`;
}
console.log(giveNameWithProfile(executeNameFunc,"Software Engineer"));

function executeNameFunc(){
    return "Roopesh Vishwakarma";
}
// executeNameFunc("Roopesh","Vishwakarma")