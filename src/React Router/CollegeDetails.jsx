import { Link, Outlet, NavLink} from "react-router";

const CollegeDetails = () => {
  return (
    <div  className="college" style={{textAlign:'center'}}>
        <h1>College Page</h1>
        <h4><Link to='/'>Go Back To Home</Link></h4>
          <NavLink className="link" to="student">Student</NavLink>
          <NavLink className="link" to="department">Department</NavLink>
<NavLink className="link" to="/details">Details</NavLink>
          <Outlet/>
      </div>
  );
};

export default CollegeDetails;
