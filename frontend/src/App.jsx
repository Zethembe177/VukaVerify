
import './App.css'
import React from 'react'
import React, { useEffect, useState } from 'react';
import { fetchUsers } from '../services/api';

const Dashboard = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers().then(res => setUsers(res.data));
  }, []);

  return (
    <div>
      <h1>Youth Dashboard</h1>
      <ul>
        {users.map(u => <li key={u._id}>{u.name} - Skills: {u.skills.join(', ')}</li>)}
      </ul>
    </div>
  );
};

export default Dashboard;