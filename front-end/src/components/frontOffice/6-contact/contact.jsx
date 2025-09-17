import React from "react";
import Navbar from "../1-header/navbar";
import Footer from "../5-footer/footer";
import "./contact.css";

const ContactPage = () => {
  return (
    <>
      <Navbar />
      <div className="contact-page">
        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-card">
              <div className="contact-icon call">📞</div>
              <h4>Call To Us</h4>
              <p>We are available 24/7, 7 days a week.</p>
              <p>Phone: +8801811112222</p>
            </div>
            <div className="contact-card">
              <div className="contact-icon mail">✉️</div>
              <h4>Write To US</h4>
              <p>Fill out our form and we will contact you within 24 hours.</p>
              <p>Emails: customer@exclusive.com<br />support@exclusive.com</p>
            </div>
          </div>
          <form className="contact-form">
            <div className="form-row">
              <input type="text" placeholder="Your Name *" required />
              <input type="email" placeholder="Your Email *" required />
              <input type="tel" placeholder="Your Phone *" required />
            </div>
            <textarea placeholder="Your Message" required></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
      <div className="contact-footer">
        <div className="contact-footer-content">
          <div className="contact-footer-logo">
            <img src="/logo.png" alt="Caravan" />
          </div>
          <div className="contact-footer-info">
            <h4>Contact</h4>
            <p>+1-86 852 346 000<br />info@foodzero.com</p>
            <p>1959 Sepulveda Blvd.<br />Culver City, CA, 90230</p>
          </div>
          <div className="contact-footer-links">
            <h4>Useful Links</h4>
            <ul>
              <li>About</li>
              <li>News</li>
              <li>Partners</li>
              <li>Team</li>
              <li>Menu</li>
              <li>Contact</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactPage;
