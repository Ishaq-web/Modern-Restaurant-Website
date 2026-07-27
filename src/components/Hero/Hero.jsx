
import "../../styles/global.css";
import "../../styles/variables.css";
import img2 from "../../assets/images/image2.jpeg"
import Footer from "../Footer/Footer";
import Cards from "../Cards/Cards";
import SectionTitle from "../SectionTitle/SectionTitle";
import Testimonial from "../Testimonials/Testimonial";

function Hero() {


  return (
    <div>

      <section>

        <SectionTitle />

      </section>
      <section className="sec2">

        <div className="row">

          <div className="col-lg-6  col-sm-6 ">

            <div className="container sec2-area1 ms-5">
              <img src={img2} alt="" />
            </div>

          </div>
          <div className="col-lg-6 col-sm-6">

            <div className="contianer sec2-area2">
              <h1>Restaurant - Best Hotel in Blue Area, Islamabad</h1><br />
              <p>Restaurant is one of the top-rated hotels in Islamabad, known for its luxurious amenities and impeccable service. However, what sets us apart from other Islamabad hotels is our unique feature of providing real-time weather updates of Islamabad on our website. Nestled in Blue Area, our location offers seamless access to top business districts, shopping centres, government offices, and popular attractions. As one of the best hotels in Blue Area Islamabad, <b>Restaurant</b> offers both luxury and convenience right in the heart of the capital.</p>
            </div>
          </div>

        </div>

      </section >
      <section className="sec3">

        <Cards />

      </section>
      <section>

        <Testimonial />

      </section>
      <section>

        <Footer />

      </section>

    </div >
  );
}

export default Hero;