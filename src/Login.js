function Login() {
  return (
    <div className="bg-light min-vh-100 d-flex align-items-center justify-content-center">
      <div className="card shadow-lg" style={{ width: "24rem" }}>
        <div className="card-header bg-primary text-white text-center">
          <h4 className="m-0">Login</h4>
        </div>
        <div className="card-body">
          <div className="mb-3">
            <label className="form-label">Username</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter your username"
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter your password"
            />
          </div>
          <button className="btn btn-primary w-100">Login</button>
        </div>
      </div>
    </div>
  );
}

export default Login;