// ## Immeadietly Invoked function expression
// It's immeadietly executed where it's called.

for(var i=0;i<=5;i++){
    // (
        // function(i){
            setTimeout(function(){
                console.log(`count till ${i} after ${i}`)
            },1000 *i);
        // }
    // )(i);
}

// for(var i=0;i<=5;i++){                    // var variable have global scope
//     setTimeout(function(){
//         console.log(`output till ${i} after ${i}`)
//     },1000*i)
// }

// for (var i = 0; i < 5; i++) {
//   (function invocked(count) {
//     setTimeout(() => {
//       console.log(count);
//     }, 1000 * count);
//   })(i);
// }
