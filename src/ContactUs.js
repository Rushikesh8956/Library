import { useNavigate } from "react-router-dom";

function ContactUs() {
    return (
        <div className="container my-5">
            <h2 className="text-center mb-4">📬 Contact Us</h2>

            <div className="row align-items-center">
                {/* Left Side - Contact Info */}
                <div className="col-md-5 mb-4">
                    <div className="card shadow p-4 h-100">
                        <h5 className="mb-3">Get in Touch</h5>
                        <p>We’d love to hear from you! Reach out to us using the details below:</p>
                        <ul className="list-unstyled">
                            <li><b>📍 Address:</b> Shivaji Nagar, Pune, Maharashtra</li>
                            <li><b>📞 Phone:</b> +91 12345 67890</li>
                            <li><b>✉️ Email:</b> support@digitallibrary.com</li>
                        </ul>
                        <p className="mt-3">Follow us on:</p>
                        <div>
                            <a href="#" className="me-3 text-decoration-none">🌐 Facebook</a>
                            <a href="#" className="me-3 text-decoration-none">📸 Instagram</a>
                            <a href="#" className="text-decoration-none">🐦 Twitter</a>
                        </div>
                    </div>
                </div>

                {/* Right Side - Contact Form */}
                <div className="col-md-7">
                    <div className="card shadow p-4">
                        <h5 className="mb-3">Send Us a Message</h5>
                        <form>
                            <div className="mb-3">
                                <label className="form-label">Your Name</label>
                                <input type="text" className="form-control" placeholder="Enter your name" />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Your Email</label>
                                <input type="email" className="form-control" placeholder="Enter your email" />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Message</label>
                                <textarea className="form-control" rows="4" placeholder="Write your message here"></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary w-100">Send Message</button>
                        </form>
                    </div>
                </div>
            </div>

        </div>
    );
}

export default ContactUs;
