import { Link } from "react-router-dom";
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="home-footer">
      <div className="footer-content">
        <p className="footer-text">
          &copy; {new Date().getFullYear()} Coffee Haven. All rights reserved.
        </p>
        <nav className="footer-links">
          <Link to="/customer/menu">Menu</Link>
          <Link to="/customer/booking">Booking</Link>
          <Link to="/customer/contact">Contact</Link>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
