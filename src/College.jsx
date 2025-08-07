import React from "react";
// import Student from "./Student";
const College = ({ college }) => {

  return (
    <div
      style={{
        // backgroudColor: "#ccc",
          backgroundColor: "solid gray", // fixed typo here
        padding: "20px",
        margin: "20px",
        borderBottom: "2px solid #000",
        borderRadius: "10px",
      }}
    >
      <h2>Name: {college.name}</h2>
      <ul>
        <li>
          <h3>City: {college.city}</h3>
        </li>
        <li>
          <h3>Website: {college.website}</h3>
      </li>
      </ul>

          {/* this part will work without studen.jsx */}
       {college.student && (
        <div style={{ marginTop: "10px", paddingLeft: "20px" }}>
          <h3>Student List:</h3>
          {college.student.map((student, index) => (
            <ul key={index}>
              <li>Name: {student.name}</li>
              <li>Age: {student.age}</li>
              <li>Email: {student.email}</li>
            </ul>
          ))}
        </div>
      )}
    
    </div>
  );
};
export default College;
