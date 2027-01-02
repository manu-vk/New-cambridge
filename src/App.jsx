import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import WhyUs from "./pages/whyus";
import Academics from "./pages/Academics";


function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/whyus" element={<WhyUs/>} />
        <Route path="/academics" element={<Academics />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;