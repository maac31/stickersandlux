import React from "react";
import { Link } from "react-router-dom";
import logo from "../images/logo.png";


function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <img src={logo} alt="Logo empresa" />
      </Link>
      <div>
        <h1>Sticker And Lux</h1>
      </div>
      <ul className="nav-links">
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/catalogo">Catálogo</Link></li>
        <li><Link to="/mision-vision">Misión y Visión</Link></li>
        <li><Link to="/contacto">Contacto</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
