import "../../styles/variables.css";
import img4 from "../../assets/images/image4.jpeg"


function Cards() {
  return (
    <div>
      <div className="container-fluid">

        <div className="row text-style">
          <div>
            <h1>Spacious & Affordable Restaurant Rooms in Islamabad - Book Online</h1>
          </div>
        </div><br />
        <div className="row text-style">
          <div>
            <p>Looking for premium yet affordable hotel rooms in Islamabad? Hotel de Papae (INTL) offers elegantly furnished rooms designed for both comfort and functionality. Whether you're traveling for business or leisure, our rooms provide everything you need—plush bedding, high-speed Wi-Fi, smart LED TVs, and serene views of the city. Located in Islamabad’s prime Blue Area, our hotel rooms offer a peaceful retreat right in the heart of the capital. Experience unmatched hospitality, daily housekeeping, and a relaxing atmosphere at one of the best 3-star hotels in Islamabad. Book now and enjoy a memorable stay with all modern comforts at unbeatable rates.</p>
          </div>
        </div>
      </div>


      {/* card section */}
      <div className="sec3-card">
        <div className="card" style={{ width: "18rem" }}>
          <img src={img4} className="card-img-top" alt="Food" />

          <div className="card-body card-body-style">
            <h5 className="card-title">Pizza</h5>

            <p className="card-text">Delicious cheese pizza with fresh toppings.</p>

            <button className="btn btn-primary">Order Now</button>
          </div>
        </div>
        <div className="card" style={{ width: "18rem" }}>
          <img src={img4} className="card-img-top" alt="Food" />

          <div className="card-body card-body-style">
            <h5 className="card-title">Pizza</h5>

            <p className="card-text">Delicious cheese pizza with fresh toppings.</p>

            <button className="btn btn-primary">Order Now</button>
          </div>
        </div>
        <div className="card" style={{ width: "18rem" }}>
          <img src={img4} className="card-img-top" alt="Food" />

          <div className="card-body card-body-style">
            <h5 className="card-title">Pizza</h5>

            <p className="card-text">Delicious cheese pizza with fresh toppings.</p>

            <button className="btn btn-primary">Order Now</button>
          </div>
        </div>
        <div className="card" style={{ width: "18rem" }}>
          <img src={img4} className="card-img-top" alt="Food" />

          <div className="card-body card-body-style">
            <h5 className="card-title">Pizza</h5>

            <p className="card-text">Delicious cheese pizza with fresh toppings.</p>

            <button className="btn btn-primary">Order Now</button>
          </div>
        </div>
      </div>

    </div>
  )
}

export default Cards;