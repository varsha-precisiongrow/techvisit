import React from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import About from "./pages/About";
import Service from "./pages/Service";
import Footer from "./components/Footer";
import CoffeeBeans from "./pages/CoffeeBeans";
import PoopySeed from "./pages/PoopySeed";
import Contact from "./pages/Contact";
import Clients from "./pages/Clients";
import NetworkSolutions from "./pages/NetworkSolutions";
import CloudSolution from "./pages/CloudSolution";
import WirelessMobility from "./pages/WirelessMobility";
import SecuritySolution from "./pages/SecuritySolution";
import SdWan from "./pages/SdWan";
import Iot from "./pages/Iot";
import ScrollToTop from "./components/ScrollToTop";
import greatplace from "./assets/logo/great-place-to-work.webp";
import Blog from "./pages/Blog";
import BlogDetail from "./pages/BlogDetail";
import { BlogProvider } from "./pages/BlogContext";
import HardwareList from "./pages/Products/HardwareList";
import SoftwareList from "./pages/Products/SoftwareList";
import AccessoriesList from "./pages/Products/AccessoriesList";
import AccessoriesByType from "./pages/Products/AccessoriesByType";
import SchemaInjector from "./components/SchemaMarkup/SchemaInjector";
const App = () => {
  return (
    <div>
      <BrowserRouter>
        <img
          src={greatplace}
          alt="Great Place to Work"
          className="fixed right-0 h-16 lg:h-24 z-[999] object-contain"
        />

        <ScrollToTop />
        <Navbar />
        <BlogProvider>
          <SchemaInjector />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/service" element={<Service />} />
            <Route path="/coffee-beans" element={<CoffeeBeans />} />
            <Route path="/poopy-seeds" element={<PoopySeed />} />
            <Route path="/client" element={<Clients />} />
            <Route path="/hardware" element={<HardwareList />} />
            <Route path="/software" element={<SoftwareList />} />
            <Route path="/accesories" element={<AccessoriesList />} />
                  <Route path="/accessories1/:subcategory" element={<AccessoriesByType />} />
            <Route path="/network-solutions" element={<NetworkSolutions />} />
            <Route path="/cloud-solution" element={<CloudSolution />} />
            <Route path="/wireless-mobility" element={<WirelessMobility />} />
            <Route path="/security-solution" element={<SecuritySolution />} />
            <Route path="/sd-wan" element={<SdWan />} />
            <Route path="/Internet-of-Things" element={<Iot />} />
            <Route path="/blogs" element={<Blog />} />
            <Route path="/blogs/:slug" element={<BlogDetail />} />
            {/* <Route
              path="/hardware/:category"
              element={<ProductDetail data={Hardwaredata} />}
            />
            <Route
              path="/accesories/:id"
              element={<ProductDetail data={AccesoriesData} />}
            />
            <Route
              path="/software/:id"
              element={<ProductDetail data={SoftwareData} />}
            /> */}
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </BlogProvider>
        <Footer />
      </BrowserRouter>
    </div>
  );
};

export default App;
