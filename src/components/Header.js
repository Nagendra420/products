import React from "react";
import logo from "../assets/logo.png";
import "./Header.css";

function Header() {
  return (
    <header className="header">
        <h1 className="h1">LOGO</h1>
      <div className="header-left">
        <img src={"https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg"} alt="Logo" className="style" />
      </div>

      <nav className="nav-links">
        <a href="#">Shop</a>
        <a href="#">Skills</a>
        <a href="#">Stories</a>
        <a href="#">About</a>
        <a href="#">Contact Us</a>
      </nav>

      <div className="header-right">
        <button className="icon-btn">🔍</button>
        <button className="icon-btn">❤</button>
        <button className="icon-btn">🛒</button>
        <button className="icon-btn">👤</button>
        <span className="lang">ENG ⌄</span>
      </div>
    </header>
  );
}

export default Header;

