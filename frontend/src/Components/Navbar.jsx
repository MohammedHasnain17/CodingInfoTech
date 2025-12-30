import React from "react";
import { Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <>
      {/* ===== Top Bar ===== */}
      <div className="bg-danger text-light py-2">
        <div className="container d-flex gap-5 flex-wrap">
          <p className="mb-0 d-flex align-items-center gap-2">
            <Mail size={16} /> info@codinginfotech.com
          </p>
          <p className="mb-0 d-flex align-items-center gap-2">
            <Phone size={16} /> +0123456789
          </p>
        </div>
      </div>

      {/* ===== Main Navbar ===== */}
      <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/">
            CodingInfotech
          </Link>

          {/* Mobile Toggle Button */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navbar Links */}
          <div
            className="collapse navbar-collapse bg-Danger mx-2"
            id="mainNavbar"
          >
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item mx-5">
                <Link className="nav-link" to="/">
                  HOME
                </Link>
              </li>
              <li className="nav-item mx-5">
                <Link className="nav-link" to="/About">
                  ABOUT
                </Link>
              </li>
              <li className="nav-item mx-5">
                <Link className="nav-link" to="/Services">
                  SERVICES
                </Link>
              </li>
              <li className="nav-item mx-5">
                <Link className="nav-link" to="/Blog">
                  BLOG
                </Link>
              </li>
              <li className="nav-item mx-5">
                <Link className="nav-link" to="/Contact">
                  CONTACT
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
