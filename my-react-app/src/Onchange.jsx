import React, { useState } from 'react';
function Onchange(){
    const [name,setName]=useState("");
    const[quantity,setquantity]=useState("")
    const [comment,setcomment]=useState("")
    const [payment,setpayment]=useState("")
    const [shipping,setshipping]=useState("")

  return(
       <div>
        <input value={name} 
        onChange={(e)=>setName(e.target.value)} 
        placeholder="Enter your name"
        type="text"
        />
        <p>Your name is:{name}</p>
         
        <input value={quantity}
        onChange={(e)=>setquantity(e.target.value)} 
        type="number"
        placeholder="Enter your quantity"/>
        <p>Your quantity is:{quantity}</p>

        <textarea value={comment}
        onChange={(e)=>setcomment(e.target.value)}
        placeholder="Enter your comment"
        />
        <p>Your comment is:{comment}</p>

        <select value={payment}
        onChange={(e)=>setpayment(e.target.value)}
        >
            <option value="">Select payment method</option>
            <option value="credit card">Credit Card</option>
            <option value="paypal">Paypal</option>
            <option value="bank transfer">Bank Transfer</option>
        </select>
        <p>Your payment method is:{payment}</p>
        <label>
        <input type="radio" value="standard" checked={shipping==="standard"} onChange={(e)=>setshipping(e.target.value)}/>
        Standard Shipping
        </label>
        <label>
        <input type="radio" value="express" checked={shipping==="express"} onChange={(e)=>setshipping(e.target.value)}/>
        Express Shipping
        </label>
        <p>Your shipping method is:{shipping}</p>
       </div>
  )
}
export default Onchange;