function Footer() {
    return (
        <footer className="bg-dark text-light py-3 shadow-lg fixed-bottom">
            <div className="container">
                <div className="row text-center text-md-start align-items-center">

                    {/* Left Side - Brand */}
                    <div className="col-md-4 mb-2 mb-md-0">
                        <span className="fw-bold text-warning">
                            📚 Pune Nagar Vachan Mandir
                        </span>
                    </div>

                    {/* Center - Links */}
                    <div className="col-md-4 mb-2 mb-md-0">
                        <a href="/home" className="text-light text-decoration-none me-3">Home</a>
                        <a href="/books" className="text-light text-decoration-none me-3">Books</a>
                        <a href="/aboutus" className="text-light text-decoration-none me-3">About Us</a>
                        <a href="/contactus" className="text-light text-decoration-none">Contact Us</a>
                    </div>

                    {/* Right Side - Copyright */}
                    <div className="col-md-4">
                        <span className="small d-block d-md-inline">
                            © {new Date().getFullYear()} All Rights Reserved
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
