import { Routes, Route } from "react-router-dom";
import Layout from "../components/Layout";
import Home from "../pages/Home";
import AboutUs from "../pages/AboutUs";
import Academics from "../pages/Academics";
import Admissions from "../pages/Admissions";
import PortalPage from "../pages/PortalPage";
import News from "../pages/News";
import Contact from "../pages/Contact";

function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/Academics" element={<Academics />} />
        <Route path="/Admissions" element={<Admissions />} />
        <Route path="/Portal" element={<PortalPage />} />
        <Route path="/News" element={<News />} />
        <Route path="/Contact" element={<Contact />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
