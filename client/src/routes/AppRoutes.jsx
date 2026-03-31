import { Routes, Route } from "react-router-dom";
import Layout from "../components/Layout";
import Home from "../pages/Home";
import AboutUs from "../pages/AboutUs";
import Academics from "../pages/Academics";
import Admissions from "../pages/Admissions";
import PortalPage from "../pages/PortalPage";
import News from "../pages/News";
import Contact from "../pages/Contact";

// Admin Imports
import AdminLayout from "../components/admin/AdminLayout";
import AdminLogin from "../pages/admin/AdminLogin";
import Dashboard from "../pages/admin/Dashboard";
import Students from "../pages/admin/Students";
import Teachers from "../pages/admin/Teachers";
import Classes from "../pages/admin/Classes";
import Notices from "../pages/admin/Notices";
import HomepageContent from "../pages/admin/HomepageContent";
import Settings from "../pages/admin/Settings";
import Gallery from "../pages/admin/Gallery";

function AppRoutes() {
  return (
    <Routes>
      {/* Admin Routes */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="homepage" element={<HomepageContent />} />
        <Route path="students" element={<Students />} />
        <Route path="teachers" element={<Teachers />} />
        <Route path="classes" element={<Classes />} />
        <Route path="notices" element={<Notices />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      {/* Public/User Routes */}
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
