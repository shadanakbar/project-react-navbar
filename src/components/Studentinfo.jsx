import React from 'react'

import { useState } from 'react'

const Studentinfo = (props) => {


const[Count,setCount] = useState(10)
function handleClick(){
 setCount(Count+1) 
}

  return (
   <div>


        <h1>Studentinfo</h1>
        <h2>name {props.name}</h2>
        <h3>age {Count}</h3>
        <button  onClick={handleClick}>update</button>
      
   


   </div>
  )
}

export default Studentinfo
