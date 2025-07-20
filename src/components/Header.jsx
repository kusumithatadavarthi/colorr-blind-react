import '../index.css'
import React from "react"
export default function Header({change,setchange}){
   
    function handleclick(){
        setchange(prev=>{
            return {...prev,ischange:!prev.ischange}
        })
    }
 
    return(
        <>
        <div id="header">
            <h1>Accessible Health DashBoard</h1>
            <div id="butt">
                <button 
                id={change.ischange?"colorblind":"normal"} onClick={handleclick}>{change.ischange?"disable color-blind Mode":"Enable color-blind Mode"}</button>
            </div>
        </div>
        </>
    )
}