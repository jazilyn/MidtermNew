import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import MissionPage from "./pages/MissionPage";
import TeaPage from "./pages/TeaPage";
import LocationsPage from "./pages/LocationsPage";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/mission" element={<MissionPage />} />
        <Route path="/tea" element={<TeaPage />} />
        <Route path="/locations" element={<LocationsPage />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}