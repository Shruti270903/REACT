import React from 'react'

const Users = ({displayName, name, onClick}) => {
    // const name="shruti pateriya"
  return (
    <div>
      <h1>Display name show</h1>
     <button onClick={()=>displayName(name) }>Display Name</button>
     <button onClick={()=>onClick()}>Get User </button>
    </div>
  )
}

export default Users
