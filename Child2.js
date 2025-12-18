import {Themep} from "./Theme";
import {useState,useContext} from "react";

export default function Child2(){
    const {color,toggle} = useContext(Themep);
    return(
        <>
        <h1 style={{
  backgroundColor: color === "dark" ? "#ffffff" : "#000000",
  color: color === "dark" ? "#000000" : "#ffffff"
}}>
  Child 2
</h1>
<button onClick={()=>toggle()}>change theme</button>

         </>
    );    
}
