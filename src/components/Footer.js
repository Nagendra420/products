import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      {/* TOP NEWSLETTER SECTION */}
      <div className="footer-newsletter">
        <h3>Be the first to know</h3>
        <p>Sign up for updates on new collections and special offers.</p>
        <form className="newsletter-form">
          <input type="email" placeholder="Enter your email" required />
          <button type="submit">Subscribe</button>
        </form>
      </div>

      {/* MAIN FOOTER LINKS */}
      <div className="footer-links">
        <div className="footer-col">
          <h4>Contact Us</h4>
          <p>Phone: ‪+91 9876543210‬</p>
          <p>Email: support@mettamuse.com</p>
          <p>Mon–Fri: 9:00 AM – 6:00 PM</p>
        </div>

        <div className="footer-col">
          <h4>Metta Muse</h4>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Stories</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Press</a></li>
          </ul>
        </div>
     <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#">Orders & Shipping</a></li>
            <li><a href="#">Returns & Refunds</a></li>
            <li><a href="#">FAQs</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Metta Muse. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;



