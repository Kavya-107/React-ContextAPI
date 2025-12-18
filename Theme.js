import {createContext,useState} from "react";
export const Themep  = createContext();

export const Theme = ({children})=>{
    const [color,setcolor] = useState("dark");
    const toggle =() =>{
        setcolor((color)=>color === "dark"?"light":"dark");
    }
return(
<>
<Themep.Provider value={{color,toggle}}>
    {children}
</Themep.Provider>

</>
);
}






