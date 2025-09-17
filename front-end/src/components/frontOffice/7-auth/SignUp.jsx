import React from "react";
import Navbar from "../1-header/navbar";
import Footer from "../5-footer/footer";
import "./auth.css";

const SignUp = () => {
  return (
    <div className="auth-layout">
      <Navbar />
      <div className="auth-page">
        <div className="auth-left">
          <h1 className="auth-logo"></h1>
          <h2 className="auth-title">Sign Up</h2>
          <p className="auth-desc">Create your Hope UI account</p>
          <form className="auth-form">
            <input type="text" placeholder="First Name" required />
            <input type="email" placeholder="Email" required />
            <input type="password" placeholder="Password" required />
            <div className="auth-checkbox">
              <input type="checkbox" id="terms" />
              <label htmlFor="terms">I agree with the terms of use</label>
            </div>
            <button type="submit" className="auth-btn">Sign up</button>
          </form>
          <div className="auth-alt">or sign up with other accounts?</div>
          <div className="auth-socials">
            <span className="auth-social google" />
            <span className="auth-social facebook" />
            <span className="auth-social instagram" />
          </div>
          <div className="auth-link">Already have an Account <a href="/signin">Sign in</a></div>
        </div>
        <div className="auth-right">
          <div className="auth-images">
            <img src="/public/productImages/pizza1.png" alt="pizza" className="auth-img" />
            <img src="/public/productImages/slid2.png" alt="salad" className="auth-img" />
            <img src="/public/productImages/slid3.png" alt="dish" className="auth-img" />
            <img src="/public/productImages/slid10.webp" alt="dish2" className="auth-img" />
            <img src="/public/productImages/burger.png" alt="burger" className="auth-img main" />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default SignUp;
