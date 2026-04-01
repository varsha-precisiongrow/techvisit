import React, { useState, useEffect } from 'react';
import logo from '../assets/logo/techvisit-logo.webp';
import tata from '../assets/logo/tata-logo.jpg'
import TopInfoBar from './TopInfoBar';
// import flag from '../assets/img/national-flag-of-india-india.gif';
// import rakhi from '../assets/img/2.png';

const Navbar = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [openMenus, setOpenMenus] = useState({});
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState("Home");

useEffect(() => {
  const handleResize = () => {
    const isNowMobile = window.matchMedia("(max-width: 1023px)").matches;
    setIsMobile(isNowMobile);
    if (!isNowMobile) {
      setOpenMenus({});
      setMobileMenuOpen(false);
    }
  };

  handleResize();
  window.addEventListener("resize", handleResize);
  return () => window.removeEventListener("resize", handleResize);
}, []);


  const toggleMenu = (id) => {
    setOpenMenus((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const closeAllMenus = () => {
    setOpenMenus({});
    setMobileMenuOpen(false);
  };

  const handleMenuClick = (menuName) => {
    setActiveMenu(menuName);
    closeAllMenus();
  };

  return (
    <>
    <TopInfoBar/>
       <nav className="bg-white sticky top-0 left-0 w-full z-50 shadow-md">

      {mobileMenuOpen && isMobile && (
        <div
          className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 z-40"
          onClick={closeAllMenus}
        />
      )}

      <div className="bg-white flex items-center justify-between py-3 px-10 lg:py-1 mx-auto relative z-50">
     
        <a href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
          <img src={logo} className="h-[60px] lg:h-[100px] xl:h-[120]" alt="Tech Visit Logo" />
        </a>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
className="lg:hidden inline-flex items-center p-2 text-[16px] mr-5 text-gray-500 hover:bg-gray-100"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        <div
          className={`bg-white fixed lg:static top-0 right-0 w-64 lg:w-auto h-[100vh] lg:h-auto  z-50 transform transition-transform duration-300 ease-in-out 
          ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'} 
          lg:translate-x-0 lg:flex items-center overflow-y-auto lg:overflow-visible`}
        >
          {isMobile && (
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-3 left-3 z-50 p-2 rounded-full bg-gray-200 hover:bg-gray-300 lg:hidden"
            >
              <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}

          <ul className="bg-white flex flex-col text-[16px] h-full lg:flex-row lg:space-x-8 font-medium px-4 pt-16 lg:pt-0 lg:p-[100] border text-gray-800 border-gray-100 lg:border-0">

            <li>
              <a href="/about" onClick={() => handleMenuClick("About Us")} className={`block py-2 px-3 lg:p-0 ${activeMenu === "About Us" ? "bg-[#2a87c1] lg:bg-transparent lg:text-[#2a87c1]" : "text-gray-900 hover:bg-gray-100 lg:hover:bg-transparent lg:hover:text-[#2a87c1] "}`}>
                ABOUT US
              </a>
            </li>

            {/* PRODUCTS DROPDOWN */}
            <li
              className="relative group"
              onMouseEnter={() => !isMobile && setOpenMenus(prev => ({ ...prev, products: true }))}
              onMouseLeave={() => !isMobile && setOpenMenus(prev => ({ ...prev, products: false }))}
            >
              <button
                onClick={() => isMobile && toggleMenu("products")}
                aria-haspopup="true"
                aria-expanded={openMenus["products"] ? "true" : "false"}
                className="flex items-center justify-between w-full py-2 px-3 text-gray-900 hover:bg-gray-100 lg:hover:bg-transparent lg:border-0 lg:hover:text-[#2a87c1] lg:p-0"
              >
                PRODUCTS
                <svg className={`w-2.5 h-2.5 ml-2 transition-transform ${openMenus["products"] ? (isMobile ? 'rotate-90' : 'rotate-180') : ''}`} fill="none" viewBox="0 0 10 6">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 4 4 4-4" />
                </svg>
              </button>

              {openMenus["products"] && (
                <div className={`bg-white shadow-sm divide-y divide-gray-100 ${isMobile ? 'mt-1 relative block' : 'absolute top-full left-0'}`}>
                  <ul className="py-2 text-[16px] text-gray-700">

                    {/* Sub-dropdown IT */}
                    <li
                      className="relative group"
                      onMouseEnter={() => !isMobile && setOpenMenus(prev => ({ ...prev, "products-it": true }))}
                      onMouseLeave={() => !isMobile && setOpenMenus(prev => ({ ...prev, "products-it": false }))}
                    >
                      <button
                        onClick={() => isMobile && toggleMenu("products-it")}
                        aria-haspopup="true"
                        aria-expanded={openMenus["products-it"] ? "true" : "false"}
                        className="flex items-center justify-between w-full lg:w-60 px-4 py-2 hover:bg-gray-100 "
                      >
                        IT
                        <svg className={`w-2.5 h-2.5 ml-2 transition-transform ${openMenus["products-it"] ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 10 6">
                          <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 4 4 4-4" />
                        </svg>
                      </button>

                      {openMenus["products-it"] && (
                        <ul className={`bg-white shadow-md w-full lg:w-60 text-gray-700  ${isMobile ? 'pl-6 mt-1 relative block' : 'absolute top-0 left-full mt-0'}`}>
                          <li><a href="/hardware" onClick={() => handleMenuClick("HARDWARE")} className="block px-4 py-2 hover:bg-gray-100 ">HARDWARE</a></li>
                          <li><a href="/software" onClick={() => handleMenuClick("SOFTWARE")} className="block px-4 py-2 hover:bg-gray-100 ">SOFTWARE</a></li>
                          <li><a href="/accesories" onClick={() => handleMenuClick("ACCESSORIES")} className="block px-4 py-2 hover:bg-gray-100">ACCESSORIES</a></li>
                        </ul>
                      )}
                    </li>

                    {/* Sub-dropdown Commodities */}
                    {/* <li
                      className="relative group"
                      onMouseEnter={() => !isMobile && setOpenMenus(prev => ({ ...prev, "products-commodities": true }))}
                      onMouseLeave={() => !isMobile && setOpenMenus(prev => ({ ...prev, "products-commodities": false }))}
                    >
                      <button
                        onClick={() => isMobile && toggleMenu("products-commodities")}
                        aria-haspopup="true"
                        aria-expanded={openMenus["products-commodities"] ? "true" : "false"}
                        className="flex items-center justify-between w-full px-4 py-2 hover:bg-gray-100"
                      >
                        COMMODITIES
                        <svg className={`w-2.5 h-2.5 ml-2 transition-transform ${openMenus["products-commodities"] ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 10 6">
                          <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 4 4 4-4" />
                        </svg>
                      </button>

                      {openMenus["products-commodities"] && (
                        <ul className={`bg-white w-full lg:w-60 shadow-md text-gray-700 ${isMobile ? 'pl-6 mt-1 relative block' : 'absolute top-0 left-full mt-0'}`}>
                          <li><a href="/coffee-beans" onClick={() => handleMenuClick("COFFEE SEEDS")} className="block px-4 py-2 hover:bg-gray-100 ">COFFEE SEEDS</a></li>
                          <li><a href="/poopy-seeds" onClick={() => handleMenuClick("POPPY SEEDS")} className="block px-4 py-2 hover:bg-gray-100 ">POPPY SEEDS</a></li>
                        </ul>
                      )}
                    </li> */}

                  </ul>
                </div>
              )}
            </li>

            {/* Other Menu Items */}
            <li><a href="/service" onClick={() => handleMenuClick("Services")} className={`block py-2 px-3 lg:p-0 ${activeMenu === "Services" ? "bg-[#2a87c1] lg:bg-transparent lg:text-[#2a87c1]" : "text-gray-900 hover:bg-gray-100 lg:hover:bg-transparent lg:hover:text-[#2a87c1]"}`}>SERVICE</a></li>

            <li
  className="relative group"
  onMouseEnter={() => !isMobile && setOpenMenus(prev => ({ ...prev, solutions: true }))}
  onMouseLeave={() => !isMobile && setOpenMenus(prev => ({ ...prev, solutions: false }))}
>
  <button
    onClick={() => isMobile && toggleMenu("solutions")}
    aria-haspopup="true"
    aria-expanded={openMenus["solutions"] ? "true" : "false"}
    className={`flex items-center justify-between w-full py-2 px-3 lg:p-0 ${activeMenu === "Solutions"
      ? "bg-[#2a87c1] lg:bg-transparent lg:text-[#2a87c1]"
      : "text-gray-900 hover:bg-gray-100 lg:hover:bg-transparent lg:hover:text-[#2a87c1]"
      }`}
  >
    SOLUTIONS
    <svg
      className={`w-2.5 h-2.5 ml-2 transition-transform ${openMenus["solutions"] ? (isMobile ? "rotate-90" : "rotate-180") : ""
        }`}
      fill="none"
      viewBox="0 0 10 6"
    >
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="m1 1 4 4 4-4"
      />
    </svg>
  </button>

  {openMenus["solutions"] && (
    <ul
      className={`bg-white w-full lg:w-60 shadow-md text-gray-700 
        ${isMobile ? "pl-6 relative block" : "absolute top-full left-0 w-48"}`}
    >
      <li>
        <a
          href="/network-solutions"
          onClick={() => handleMenuClick("Solutions")}
          className="block px-4 py-2 hover:bg-gray-100"
        >
          NETWORK SOLUTIONS
        </a>
      </li>
      <li>
        <a
          href="/cloud-solution"
          onClick={() => handleMenuClick("Solutions")}
          className="block px-4 py-2 hover:bg-gray-100"
        >
         CLOUD SOLUTIONS
        </a>
      </li>
      <li>
        <a
          href="/wireless-mobility"
          onClick={() => handleMenuClick("Solutions")}
          className="block px-4 py-2 hover:bg-gray-100 "
        >
        WIRELESS AND MOBILITY
        </a>
      </li>
        <li>
        <a
          href="/security-solution"
          onClick={() => handleMenuClick("Solutions")}
          className="block px-4 py-2 hover:bg-gray-100 "
        >
        SECURITY SOLUTIONS
        </a>
      </li>
        <li>
        <a
          href="/sd-wan"
          onClick={() => handleMenuClick("Solutions")}
          className="block px-4 py-2 hover:bg-gray-100 "
        >
        SD-WAN
        </a>
      </li>
         <li>
        <a
          href="/Internet-of-Things"
          onClick={() => handleMenuClick("Solutions")}
          className="block px-4 py-2 hover:bg-gray-100 "
        >
        IOT(Internet Of Things)
        </a>
      </li>
    </ul>
  )}
</li>


            <li><a href="/client" onClick={() => handleMenuClick("Clients")} className={`block py-2 px-3 lg:p-0 ${activeMenu === "Clients" ? "text-white bg-[#2a87c1] lg:bg-transparent lg:text-[#2a87c1]" : "text-gray-900 hover:bg-gray-100 lg:hover:bg-transparent lg:hover:text-[#2a87c1]"}`}>CLIENTS</a></li>

            <li><a href="/blogs" target="_blank" rel="noopener noreferrer" onClick={() => handleMenuClick("Blog")} className={`block py-2 px-3 lg:p-0 ${activeMenu === "Blog" ? "text-white bg-[#2a87c1] lg:bg-transparent lg:text-[#2a87c1]" : "text-gray-900 hover:bg-gray-100 lg:hover:bg-transparent lg:hover:text-[#2a87c1]"}`}>BLOG</a></li>

            <li><a href="/contact" onClick={() => handleMenuClick("Contacts")} className={`block py-2 px-3 lg:p-0 ${activeMenu === "Contacts" ? "text-white bg-[#2a87c1] lg:bg-transparent lg:text-[#2a87c1]" : "text-gray-900 hover:bg-gray-100 lg:hover:bg-transparent lg:hover:text-[#2a87c1]"}`}>CONTACTS</a></li>
          

          </ul>
          {/* Tata logo (mobile and desktop) */}


        </div>
        <div className="bg-white absolute hidden lg:block right-20 lg:right-4  lg:static lg:pl-9">
  <a href="/" className="flex items-center">
    <img src={tata} className="h-[40px] lg:h-[60px]" alt="Tata Logo" />
  </a>
</div>

      </div>
        {/* ✅ Rakhi image on the right (beside tata logo) */}
    {/* <div className="absolute right-0 flex items-center space-x-3">
      <img src={rakhi} alt="Rakhi" className="max-h-36 w-auto" />
    </div> */}
      {/* <div className="absolute bottom-0 left-0 w-full h-[5px] bg-gradient-to-r from-orange-500 via-white to-green-600" /> */}
    </nav>
    </>
 
  );
};

export default Navbar;
