import React ,{useState} from 'react';
function Mycomponents() {   
 const [name,setName]=useState("");
 const[age,setage]=useState(0)
 const[isEmployed,setisEmployed]=useState(false)
 const updateName=()=>{
    setName("Mirabelle");   

 }
 const incrementage=()=>{
    setage(age+1);
 }
 const toggleemployed=()=>{
    setisEmployed(!isEmployed);

 }


 return(
    <div>
        <p>Name:{name}</p>
        <button onClick={updateName}>Update Name</button>

        <p>Age:{age}</p>
        <button onClick={incrementage}>Update Age</button>

        
        <p>Isemployed:{isEmployed?"yes":"no"}</p>
        <button onClick={toggleemployed}>increment Age</button>
    </div>
 )
}
export default Mycomponents;