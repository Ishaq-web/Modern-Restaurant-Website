import { NavLink } from "react-router-dom";
import "../../styles/global.css";
import { useState } from "react";

function Navbar() {
  const [isopen, setIsopen] = useState(false);
  const [showAbout, setShowAbout] = useState(false);

  return (
    <div className="row navbar align-items-center">

      {/* logo */}
      <div className="col-md-6 col-lg-3">
        <h3>
          <NavLink to="/" className="nav-logo">Restaurant</NavLink>
        </h3>
      </div>

      {/* Desktop Navigation */}
      <div className="col-lg-6 d-none d-lg-block navbar-link">
        <ul className="main-menu">
          <li>
            <NavLink to="/">Home</NavLink>
          </li>

          <li className="dropdown">
            <span
              onClick={() => setShowAbout(!showAbout)}
              style={{ cursor: "pointer" }}
            >
              About ▼
            </span>

            {showAbout && (
              <ul className="dropdown-menu-custom">
                <li>
                  <NavLink to="/about">About</NavLink>
                </li>
                <li>
                  <NavLink to="/chefs">Our Chefs</NavLink>
                </li>
                <li>
                  <NavLink to="/gallery">Gallery</NavLink>
                </li>
                <li>
                  <NavLink to="/blog">Blog</NavLink>
                </li>
              </ul>
            )}
          </li>

          <li>
            <NavLink to="/menu">Menu</NavLink>
          </li>

          <li>
            <NavLink to="/contact">Contact</NavLink>
          </li>
        </ul>
      </div>



      {/* Buttons */}
      <div className="col-6 col-lg-3 text-end">

        {/* Desktop Reserve Button */}
        <NavLink to="/reservation">
          <button className="reserve-btn1 d-none d-lg-inline-block">Reserve Table</button>
        </NavLink>

        {/* Mobile Menu Button */}
        <button className="menu-btn d-lg-none" onClick={() => setIsopen(!isopen)}> ☰ </button>

      </div>

      {/* Mobile Navigation */}
      {isopen && (
        <div className="col-12 col-md-6  d-lg-none">
          <ul className="mobile-menu">
            <li><NavLink to="/">Home</NavLink></li>

            <li >
              <NavLink to="/about" className="nav-link dropdown-toggle"
                data-bs-toggle="dropdown" aria-expanded="false">About</NavLink>
            </li>

            <li><NavLink to="/menu">Menu</NavLink></li>
            <li><NavLink to="/chefs">Chefs</NavLink></li>
            <li><NavLink to="/gallery">Gallery</NavLink></li>
            <li><NavLink to="/blog">Blog</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>

            <li><button className="reserve-btn1">Reserve Table</button></li>
          </ul>
        </div>
      )}


    </div>
  );
}

export default Navbar;