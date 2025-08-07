import React, { useEffect, useState } from 'react'

const Clock = ({color}) => {
    const [time, setTime]= useState(0);

    useEffect(()=>{
        setInterval(() =>{
            setTime(new Date().toLocaleTimeString());
        },1000);
    }, [])
  return (
    <div>
      <h1 style={{color:color, background:'#000', height:'5rem',width:'20rem', padding:'10px', borderRadius:'2rem'}}>{time}</h1>
     
    </div>
  )
}

export default Clock
