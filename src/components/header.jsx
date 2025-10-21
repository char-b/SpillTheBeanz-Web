import logo from "../assets/ChatGPT1.png";
import { useNavigate } from "react-router-dom";
import "../styles/MenuArray.css";
import LogoutButton from "../auth/LogoutButton";

function Header() {
  const navigate = useNavigate();

  const handleOrder = () => {
    navigate("/customer/order");
  };

  const handleBooking = () => {
    navigate("/customer/booking");
  };

  const handleMenu = () => {
    navigate("/customer/menu");
  };

  const handleAbout = () => {
    navigate("/customer/about");
  };

  const handleContact = () => {
    navigate("/customer/contact");
  };

  return (
    <header className="main-header enlarged-header">
      <img
        src={logo}
        alt="Coffee Shop Logo"
        className="clickable-logo"
        onClick={() => navigate("/customer")}
      />
      <nav className="nav-links">
        <button onClick={handleOrder}>Your Order</button>
        <button onClick={handleMenu}>Menu</button>
        <button onClick={handleBooking}>Reservation</button>
        <button onClick={handleAbout}>About</button>
        <button onClick={handleContact}>Contact Us</button>
        {localStorage.getItem("token") && <LogoutButton />}

      </nav>
    </header>
  );
}

export default Header;
