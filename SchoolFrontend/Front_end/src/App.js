import React from "react";
import { BrowserRouter, Routes, Route, Link, NavLink, useNavigate } from "react-router-dom";
import AddSchool from "./components/AddSchool";
import ShowSchool from "./components/showSchool";
import "./App.css"; // we'll add a small style below

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-light border-bottom">
      <div className="container">
        {/* Brand → go Home */}
        <Link to="/" className="navbar-brand fw-semibold">Schools</Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
          aria-controls="mainNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav ms-auto gap-2">
            {/* Use NavLink so it gets an active class automatically */}
            <li className="nav-item">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `btn ${isActive ? "btn-primary" : "btn-outline-primary"}`
                }
              >
                Show Schools
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/add"
                className={({ isActive }) =>
                  `btn ${isActive ? "btn-primary" : "btn-outline-primary"}`
                }
              >
                Add School
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="container py-4">
        <Routes>
          <Route path="/" element={<ShowSchool />} />
          <Route path="/add" element={<AddSchool />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
