import React from "react";
import Navbar from "../1-header/navbar";
import Footer from "../5-footer/footer";
import "./auth.css";

const SignIn = () => {
  return (
    <div className="auth-layout">
      <Navbar />
      <div className="auth-page">
        <div className="auth-left">
          <h1 className="auth-logo"></h1>
          <h2 className="auth-title">Sign In</h2>
          <p className="auth-desc">Sign in to stay connected</p>
          <form className="auth-form">
            <input type="email" placeholder="Email" required />
            <input type="password" placeholder="Password" required />
            <div className="auth-checkbox">
              <input type="checkbox" id="remember" />
              <label htmlFor="remember">Remember me?</label>
            </div>
            <button type="submit" className="auth-btn">Sign in</button>
          </form>
          <div className="auth-alt">or sign in with other accounts?</div>
          <div className="auth-socials">
            <span className="auth-social google" />
            <span className="auth-social facebook" />
            <span className="auth-social instagram" />
          </div>
          <div className="auth-link">Don't have an account? <a href="/signup">Sign up</a></div>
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

export default SignIn;
