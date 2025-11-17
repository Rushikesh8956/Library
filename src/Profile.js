import React from "react";
import { Link, Outlet } from "react-router-dom";

function Profile() {
  return (
    <div className="container my-5">
      <h2 className="text-center text-primary mb-4">Profile Section</h2>

      {/* Profile Options */}
      <div className="d-flex justify-content-center gap-3 mb-4">
        <Link to="user" className="btn btn-outline-primary">
          👤 User Profile
        </Link>
        <Link to="admin" className="btn btn-outline-danger">
          👑 Admin Profile
        </Link>
      </div>

      {/* Nested route will load here */}
      <Outlet />
    </div>
  );
}

export default Profile;
