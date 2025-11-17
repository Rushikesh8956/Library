import React from "react";
import { useNavigate } from "react-router-dom";  // ✅ Import useNavigate

function AdminProfile() {
  const navigate = useNavigate();

  const handler = () => {
    // Redirect to home after logout
    navigate("/home"); 
  };

  // Example admin data (later you can fetch from DB/API)
  const admin = {
    name: "Admin User",
    email: "admin@example.com",
    phone: "+91 9123456789",
    role: "Administrator",
    joined: "December 2023",
    profilePic: "https://i.pravatar.cc/150?img=5"
  };

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-lg p-4 text-center border-danger">
          
            {/* Name */}
            <h3 className="fw-bold text-danger">
              👑 {admin.name}
            </h3>
            <p className="text-muted">📅 Joined {admin.joined}</p>

            <hr />

            {/* Details */}
            <div className="text-start">
              <p><strong>📧 Email:</strong> {admin.email}</p>
              <p><strong>📱 Phone:</strong> {admin.phone}</p>
              <p><strong>👤 Role:</strong> {admin.role}</p>
            </div>

            {/* Buttons */}
            <div className="mt-3">
              <button className="btn btn-warning me-2">⚙️ Manage System</button>
              <button className="btn btn-danger" onClick={handler}>🚪 Logout</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminProfile;
