import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Home from "./pages/Home";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/about"
          element={<div className="pt-36 text-center">About Page</div>}
        />

        <Route
          path="/programs"
          element={<div className="pt-36 text-center">Programs Page</div>}
        />

        <Route
          path="/contact"
          element={<div className="pt-36 text-center">Contact Page</div>}
        />

        <Route
          path="/apply"
          element={<div className="pt-36 text-center">Apply Now</div>}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;