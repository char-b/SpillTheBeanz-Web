import "../styles/MenuArray.css";
import PromoSlider from "../features/PromoSlider.jsx";

function Home() {
  return (
    <>
      {/* HERO VIDEO SECTION */}
      <div className="hero-container">
        <video autoPlay muted loop playsInline className="hero-video">
          <source src="/video/Coffee-Intro.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="hero-overlay">
          <h1 className="hero-title">Experience the Brew</h1>
          <p className="hero-subtitle">
            Fresh beans. Warm hearts. Beautiful mornings start here.
          </p>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <main className="home-main">
        <section className="home-section">
          <h2 className="section-title">Our Story</h2>
          <p className="section-text">
            From humble beginnings, our café was founded on love, warm hospitality, and a passion for quality brews.
            Every cup we serve tells a story.
          </p>
        </section>

        <section className="home-section">
          <h2 className="section-title">What We Offer</h2>
          <p className="section-text">
            Enjoy a wide range of handpicked teas, bold coffees, and freshly baked treats—all made with care and
            served with a smile.
          </p>
        </section>

        <section className="home-section">
          <h2 className="section-title">Visit Us</h2>
          <p className="section-text">
            Nestled in the heart of the city, our cozy café is the perfect spot for studying, relaxing, or catching up
            with friends.
          </p>
        </section>
      </main>

      <PromoSlider />

      {/* FOOTER */}
      
    </>
  );
}

export default Home;
