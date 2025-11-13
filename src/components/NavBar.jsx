import React from "react";
import { NavLink } from "react-router-dom";
import "./NavBar.css";

function NavBar() {
  return (
    <header className="navbar">
      <div className="navbar__brand">My TODOs</div>
      <nav className="navbar__links">
        <NavLink to="/" className="navbar__link">
          Home
        </NavLink>
        <NavLink to="/todo" className="navbar__link">
          TODO List
        </NavLink>
        <NavLink to="/about" className="navbar__link">
          About
        </NavLink>
      </nav>
    </header>
  );
}

export default NavBar;
