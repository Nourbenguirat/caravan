import React from "react";
import Navbar from "../1-header/navbar";
import Footer from "../5-footer/footer";
import "./item.css";

const ItemPage = () => {
  return (
    <>
      <Navbar />
      <div className="item-page">
        <div className="item-main">
          <div className="item-img">
            <img src="/public/productImages/burger.png" alt="Yummy Chicken Chup" />
          </div>
          <div className="item-details">
            <h2 className="item-title">Yummy Chicken Chup</h2>
            <p className="item-desc">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quisquam deleniti voluptatum fugiat debitis, minus dicta, et eaque ab est vero in consequuntur.</p>
            <div className="item-price">54.00$</div>
            <div className="item-rating">
              <span>⭐ 5.0 Rating</span> <span>22 Review</span>
            </div>
            <div className="item-actions">
              <div className="item-qty">
                <button>-</button>
                <span>1</span>
                <button>+</button>
              </div>
              <button className="item-add">Add to cart</button>
            </div>
            <div className="item-meta">
              <div>Category: Hotdog</div>
              <div>Tag: Our shop</div>
            </div>
            <div className="item-share">
              <span>Share:</span>
              <span className="item-social">🔗</span>
              <span className="item-social">🐦</span>
              <span className="item-social">📘</span>
              <span className="item-social">📸</span>
            </div>
          </div>
        </div>
        <div className="item-tabs">
          <button className="item-tab active">Description</button>
          <button className="item-tab">Reviews (24)</button>
        </div>
        <div className="item-tab-content">
          <p>Nam ultricies porta luctus, vel viverra sem aliquam nec. Nulla sed purus augue, eu euismod tellus. Nam mattis nec eros nec sagittis sagittis. Vestibulum suscipit cursus dictum. Integer a sagittis est, eget cursus erat. Nam tempor malesuada porttitor. Nulla quis dignissim ipsum. Aliquam pulvinar iaculis justo, sit amet interdum sem hendrerit vitae. Vivamus vel erat odio. Nulla facilisi. In non quam, lacus in aliquam et, aliquam in erat.</p>
        </div>
        <div className="item-similar">
          <h3>Similar Products</h3>
          <div className="item-similar-list">
            <div className="item-similar-card">
              <img src="/public/productImages/slid3.png" alt="Fresh Lime" />
              <div>Fresh Lime</div>
              <div>$34.00 <span className="item-old-price">$45.00</span></div>
            </div>
            <div className="item-similar-card">
              <img src="/public/productImages/slid2.png" alt="Chocolate Muffin" />
              <div>Chocolate Muffin</div>
              <div>$21.00</div>
            </div>
            <div className="item-similar-card">
              <img src="/public/productImages/burger.png" alt="Burger" />
              <div>Burger</div>
              <div>$71.00</div>
            </div>
            <div className="item-similar-card">
              <img src="/public/productImages/slid3.png" alt="Fresh Lime" />
              <div>Fresh Lime</div>
              <div>$34.00 <span className="item-old-price">$45.00</span></div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
};

export default ItemPage;
