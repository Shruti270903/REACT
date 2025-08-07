import React from "react";
import { useState } from "react";

const CheckBox = () => {
  const [skills, setSkills] = useState([]);
  const handleSkills = (event) => {
    console.log(event.target.value, event.target.checked);
    if(event.target.checked){
        setSkills([...skills,event.target.value]);
    }
    else{
         setSkills([...skills.filter((item)=>item!=event.target.value)])
    }
  }
  return (
    <div>
      <h2>Select your skills</h2>
      <input onChange={handleSkills} type="checkbox" id="java" value="JAVA" />
      <label htmlFor="JAVA">JAVA</label>
      <br />
      <br />

      <input onChange={handleSkills} type="checkbox" id="JS" value="JS" />
      <label htmlFor="JS">JS </label>
      <br />
      <br />

      <input
        onChange={handleSkills}
        type="checkbox"
        id="PYTHON"
        value="PYTHON"
      />
      <label htmlFor="PYTHON">PYTHON</label>
      <br />
      <input onChange={handleSkills} type="checkbox" id="C++" value="C++" />
      <label htmlFor="C++">C++</label>

      <h1>{skills.toString()}</h1>
    </div>
  );
};

export default CheckBox;
