import React, { useState } from "react";
function Updatearray() {

const [foods,setfoods]=useState(["pizza","burger","pasta"]);
 
function addfood(){
    const newfood= document.getElementById("foodInput").value;
    document.getElementById("foodInput").value="";
    setfoods(f=>[...f,newfood]);


}
function removefood(index){ 
    setfoods(f=>f.filter((_,i)=>i!==index));  


}

    return(
        <div>
          <h2>List of food</h2>

          <ul>
            {foods.map((food,index)=>(
                <li key={index} onClick={() => removefood(index)}>{food}</li>
            ))}
          </ul>
          <input type="text" id="foodInput" placeholder="add food" />
          <button onClick={addfood}>Add food</button>
         

        </div>
    )
}

export default Updatearray