import React from "react";

export default function HomePage() {
  return (
    <div className="homePage">

      {/* HERO SECTION */}
      <div className="heroSection">
        <div className="heroText">
          <h1>
            Welcome to <span>ProShop</span>
          </h1>

          <p>
            Discover premium fashion, electronics,
            jewelry and trending products at the best prices.
          </p>

          <button>Shop Now</button>
        </div>

        <div className="heroImage">
          <img
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
            alt="hero"
          />
        </div>
      </div>

      {/* FEATURES */}
      <div className="features">

        <div className="featureCard">
          <h2>🚚 Free Delivery</h2>
          <p>Fast and secure delivery worldwide.</p>
        </div>

        <div className="featureCard">
          <h2>💳 Secure Payment</h2>
          <p>100% safe and encrypted payment system.</p>
        </div>

        <div className="featureCard">
          <h2>⭐ Premium Quality</h2>
          <p>Best products with top customer ratings.</p>
        </div>

      </div>
    </div>
  );
}