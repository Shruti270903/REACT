import React from 'react'
import { Link } from 'react-router'
const PageNotFound = () => {
  return (
   
    <div>
      <h1>page not found</h1>
      <h2>404 ERROR</h2>
      <Link to='/'>Go To Home Page</Link>
    </div>
  )
}

export default PageNotFound
