import React from "react";

function Navbar() {
  // Check login state (for now we just simulate)
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true"; 
  // In real apps, you might get this from context or Redux

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-lg">
      <div className="container-fluid">
        {/* Brand */}
        <a className="navbar-brand fw-bold fs-3 text-warning" href="/home">
          Pune Nagar Vachan Mandir
        </a>

        {/* Toggler for Mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavAltMarkup"
          aria-controls="navbarNavAltMarkup"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div
          className="collapse navbar-collapse justify-content-end"
          id="navbarNavAltMarkup"
        >
          <div className="navbar-nav fs-5">
            <a className="nav-link text-light" href="/home">Home</a>
            <a className="nav-link text-light" href="/books">Books</a>
            <a className="nav-link text-light" href="/aboutus">About Us</a>
            <a className="nav-link text-light" href="/contactus">Contact Us</a>

            {/* Show only when NOT logged in */}
            {!isLoggedIn && (
              <>
                <a className="nav-link text-light" href="/login">Login</a>
                <a className="nav-link text-light" href="/register">Registration</a>
              </>
            )}

            {/* Show only when logged in */}
            {isLoggedIn && (
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle text-warning fw-bold"
                  href="#"
                  id="profileDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  👤 Profile
                </a>
                <ul
                  className="dropdown-menu dropdown-menu-end"
                  aria-labelledby="profileDropdown"
                >
                  <li><a className="dropdown-item" href="/profile">My Profile</a></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <a
                      className="dropdown-item text-danger"
                      href="#"
                      onClick={() => {
                        localStorage.setItem("isLoggedIn", "false"); // logout
                        window.location.href = "/home"; // redirect to home
                      }}
                    >
                      Logout
                    </a>
                  </li>
                </ul>
              </li>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
