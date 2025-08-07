// import { NavLink, Outlet } from "react-router-dom";
// import "./header.css";

// const NavBar = () => {
//   return (
//     <>
//       <div className="header">
//         <div>
//           <NavLink className="link" to="/"><h2>Logo</h2></NavLink>
//         </div>
//         <div>
//           <ul>
//             <li><NavLink className="link" to="/">Home</NavLink></li>
//             <li><NavLink className="link" to="/in/user/login">Login</NavLink></li>
//             <li><NavLink className="link" to="/in/user/about">About</NavLink></li>
//             <li><NavLink className="link" to="/college">College</NavLink></li>
//             <li><NavLink className="link" to="/user">Users</NavLink></li>
//             <li><NavLink className="link" to="/user/list">List</NavLink></li>
//           </ul>
//         </div>
//       </div>
//       <Outlet />
//     </>
//   );
// };

// export default NavBar;

import { NavLink, Outlet } from "react-router";
import "./header.css";

const NavBar = () => {
  return (
    <>
      <div className="header">
        <div>
          <NavLink className="link" to="/"><h2>Logo</h2></NavLink>
        </div>
        <div>
          <ul>
            <li><NavLink className="link" to="/">Home</NavLink></li>
            <li><NavLink className="link" to="/in/user/login">Login</NavLink></li>
            <li><NavLink className="link" to="/in/user/about">About</NavLink></li>
            <li><NavLink className="link" to="/college">College</NavLink></li>
            <li><NavLink className="link" to="/user">Users</NavLink></li>
            <li><NavLink className="link" to="/user/list">List</NavLink></li>
          </ul>
        </div>
      </div>

      {/* Now routed pages like Home will render below the navbar */}
      <Outlet />
    </>
  );
};

export default NavBar;
