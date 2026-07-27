
import { NavLink } from "react-router-dom";

function Footer() {
  return (
    <div className="footer">
      <div className="row">
        <div className="col-4">
          <h2>Restaurant Blue Area Islamabad</h2>
          <p>Restaurant is a 3-star hotel in Islamabad that offers travelers a unique and affordable lodging experience. Our rooms are comfortable and spacious with great rates. Whether you're looking for a place to stay for business or pleasure, Restaurant is a perfect choice. We're also conveniently located near many of Islamabad's best attractions. So why wait? Book your room today!</p>
        </div>
        <div className="col-4 foot-address">
          <h2>Contac us</h2>
          <p>
            <li><i className="bi bi-geo-alt-fill">Karachi</i></li>
            <li><i className="bi bi-envelope-fill">info@restaurant.com</i></li>
            <li><i className="bi bi-telephone-fill">+92 300 1234567</i></li>
            <li><i className="bi bi-facebook"></i></li>
            <li><i className="bi bi-instagram"></i></li>
            <li><i className="bi bi-twitter-x"></i></li>
            <li><i className="bi bi-youtube"></i></li>
            <li><i className="bi bi-linkedin"></i></li>
          </p>
        </div>
        <div className="col-4 foot-links">
          <h2>Links</h2>
          <ul>
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/about">About</NavLink></li>
            <li><NavLink to="/menu">Menu</NavLink></li>
            <li><NavLink to="/chefs">Chefs</NavLink></li>
            <li><NavLink to="/gallery">Gallery</NavLink></li>
            <li><NavLink to="/blog">Blog</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Restaurant. All Rights Reserved.</p>
      </div>
    </div>
  )
}

export default Footer