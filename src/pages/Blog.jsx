
import Footer from "../components/Footer/Footer";
import "../styles/variables.css";


function Blog() {
  const blogs = [
    {
      id: 1,
      title: "Top 10 Delicious Dishes You Must Try",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSAKw8HKPW7I5vWxTEsWJyDlFPHZAKCUY_5DDjcLHNhw&s",
      date: "July 10, 2026",
      author: "Admin",
    },
    {
      id: 2,
      title: "Why Fresh Ingredients Matter",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSAKw8HKPW7I5vWxTEsWJyDlFPHZAKCUY_5DDjcLHNhw&s",
      date: "July 8, 2026",
      author: "Chef John",
    },
    {
      id: 3,
      title: "Perfect Family Dinner Experience",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSAKw8HKPW7I5vWxTEsWJyDlFPHZAKCUY_5DDjcLHNhw&s",
      date: "July 5, 2026",
      author: "Admin",
    },
  ];

  return (
    <>
      <section className="blog-page container py-5">

        <div className="text-center mb-5">
          <span className="text-warning fw-bold">
            OUR BLOG
          </span>
          <h1>Latest Food & Restaurant News</h1>
          <p>
            Discover recipes, cooking tips, and restaurant stories.
          </p>
        </div>

        <div className="row g-4">
          {blogs.map((blog) => (
            <div className="col-lg-4 col-md-6" key={blog.id}>
              <div className="blog-card">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="img-fluid"
                />

                <div className="blog-content">
                  <span>
                    {blog.date} | {blog.author}
                  </span>

                  <h4>{blog.title}</h4>

                  <p>
                    Read our latest article and discover
                    exciting food experiences.
                  </p>

                  <button className="read-btn">
                    Read More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </section>
      <section>
        <Footer />
      </section>
    </>
  );
}

export default Blog;