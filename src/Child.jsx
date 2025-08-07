import React, { useState } from 'react'

const Child = ({setUser}) => {
//     const[user, setUser]=useState('');
  return (
    <div>

      <h1>i'm Child of parent/Add User </h1>
<input type="text"  onChange={(event)=>setUser(event.target.value)} placeholder='enter user name'/>
    </div>
  )
}

export default Child;
