import React,{ useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/health")
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setUsers(data);
      })
      .catch((error) => console.log(error));
  }, []);

  return (
    <div>
      <h1>Users Data</h1>

      {users.map((user, index) => (
        <div key={user._id || index}>
          <h2>{user.name}</h2>
          <p>{user.email}</p>
          <img src={user.image} alt={user.name} width="100" />
        </div>
      ))}
    </div>
  );
}

export default App;