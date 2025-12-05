import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Users = () => {
  const [users, setUser] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {

    const fetchData = async () => {
      try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');

        if (response.status !== 200) {
          throw new Error("Users retrieval failed");
        }

        setUser(response.data);   // FIXED
      } 
      catch (error) {
        setError(error.message);
      }
    };

    fetchData();
  }, []);

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div>
      <h2>User List</h2>
      <ul>
        {users.map(u => (
          <li key={u.id}>
            {u.name} — {u.email}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Users;
