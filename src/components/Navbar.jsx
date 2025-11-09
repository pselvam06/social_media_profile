import React from "react";
import { FaHome, FaBell, FaEnvelope } from "react-icons/fa";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="logo">MySocial</div>
      <nav className="nav-icons">
        <a href="#"><FaHome /></a>
        <a href="#"><FaBell /></a>
        <a href="#"><FaEnvelope /></a>
        <img
          src="https://randomuser.me/api/portraits/men/75.jpg"
          alt="User"
          className="nav-profile"
        />
      </nav>
    </header>
  );
};

export default Navbar;
