import React, { useContext } from 'react';
import "../App.css";
import UserContext from '../utils/UserContext';

const Contact = () => {
  const { logginuser } = useContext(UserContext);
  return (
    <>
       <h1> {logginuser}</h1>
    <div className="contact-container">
     
      <h2>Contact Us</h2>
      <p>
        Have questions or need help? Reach out to us!
      </p>
      <form className="contact-form">
        <input type="text" placeholder="Your Name" className="contact-input" required />
        <input type="email" placeholder="Your Email" className="contact-input" required />
        <textarea placeholder="Your Message" className="contact-textarea" required />
        <button type="submit" className="contact-btn">Send</button>
      </form>
    </div>
    </>
  );
};

export default Contact;