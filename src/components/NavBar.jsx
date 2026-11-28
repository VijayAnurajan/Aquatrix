import React from "react";
import '../styles/NavBar.css'; 

const NavBar = () => {
  return (
    <header>
      {/* Top Contact Bar */}
      <div className="bg-white border-bottom py-2">
        <div className="container d-flex justify-content-between align-items-center flex-wrap">
          <a href="/" className="navbar-brand d-flex align-items-center">
            <img
              src="/Aquatrix Logo.png"
              alt="Aquatrix Logo"
              className="m-1"
            />
          </a>

          <div className="d-flex flex-wrap text-dark small">
            <div className="me-4 d-flex align-items-center">
              <i className="bi bi-telephone-fill icon-color me-1 fs-5"></i>
              +971 56 336 7226
            </div>
            <div className="me-4 d-flex align-items-center">
              <i className="bi bi-envelope-fill icon-color me-1 fs-5"></i>
              info@aquatrixwater.com
            </div>
            <div className="d-flex align-items-center">
              <i className="bi bi-geo-alt-fill icon-color me-1 fs-5"></i>
              Dubai, UAE | Chennai, India
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="navbar navbar-expand-lg navbar-dark" style={{ backgroundColor: "#072c4f" }}>
        <div className="container">
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
            aria-controls="mainNavbar"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-center" id="mainNavbar">
            <ul className="navbar-nav mb-2 mb-lg-0 fw-semibold">
              <li className="nav-item mx-4">
                <a className="nav-link" href="#AboutUs">About</a>
              </li>
              <li className="nav-item mx-4">
                <a className="nav-link" href="#solutions">Solutions</a>
              </li>
              <li className="nav-item mx-4">
                <a className="nav-link" href="#products">Products</a>
              </li>
              <li className="nav-item mx-4">
                <a className="nav-link" href="#services">Services</a>
              </li>
              <li className="nav-item mx-4">
                <a className="nav-link" href="#ourteam">Our Team</a>
              </li>
              <li className="nav-item mx-4">
                <a className="nav-link" href="#contact">Contact</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Image */}
      <img
        src="/hero image.jpg"
        alt="Aquatrix Hero"
        className="hero-img"
      />
    </header>
  );
};

export default NavBar;