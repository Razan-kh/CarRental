import { Link } from "react-router-dom";
import React from 'react';
import "../style.css"; 

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h3>Menu</h3>
      <nav>
        <ul>
          <li>
            <Link to="/">Available Cars</Link>
          </li>
          <li>
            <Link to="/reservations">My Reservations</Link>
          </li>
          <li>
            <Link to="/profile">Profile</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}