import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import WhyUs from "./pages/Whyus.jsx";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/whyus" element={<WhyUs />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;