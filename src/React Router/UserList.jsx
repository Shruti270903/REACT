import React from "react";
import { Link } from "react-router";
const UserList = () => {
  const userData = [
    { id: 1, name: "John", age: 25 },
    { id: 2, name: "Jane", age: 30 },
    { id: 3, name: "Bob", age: 35 },
    { id: 4, name: "chasy", age: 33 },
    { id: 5, name: "John", age: 25 },
    { id: 6, name: "Jane", age: 30 },
    { id: 7, name: "Bob", age: 35 },
    { id: 8, name: "chasy", age: 33 },
  ];
  return (
    <div style={{ marginLeft: "20px" }}>
      <h1>User List Page</h1>
      {userData.map((item) => (
        <div>
          <h4>
            <Link to={"/user/" + item.id}>{item.name}</Link>
          </h4>
        </div>
      ))}
    </div>
  );
};

export default UserList;
