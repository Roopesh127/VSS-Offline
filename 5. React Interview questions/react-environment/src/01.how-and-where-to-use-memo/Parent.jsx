import { useState } from "react"
import Child from "./Child";

const Parent = () =>{
    const[count,setCount] = useState(0);
    const data = {
        name : "Roopesh",
        age : 25
    }

    console.log("Parent render ho raha hai")
    return(
        <div>
            <p>Count : {count}</p>
            <button onClick={()=>setCount(prev=> prev + 1)}>Increase</button>
            <Child data={data}/>
        </div>
    )
}
export default Parent;