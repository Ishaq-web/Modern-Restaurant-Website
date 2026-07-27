

import "../../styles/global.css";
import Footer from "../Footer/Footer";

function Reservation() {
  return (
    <section className="reservation-section">
      <div className="container">

        <div className="reservation-header">
          <span>Book A Table</span>
          <h1>Reserve Your Dining Experience</h1>
          <p>
            Enjoy delicious food and unforgettable moments
            with your family and friends.
          </p>
        </div>

        <div className="row">

          <div className="col-lg-7 col-md-6">
            <div className="reservation-form">

              <input type="text" placeholder="Full Name" className="form-control" />
              <input type="email" placeholder="Email Address" className="form-control" />
              <input type="tel" placeholder="Phone Number" className="form-control" />
              <input type="date" className="form-control" />
              <input type="time" className="form-control" />

              <select className="form-control">
                <option>Select Guests</option>
                <option>1 Person</option>
                <option>2 Persons</option>
                <option>4 Persons</option>
                <option>6 Persons</option>
              </select>

              <textarea rows="5" placeholder="Special Request" className="form-control" ></textarea>

              <button className="reserve-btn"> Reserve Table </button>

            </div>
          </div>

          <div className="col-lg-5 col-md-6">

            <div className="reservation-info">

              <h3>Opening Hours</h3>

              <p>Monday - Sunday</p>
              <p>10:00 AM - 11:00 PM</p>

              <hr />
              <h3>Contact</h3>

              <p>📞 +92 300 1234567</p>
              <p>📧 info@restaurant.com</p>

              <hr />

              <h3>Address</h3>
              <p>Main Food Street, Karachi, Pakista </p>

            </div>

          </div>

        </div>
      </div>
      <div className="row">
        <div className="col-lg-12 col-md-12 container map-container">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3307.7882035800553!2d71.47302747421313!3d33.99797352059653!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38d910d294bb55a7%3A0xce0ca53b7b2efba1!2sIslamia%20Restaurant!5e0!3m2!1sen!2s!4v1783427634146!5m2!1sen!2s"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            title="Islamia Restaurant Location"
          ></iframe>
        </div>
      </div>
      <div className="row">
        <div className="col-lg-12 col-md-10 ">
          <Footer />
        </div>
      </div>

    </section>
  );
}

export default Reservation;