

import "../../styles/variables.css";


function Testimonial() {

  const testimonials = [
    {
      id: 1,
      name: "Sara ALi Khan",
      role: "Business Owner",
      reviews: "The food was absolutely amazing and the service was exceptional. Highly recommended!",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSAKw8HKPW7I5vWxTEsWJyDlFPHZAKCUY_5DDjcLHNhw&s"
    },
    {
      id: 1,
      name: "Sara ALi Khan",
      role: "Business Owner",
      reviews: "The food was absolutely amazing and the service was exceptional. Highly recommended!",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSAKw8HKPW7I5vWxTEsWJyDlFPHZAKCUY_5DDjcLHNhw&s"
    },
    {
      id: 1,
      name: "Sara ALi Khan",
      role: "Business Owner",
      reviews: "The food was absolutely amazing and the service was exceptional. Highly recommended!",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSAKw8HKPW7I5vWxTEsWJyDlFPHZAKCUY_5DDjcLHNhw&s"
    },

  ]


  return (
    <>
      <div className="row" style={{ marginTop: "100px" }}>

        <div className="col-lg-12 col-md-12  testimonial-head">
          <p><b>Customer Reviews</b></p>
          <h2>What Our Customers Say</h2>
          <p>Discover why our guests love dining with us.</p>
        </div>

      </div>
      <div className="row">
        {
          testimonials.map((item) => (
            <div className="col-lg-4 col-md-6 testimon-style" key={item.id}>
              <div className="testimonial-cards">
                <img src={item.image} alt="" />
                <h5>{item.name}</h5>
                <span>{item.role}</span>
                <div>
                  ⭐⭐⭐⭐⭐
                </div>
              </div>
            </div>
          ))
        }

      </div >

    </>
  )
}

export default Testimonial;