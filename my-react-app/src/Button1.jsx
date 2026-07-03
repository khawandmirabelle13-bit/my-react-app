

function Button1() {
//    let counter = 0;

//     const handleClick = (name) => {
//         if(counter<3){
//             counter++;
//             console.log(`${name} clicked ${counter} times`);
//         }
//         else{
//             console.log(` ${name} stop clicking`);
//         }
   
    
  const handleClick = (e) => {
   e.target.textContent = "Clicked!";
  };

    return (
        <>
            <button onClick={(e)=>handleClick(e)}>Click Me</button>
          
        </>
    );
}

export default Button1;