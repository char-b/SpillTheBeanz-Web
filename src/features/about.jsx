import React from "react";
import "../styles/About.css";

export default function About() {
  return (
    <section className="about-page">
      <div className="section intro-section">
        <div className="content-wrapper">
          <h1 className="title">About Us</h1>

          <p className="lead">
            We’re a small batch roastery and pâtisserie based in Cape Town,
            serving ethically-sourced coffee and artisan bakes since 2018.
          </p>

          <p>
            What began as a modest dream between five friends and a second-hand
            espresso machine has grown into one of Cape Town’s coziest coffee
            hideouts. Whether you're here for a velvety flat white, a buttery
            butter biscuit, or a bit of quiet, we aim to offer a space that
            feels like a second home.
          </p>
          <br />

          <p>
            Our beans are responsibly sourced from farms across Ethiopia,
            Rwanda, and Tanzania, roasted in-house to highlight their natural
            sweetness and complexity. We pair our brews with daily fresh bakes
            from our pâtisserie kitchen, inspired by French and South African
            flavors alike.
          </p>
        </div>
      </div>

      <div className="section mission-section">
        <div className="content-wrapper">
          <h2>Our Mission</h2>
          <ul className="mission-list">
            <li>Roast the freshest African beans within 48 hours of serving.</li>
            <li>Support local farmers through direct-trade partnerships.</li>
            <li>Build a welcoming, inclusive third place for our community.</li>
            <li>Promote sustainable, seasonal, and zero-waste kitchen practices.</li>
          </ul>
        </div>
      </div>

      <div className="section team-section">
        <div className="content-wrapper">
          <h2>Meet the Team</h2>
          <div className="team-grid">
            <div className="team-card">
              <img
                src="/images/daniyaal.jpg"
                alt="Daniyaal Mallick"
                className="team-photo"
              />
              <strong>Daniyaal Mallick</strong>
              <p>Head Roaster</p>
              <p>With 10+ years in specialty coffee, Daniyaal brings out the best in every bean.</p>
            </div>
            <div className="team-card">
              <img
                src="/images/teri-leigh.jpg"
                alt="Teri-Leigh Tenggren"
                className="team-photo"
              />
              <strong>Teri-Leigh Tenggren</strong>
              <p>Pastry Chef</p>
              <p>A Le Cordon Bleu-trained baker fusing Parisian technique with local ingredients.</p>
            </div>
            <div className="team-card">
              <img
                src="/images/junaid.jpg"
                alt="Junaid Fakier"
                className="team-photo"
              />
              <strong>Junaid Fakier</strong>
              <p>Bakery Development Chef</p>
              <p>Creates new recipes and seasonal menus for our pâtisserie lineup.</p>
            </div>
            <div className="team-card">
              <img
                src="/images/mikaeel.jpg"
                alt="Mikaeel Mussett"
                className="team-photo"
              />
              <strong>Mikaeel Mussett</strong>
              <p>Quality Control Lead</p>
              <p>Oversees every roast and cupping session to ensure consistent excellence.</p>
            </div>
            <div className="team-card">
              <img
                src="/images/charity.jpg"
                alt="Charity Banda"
                className="team-photo"
              />
              <strong>Charity Banda</strong>
              <p>Community Manager</p>
              <p>Ensuring your experience is as warm as your cappuccino.</p>
            </div>
          </div>
        </div>
      </div>
      <footer className="home-footer">
        <div className="footer-content">
          <p className="footer-text">&copy; {new Date().getFullYear()} Coffee Haven. All rights reserved.</p>
          <nav className="footer-links">
            <a href="/menu">Menu</a>
            <a href="/booking">Booking</a>
            <a href="/contact">Contact</a>
          </nav>
        </div>
      </footer>
    </section>
  );
}
