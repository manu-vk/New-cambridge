import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import WhyUs from "./pages/whyus";
import Academics from "./pages/Academics";
import AboutSchool from "./pages/AboutSchool";
import VisionMission from "./pages/VisionMission";
import Management from "./pages/Management";
import PrincipalMessage from "./pages/PrincipalMessage";
import ChairmanMessage from "./pages/ChairmanMessage";
import Footer from "./components/Footer";



function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/whyus" element={<WhyUs />} />
        <Route path="/academics" element={<Academics />} />
        <Route path="/about-school" element={<AboutSchool />} />
        <Route path="/vision-mission" element={<VisionMission />} />
        <Route path="/management" element={<Management />} />
        <Route path="/principal-message" element={<PrincipalMessage />} />
        <Route path="/chairman-message" element={<ChairmanMessage />} />
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}

export default App;