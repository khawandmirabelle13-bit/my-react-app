import React, { useState } from "react";
function Updateobject() {
    const [car,setcar]=useState({years:2024, 
        make:"Ford", 
        model:"Mustang"});
        return (
            <div>
                <p>Your favorite car is:{car.years} {car.make} {car.model}</p>
                <input type="number"
                value={car.years}
                onChange={(e)=>setcar({...car,years:e.target.value})}  
                />
                <input type="text"
                value={car.make}
                onChange={(e)=>setcar({...car,make:e.target.value})}
                />
                <input type="text"
                value={car.model}
                onChange={(e)=>setcar({...car,model:e.target.value})}
                />
            </div>
        )
}
export default Updateobject 