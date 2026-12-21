
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Programs from "./pages/Program";
import Contact from "./pages/Contact";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* About Page */}
        <Route path="/about" element={<About />} />

           <Route path="/programs" element={<Programs/>} />


        <Route path="/contact" element={<Contact/>} />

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
