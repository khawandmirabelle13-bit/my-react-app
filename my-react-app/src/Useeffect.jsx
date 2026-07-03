import React,{useState,useEffect} from "react";
function Useeffect(){
    const [count,setCount]=useState(0);
    const[coleur,setcoleur]=useState("green");
    useEffect(()=>{
        document.title=`You clicked ${count} times ${coleur}`;
    }, [count, coleur]);


    function addcount(){
        setCount(c=>c+1);
    }
     function substractcount(){
        setCount(c=>c-1);
    }
    function changecoleur(){
        setcoleur(c=>c==="green"?"red":"green");
    }
    return(

        <div>
         <p style={{ color: coleur }}>Count:{count}</p>
         <button onClick={addcount}>Add</button>
          <button onClick={substractcount}>Subtract</button>
          <button onClick={changecoleur}>changecoleur</button>


        </div>
    )

}
export default Useeffect 