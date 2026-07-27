

import React from "react";
import Footer from "../components/Footer/Footer";
import { Navigate, useNavigate } from "react-router-dom";

const Menu = () => {


  const navigate = useNavigate();
  const handleReserve = () => {
    window.scrollTo(0, 0);
    navigate("/reservation");
  };

  const menuItems = [
    {
      id: 1,
      name: "Grilled Chicken",
      price: "$15",
      image: "https://images.unsplash.com/photo-1600891964092-4316c288032e",
      description: "Juicy grilled chicken served with fresh vegetables.",
    },
    {
      id: 2,
      name: "Cheese Burger",
      price: "$12",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
      description: "Delicious burger with melted cheese and crispy fries.",
    },
    {
      id: 3,
      name: "Italian Pizza",
      price: "$18",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591",
      description: "Wood-fired pizza topped with fresh ingredients.",
    },
    {
      id: 4,
      name: "Pasta Alfredo",
      price: "$14",
      image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9",
      description: "Creamy Alfredo pasta with parmesan cheese.",
    },
    {
      id: 5,
      name: "Fresh Salad",
      price: "$10",
      image: "https://images.unsplash.com/photo-1546793665-c74683f339c1",
      description: "Healthy garden salad with fresh vegetables.",
    },
    {
      id: 6,
      name: "Chocolate Cake",
      price: "$8",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587",
      description: "Rich chocolate cake with a smooth creamy topping.",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="bg-dark text-white text-center py-5">
        <div className="container">
          <h1 className="display-3 fw-bold">Our Delicious Menu</h1>
          <p className="lead">
            Discover freshly prepared dishes made with love and premium ingredients.
          </p>
        </div>
      </section>

      {/* Menu Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row">
            {menuItems.map((item) => (
              <div className="col-lg-4 col-md-6 mb-4" key={item.id}>
                <div className="card h-100 border-0 shadow">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="card-img-top"
                    style={{ height: "250px", objectFit: "cover" }}
                  />

                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center">
                      <h4 className="fw-bold">{item.name}</h4>
                      <span className="badge bg-danger fs-6">
                        {item.price}
                      </span>
                    </div>

                    <p className="text-muted mt-3">
                      {item.description}
                    </p>

                    <button className="btn btn-dark w-100" onClick={() => navigate(`/reservation`)}
                      onClick={handleReserve}>
                      Order Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section>
        <Footer />
      </section>
    </>
  );
};

export default Menu;