import React from 'react';

const Contact = () => {
  return (
    <div className="page">
      <h1>Contact Us</h1>
      <p>Have questions? We'd love to hear from you!</p>
      <div className="contact-info">
        <div>
          <h3>Email</h3>
          <p>hello@electoshop.com</p>
        </div>
        <div>
          <h3>Phone</h3>
          <p>(555) 123-4567</p>
        </div>
        <div>
          <h3>Address</h3>
          <p>123 Tech Street<br />Gadget City, GC 12345</p>
        </div>
      </div>
      <form className="contact-form">
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Your Email" />
        <textarea placeholder="Your Message"></textarea>
        <button type="submit">Send Message</button>
      </form>
    </div>
  );
};

export default Contact;

