import React from 'react';
import "../App.css";
import UserClass from './UserClass';

const About = () => (
  <div className="about-container">
    <h2>About Us</h2>
    <p>
      Welcome to My E-Commerce Project! We offer a wide range of products at the best prices.
      Our mission is to provide quality service and customer satisfaction.
    </p>
    <p>
      Founded in 2025, we are committed to making your shopping experience easy and enjoyable.
    </p>
    <UserClass name={"sravani"}/>
  </div>
);

export default About;