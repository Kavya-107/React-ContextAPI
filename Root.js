import Child1 from "./Child1";
import Child2 from "./Child2";

import "./Root.css";
import {Themep} from "./Theme";
import {useState,useContext} from "react";

export default function Root(){
    const {color} = useContext(Themep);
    return(
        <>
        {console.log("root")}
        <h1 style={{
  backgroundColor: color === "dark" ? "#ffffff" : "#000000",
  color: color === "dark" ? "#000000" : "#ffffff"
}}>
  Root
</h1>

        <Child1 />
        <Child2 />
        </>
    );
}