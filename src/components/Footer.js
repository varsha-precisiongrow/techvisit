import React from "react";
import logo from "../assets/logo/techvisit-logo.webp";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
} from "react-icons/fa";
import { SiX } from "react-icons/si";

import { Link } from "react-router-dom";
const footerLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Products", path: "/hardware" },
  { label: "Services", path: "/service" },
  { label: "Solutions", path: "/network_solutions" },
  { label: "Clients", path: "/client" },
  { label: "Contact", path: "/contact" },
];
const Footer = () => {
  return (
    <footer className="relative mt-20 bg-[#464750] text-white pt-20 pb-2 px-4">
      {/* Cards inside footer with negative margin for overlap effect */}
      <div className="w-full max-w-6xl mx-auto -mt-32 mb-10 px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Address */}
          <div className="bg-[#52535f] bg-opacity-90 backdrop-blur-md p-6 rounded-xl shadow-2xl border border-gray-500 text-center hover:-translate-y-1 transition-transform duration-300">
            <FaMapMarkerAlt className="text-2xl text-[#f33734] mx-auto mb-2" />
            <h4 className="text-xl font-semibold text-[#b5b5b5] mb-2">Our Address</h4>
            <p className="text-base">
                Unit No 22, Building No. 2(A3), Sector 1,<br />
             Millennium Business Park, Mahape,<br />
              Navi Mumbai - 400 703.
            </p>
          </div>

          {/* Email */}
          <div className="bg-[#52535f] bg-opacity-90 backdrop-blur-md p-6 rounded-xl shadow-2xl border border-gray-500 text-center hover:-translate-y-1 transition-transform duration-300">
            <FaEnvelope className="text-2xl text-[#ffe732] mx-auto mb-2" />
            <h4 className="text-xl font-semibold text-[#b5b5b5] mb-2">Our Mailbox</h4>
            <p className="text-lg">info@techvisit.co.in</p>
          </div>

          {/* Phone */}
          <div className="bg-[#52535f] bg-opacity-90 backdrop-blur-md p-6 rounded-xl shadow-2xl border border-gray-500 text-center hover:-translate-y-1 transition-transform duration-300">
            <FaPhoneAlt className="text-2xl text-[#32a9ee] mx-auto mb-2" />
            <h4 className="text-xl font-semibold text-[#b5b5b5] mb-2">Our Phone</h4>
            <p className="text-lg">
              022 3573 0600<br />
              +91 8655452001
            </p>
          </div>
        </div>
      </div>

      {/* Logo and Social Icons */}
      <div className="flex flex-col items-center">
        <img src={logo} alt="Tech Visit" className="h-16 md:h-28 mb-8 rounded-xl bg-white p-2" />

        <div className="flex gap-4 mb-8">
          {[
            { icon: <SiX />, color: "#1DA1F2" },
            { icon: <FaFacebookF />, color: "#4267B2" },
            { icon: <FaLinkedinIn />, color: "#0e76a8" },
            { icon: <FaInstagram />, color: "#E1306C" },
          ].map(({ icon, color }, idx) => (
            <div
              key={idx}
              className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-xl shadow-md transform hover:-translate-y-1 transition-all duration-300"
              style={{ color }}
            >
              {icon}
            </div>
          ))}
        </div>
      </div>

      {/* Footer Nav and Copyright */}
      <div className="text-center space-y-4">
  <div className="flex flex-wrap justify-center gap-0 lg:gap-5 text-lg">
  {footerLinks.map(({ label, path }, idx) => (
    <Link
      to={path}
      key={idx}
      className="px-4 py-2 rounded-full cursor-pointer transition-all duration-300 hover:bg-[#9ed0ed] hover:text-black"
    >
      {label}
    </Link>
  ))}
</div>


        <p className="text-base text-[#b5b5b5] pt-3 border-t container mx-auto border-gray-50 ">
          © Copyright 2024. All Rights Reserved by{" "}
          <span className="text-white font-semibold">Tech Visit</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
 