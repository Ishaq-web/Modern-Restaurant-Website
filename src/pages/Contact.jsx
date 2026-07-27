import Footer from "../components/Footer/Footer";

function Contact() {
  return (

    <>
      <section className="container py-5">

        <div className="text-center mb-5">
          <h1>Contact Us</h1>
          <p>
            We'd love to hear from you. Get in touch with us.
          </p>
        </div>

        <div className="row g-4">

          <div className="col-lg-7">
            <div className="contact-form">

              <input
                type="text"
                className="form-control mb-3"
                placeholder="Your Name"
              />

              <input
                type="email"
                className="form-control mb-3"
                placeholder="Your Email"
              />

              <input
                type="text"
                className="form-control mb-3"
                placeholder="Subject"
              />

              <textarea
                rows="5"
                className="form-control mb-3"
                placeholder="Your Message"
              ></textarea>

              <button className="btn btn-warning">
                Send Message
              </button>

            </div>
          </div>

          <div className="col-lg-5">
            <div className="contact-info">

              <h3>Contact Information</h3>

              <p>📍 Blue Area, Islamabad, Pakistan</p>
              <p>📞 +92 300 1234567</p>
              <p>📧 info@restaurant.com</p>

              <hr />

              <h4>Opening Hours</h4>

              <p>Monday - Sunday</p>
              <p>10:00 AM - 11:00 PM</p>

            </div>
          </div>

        </div>

        <div className="mt-5">
          <iframe
            title="map"
            src="https://www.google.com/maps/embed?pb="
            width="100%"
            height="400"
            style={{ border: 0 }}
            loading="lazy"
          ></iframe>
        </div>

      </section>
      <section>
        <div>
          <Footer />
        </div>
      </section>
    </>
  );
}

export default Contact;