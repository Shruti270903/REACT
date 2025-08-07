import React from 'react'
// import './css/style.css'
import style from './css/UserProfile.module.css'
const UserProfile = () => {
  return (
    <div>
        
        <div className={style.card}>
        <div>
            <img className={style.img} src="https://as1.ftcdn.net/v2/jpg/01/13/41/66/1000_F_113416666_a7CuS6cvc6D5P5ezUbsTMexJHm9iAgga.jpg" alt="" />
        </div>
        
        <div>
      <h4 className={style.heading}>Shruti pateriya</h4>
      <p>will become a software developer</p>
      </div>
    </div>
    </div>
  )
}


export default UserProfile;