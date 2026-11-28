import React, { useEffect } from "react";

const Footer = () => {
  useEffect(() => {
    const rainContainer = document.getElementById("raindrops");
    if (!rainContainer) return;

    for (let i = 0; i < 60; i++) {
      const drop = document.createElement("img");
      drop.src = "/droplet.png"; 
      drop.className = "drop";
      drop.style.position = "absolute";
      drop.style.top = "-30px";
      drop.style.left = `${Math.random() * 100}%`;

      const size = 6 + Math.random() * 20; // size between 6px and 14px
      drop.style.width = `${size}px`;
      drop.style.height = `${size}px`;

      drop.style.animationName = "fall";
      drop.style.animationDuration = `${2 + Math.random() * 3}s`;
      drop.style.animationDelay = `${Math.random() * 5}s`;
      drop.style.opacity = 0.6 + Math.random() * 0.4;

      rainContainer.appendChild(drop);
    }
  }, []);

  return (
    <footer
      id="contact"
      className="animated-footer position-relative overflow-hidden text-center py-5"
      style={{ background: "#072c4f", color: "white", paddingBottom: 0, marginBottom: 0 }}
    >
      <div className="mist"></div>

      <div
        className="raindrops"
        id="raindrops"
        style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
      ></div>

      <div className="container position-relative" style={{ zIndex: 2 }}>
        <h3 style={{ color: "white" }}>Contact Us</h3>
        <p style={{ color: "white" }}>Email: info@aquatrixwater.com</p>
        <p style={{ color: "white" }}>Phone: +971 56 336 7226</p>
        <p style={{ color: "white" }}>
          Location: Dubai, UAE (Head Office)
          <br />
          Chennai, India (Branch Office)
        </p>
      </div>

      <div className="footer-bottom" style={{ marginTop: 0, padding: 0 }}>
        <p style={{ margin: 0, padding: "10px 0" }}>
          &copy; 2024 AQUATRIX L.L.C. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
