import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/header";
import Footer from "./components/footer";

import Section1 from "./pages/Section1";
import Contact from "./pages/contact";
import About from "./pages/About";
import Quality from "./pages/quality";

import ProductDetail from "./pages/ProductDetail";

import Sports from "./pages/Sportswear";
import Gloves from "./pages/gloves";
import Jackets from "./pages/Jackets";
import PvcPatches from "./pages/Pvcpatches";

import AdminDashboard from "./admin/Admindashboard";
import AdminHomepage from "./admin/Adminhomepage";
import AdminGloves from "./admin/Admingloves";
import AdminJackets from "./admin/Adminjackets";
import AdminSportswear from "./admin/Adminsportswear";
import AdminPvcPatches from "./admin/Adminpvcpatches";

function Home() {
  return (
    <main className="w-full overflow-x-hidden">
      <Section1 />
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Admin routes — no Header/Footer */}
        <Route path="/adminpages/dashboard" element={<AdminDashboard />} />
        <Route path="/adminpages/dashboard/homepage" element={<AdminHomepage />} />
        <Route path="/adminpages/dashboard/gloves" element={<AdminGloves />} />
        <Route path="/adminpages/dashboard/jackets" element={<AdminJackets />} />
        <Route path="/adminpages/dashboard/sportswear" element={<AdminSportswear />} />
        <Route path="/adminpages/dashboard/pvc-patches" element={<AdminPvcPatches />} />

        {/* Public site — with Header/Footer */}
        <Route
          path="*"
          element={
            <div className="min-h-screen w-full bg-white text-black">
              <Header />

              <Routes>
                {/* Home */}
                <Route path="/" element={<Home />} />

                {/* Main Pages */}
                <Route path="/about" element={<About />} />
                <Route path="/quality" element={<Quality />} />
                <Route path="/contact" element={<Contact />} />

                {/* Product Categories */}
                <Route path="/sportswear" element={<Sports />} />
                <Route path="/gloves" element={<Gloves />} />
                <Route path="/jackets" element={<Jackets />} />
                <Route path="/pvc-patches" element={<PvcPatches />} />

                {/* Product Details */}
                <Route path="/gloves/product/:slug" element={<ProductDetail category="gloves" />} />
                <Route path="/jackets/product/:slug" element={<ProductDetail category="jackets" />} />
                <Route path="/sportswear/product/:slug" element={<ProductDetail category="sportswear" />} />
                <Route path="/pvc-patches/product/:slug" element={<ProductDetail category="pvc-patches" />} />
              </Routes>

              <Footer />
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}