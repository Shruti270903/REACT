import React, {
  startTransition,
  useActionState,
  useEffect,
  useTransition,
} from "react";
// import { Link } from "react-router-dom";
import dogu from "./assets/dogu.jpg";
// import assets from './assets';
import { useState } from "react";
import Counter from "./Counter";
import Toggle from "./Toggle";
import Props from "./Props";
import AdvProps from "./AdvProps";
import Wrapper from "./Wrapper";
import CheckBox from "./CheckBox";
import User from "./User";
import Clock from "./Clock";
import College from "./College";
import Counters from "./Counters";
import "./css/style.css"; // import CSS file
import UserProfile from "./userProfile";
import styled from "styled-components";
import { Button } from "react-bootstrap";
import { Alert } from "react-bootstrap";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { useRef } from "react";
import Users from "./Users";
import UserInput from "./UserInput";
import { useFormStatus } from "react-dom";
import Child from "./Child";
import Parent from "./Parent";
import { useId } from "react";
import { Fragment } from "react";
import useToggle from "./useToggle";
// import CollegeComponent from "./CollegeComponent";
// import { SubjectContext } from "./ContextData";

// import Student from "./Student";
// const fruit=(name)=>{
//   alert(name)
// }
function App() {
  //   const name="shruti"
  //   const userObj={
  //   name:"pateriya",
  //   email:"shrutikashyap@gmail.com",
  //   age:22
  //   }
  //  const userArray=["sdd", "wfwefew", "wwfwef"];
  //   let x=10;
  //   let y =20;
  //   // let paths='https://cdn.pixabay.com/photo/2024/08/25/02/16/sunflower-8995443_1280.jpg'

  //    function fruit(){
  //     return "Apple"
  //    }
  //    function sum(a,b){
  //     return a+b
  //    }
  //    function operation(a,b, op){

  //     if(op=="+"){
  //       return a+b;
  //     }else if(op=="-"){
  //       return a-b
  //     }else{
  //       return a*b
  //     }
  //   }
  //     return(
  //       <div>
  //         <h1>jsx with curley braces</h1>
  //       <h1>{name? name:"user not found"}</h1>
  //       <h1>{x+y}</h1>
  //    {/* <img src={paths} alt="hello" /> */}
  //    <img src={dogu} alt="dogesh" width="1000px" />

  //       <h1>{fruit()}</h1>
  //       {sum(10, 100)}
  //       <h1>{operation(20,10, "")}</h1>
  //       <h1>{userObj.name}</h1>
  //        <h1>{userObj.age}</h1>
  //        <h1>{userArray[0]}</h1>
  //       <input type="text" value={name} id={name} />

  //         </div>
  //     )

  // function callFun(){
  //   alert("function called")
  // }

  // const fruit=(name)=>{
  //   alert(name)
  // }

  //  return (
  //   <div>
  //     <h1>Event and function call </h1>
  //     <button onClick={()=>fruit("banana")}>Click Me bae</button>
  //   </div>
  //  )

  // let fruit ="Apple";

  // const handleFruit=()=>{
  //   fruit= "banana";
  //   console.log(fruit)
  // }

  // const [fruit, setFruit]= useState("Apple");

  // const handleFruit=()=>{
  //   setFruit("Banana")
  // }
  // return(
  //   <div>
  //     <h1>State in react Js</h1>
  //     <h1>{fruit}</h1>
  //     <button onClick={handleFruit}>Change fruit namec </button>
  //   </div>
  // )
  // return(
  //   <div>
  //     <h1>State in react </h1>
  //     <h1>{fruit}</h1>
  //     <button onClick={handleFruit}>change fruit name</button>
  //     <Counter/>
  //   </div>

  // )

  //toggle

  // const[display, setDisplay]=useState(true);
  // return (
  //   <>
  //     <h1>Toggle in React</h1>
  //     <button onClick={()=>setDisplay(!display)}>Toggle</button>

  //     {/* {
  //       display? <h1>Toggle</h1> : null
  //     } */}

  //     {
  //       display? <Toggle/> : null
  //     }
  //  </>
  // )

  //multiple condition
  // const [count, setCount] = useState(0);
  // return(
  //   <div>
  //     <h1>{count}</h1>
  //     <button onClick={()=>setCount(count +1 )}>Counter</button>

  //   </div>
  // )

  //props
  //by variable
  // let name="shruti",
  // let age=20;
  // let course="BCA";

  //by object
  // let userObject1 = {
  //   name: "shruti",
  //   age: "22",
  //   course: "BCA",
  // };
  // let userObject2 = {
  //   name: "laura",
  //   age: "21",
  //   course: "BBA",
  // };
  // let userObject3 = {
  //   name: "lia",
  //   age: "21",
  //   course: "BAJMC",
  // };

  //by array
  // let collegelist=['LLDIMS', 'DDU', 'BBDU', 'BHU', 'ITM', 'IIT', 'IIM'];
  // const [student, setStudent]= useState()

  // return (
  // <div>
  {
    /* <h1>PROPS learning</h1>
      <hr /> */
  }
  {
    /* <Props name="shruti" age="22" course="BCA"/>  */
  }
  {
    /* <Props name={name} age={age} course={course}/> */
  }
  {
    /* 
      <Props user={userObject1} />
      <hr />
      <Props user={userObject2} />
      <hr />
      <Props user={userObject3} /> */
  }

  {
    /* <Props name={collegelist[0]}/>
         <Props name={collegelist[1]}/>
             <Props name={collegelist[2]}/>
                    <Props name={collegelist[3]}/>
                    <Props name={collegelist[4]}/> */
  }

  {
    /* {student && <Props name={student}/>}
              <button onClick={()=>setStudent("shruti pateriya")}>Update Student Name</button> */
  }

  {
    /* <AdvProps name="pateriya" />
      <AdvProps />
      <AdvProps name="shrui"></AdvProps> */
  }

  {
    /* //wrapper */
  }
  {
    /* <h1>wrapper in react</h1>
      <Wrapper color="orange"/>
      <h1 style={{color:"solid pink ", textAlign:"center", margin:"5px"}}>Hello EveryOne</h1>
      <Wrapper/>

      <Wrapper color="blue">
        <h1>Hello shruti</h1>       
      </Wrapper>

      <Wrapper>
        <h1>hello admin</h1>
        <h2 style={{color:"red"}}>please login</h2>
      </Wrapper> */
  }
  // </div> );

  //get input field value
  //     const [val, setVal]=useState("")
  // return(
  //   <div>
  //    <h1> Get input field value</h1>
  //    <input type="text" value={val} onChange={(event)=>setVal(event.target.value)} placeholder="Enter User" />
  //    <h1>{val}</h1>
  //    <button onClick={()=>setVal("")}>Clear value</button>
  //   </div>

  // )

  //       }

  //controlled component
  // const [name, setName] = useState("");
  // const [password, setPassword] = useState("");
  // const [email, setEmail] = useState("");
  // return (
  //   <div>
  //     <h1>controlled component</h1>
  //     <form action="" method="get"></form>
  //     <input
  //       type="text" value={name}
  //       onChange={(event) => setName(event.target.value)}
  //       placeholder="Enter name"
  //     />
  //     <br />
  //     <input
  //       type="text" value={password}
  //       onChange={(event) => setPassword(event.target.value)}
  //       placeholder="enter password"
  //     />
  //     <br />
  //     <input
  //             type="text" value={email}
  //       onChange={(event) => setEmail(event.target.value)}
  //       placeholder="enter email"
  //     />
  //     <br />
  //     <button>Submit</button>
  //     <button onClick={()=>{setEmail(''); setName('');setPassword('') }}>clear </button>
  //     <h3>{name}</h3>
  //     <h3>{password}</h3>
  //     <h3>{email}</h3>
  //   </div>
  // );

  // return(
  //   <div>
  //     <h1>Handle check boxes</h1>
  //     <CheckBox/>
  //   </div>
  // )

  //handle radio and dropdown
  //   const [gender, serGender]= useState('female');
  //   const [city, setCity]=useState('');
  //   return(
  //   <div>
  //     <h1>handle radio and dropdown</h1>
  //     <h4>Select Gender</h4>
  //     <input type="radio" onChange={(event)=>serGender(event.target.value)} name="gender" value="male"
  //     checked={gender=="male"} id="male" />
  //     <label htmlFor="male">male</label>
  //     <input type="radio" onChange={(event)=>serGender(event.target.value)} name="gender" value="female"
  //     checked={gender=="female"} id="female" />
  //     <label htmlFor="female">female</label>
  //     <h2>Gender Selected: {gender}</h2>
  //     <br /><br />
  //     <h4>select city</h4>
  //     <select onChange={(event)=>setCity(event.target.value)} defaultValue={"delhi"} >
  //       <option value="noida">Noida</option>
  //       <option value="gurgaon">Gurugram</option>
  //       <option value="delhi">Delhi</option>
  //     </select>
  //   <h2>Selected City:{city}</h2>
  //   </div>
  //   );
  // }

  //MAP FUNCTION
  // const userData = [
  //   { id: 1, name: "shruti", age: 22, email: "abc@gmail.com", city: "delhi" },
  //   { id: 2, name: "maria",age: 30, email: "maria@gmail.com", city: "gurgaon"},
  //   { id: 3, name: "laura", age: 29, email: "laura@gmail.com", city: "noida" },
  //   { id: 4, name: "marry", age: 20, email: "marry@gmail.com", city: "france" },
  //   { id: 5, name: "peter", age: 25, email: "peter@gmail.com", city: "usa" }
  // ];
  // return (

  //<div>
  // </div>   <h2>Reuse component in loops</h2>
  //  {userData.map((user) => (
  //       <div key={user.id}>
  //         <User data={user} />
  //       </div>
  //     ))}
  // {/* <h1>loops in jsx with MAP function</h1>
  // <h4>now with loop</h4>
  // <table border="5">
  //   <thead>
  //     <tr>
  //       <td>ID</td>
  //       <td>NAME</td>
  //       <td>AGE</td>
  //       <td>EMAIL</td>
  //       <td>CITY</td>
  //     </tr>
  //   </thead>
  //   <tbody>
  //     userData.map((user)=>(
  //     <tr key={user.id}>
  //       <td>{user.id}</td>
  //       <td>{user.name}</td>
  //       <td>{user.email}</td>
  //       <td>{user.city}</td>
  //     </tr>
  //     ))
  //   </tbody>
  // </table> */}

  //  { /* <h4>Dummy data without loop</h4>
  //   <table border="5">
  //     <thead>
  //       <tr>
  //         <td>NAME</td>
  //         <td>AGE</td>
  //         <td>EMAIL</td>
  //         <td>CITY</td>
  //       </tr>
  //       <tr>
  //         <td>Shruti</td>
  //         <td>abc@gmail.com</td>
  //         <td>delhi</td>
  //       </tr>
  //       <tr>
  //         <td>SHRUTI</td>
  //         <td>22</td>
  //         <tr>
  //           <td>abc@gmail.com</td>
  //           <td>delhi</td>
  //         </tr>
  //         <td>sHRUTi</td>
  //         <td>22</td>
  //         <td>abc@gmail.com</td>
  //         <td>delhi</td>
  //       </tr>
  //     </thead>
  //   </table> */}

  //clock formation
  // const [color, setColor] = useState("white");
  // return (
  //   <div>
  //     <h1
  //       style={{
  //         color: "green",
  //         background: "black",
  //         width: "27rem",
  //         height: "5rem",
  //         borderRadius: "1.2rem",
  //       }}
  //     >
  //       Clock by react jsx
  //     </h1>
  //     <select onChange={(event) => setColor(event.target.value)}>
  //       <option value={"red"}>Red</option>
  //       <option value={"blue"}>Blue</option>
  //       <option value={"green"}>Green</option>
  //       <option value={"orange"}>Orange</option>
  //       <option value={"white"}>White</option>
  //       <option value={"purple"}>Purple</option>
  //       <option value={"pink"}>Pink</option>
  //       <option value={"magenta"}>Magenta</option>
  //            <option value={"violet"}>Violet</option>
  //     </select>
  //     <br />
  //     <Clock color={color} />
  //   </div>
  // );

  //nested looping
  // const collegeData = [
  //   {
  //     name: "lldims",
  //     city: "south delhi",
  //     website: "www.lldims.com",
  //     student: [
  //       { name: "shruti", age: 22, email: "shruti@gmail.com" },
  //       { name: "siddharth", age: 21, email: "siddharth@gmail.com " },
  //       { name: "sid", age: 23, email: "sid@gmail.com" },
  //     ],
  //   },
  //   {
  //     name: "DU",
  //     city: "north delhi",
  //     website: "www.du.com",
  //     student: [
  //       { name: "shrutiiii", age: 22, email: "shruti@gmail.com" },
  //       { name: "siddharthjjkjk", age: 21, email: "siddharth@gmail.com" },
  //     ],
  //   },
  //   {
  //     name: "IIT",
  //     city: "south delhi",
  //     website: "www.iit.com",
  //   },
  // ];
  //   return (
  //     <div>
  //       <h1>Reuse component in loop</h1>
  //       {collegeData.map((college, index) => (
  //         <div key={index}>
  //       <College college={college} />
  //       </div>
  //        ))}
  //        {
  //         collegeData && collegeData.student.map((student,index)=>(
  //           <div key={index}>
  //        <Student student={collegeData.student}/>
  //        </div>
  //        ))
  // }
  //     </div>
  //   );
  // this by using Student.jsx also
  // return (
  //     <div>
  //       <h1>Reuse component in loop</h1>
  //       {collegeData.map((college, index) => (
  //         <div key={index}>
  //           <College college={college} />
  //           {college.student && (
  //             <Student student={college.student} />
  //           )}
  //         </div>
  //       ))}
  //     </div>
  //   );

  //this without using student.jsx nested looping in array
  // return (
  //     <div>
  //       <h1>Reuse component in loop</h1>
  //       {collegeData.map((college, index) => (
  //         <div key={index}>
  //           <College college={college} />
  //         </div>
  //       ))}
  //     </div>
  //   );

  //useeffect hook
  // const[counter, setCounter]=useState(0);
  // const[data,setData]=useState(0);

  // useEffect(() =>{
  //  callOnce();
  //  counterFunction();
  // },[counter])

  // function counterFunction(){
  // console.log("counter function ", counter);
  // }
  // function callOnce(){
  //   console.log("callonce function called");
  //   }

  //  return(
  //   <div>
  // <h1>useEffect Hook</h1>
  // <button onClick={()=>setCounter(counter +1)}>Counter {counter}</button>
  // <button onClick={()=>setData(data +1)}>Data {data}</button>
  // <Counters/>
  //   </div>
  // )
  //handle side effects of useEffect
  // const [count, setCount]= useState(0);
  // const[data, setData]=useState(0);
  // const[display, setDisplay]= useState(true);
  // return(
  //   <div>
  // {
  //   //display? <Counters count={count} data={data}></Counters>>:null
  // }
  //     <Counters count={count} data={data}/>
  //     <button onClick={()=>setCount(count+1)}>Counter </button>
  //     <button onClick={()=>setData(data)}>Data</button>
  //     <button onClick={()=>setDisplay(!display)}>Toggle</button>
  //   </div>
  // )

  //style in react
  // const [cardStyle, setCardStyle] = useState(
  //   // const cardStyle=
  //   {
  //     border: "2px solid #cccccc3b",
  //     width: "18rem",
  //     height: "25rem",
  //     boxShadow: "1px 2px 3px 8px #cccccc3b",
  //     padding: "5px",
  //   }
  // );
  // const [textColor, setTextColor] = useState("purple");
  // const [grid, setGrid] = useState(true);

  // const updateTheme = (bgColor, textColor) => {
  //   setCardStyle({ ...cardStyle, backgroundColor: bgColor });
  //   setTextColor(textColor);
  // };
  // return (
  //   <>
  //     {/* <h1 style={{ color: "black", backgroundColor: "gray" }}>
  //       Inline style in react js */}

  //     {/* </></h1> */}
  //     <h1>Dynamic and conditional inline Style</h1>

  //     <button onClick={() => updateTheme("gray", "#ccc")}> Gray Theme</button>
  //     <button onClick={() => updateTheme("pink", "black")}>
  //       {" "}
  //       Default Theme{" "}
  //     </button>
  //     <button onClick={()=>setGrid(!grid)}>Toggle Grid</button>
  //     <div style={{ display: grid ? "flex" : "block", flexWrap: "wrap" }}>
  //       <div style={cardStyle}>
  //         <img
  //           style={{ width: "18rem", height: "19rem" }}
  //           src="https://as1.ftcdn.net/v2/jpg/01/13/41/66/1000_F_113416666_a7CuS6cvc6D5P5ezUbsTMexJHm9iAgga.jpg"
  //           alt=""
  //           srcSet=""
  //         />
  //         <div style={{ color: textColor }}>
  //           <h4>Shruti pateriya</h4>
  //           <p>will become a software developer</p>
  //         </div>
  //       </div>
  //       <div style={cardStyle}>
  //         <img
  //           style={{ width: "18rem", height: "19rem" }}
  //           src="https://as1.ftcdn.net/v2/jpg/01/13/41/66/1000_F_113416666_a7CuS6cvc6D5P5ezUbsTMexJHm9iAgga.jpg"
  //           alt=""
  //           srcSet=""
  //         />
  //         <div>
  //           <h4>Shruti pateriya</h4>
  //           <p>will become a software developer</p>
  //         </div>
  //       </div>
  //       <div style={cardStyle}>
  //         <img
  //           style={{ width: "18rem", height: "19rem" }}
  //           src="https://as1.ftcdn.net/v2/jpg/01/13/41/66/1000_F_113416666_a7CuS6cvc6D5P5ezUbsTMexJHm9iAgga.jpg"
  //           alt=""
  //           srcSet=""
  //         />
  //         <div>
  //           <h4>Shruti pateriya</h4>
  //           <p>will become a software developer</p>
  //         </div>
  //       </div>
  //       <div style={cardStyle}>
  //         <img
  //           style={{ width: "18rem", height: "19rem" }}
  //           src="https://as1.ftcdn.net/v2/jpg/01/13/41/66/1000_F_113416666_a7CuS6cvc6D5P5ezUbsTMexJHm9iAgga.jpg"
  //           alt=""
  //           srcSet=""
  //         />
  //         <div>
  //           <h4>Shruti pateriya</h4>
  //           <p>will become a software developer</p>
  //         </div>
  //       </div>
  //       <div style={cardStyle}>
  //         <img
  //           style={{ width: "18rem", height: "19rem" }}
  //           src="https://as1.ftcdn.net/v2/jpg/01/13/41/66/1000_F_113416666_a7CuS6cvc6D5P5ezUbsTMexJHm9iAgga.jpg"
  //           alt=""
  //           srcSet=""
  //         />
  //         <div>
  //           <h4>Shruti pateriya</h4>
  //           <p>will become a software developer</p>
  //         </div>
  //       </div>
  //       <div style={cardStyle}>
  //         <img
  //           style={{ width: "18rem", height: "19rem" }}
  //           src="https://as1.ftcdn.net/v2/jpg/01/13/41/66/1000_F_113416666_a7CuS6cvc6D5P5ezUbsTMexJHm9iAgga.jpg"
  //           alt=""
  //           srcSet=""
  //         />
  //         <div>
  //           <h4>Shruti pateriya</h4>
  //           <p>will become a software developer</p>
  //         </div>
  //       </div>
  //       <div style={cardStyle}>
  //         <img
  //           style={{ width: "18rem", height: "19rem" }}
  //           src="https://as1.ftcdn.net/v2/jpg/01/13/41/66/1000_F_113416666_a7CuS6cvc6D5P5ezUbsTMexJHm9iAgga.jpg"
  //           alt=""
  //           srcSet=""
  //         />
  //         <div>
  //           <h4>Shruti pateriya</h4>
  //           <p>will become a software developer</p>
  //         </div>
  //       </div>{" "}
  //       <div style={cardStyle}>
  //         <img
  //           style={{ width: "18rem", height: "19rem" }}
  //           src="https://as1.ftcdn.net/v2/jpg/01/13/41/66/1000_F_113416666_a7CuS6cvc6D5P5ezUbsTMexJHm9iAgga.jpg"
  //           alt=""
  //           srcSet=""
  //         />
  //         <div>
  //           <h4>Shruti pateriya</h4>
  //           <p>will become a software developer</p>
  //         </div>
  //       </div>
  //     </div>
  //   </>
  // );

  //external css
  //   return(
  //   <>
  //   <h1 className="heading">external CSS</h1>
  //   <div className="user-card">
  //       <img className="img-style" src="https://as1.ftcdn.net/v2/jpg/01/13/41/66/1000_F_113416666_a7CuS6cvc6D5P5ezUbsTMexJHm9iAgga.jpg" alt="" />

  //   <div>
  // <h4>Shruti Pateriya</h4>
  // <p>become software developer</p>
  //   </div> </div>
  //     </>
  //   )
  // return(
  //   <>
  //   <h1>Style with css Module in React Js</h1>
  //   <h1 className='heading'>User Profiles</h1>
  //   <div style={{display:'flex', flexWrap:'wrap'}}>
  //   <UserProfile/> <UserProfile/>
  //   <UserProfile/> <UserProfile/>
  //   <UserProfile/><UserProfile/><UserProfile/>
  //   <UserProfile/><UserProfile/>
  //   <UserProfile/><UserProfile/>
  //   <UserProfile/><UserProfile/> <UserProfile/>
  //   <UserProfile/><UserProfile/>
  // </div>
  //   </>
  // )

  //Styled ccomponent

  //this is in css
  // const Heading = styled.h1`
  // color:red:
  // border:1px solid green:
  // border-radius:5px:
  // :20px:
  // padding:20px
  // `

  //this is in jsx

  // const Heading = styled.h1({
  // color:'purple',
  // border:'1px solid green',
  // borderRadius:'5px',
  // margin:'20px',
  // padding:'20px'
  // })

  // const StyleBtn= styled.button({
  //   color:'yellow',
  //   width:'130px',
  //   height:'40px',
  //   margin:'20px',
  //   borderColor:'white',
  // })
  // const[count, setCount]=useState(true)
  // return(
  //   <>
  //   <h1>Styled Component with react js</h1>
  // <Heading>Hello ......... </Heading>
  // <Heading>Hello ......... </Heading>
  // <Heading>Hello ......... </Heading>
  // <Heading>Hello ......... </Heading>
  // <Heading>Hello ......... </Heading>
  // <Heading>Hello ......... </Heading>
  // <Heading>Hello ......... </Heading>
  // <StyleBtn>click</StyleBtn>
  //   <StyleBtn>click</StyleBtn>
  //   <StyleBtn>verification</StyleBtn>
  //   <StyleBtn onClick={()=>setCount(!count)}>reward</StyleBtn>
  //   </>
  // )

  //BootStrap use in jsx
  // return(
  //   <>

  //    <Navbar expand="lg" className="bg-body-tertiary">
  //       <Container>
  //         <Navbar.Brand href="#home">React-Bootstrap</Navbar.Brand>
  //         <Navbar.Toggle aria-controls="basic-navbar-nav" />
  //         <Navbar.Collapse id="basic-navbar-nav">
  //           <Nav className="me-auto">
  //             <Nav.Link href="#home">Home</Nav.Link>
  //             <Nav.Link href="#link">Link</Nav.Link>
  //             <NavDropdown title="Dropdown" id="basic-nav-dropdown">
  //               <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
  //               <NavDropdown.Item href="#action/3.2">
  //                 Another action
  //               </NavDropdown.Item>
  //               <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
  //               <NavDropdown.Divider />
  //               <NavDropdown.Item href="#action/3.4">
  //                 Separated link
  //               </NavDropdown.Item>
  //             </NavDropdown>
  //           </Nav>
  //         </Navbar.Collapse>
  //       </Container>
  //     </Navbar>
  //   <h1>BootStrap in react js</h1>
  //   <Button>OK</Button>

  //   <hr />
  //   <Alert variant='warning'>Bootstrap alert features</Alert>

  // <Button onClick={()=>alert("Bootstrap Button")} variant="danger">BootStrap Button</Button>

  //   <Button onClick={()=>alert("ok for success ")} variant="success">OK</Button>
  //   <Button onClick={()=>alert("ok for warning")}variant="warning">OK</Button>
  //   <Button onClick={()=>alert("ok for danger")}variant="danger">OK </Button>
  //   <Button onClick={()=>alert("Simple button Click")}>Simple Button</Button>
  //   </>
  // )

  //useRef Hook

  //  const inputRef=useRef(null);
  //  const h1Ref=useRef(null);
  //  const inputHandler=()=>{
  //   console.log(inputRef);
  //   inputRef.current.focus();
  //   inputRef.current.style.color='yellow'
  //   inputRef.current.placeholder="enter password"
  //   inputRef.current.value="123"
  //  }
  //  const h1handler=()=>{
  //   h1Ref.current.style.color="green"
  //  }
  //  const toggleHandler=()=>{

  //   if( inputRef.current.style.display !='none'){
  //     inputRef.current.style.display='none'
  //   }else{
  //     inputRef.current.style.display='inline'
  //   }
  //  }
  // return(
  //   <>
  //   <h1>useRef Hook</h1>
  //   <button onClick={toggleHandler}>Toggle</button>

  //   <input  ref={inputRef} type="text" placeholder="Enter user name" />
  //   <button onClick={()=>inputHandler(inputRef)}>Focus on Input field</button>

  //   <h1 ref={h1Ref}>ref steps steps</h1>
  //   <button onClick={h1handler}>Handler</button>

  //   </>

  //unControlled component

  //const userRef=useRef();
  //const passwordRef=useRef();

  // const handleForm=(event)=>{
  //   event.preventDefault();

  // const user= document.querySelector("#user").value;
  //  const password= document.querySelector("#password").value;
  // console.log(user, password);
  // }

  // const handleFormRef=(event)=>{
  //   event.preventDefault();
  //   const user=userRef.current.value
  //   const password=passwordRef.current.value
  //   console.log(user, password)
  // }
  // return(
  //   <>
  //   <h1>unControlled component</h1>
  //   <form action="" method="post" onSubmit={handleForm}>
  //     <input type="text" id="user" placeholder="enter user name" />
  //     <br /><br />
  //     <input type="password" id="password" placeholder="enter user password" />
  //     <br /><br />

  //     <button>Sumit</button>
  //   </form>
  //   <hr />

  //    <form action="" method="post" onSubmit={handleFormRef}>
  //     <input type="text"  ref={userRef} id="userRef" placeholder="enter user name" />
  //     <br /><br />
  //     <input type="password" ref={passwordRef} id="passwordRef" placeholder="enter user password" />
  //     <br /><br />

  //     <button>Sumit  by Ref</button>
  //   </form>
  //   </>
  // )

  //function passing as props in jsx
  //   const displayName=(name)=>{
  //     alert(name)
  //   }
  //   const getUser=()=>{
  //     alert("get user  function clicked")
  //   }
  //   return(
  //     <>
  //     <h1>function passing as props in component</h1>
  // <h2>call parent component function from child component</h2>
  //    <Users displayName={displayName} name="shruti" onClick={getUser} />
  //      <Users displayName={displayName} name="huulululu"onClick={getUser}/>
  //       <Users displayName={displayName} name="hihihhi" onClick={getUser}/>
  //        <Users displayName={displayName} getUser={getUser}/>
  //     </>
  //   )

  //forward Ref in react js 19

  // const  inputRef=useRef(null);

  // const updateInput=()=>{
  //   inputRef.current.value=1000;
  //   inputRef.current.focus();
  // }
  // return(
  //   <>
  //   <h1>Forward Ref</h1>
  // <UserInput ref={inputRef}/>
  //   <button onClick={updateInput}>Update input field</button>

  //   </>
  // )

  // useFormStatus Hook
  // const handleSubmit = async () => {
  //   await new Promise((res) => setTimeout(res, 5000));
  //   console.log("submit");
  // };
  // function CustomerForm() {
  //   const { pending } = useFormStatus();
  //   console.log(pending);
  //   return (
  //     <div>
  //       <input type="text" placeholder="Enter name" />
  //       <br /> <br />
  //       <input type="text" placeholder="Enter password" />
  //       <br /> <br />
  //       <button disabled={pending}>{pending ? "Submitting" : "Submit"}</button>
  //     </div>
  //   );
  // }
  // return (
  //   <>
  //     <h1>useFormStatus Hook in React js 19</h1>
  //     <form action={handleSubmit}>
  //       {CustomerForm()}
  //       </form>
  //   </>
  // );

  //useTransition Hook in React js 19

  // const[pending, setPending]=useTransition();

  // const handleButton=()=>{
   
  //   startTransition(async()=>{

  //  await new Promise(res=>setTimeout(res, 10000))
  //   })
  //   setPending(true);

  // }
  // return(
  //   <div>
  //     <h1>useTransition Hook</h1>
  //     {/* <button disabled={pending} onClick={handleButton}>Click</button> */}
  //     <button disabled={pending} onClick={handleButton}>Click</button>
  //     {
  //       pending?
  //         <img src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExbHg2bzI0a3Rjbmp1N3VqbHltYWRuNzI3Y2RvbXdxdTlwcHVkbGd0MCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/uIJBFZoOaifHf52MER/giphy.gif" alt="" />:null
  //     }
  //   </div>
  // )

  //derived state in react
  //helps for increasing performan
  // const [users, setUsers] = useState([]);
  // const [user, setUser] = useState("");
  // const handleAddUser = () => {
  //   setUsers([...users, user]);
  // };

  // const total = users.length;
  // const last = users[users.length - 1];
  // const unique = [...new Set(users)].length;
  // return (
  //   <>
  //     <h1>Derived State in React js</h1>
  //     <h2>Total User:{total}</h2>
  //     <h2>Last User:{last}</h2>
  //     <h2>Total Unique User:{unique}</h2>
  //     <input
  //       type="text"
  //       onChange={(event) => setUser(event.target.value)}
  //       placeholder="enter user"
  //     />
  //     <button onClick={handleAddUser}>Add User</button>

  //     {users.map((item, index) => (
  //       <h4 key={index}>{item}</h4>
  //     ))}
  //   </>
  // );

  //Lifting state in React js

  // const [user, setUser] = useState('');
  // return(
  //   <>
  //   <h1>Lifting State in React js</h1>
  //   <Child setUser={setUser}/>
  //   <Parent user={user}/>

  //   </>
  // )
  //const[name,setName]=useState('shruti pateriya');
  // const[data, setData]=useState({
  //   name:'shruti pateriya',
  //   age:20,
  //   address:{
  //     street:'123 main st',
  //     city:'new york',
  //     state:'ny'
  //     }
  // })
  // const handleName=(val)=>{
  // // setName("shrutu")
  // data.name=val
  // setData({...data})
  // }
  // const handleCity=(city)=>{
  //   data.address.city=city;
  //   console.log(city)
  //   setData({...data, address:{...data.address, city}})
  // }
  // return(
  //   <>
  //   {/* <button onClick={handleName}>Update Name</button>   */}
  //   <h1>Updating Objects in state.</h1>
  //   <input type="text" placeholder="enter name" onChange={(event)=>handleName(event.target.value)} />
  //    <input type="text" placeholder="enter city" onChange={(event)=>handleCity(event.target.value)} />
  //   <h2>Name: {data.name}</h2>
  //     <h2>Age:: {data.age}</h2>
  //    <h2>Address: {data.address.street}</h2>
  // <h2>City: {data.address.city}</h2>
  // <h2>State: {data.address.state}</h2>

  //   </>
  // )

  //updating Array in State in react js
  // const[data, setData]= useState([
  //   'shruti', 'pateriya', 'shrutu', 'pateriya', 'chalo tum bhi aa hi jao'
  // ]);
  // const [dataDetails,setDataDetails]=useState([
  //   {name:'shruti',age:20},
  //   {name:'pateriya',age:21},
  //   {name:'shrutu',age:22},
  //   {name:'pateriya',age:23}
  // ]);

  //   const handleUser=(name)=>{
  // // console.log(name);
  // data[data.length-1] =name;
  // // console.log(data)
  // setData([...data])
  //   }
  //   const handleAge=(age)=>{
  //     dataDetails[dataDetails.length-1].age=age;
  //    // console.log(dataDetails)
  //     setDataDetails([...dataDetails])
  //   }
  // return(
  //   <>
  //   <h1>Updating Array in State</h1>
  // {/* <h2>{name}</h2> */}
  // {/* <button onClick={()=>setName("shrutu pataliya")}>Update Name</button> */}
  // <input type="text" placeholder="enter last user name" onChange={(e)=>handleUser(e.target.value)}/>
  // {
  //   data.map((item, index)=>(
  //     <h3 key={index}>{item}</h3>

  //     ))
  //   }
  //   <hr />
  //   <input type="text" placeholder="enter last user name" onChange={(e)=>handleAge(e.target.value)}/>

  //   {
  //   dataDetails.map((item, index)=>(
  // <h4 key={index}>{item.name}, {item.age}</h4>
  //   ))
  //  }
  //   </>
  // );
  //useActionState Hook in React js
  // const handleSubmit = async (previousData, formdata) => {
  //   let name = formdata.get("name");
  //   let password = formdata.get("password");

  //   // console.log("handleSubmit called ", name, password);
  //   await new Promise((res) => setTimeout(res, 1000));
  //   if (name && password) {
  //     return { message: "Data Submitted" };
  //   } else {
  //     return { error: "failed to  Submit, Enter proper data" };
  //   }
  // };
  // const [data, action, pending] = useActionState(handleSubmit, undefined);
  // return (
  //   <>
  //     <h1>useActionState Hook in React js </h1>
  //     <form action={action}>
  //       <input
  //         type="text"
  //         defaultValue={data?.name}
  //         placeholder="enter name"
  //         name="name"
  //       />
  //       <br />
  //       <br />
  //       <input
  //         type="text"
  //         defaultValue={data?.password}
  //         placeholder="enter password"
  //         name="password"
  //       />
  //       <br />
  //       <br />
  //       <button disabled={pending}>Submit data</button>
  //     </form>

  //     {data?.error && <span style={{ color: "red" }}>{data?.error}</span>}
  //     {data?.message && <span style={{ color: "green" }}>{data.message}</span>}
  //     <h3>Name: {data?.name}</h3>
  //     <h3>Password: {data?.password}</h3>
  //   </>
  // );

  //useid Hook in React 19 js
  //?
  //<></> this is fragment, helps to remove extra parent div/element.
  // const name=useId();
  // const password=useId();
  // const terms=useId();
  // const skills=useId();
  // return(
  //  <>  <h1>useId Hook in React 19 js</h1>
  //   {/* <h1>{name}</h1>
  //   <h1>{password}</h1> */}
  // <Counter/>
  // </>
  // )

  //custom hooks

  // const[value, toggleValue]= useToggle(false);
  // const[data, setData]= useToggle(true);
  // //console.log("val---...--ue", value);
  // return(
  //    <>
  //  <button onClick={toggleValue}>Toggle Heading</button>
  //  <button onClick={()=>toggleValue(false)}>Hode Heading</button>
  //  <button onClick={()=>toggleValue(true)}>Shoe Heading</button>
  //  {
  //   value? <h1>custom hooks in react js</h1>: null
  //  }
  //  <hr />
  //  <h1>Second Heading</h1>
  //  <button onClick={setData}>Toggle Heading</button>
  //  <button onClick={()=>setData(false)}>Hode Heading</button>
  //  <button onClick={()=>setData(true)}>Shoe Heading</button>
  //   </>
  // )
//  return(
// //   <div style={{backgroundColor:'yellow', padding:'10px'
// //   }}> 
// // {/* <SubjectContext.Provider value="English"> */}
// // <h1>Context API</h1>
// //   {/* <CollegeComponent/> */}
// // {/* </SubjectContext.Provider> */}
// //   </div>
//  )
}
export default App;
