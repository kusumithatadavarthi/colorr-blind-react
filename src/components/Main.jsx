import img1 from '../images/colorpill.jpg'
import img2 from '../images/healthrepcolor.webp'
import img3 from '../images/bwipill.jpg'
import img4 from '../images/healthanalyzebandw.jpeg'
import img5 from '../images/symptomtracker.jpeg'
import img6 from '../images/symptomcolor.jpg'
import React from "react"
import '../index.css'
export default function Main({change}){
    const [rem,setrem]=React.useState({
        isset:false
    });
    function changerem()
    {
        setrem(prev=>{
            return {...prev,isset:!prev.isset}
        })
    }
     const [sym,setsym]=React.useState({
        issymp:false
    });
    function changesymp()
    {
        setsym(prev=>{
            return {...prev,issymp:!prev.issymp}
        })
    }
     const [rep,setrep]=React.useState({
        isrep:false
    });
    function changerep()
    {
        setrep(prev=>{
            return {...prev,isrep:!prev.isrep}
        })
    }
    return(
        <>
        <section id="main">
       <div class={change.ischange?"cardu":"cards"}>
            <div class="image">
                <img src={change.ischange?img3:img1} width="200px"></img>
            </div>
            <p>Daily Pill remainder</p>
            <p>set up daily alerts and never miss your medicine</p>
            <button class={change.ischange?"chang":"chan"}  onClick={changerem}>{rem.isset?"Remainder Updated ✅":"set up remainder 🔔"}</button>
        </div>
         <div class={change.ischange?"cardu":"cards"}>
            <div class="image">
                <img src={change.ischange?img5:img6} width="200px"></img>
            </div>
            <p>Daily Pill remainder</p>
            <p>set up daily alerts and never miss your medicine</p>
            <button class={change.ischange?"chang":"chan"}   onClick={changesymp}>{sym.issymp?"Tracking✅":"Track Symptoms"}</button>
        </div>
         <div class={change.ischange?"cardu":"cards"}>
            <div class="image">
                <img src={change.ischange?img4:img2} width="200px"></img>
            </div>
            <p>Daily Pill remainder</p>
            <p>set up daily alerts and never miss your medicine</p>
            <button class={change.ischange?"chang":"chan"} onClick={changerep}>{rep.isrep?"Showing✅":"view reports"}</button>
        </div>
        </section>
        </>
    )

}