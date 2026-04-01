// import React from 'react';
// import { useNavigate } from 'react-router-dom';

// const About = () => {
//   const navigate = useNavigate();

//   return (
//     <div className="page">
//       <h1>About Us</h1>
//       <p>ElectroShop is a small family-owned business specializing in electronic accessories.</p>
//       <p>We started in 2018 with a passion for tech and quality products at reasonable prices.</p>
//       <p>Our mission is to provide reliable headphones, mice, keyboards, and more to make your daily computing better.</p>
      
//       <section>
//         <h2>Why Choose Us?</h2>
//         <ul>
//           <li>Curated selection of tested products</li>
//           <li>Personal customer service</li>
//           <li>Fast and secure shipping</li>
//           <li>30-day satisfaction guarantee</li>
//         </ul>
//       </section>

//       <section>
//         <h2>Advantages</h2>
//         <ul>
//           <li>High-quality electronics at competitive prices</li>
//           <li>Easy returns and refunds</li>
//           <li>Exclusive deals and promotions</li>
//           <li>Expert advice and support</li>
//         </ul>
//       </section>

//       <button onClick={() => navigate('/products')} className="cta-button">
//         Shop Now
//       </button>
//     </div>
//   );
// };

// export default About;

import React from 'react';
import { useNavigate } from 'react-router-dom';

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="page">
      <h1>About Us</h1>

      <div className="about-cards">
        <div className="card">
          <h2>Who We Are</h2>
          <p>ElectroShop is a small family-owned business specializing in electronic accessories. We started in 2018 with a passion for tech and quality products at reasonable prices.</p>
        </div>

        <div className="card">
          <h2>Why Choose Us?</h2>
          <ul>
            <li>Curated selection of tested products</li>
            <li>Personal customer service</li>
            <li>Fast and secure shipping</li>
            <li>30-day satisfaction guarantee</li>
          </ul>
        </div>

        <div className="card">
          <h2>Advantages</h2>
          <ul>
            <li>High-quality electronics at competitive prices</li>
            <li>Easy returns and refunds</li>
            <li>Exclusive deals and promotions</li>
            <li>Expert advice and support</li>
          </ul>
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <button onClick={() => navigate('/products')} className="cta-button">
          Shop Now
        </button>
      </div>
    </div>
  );
};

export default About;