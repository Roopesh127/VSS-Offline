// # Currying :- Currying is the function, which is take one argument at a time and return a function with 
//               expecting another argument. 
// example :- f(a,b) become f(a)(b)

function crr(a){
    return function(b){
      return function(c){
        return a+b+c;
      }
    }
}
console.log(crr(2)(3)(5));