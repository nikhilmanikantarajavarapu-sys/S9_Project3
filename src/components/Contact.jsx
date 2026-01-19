import { Link } from "react-router-dom";
import "./style.css";

function Contact() {
  return (
    <>
      {/* Navbar */}
      <div className="head">
        <Link to="/">Main</Link>
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>

      {/* BIG HEADING */}
      <h1 className="contact-heading">This is contact page</h1>

      {/* CENTERED BOX */}
      <div className="center-wrapper">
        <div className="about-box">
          <h2>About Me</h2>
          <p><b>Name:</b> Nikhil</p>
          <p><b>ID No:</b> 2500030163</p>
          <p><b>Branch:</b> CSE</p>
        </div>
      </div>
    </>
  );
}

export default Contact;
