function RegistationForm() {
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-body">
              <h3 className="text-center mb-4">Registration Form</h3>

              <form>
                <div className="mb-3">
                  <label className="form-label">FullName</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your name"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Contact No</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your contact no"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label me-3">Gender</label>
                  <div className="form-check form-check-inline">
                    <input
                      type="radio"
                      className="form-check-input"
                      name="gender"
                      id="male"
                    />
                    <label className="form-check-label" htmlFor="male">
                      Male
                    </label>
                  </div>
                  <div className="form-check form-check-inline">
                    <input
                      type="radio"
                      className="form-check-input"
                      name="gender"
                      id="female"
                    />
                    <label className="form-check-label" htmlFor="female">
                      Female
                    </label>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label">Birth Date</label>
                  <input type="date" className="form-control" />
                </div>

                <button className="btn btn-primary w-100" type="submit">
                  Submit
                </button>
              </form>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RegistationForm; 