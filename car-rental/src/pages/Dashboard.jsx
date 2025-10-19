import React, { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';

export default function Dashboard() {
  const { token } = useContext(AuthContext);

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Logged in! Your token is:</p>
      <pre>{token}</pre>
    </div>
  );
}
