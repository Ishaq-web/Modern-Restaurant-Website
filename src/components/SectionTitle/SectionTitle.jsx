
import img2 from "../../assets/images/image2.jpeg"
import img3 from "../../assets/images/image3.jpeg"
import img4 from "../../assets/images/image4.jpeg"
import img5 from "../../assets/images/image5.jpeg"
import img6 from "../../assets/images/image6.jpeg"
import "../../styles/variables.css";
import "../../styles/global.css";


function SectionTitle() {

  const style = {
    height: "500px",
    objectFit: "cover"
  }

  return (
    <>
      <section >

        <div className="row">

          <div id="heroCarousel" className="col-lg-12 carousel slide p-0" data-bs-ride="carousel">

            <div className="carousel-inner">

              <div className="carousel-item active">
                <img src={img2} className="d-block w-100" style={style} alt="" />
              </div>
              <div className="carousel-item ">
                <img src={img3} className="d-block w-100" style={style} alt="" />
              </div>
              <div className="carousel-item ">
                <img src={img4} className="d-block w-100" style={style} alt="" />
              </div>
              <div className="carousel-item ">
                <img src={img5} className="d-block w-100" style={style} alt="" />
              </div>
              <div className="carousel-item ">
                <img src={img6} className="d-block w-100" style={style} alt="" />
              </div>



            </div>

          </div>
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon"></span>
          </button>

          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon"></span>
          </button>
        </div>
      </section >
    </>
  )
}

export default SectionTitle