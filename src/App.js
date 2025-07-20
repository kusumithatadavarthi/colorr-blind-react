import Header from './components/Header'
import Main from './components/Main'
import React from "react";
export default function App(){
   const [change,setchange]=React.useState({
        ischange:false
    });
  return(
    <>
    <Header change={change} setchange={setchange}/>
    <Main change={change}/>
    </>
  )

}