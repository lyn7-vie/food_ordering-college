import React from "react";
import "./component.css";
import "./responsive.css";
import { assets } from "../assets/assets";
const Footer = () => {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">
        <div className="content-left">
          <hr />
          <h1>Aurelia</h1>
          <p>
            Aurelia is a luxury online food ordering platform that bridges the
            gap between high-end culinary artistry and modern digital
            convenience.
          </p>
        </div>
        <div className="content-center">
          <h2>Company</h2>
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Delivery</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
        <div className="content-right">
          <h2>Get In Touch</h2>
          <ul>
            <li>+95992834982</li>
            <li>aurelia@outlook.com</li>
          </ul>
        </div>
      </div>
      <hr />
      <p className="copyright">
        Copyright &copy; 2026 aurelia.com - All Right Reserved.
      </p>
    </div>
  );
};

export default Footer;
