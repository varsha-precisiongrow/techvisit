import React, { useState } from "react";

const HorizontalServiceCard = ({ icon: Icon, title, description }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative flex flex-col md:flex-row items-start gap-6 bg-white border border-gray-200 shadow-md rounded-2xl overflow-hidden px-6 py-6 transition-all duration-300 hover:shadow-xl group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Progress Bar Left Side */}
      <div className="absolute left-0 top-0 h-full w-[6px]">
        {/* Always visible on small screens */}
        <div className="h-full w-full bg-gradient-to-t from-[#57b3ff] to-[#2469a7] rounded-r-lg block lg:hidden" />

        {/* Show only on hover on large screens */}
        <div
          className={`absolute bottom-0 w-full bg-gradient-to-t from-[#57b3ff] to-[#2469a7] rounded-r-lg transition-all duration-700 ease-in-out hidden lg:block ${
            isHovered ? "h-full" : "h-0"
          }`}
        />
      </div>

      {/* Icon */}
      <div className="text-[#2469a7] text-6xl min-w-[60px] mt-1">
        <Icon />
      </div>

      {/* Content */}
      <div>
        <h3 className="text-3xl font-bold text-[#0f172a] mb-1 group-hover:text-[#2469a7] transition-colors duration-300">
          {title}
        </h3>
        <p className="text-lg text-gray-600 leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

export default HorizontalServiceCard;
