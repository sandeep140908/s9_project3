import { Link } from "react-router-dom";
import React from "react";
import "./styles.css";

function Contact() {
  return (
    <>
      {/* NAVBAR ONLY FOR CONTACT PAGE */}
      <div className="head">
        <Link to="/">Main</Link>
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>

      {/* CONTACT CARD */}
      <div className="contact-container">
        <div className="contact-card">

          <img src="/src/assets/comicfigure.jpg" alt="Student" className="profile-pic" />

          <h2>Sandeep</h2>
          <p className="student-id">University ID: 2500080219</p>

          <div className="info">
            <p><b>University:</b> KL University</p>
            <p><b>Department:</b>AI&DS</p>
            <p><b>Email:</b> sandeep1212n@gmail.com</p>
            <p><b>Phone:</b> +91 7036361456</p>
            <p><b>Address:</b>Vijayawada, guntur, magalagiri</p>
          </div>

        </div>
      </div>
    </>
  );
}

export default Contact;
