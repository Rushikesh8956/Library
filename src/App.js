import './App.css';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './Navbar';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Home from './Home';
import Pagenotfound from './Pagenotfound';
import Books from './Books';
import Login from './Login';
import RegistationForm from './Registration';
import AboutUs from './AboutUS';
import ContactUs from './ContactUs';
import Footer from './Footer';
import Profile from './Profile';
import UserProfile from './UserProfile';
import AdminProfile from './AdminProfile';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>

          {/* Default Route → Redirect to /home */}
          <Route path="/" element={<Navigate to="/home" />} />

          {/* Main Routes */}
          <Route path="/home" element={<Home />} />
          <Route path="/books" element={<Books />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<RegistationForm />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/contactus" element={<ContactUs />} />

          {/* Nested Profile Routes */}
          <Route path="/profile" element={<Profile />}>
            <Route path="user" element={<UserProfile />} />
            <Route path="admin" element={<AdminProfile />} />
          </Route>

          {/* Page Not Found */}
          <Route path="/*" element={<Pagenotfound />} />

        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
