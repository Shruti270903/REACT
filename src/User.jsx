import React from 'react'

function User({data}){
  return (
  <div style={{color:"solid green",
   border:"2rem solid green",
   padding:"5rem",
  //  backgroundColor:"gray",
   width:"250px",
  //  height:"180px",
   margin:"3rem",
   borderRadius:"5px",
  //  textAlign:"left"
   }}>
    <h3>reuse react component inside loop</h3>
     
    <h4>ID: <span style={{color:'solid green'}}> {data.id}</span></h4>
    <h4>NAME: <span style={{color:'solid green'}}> </span>{data.name}</h4>
    <h4>AGE:<span style={{color:'solid green'}}> </span>{data.age}</h4>
    <h4>City:<span style={{color:'solid green'}} > </span>{data.city}</h4>
    </div>
  )
}

export default User;
