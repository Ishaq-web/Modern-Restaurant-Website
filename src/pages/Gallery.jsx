


import React from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer/Footer";

const Gallery = () => {

  const navigate = useNavigate();

  const handleReserve = () => {
    window.scrollTo(0, 0);
    navigate("/reservation");
  }



  const galleryImages = [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0",
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
    "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
    "https://images.unsplash.com/photo-1600891964092-4316c288032e",
    "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="bg-dark text-white text-center py-5">
        <div className="container">
          <h1 className="display-3 fw-bold">Our Gallery</h1>
          <p className="lead">
            Explore our delicious dishes, elegant atmosphere, and memorable moments.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row">
            {galleryImages.map((image, index) => (
              <div className="col-lg-3 col-md-4 col-sm-6 mb-4" key={index}>
                <div className="card border-0 shadow overflow-hidden">
                  <img
                    src={image}
                    alt={`Gallery ${index + 1}`}
                    className="img-fluid"
                    style={{
                      height: "250px",
                      width: "100%",
                      objectFit: "cover",
                      transition: "0.4s",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Stats */}
      <section className="bg-dark text-white py-5">
        <div className="container">
          <div className="row text-center">
            <div className="col-md-3">
              <h2 className="fw-bold">500+</h2>
              <p>Food Photos</p>
            </div>

            <div className="col-md-3">
              <h2 className="fw-bold">20K+</h2>
              <p>Happy Guests</p>
            </div>

            <div className="col-md-3">
              <h2 className="fw-bold">50+</h2>
              <p>Signature Dishes</p>
            </div>

            <div className="col-md-3">
              <h2 className="fw-bold">10+</h2>
              <p>Years of Service</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-5 text-center">
        <div className="container">
          <h2 className="fw-bold">Taste the Difference</h2>
          <p className="text-muted mb-4">
            Join us for an unforgettable dining experience.
          </p>

          <button className="btn btn-danger btn-lg" onClick={handleReserve}>
            Reserve a Table
          </button>
        </div>
      </section>
      <section>
        <Footer />
      </section>
    </>
  );
};

export default Gallery;