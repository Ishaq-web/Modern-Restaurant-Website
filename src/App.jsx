import { Route, Routes } from "react-router-dom"
import Hero from "./components/Hero/Hero"
import Navbar from "./components/Navbar/Navbar"
import Reservation from "./components/ReservationForm/ReservationForm"
import Blog from "./pages/Blog"
import Contact from "./pages/Contact"
import About from "./pages/About"
import Menu from "./pages/Menu"
import Chefs from "./pages/Chefs"
import Gallery from "./pages/Gallery"



function App() {
  return (
    <div>
      <Navbar />


      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/about" element={<About />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/chefs" element={<Chefs />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/reservation" element={<Reservation />} />
      </Routes>

    </div>
  )
}

export default App