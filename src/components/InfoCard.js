import React from "react";
import * as Icons from "react-icons/fa";

const InfoCard = ({ title, description, icon }) => {
  const IconComponent = Icons[icon];

  return (
    <div
      className="relative group border border-[#0b1f2e] text-white p-6 py-12 text-center shadow-lg h-auto
                 transition-all duration-500 ease-in-out overflow-hidden
                 bg-[#0b1f2e] group-hover:bg-[#07202f]" // 👈 Background color changes on hover
    >
      {/* Triangle top right (slide in) */}
      <div
        className="absolute top-0 right-0 w-[60px] h-[60px] transform translate-x-6 -translate-y-6 opacity-0 
                   group-hover:translate-x-0 group-hover:-translate-y-0 group-hover:opacity-100 
                   transition-all duration-500 ease-in-out z-10"
        style={{
          backgroundColor: "#00bfff",
          clipPath: "polygon(100% 0, 0 0, 100% 100%)",
        }}
      ></div>

      {/* Icon inside circle with hover effect */}
      <div className="flex justify-center">
        <div
          className="w-16 h-16 flex items-center justify-center rounded-full bg-[#ffffff1a] 
                     text-[#c8f0f7] text-3xl mb-6 transition-all duration-500 ease-in-out
                     group-hover:bg-[#c8f0f7] group-hover:text-[#0b1f2e]"
        >
          {IconComponent && <IconComponent />}
        </div>
      </div>

      {/* Title */}
      <h3 className="text-2xl font-bold text-[#00bfff] mb-4 uppercase tracking-wide z-20 relative">
        {title}
      </h3>

      {/* Description */}
      <p className="text-xl text-[#c8f0f7] leading-relaxed z-20 relative">
        {description}
      </p>
    </div>
  );
};

export default InfoCard;
