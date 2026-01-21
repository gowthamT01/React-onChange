import React from 'react'
import {useState} from 'react';

function Counter() {
    const [count,setCount]=useState(0);

  return (
    <div>
      <h2 className='m-s'>{count}</h2>
      <button onClick={inc}>  Up</button>
    </div>
  )
}

export default Counter
