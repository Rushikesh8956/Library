import Navbar from "./Navbar";
import Footer from "./Footer";

function Home() {
    return (
        <div>
            {/* Hero Section */}
            <section
                className="d-flex align-items-center text-center text-light"
                style={{
                    height: "90vh",
                    background: "linear-gradient(rgba(0,0,0,0.85), rgba(0,0,0,0.85)), url('https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1350&q=80')",
                    backgroundSize: "cover",
                    backgroundPosition: "center"
                }}
            >
                <div className="container">
                    <h1 className="display-3 fw-bold text-warning">📚 Pune Nagar Vachan Mandir</h1>
                    <p className="fs-4 text-light">A Legacy of Knowledge & Culture Since 1850</p>
                    <a href="/books" className="btn btn-warning btn-lg mt-3 shadow">Explore Books</a>
                </div>
            </section>

            {/* About Preview */}
            <section className="py-5 text-center bg-dark text-light">
                <div className="container">
                    <h2 className="fw-bold text-warning">About Us</h2>
                    <p className="mt-3 fs-5 text-secondary">
                        Pune Nagar Vachan Mandir is one of the oldest cultural libraries in Maharashtra,
                        preserving the rich heritage of literature, history, and art for generations.
                    </p>
                    <a href="/aboutus" className="btn btn-outline-warning mt-3">Learn More</a>
                </div>
            </section>

            {/* Featured Books */}
            <section className="py-5 bg-black text-center">
                <div className="container">
                    <h2 className="fw-bold text-warning">Featured Books</h2>
                    <div className="row mt-4">
                        <div className="col-md-4">
                            <div className="card shadow border-0 bg-dark text-light">
                                <img src="https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=500" className="card-img-top" alt="Mahabharata" />
                                <div className="card-body">
                                    <h5 className="card-title text-warning">Mahabharata</h5>
                                    <p className="card-text text-secondary">An epic of duty, dharma, and destiny.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="card shadow border-0 bg-dark text-light">
                                <img src="https://images.unsplash.com/photo-1473187983305-f615310e7daa?w=500" className="card-img-top" alt="Dnyaneshwari" />
                                <div className="card-body">
                                    <h5 className="card-title text-warning">Dnyaneshwari</h5>
                                    <p className="card-text text-secondary">A spiritual commentary on the Bhagavad Gita.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="card shadow border-0 bg-dark text-light">
                                <img src="https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=500" className="card-img-top" alt="Shivcharitra" />
                                <div className="card-body">
                                    <h5 className="card-title text-warning">Shivcharitra</h5>
                                    <p className="card-text text-secondary">The inspiring life story of Chhatrapati Shivaji Maharaj.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Call To Action */}
            <section className="py-5 text-center bg-dark text-light">
                <div className="container">
                    <h2 className="fw-bold text-warning">Get in Touch</h2>
                    <p className="fs-5 text-secondary">We welcome readers, researchers, and knowledge seekers to visit our library.</p>
                    <a href="/contactus" className="btn btn-warning btn-lg mt-2">Contact Us</a>
                </div>
            </section>

            {/* Footer */}
            <Footer />
        </div>
    );
}

export default Home;
