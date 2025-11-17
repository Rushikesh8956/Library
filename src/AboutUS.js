function AboutUs() {
    return (
        <div className="container my-5">
            <h2 className="text-center mb-4">📖 About Our Library</h2>

            <div className="row align-items-center">
                {/* Left Side Image */}
                <div className="col-md-6 mb-4">
                    <img
                        src="https://imgmediagumlet.lbb.in/media/2018/01/5a64cb63f2377c0ef4861e97_57c4ac72474f25a725467b06_1516555107569.jpg"
                        alt="Library"
                        className="img-fluid rounded shadow"
                    />
                </div>

                {/* Right Side Text */}
                <div className="col-md-6">
                    <h4>Welcome to Our Digital Library</h4>
                    <p>
                        Our library is dedicated to preserving knowledge, culture, and learning.
                        We provide a wide range of books from ancient scriptures to modern
                        literature, focusing on making them easily accessible to everyone.
                    </p>
                    <p>
                        With a strong emphasis on <b>Marathi cultural heritage</b>,
                        we aim to connect people with stories, history, and wisdom that
                        inspire curiosity and lifelong learning.
                    </p>
                    <ul className="list-group list-group-flush mb-3">
                        <li className="list-group-item">📚 Wide collection of books</li>
                        <li className="list-group-item">🌐 Easy online access</li>
                        <li className="list-group-item">🤝 Community-driven learning</li>
                    </ul>
                    <p>
                        Whether you are a student, researcher, or book lover,
                        our library offers a welcoming space for everyone.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default AboutUs;
