import React from 'react';

const Home = () => {
  return (
    <div className="page">
      <div className="hero">
        <h1>Welcome to ElectroShop</h1>
        <p>Your one-stop shop for quality electronic accessories like headphones, mice, and keyboards.</p>
        <a href="/products" className="cta-button">Shop Now</a>
      </div>
      <section className="features">
        <div className="feature">
          <h3>Fast Shipping</h3>
          <p>Get your order in 2-3 days.</p>
        </div>
        <div className="feature">
          <h3>Great Prices</h3>
          <p>Affordable quality products.</p>
        </div>
        <div className="feature">
          <h3>Quality Products</h3>
          <p>Trusted brands you know and love.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;

