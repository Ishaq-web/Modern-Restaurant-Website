


import React from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer/Footer";

const Chefs = () => {

  const navigate = useNavigate();

  const handleReserve = () => {
    window.scrollTo(0, 0);
    navigate("/reservation");
  }
  const chefs = [
    {
      id: 1,
      name: "Chef Michael",
      role: "Head Chef",
      experience: "15 Years Experience",
      image:
        "https://images.unsplash.com/photo-1583394838336-acd977736f90",
    },
    {
      id: 2,
      name: "Chef Sophia",
      role: "Pastry Chef",
      experience: "10 Years Experience",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    },
    {
      id: 3,
      name: "Chef Daniel",
      role: "Italian Cuisine Expert",
      experience: "12 Years Experience",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    },
    {
      id: 4,
      name: "Chef Emma",
      role: "Dessert Specialist",
      experience: "8 Years Experience",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="bg-dark text-white text-center py-5">
        <div className="container">
          <h1 className="display-3 fw-bold">Meet Our Expert Chefs</h1>
          <p className="lead">
            Passionate professionals creating unforgettable dining experiences.
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">Our Culinary Team</h2>
          <p className="text-muted mx-auto" style={{ maxWidth: "700px" }}>
            Our talented chefs bring creativity, passion, and years of
            experience to every dish. They are dedicated to delivering the
            finest flavors and exceptional quality to our guests.
          </p>
        </div>
      </section>

      {/* Chef Cards */}
      <section className="bg-light py-5">
        <div className="container">
          <div className="row">
            {chefs.map((chef) => (
              <div className="col-lg-3 col-md-6 mb-4" key={chef.id}>
                <div className="card border-0 shadow h-100 text-center">
                  <img
                    src={chef.image}
                    alt={chef.name}
                    className="card-img-top"
                    style={{
                      height: "300px",
                      objectFit: "cover",
                    }}
                  />

                  <div className="card-body">
                    <h4 className="fw-bold">{chef.name}</h4>
                    <p className="text-danger fw-semibold">{chef.role}</p>
                    <p className="text-muted">{chef.experience}</p>

                    <button className="btn btn-dark">
                      View Profile
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="bg-dark text-white py-5">
        <div className="container">
          <div className="row text-center">
            <div className="col-md-3">
              <h2 className="fw-bold">15+</h2>
              <p>Professional Chefs</p>
            </div>

            <div className="col-md-3">
              <h2 className="fw-bold">20K+</h2>
              <p>Happy Customers</p>
            </div>

            <div className="col-md-3">
              <h2 className="fw-bold">50+</h2>
              <p>Signature Dishes</p>
            </div>

            <div className="col-md-3">
              <h2 className="fw-bold">10+</h2>
              <p>Years of Excellence</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-5 text-center">
        <div className="container">
          <h2 className="fw-bold">Experience Our Culinary Excellence</h2>
          <p className="text-muted mb-4">
            Visit our restaurant and enjoy dishes crafted by our expert chefs.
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

export default Chefs;