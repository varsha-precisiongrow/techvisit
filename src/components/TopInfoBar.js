import React from "react";
import { FiPhoneCall } from "react-icons/fi";
import { HiOutlineMail } from "react-icons/hi";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";

const TopInfoBar = () => {
  return (
    <div className="w-full bg-[#094752] text-white text-sm lg:text-[16px] py-2">
      <div className="max-w-xl px-15 flex items-center justify-between">
        {/* Left Side: Social Icons */}
        <div className="hidden md:flex items-center gap-4 pl-10">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
            <FaFacebookF className="hover:text-[#4fe5fe] transition" />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
            <FaTwitter className="hover:text-[#4fe5fe] transition" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
            <FaLinkedinIn className="hover:text-[#4fe5fe] transition" />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            <FaInstagram className="hover:text-[#4fe5fe] transition" />
          </a>
        </div>

        {/* Right Side: Contact Info */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <FiPhoneCall className="text-lg" />
            <span>022 3573 0600</span>
          </div>
          <div className="flex items-center gap-2">
            <HiOutlineMail className="text-lg" />
            <span>info@techvisit.co.in</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopInfoBar;
