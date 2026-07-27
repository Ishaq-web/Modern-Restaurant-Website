


import React from "react";
import Footer from "../components/Footer/Footer";
import { useNavigate } from "react-router-dom";

const About = () => {

  const navigate = useNavigate();
  const handleReserve = () => {
    window.scrollTo(0, 0);
    navigate("/reservation");
  };



  return (
    <div>
      {/* Hero Section */}
      <section className="bg-dark text-white text-center py-5">
        <div className="container">
          <h1 className="display-4 fw-bold">About Our Restaurant</h1>
          <p className="lead">
            Serving delicious meals with passion, quality, and tradition.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4"
                alt="Restaurant"
                className="img-fluid rounded shadow"
              />
            </div>

            <div className="col-md-6">
              <h2 className="fw-bold mb-3">Our Story</h2>
              <p>
                Founded in 2015, our restaurant has been dedicated to providing
                exceptional dining experiences. We combine fresh ingredients,
                authentic recipes, and outstanding service to create memorable
                meals for every guest.
              </p>

              <p>
                Whether you're visiting for a family dinner, a business lunch,
                or a special celebration, our team is committed to making every
                moment enjoyable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-light py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-5">Why Choose Us?</h2>

          <div className="row text-center">
            <div className="col-md-4 mb-4">
              <div className="card border-0 shadow h-100">
                <div className="card-body">
                  <h4>Fresh Ingredients</h4>
                  <p>
                    We use only the freshest and highest-quality ingredients.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="card border-0 shadow h-100">
                <div className="card-body">
                  <h4>Expert Chefs</h4>
                  <p>
                    Our experienced chefs create dishes full of flavor and
                    creativity.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="card border-0 shadow h-100">
                <div className="card-body">
                  <h4>Excellent Service</h4>
                  <p>
                    Friendly staff and a welcoming atmosphere for every guest.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="bg-dark text-white py-5">
        <div className="container">
          <div className="row text-center">
            <div className="col-md-3">
              <h2 className="fw-bold">10+</h2>
              <p>Years Experience</p>
            </div>

            <div className="col-md-3">
              <h2 className="fw-bold">50+</h2>
              <p>Menu Items</p>
            </div>

            <div className="col-md-3">
              <h2 className="fw-bold">20K+</h2>
              <p>Happy Customers</p>
            </div>

            <div className="col-md-3">
              <h2 className="fw-bold">15+</h2>
              <p>Professional Chefs</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-5">
        <div className="container">
          <h2 className="fw-bold">Visit Us Today</h2>
          <p className="mb-4">
            Experience delicious food and unforgettable moments with us.
          </p>



          <button className="btn btn-danger btn-lg" onClick={handleReserve}>Reserve a Table</button>


        </div>
      </section>
      <Footer />
    </div>
  );
};

export default About;