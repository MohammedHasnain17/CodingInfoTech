import React from "react";
import Alllogo from "../assets/Alllogo.png";
import social from "../assets/social.png";
import "./footer.css";
import {MapPin,Phone,Mail} from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer-section bg-white">

      {/* ===== Trusted Companies ===== */}
      <section className="trusted-section py-5 border-top">
        <div className="container text-center">
          <p className="trusted-title">
            WE ARE PROUD TO WORK WITH THESE COMPANIES
          </p>

          <div className="row justify-content-center mt-4">
            <div className="col-12">
              <img
                src={Alllogo}
                alt="Trusted Companies"
                className="img-fluid trusted-logos"
              />
            </div>
          </div>
        </div>
      </section>
      <hr />

      {/* ===== Footer Main ===== */}
      <div className="container py-5">
        <div className="row gy-4">

          {/* Brand */}
          <div className="col-lg-3 col-md-6">
            <h5 className="footer-brand">
              <span>Coding</span>InfoTech
            </h5>

            <p className="footer-text">
              Questions? Reach us from Monday – Friday from 9 am to 6 pm.
            </p>

            <img
              src={social}
              alt="Social Icons"
              className="img-fluid footer-social"
            />
          </div>
          

          {/* My Pages */}
          <div className="col-lg-3 col-md-6">
            <h6 className="footer-title">My Pages</h6>
            <ul className="footer-links">
              <li>Home</li>
              <li>About Us</li>
              <li>Services</li>
              <li>Contact Us</li>
              <li>Blog</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-lg-3 col-md-6">
            <h6 className="footer-title">NewsLetter</h6>
            <p className="footer-text">
              It is a long established fact that a reader will be distracted.
            </p>

            <div className="input-group newsletter-group">
  <input
    type="email"
    className="form-control newsletter-input"
    placeholder="Enter your email"
  />
  <button className="btn btn-dark newsletter-btn">
    Submit
  </button>
</div>

          </div>

          {/* Contact */}
            <div className="col-lg-3 col-md-6">
            <h6 className="footer-title">Contact Us</h6>

            <p className="footer-contact"><MapPin/> 123 Street, New York, USA</p>
            <p className="footer-contact"><Phone/> +01 234 567 890</p>
            <p className="footer-contact"><Mail/> info@codinginfotech.com</p>
          </div>

        </div>
      </div>

      {/* ===== Bottom Bar ===== */}
      <div className="footer-bottom">
        © 2025 The Seven. All Rights Reserved.
      </div>

    </footer>
  );
}
