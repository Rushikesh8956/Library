import React from "react";
import { useNavigate } from "react-router-dom";

function UserProfile() {
  const navigate = useNavigate();

  // Example user data (later you can fetch from API or database)
  const user = {
    name: "Rushikesh Divate",
    email: "rushikesh@example.com",
    phone: "+91 9876543210",
    address: "Pune, Maharashtra, India",
    joined: "January 2024",
    profilePic: "https://i.pravatar.cc/150?img=3" // sample avatar
  };

  // Logout handler
  const handleLogout = () => {
    // Clear session or token here if you use authentication
    // localStorage.removeItem("authToken");  // Example if using JWT

    navigate("/home"); // Redirect to home
  };

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-lg p-4 text-center">
          
            {/* User Name */}
            <h3 className="fw-bold text-primary">{user.name}</h3>
            <p className="text-muted">📅 Joined {user.joined}</p>

            <hr />

            {/* User Details */}
            <div className="text-start">
              <p><strong>📧 Email:</strong> {user.email}</p>
              <p><strong>📱 Phone:</strong> {user.phone}</p>
              <p><strong>🏠 Address:</strong> {user.address}</p>
            </div>

            <div className="mt-3">
              <button className="btn btn-warning me-2">✏️ Edit Profile</button>
              <button className="btn btn-danger" onClick={handleLogout}>
                🚪 Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserProfile;
