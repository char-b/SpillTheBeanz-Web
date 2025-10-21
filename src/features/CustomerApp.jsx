import { Routes, Route } from 'react-router-dom'; // Import Routes and Route from react-router-dom
import Home from "../features/home.jsx"; // Import Home page
import Header from "../components/header.jsx"; // Import Header
import Hotbev from '../features/Hotbev.jsx';  // Import Hotbev page
import Coldbev from '../features/Coldbev.jsx';  // Import Coldbev page
import Ourteas from '../features/Ourteas.jsx';  // Import Ourteas page
import Muffins from '../features/Muffins.jsx';  // Import Muffins page
import Cookies from '../features/Cookies.jsx';  // Import Cookies page
import Order from '../features/order.jsx';  // Import Order page
import Menu from '../features/Menu.jsx';  // Import Menu page
import Booking from '../components/booking.jsx';  // Import Booking page
import About from '../features/about.jsx';  // Import About page
import Contact from '../features/contact.jsx';  // Import Contact page
import Cakes from '../features/Cakes.jsx';  // Import Cakes page
import PaymentGateway from "../features/PaymentGateway.jsx";
import PaymentSuccess from "../features/PaymentSuccess.jsx";
import PaymentFailure from "../features/PaymentFailure.jsx";
import ErrorBoundary from "../features/ErrorBoundary.jsx";


function CustomerApp() {
  return (
    <>
      <Header />  {/* Always visible header */} 

      <Routes>
        <Route path="" element={<Home />} />  {/* Home page route */}

        <Route path="hotbev" element={<Hotbev />} />
        <Route path="coldbev" element={<Coldbev />} />
        <Route path="ourteas" element={<Ourteas />} />
        <Route path="muffins" element={<Muffins />} />
        <Route path="cookies" element={<Cookies />} />
        <Route path="cakes" element={<Cakes />} />
         {/* Order page route */}
        <Route path="menu" element={<Menu />} /> {/* Menu page route */}
        <Route path="booking" element={<Booking />} /> {/* Booking page route */}
        <Route path="about" element={<About />} /> {/* About page route */}
        <Route path="contact" element={<Contact />} />  {/* Contact page route */}

        <Route path="payment" element={<PaymentGateway />} />
        <Route path="payment/success" element={<PaymentSuccess />} />
        <Route path="payment/failure" element={<PaymentFailure />} />

        <Route path="*" element={<Menu />} />
        <Route
          path="order"
          element={
            <ErrorBoundary>
              <Order />
            </ErrorBoundary>
          }
        />
      </Routes>
    </>
  );
}

export default CustomerApp;