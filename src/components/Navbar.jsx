import React, { useState } from 'react'

const Navbar = () => {
const [Show,setShow] = useState(false)

function handleClick (){
console.log(Show)
setShow(!Show)

}

  return (
    <>
    <nav className='bg-black py-4 px-4 flex justify-between text-white items-center'>
        <div  >
            Navbar
        </div>
        <ul className='flex gap-5'>

            <li>home</li>
            <li>about</li>
            <li>tour</li>
        </ul>
        <button className='bg-amber-500 rounded-full py-2 px-4'onClick={handleClick}>Click</button>
       
    </nav>
{

    Show ?
    <div>

        <h1 className='bg-emerald-400 py-10'>hudai</h1>
    </div>:null

}

    </>

  

  )
}

export default Navbar
