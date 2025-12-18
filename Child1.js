import {Themep} from "./Theme";
import {useState,useContext} from "react";

export default function Child1(){
    const {color,toggle} = useContext(Themep);
    return(
        <>
       
        <h1 style={{
  backgroundColor: color === "dark" ? "#ffffff" : "#000000",
  color: color === "dark" ? "#000000" : "#ffffff"
}}>
  Child 1
</h1>

        </>
    );    
}

