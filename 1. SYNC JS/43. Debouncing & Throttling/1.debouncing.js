//  Debouncing :- debouncing is performance optimization technique, that ensure function
//                  will be execute after certain amount of time or when user stop action.

//                  It's used in seaching, typing, scrolling or window resizing.



// #example :- flipkart ka search box hai ham usme kuch bhi type karen vo search ki API
//            tab tak hit nahi karega jab tak user ya typing band kar de ya ek certain 
//            amount of time me hi API hit ho jayegi perticular keyword performance.


// #benifit :- 1. API calling time kam ho jata hai.
//                2. UI me baar baar unnecessary rendering nahi hoti hai.



// Example in React :- 


// import {useEffect, useRef, useState } from "react";

// const App = () => {
//   const [val, setVal] = useState("");
//   const [querry,setQuerry] = useState("");

//   const timerRef = useRef(null);

//   const handleChange = (e) => {
//     setVal(e.target.value);
//     debounce(e);
//     // throttle(e);
//   };

//   function debounce(e){
//     if(timerRef.current) clearTimeout(timerRef.current);

//     timerRef.current = setTimeout(()=>{
//       setQuerry(e.target.value);
//     },1000)
//   }

// // function throttle(e){
// //   if(timerRef.current) return; // agar timer chal raha hai to naya mat banao

// //   timerRef.current = setTimeout(() => {
// //     setQuerry(e.target.value);
// //     timerRef.current = null; // interval khatam hone ke baad reset
// //   }, 1000);
// // }

//   // useEffect(()=>{
//     console.log("querry",querry);
//   // },[querry])

//   return (
//     <input
//       type="text"
//       value={val}
//       onChange={handleChange}
//       placeholder="kar lo type bsdk...."
//     />
//   );
// };
// export default App;

// const App = () =>{

//   const[val,setVal] = useState("");
//   const[query,setQuery] = useState("");

//   let timerRef = useRef(null);

//   const handleChange = (e)=>{
//     let value = e.target.value;
//     setVal(value);

//     // debounce(value);
//     throttle(value);
//   }

//   // function debounce(value){
//   //   if(timerRef.current) clearTimeout(timerRef.current);
//   //   timerRef.current = setTimeout(()=>{
//   //     setQuery(value);
//   //   },1000)
//   // }

//   function throttle(value){
//     if(timerRef.current) return;
//     timerRef.current = setTimeout(()=>{
//       setQuery(value);
//       timerRef.current = null;
//     },1000)
//   }
//   console.log("query",query);
//   return(
//     <div>
//       <h1>Hello Debounce and throttling function</h1>
//       <input type="text" value={val} onChange={handleChange} placeholder="Started Typing here....."/>
//     </div>
//   )
// }
// export default App;

// -----------------------------------------------------------------

// const App = () =>{

//   const [val,setval] = useState("");
//   const [query,setQuery] = useState("");

//   let lastRun = useRef(null);

//   const handleChange = (e) =>{
//     setval(e.target.value);

//     const now = Date.now();
//     if(now - lastRun.current >= 1000){
//       setQuery(e.target.value);
//       lastRun.current = now;
//     }
//   }

//   // useEffect(()=>{
//   //   let timer = setTimeout(()=>{
//   //     setQuery(val);
//   //   },1000)

//   //   return ()=> clearTimeout(timer);
//   // },[val])

//   console.log(query)

//   return(
//     <div>
//       <h1>Hello Roopesh</h1>
//       <input type="text" value={val} onChange={handleChange} placeholder="Type here........."/>
//     </div>
//   )
// }
// export default App;

// -------------------------------------------------------------------------------------

// const App = () =>{

// const [val,setVal] = useState("");
// const [query,setQuery] = useState("");

// let timerRef = useRef(null);

//   const handleChange = (e) =>{
//     let value = e.target.value;
//     setVal(value);
//   }

//   useEffect(()=>{
//     if(timerRef.current) return;

//     timerRef.current = setTimeout(()=>{
//      setQuery(val);
//      timerRef.current = null;
//     },1000);


//   },[val])

//   console.log(query);

//   return (
//     <div>
//       <h1>Hello Throttle function</h1>
//       <input type="text" value={val} onChange={handleChange} placeholder="type here..."/>
//     </div>
//   )
// }
// export default App;







// Debounce function
// function debounce(func, delay) {
//   let timer;
//   return function(...args) {
//     clearTimeout(timer); // reset previous timer
//     timer = setTimeout(() => func.apply(this, args), delay);
//   }
// }

// // Function to call API
// function searchProducts(query) {
//   console.log("API called for:", query);
//   // fetch(`https://api.example.com/products?q=${query}`)
// }

// // Get input box
// const searchBox = document.getElementById('searchBox');

// // Attach event listener with debounce
// searchBox.addEventListener('keyup', debounce((e) => {
//   searchProducts(e.target.value);
// }, 300)); // 300ms delay


