// // import { useState } from 'react';
// // import CollegeCom from './CollegeCom'
// // import { SubjectContext } from './ContextData';

// // export default function Apps(){
// // const [subject, setSubject]=useState("i'm default value of subject")
// //   return (
// //     <div style={{ backgroundColor:'yellow', padding:'10px'}}>
// //       <SubjectContext.Provider value={subject}>
// //         <select defaultValue={subject} onChange={(event)=>setSubject(event.target.value)} >
// //             <option value="Select Subject">Select Subject</option>
// //           <option value="Hindi">Hindi</option>
// //            <option value="French">French</option>
// //             <option value="japanese">japanese</option>
// //              <option value="arabic">arabic</option>
// //                <option value="English">English</option>
// //         </select>
// //          <h1>Context API</h1>
// //          <button onClick={()=>setSubject('')}>Clear Subject</button>
// //       <CollegeCom/>
// //       </SubjectContext.Provider>
// //     </div>
// //   );
// // next area

// // import { BrowserRouter, Routes, Route, Link } from "react-router";

// // import { Form } from "react-bootstrap";
// // export default function Apps() {
// // return (
// // <>
// //   <h1>REACT ROUTEING </h1>
// //   <BrowserRouter>
// //     <Link to="/">Home</Link>
// //     <br />
// //     <Link to="/about">About</Link>
// //        <br />
// //     <Link to="/contact">Contact</Link>
// //     <Routes>
// //       <Route path="/" element={<h1> Home</h1>} />
// //       <Route path="/about" element={<h1> About</h1>} />
// //       <Route path="/contact" element={<h1> Contact</h1>} />
// //     </Routes>
// //   </BrowserRouter>
// // </>

// // );
// // }

// import React from "react";
// import { BrowserRouter, Routes, Route, Link } from "react-router";
// const Apps = () => {
//   return (
//     <div>
//       <BrowserRouter>
//         <Link to="/">Home</Link>
//         <br />
//         <Link to="/">About</Link>
//         <br />
//         <Link to="/">Contact</Link>
//         <br />
//         <Link to="/">page 4</Link>

//         <Routes>
//           <Route path="/" element={<h1>Home</h1>} />
//           <Route path="/about" element={<h1>about</h1>} />
//           <Route path="/contact" element={<h1>Contact </h1>} />
//           <Route path="/page4" element={<h1>page 4</h1>} />
//         </Routes>
//       </BrowserRouter>
//     </div>
//   );
// };

// export default Apps;

// import React from "react";
// import { Routes, Route, BrowserRouter } from "react-router";
// import Home from "../React Router/Home";
// import Login from "../React Router/Login";
// import NavBar from "../React Router/NavBar";
// import About from "../React Router/About";
// import PageNotFound from "../React Router/PageNotFound";
// import { Navigate } from "react-router";
// import CollegeDetails from "../React Router/CollegeDetails";
// import Student from "../React Router/Student";
// import Dep from "../React Router/Dep";
// import Details from "../React Router/Details";
// import College from "../College";
// import UserList from "../React Router/UserList";
// import UserDetails from "../React Router/UserDetails";
// const Apps = () => {
//   return (
//     <>
//       <BrowserRouter>
//         {/* <Link to="/">Home</Link>
//         <br />
//         <Link to="/Login">Login</Link>
//         <br />
//         <Link to="/About">About</Link> */}
//         <Routes>
//           <Route element={<NavBar />}>
//             <Route path="/" element={<Home/>} />
//             <Route path="/user/list?" element={<UserList />} />
//             <Route path="/user/:id" element={<UserDetails />} />
//             <Route path="in">
//               <Route path="/in/user">
//                 <Route path="/in/user/login" element={<Login />} />
//                 <Route path="/in/user/about" element={<About />} />
//               </Route>
//             </Route>
//           </Route>
//           <Route path="/college" element={<CollegeDetails />}>
//             <Route index element={<Student />} />
//             <Route path="department" element={<Dep />} />
//             <Route path="/college" element={<College />}>
//               <Route path="Details" element={<Details />} />
//             </Route>
//           </Route>
//           <Route path="/*" element={<Navigate to="/login" />} />
//         </Routes>
//       </BrowserRouter>
//       <Home/>
//     </>
//   );
// };
// export default Apps;

// import React from "react";
// import { BrowserRouter, Routes, Route, Navigate } from "react-router";

// import Home from "../React Router/Home";
// import Login from "../React Router/Login";
// import NavBar from "../React Router/NavBar";
// import About from "../React Router/About";
// import PageNotFound from "../React Router/PageNotFound";
// import CollegeDetails from "../React Router/CollegeDetails";
// import Student from "../React Router/Student";
// import Dep from "../React Router/Dep";
// import Details from "../React Router/Details";
// import College from "../College";
// import UserList from "../React Router/UserList";
// import UserDetails from "../React Router/UserDetails";

// const Apps = () => {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route element={<NavBar />}>
//           <Route path="/" element={<Home />} />
//           <Route path="/user/list" element={<UserList />} />
//           <Route path="/user/:id" element={<UserDetails />} />
//           <Route path="in/user">
//             <Route path="login" element={<Login />} />
//             <Route path="about" element={<About />} />
//           </Route>
//         </Route>

//         <Route path="college" element={<CollegeDetails />}>
//           <Route index element={<Student />} />
//           <Route path="department" element={<Dep />} />
//           <Route path="info" element={<College />}>
//             <Route path="details" element={<Details />} />
//           </Route>
//         </Route>

//         <Route path="/*" element={<Navigate to="/in/user/login" />} />
//       </Routes>
//     </BrowserRouter>
//   );
// };

// export default Apps;

//integrate API
// import React, { useEffect, useState } from "react";

// const Apps = () => {
//   const [userData, setUserData] = useState([]);
//   const [loading, setLoading] = useState(false);
//   useEffect(() => {
//     setLoading(true);
//     getUserData();
//   }, []);
//   const getUserData = async () => {
//     const url = "http://localhost:3000/user";
//     let response = await fetch(url);
//     response = await response.json();
//     console.log(response);
//     setUserData(response);
//     setLoading(false);
//   };
//   return (
//     <div>
//       <h1>Integrate JSON Server and Loader</h1>
//       <ul className="user-list user-list-head">
//         <li>Name</li>
//         <li>Age</li>
//         <li>Email</li>
       
//       </ul>

//       {!loading ? 
//         userData.map((user) => (
//           <ul key={user.name} className="user-list">
//             <li>{user.age}</li>
//             <li>{user.city}</li>
//             <li>{user.email}</li>
//           </ul>
//         ))
//       :  (
//         <h1>Data.loading....</h1>
//       )}
//     </div>
//   );
// };
// export default Apps;


//ADD USER LIST ROUTES FOR APIs

import { NavLink, Route, Routes } from "react-router"
import './App.css/'
import UserAdd from './UserAdd'
import UserList from './UserList'

const Apps = () => {
  return (
    <div>
      <ul className="nav-list">
        <li>
          <NavLink to="/">List</NavLink>
          </li>
          <li>
          <NavLink to="/user">Add user</NavLink>
        </li>
      </ul>
    
    <Routes>
      <Route path="/" element={<UserList/>}></Route>
      <Route path="/add" element={<UserAdd/>}></Route>
    </Routes>
    </div>
  )
}

export default Apps
