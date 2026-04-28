import React, { useState } from 'react'
import Button from 'react-bootstrap/Button';


function Counter() {
  const[number,setnumber]=useState(0)

  function increment(){
    setnumber(number+1)
  }

  function decrement(){
    if (number>0) {
      setnumber(number-1)
      
    }
  }

  function clear(){
    setnumber(0)
  }
  return (

   <div>
    <div style={{marginTop:"200px"}}>
      <div className='text-center'>
        <h1 className='text-primary'>Counter Application</h1>
        <h1 className='fw-bolder'>{number}</h1>
        
      </div>

    </div>
      <div className='text-center '>
        <Button className='m-2' onClick={decrement} variant="danger">Decrement</Button>
        <Button className='m-2' onClick={clear} variant="warning">Reset</Button>
        <Button className='m-2' onClick={increment} variant="success">Increment</Button>
      </div>
   </div>
  )
}

export default Counter