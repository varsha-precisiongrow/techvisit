import React from "react";
import logo1 from "../assets/logo/part-1.jpg";
import logo2 from "../assets/logo/part-3.jpg";
import logo3 from "../assets/logo/part-4.jpg";
import logo4 from "../assets/logo/part-5.jpg";
import logo5 from "../assets/logo/part-6.jpg";
import logo6 from "../assets/logo/part-7.jpg";
import logo7 from "../assets/logo/part-8.jpg";
import logo8 from "../assets/logo/part-9.jpg";
import logo9 from "../assets/logo/part-10.jpg";
import logo10 from "../assets/logo/part-11.png";
import logo11 from "../assets/logo/part-12.png";
import logo12 from "../assets/logo/part-13.png";
import logo13 from "../assets/logo/part-14.png";
import logo14 from "../assets/logo/part-15.png";
import logo15 from "../assets/logo/belkin.png";

// original logos
const logos = [logo1, logo2, logo3, logo4, logo5, logo6, logo7, logo8, logo9, logo10, logo11, logo12, logo13, logo14,logo15];

const LogoCarousel = () => {
  return (
    <div className="overflow-hidden bg-white">
      <div className="flex w-max animate-scroll hover:[animation-play-state:paused]">
        {[...logos, ...logos].map((logo, index) => (
          <img
            key={index}
            src={logo}
            alt={`logo-${index}`}
            className="mx-6 h-16 w-auto"
          />
        ))}
      </div>
    </div>
  );
};

export default LogoCarousel;