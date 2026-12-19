
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* About Page */}
        <Route path="/about" element={<About />} />

        {/* Programs Page */}
        <Route
          path="/programs"
          element={<div className="pt-8 text-center">Programs Page</div>}
        />

        {/* Contact Page */}
        <Route
          path="/contact"
          element={<div className="pt-8 text-center">Contact Page</div>}
        />

        {/* Apply Now Page */}
        <Route
          path="/apply"
          element={<div className="pt-8 text-center">Apply Now</div>}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
