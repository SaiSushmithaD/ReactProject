import React, { useMemo, useState } from "react";

const About=()=>{
    const[a,setA]=useState(2);
    const[b,setB]=useState(8);
    const result=useMemo(()=>{
        return a*b;

    },[a,b]);
    return(
        <div>
            <p>{a}</p>
            <p>{b}</p>
            <p>The Product of Two Numbers is : {result}</p>
            <button onClick={()=>setA(a+1)}>IncreaseA</button>
            <button onClick={()=>setB(b+1)}>IncreaseB</button>
        </div>
    )
}

export default About;