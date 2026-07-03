import React,{useState} from 'react';
function Updatearray2(){
    const [cars,setcars]=useState([]);
    const [caryear,setcarryear]=useState(new Date().getFullYear());
    const [carmake,setcarmake]=useState("");
    const [carmodel,setcarmodel]=useState(""); 
     function addcars(){
        const newcar={year:caryear,
            make:carmake,
            model:carmodel
        }
        setcars(cars=>[...cars,newcar])
        setcarryear(new Date().getFullYear());
        setcarmake("");
        setcarmodel("");

     }
     function Removecar(index){
        setcars(c=>c.filter((_,i)=>i !==index));

     }
     



 return(
    <div>
      <h2>List of Car Objects</h2>
      <ul>
       {cars.map((car,index)=><li key={index}onClick={()=>Removecar(index)}>
        {car.year}{car.make} {car.model}
    

       </li>)}
        </ul>
        <input
    type="number"
  value={caryear}
  onChange={(e) => setcarryear(e.target.value)}
  placeholder='Enter the car Years'
/>
       <input
  type="text"
  value={carmodel}
  onChange={(e) => setcarmodel(e.target.value)}
  placeholder='Enter the car Model'
/>

       <input
  type="text"
  value={carmake}
  onChange={(e) => setcarmake(e.target.value)}
  placeholder='Enter your car Make'
/>
<button onClick={addcars}>Add Cars</button>


    </div>
 )
}
export default Updatearray2;