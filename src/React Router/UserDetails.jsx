import React from 'react'
import { Outlet, useParams } from 'react-router'

const UserDetails = () => {
    const paramsData=useParams();
    console.log(paramsData.id);
  return (
    <div style={{marginLeft:'20px'}}>
      <h1>User Detail Page</h1>
      {/* <Outlet/> */}
    </div>
  )
}

export default UserDetails
