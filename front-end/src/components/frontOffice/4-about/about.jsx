
import React from "react";
import "./about.css";
import Footer from "../5-footer/footer";
import Navbar from "../1-header/navbar";

const AboutPage = () => {
  return (
    <>
      <Navbar />

      <div className="about-page">
  {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-images">
          <img src="/public/productImages/burger.png" alt="burger" className="about-hero-img main" />
          <div className="about-hero-img-group">
            <img src="/public/productImages/pizza1.png" alt="pizza" className="about-hero-img small" />
            <img src="/public/productImages/slid2.png" alt="salad" className="about-hero-img small" />
          </div>
        </div>
        <div className="about-hero-content">
          <h2>Food is an important part Of a balanced Diet</h2>
          <p>
            Discover our delicious menu, made with fresh ingredients and a passion for taste. Enjoy a unique culinary experience with us!
          </p>
          <button className="about-hero-btn">Discover Menu</button>
        </div>
  </section>

  {/* Why Choose Us Section */}
      <section className="about-why">
        <h3>Why Choose us</h3>
        <div className="about-why-images">
          <img src="/public/productImages/slid3.png" alt="dish1" className="about-why-img" />
          <img src="/public/productImages/slid10.webp" alt="dish2" className="about-why-img" />
        </div>
        <div className="about-why-features">
          <div className="about-why-feature">
            <span role="img" aria-label="chef">👨‍🍳</span>
            <h4>Best Chef</h4>
            <p>Our chefs are world-class and passionate about food.</p>
          </div>
          <div className="about-why-feature">
            <span role="img" aria-label="fresh">🥗</span>
            <h4>Use Best Ingredients</h4>
            <p>We use only the freshest and highest quality ingredients.</p>
          </div>
          <div className="about-why-feature">
            <span role="img" aria-label="delivery">🚚</span>
            <h4>Clean Environment</h4>
            <p>Enjoy your meal in a clean and friendly environment.</p>
          </div>
        </div>
  </section>

      {/* Team Member Section */}
      <section className="about-team">
        <h3>Team Member</h3>
        <div className="about-team-list">
          {[1,2,3,4].map((i) => (
            <div className="about-team-card" key={i}>
              <img src="/public/chef.png" alt="Chef" className="about-team-img" />
              <h4>Khalil</h4>
              <p>Chef Specialist</p>
            </div>
          ))}
        </div>
      </section>

      {/* Happy Customers Section */}
      <section className="about-customers">
        <h3>Our Happy Customers</h3>
        <div className="about-customers-list">
          <div className="about-customer-card">
            <img src="/public/productImages/Subject 13.png" alt="Customer 1" className="about-customer-img" />
            <p>"Amazing food and great service! Highly recommend this place."</p>
            <span>- Sarah</span>
          </div>
          <div className="about-customer-card">
            <img src="/public/productImages/Subject 14.png" alt="Customer 2" className="about-customer-img" />
            <p>"A wonderful experience from start to finish. Will come again!"</p>
            <span>- John</span>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <Footer />
      </div>
    </>
  );
};

export default AboutPage;
