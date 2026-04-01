import React from "react";

const OverlayCard = ({
  title,
  description,
  icon,
  gradientColor = "from-blue-500/20 via-blue-100/20 to-transparent",
  iconBg = "bg-blue-100",
  iconHoverBg = "group-hover:bg-blue-500",
  iconColor = "text-[#57b3ff]",
  iconHoverColor = "group-hover:text-white",
  titleColor = "text-gray-800",
  titleHoverColor = "group-hover:text-[#57b3ff]",
  descriptionColor = "text-gray-600"
}) => {
  return (
    <div className="relative group w-full mx-auto p-6 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2">
      
      {/* 🔹 Gradient Overlay with dynamic color */}
      <div
        className={`absolute inset-0 z-0 bg-gradient-to-t ${gradientColor} transition-opacity duration-500 group-hover:opacity-80`}
      />

      {/* 🔹 Card Content */}
      <div className="relative z-10 text-center flex flex-col items-center justify-center space-y-5">
        
        {/* 🔹 Title */}
        <h2 className={`text-3xl font-bold transition-colors duration-300 ${titleColor} ${titleHoverColor}`}>
          {title}
        </h2>

        {/* 🔹 Description */}
        <p className={`text-xl leading-relaxed ${descriptionColor}`}>
          {description}
        </p>

        {/* 🔹 Icon */}
        <div className={`w-20 h-20 flex items-center justify-center rounded-full shadow-lg text-5xl transition-all duration-500 transform group-hover:scale-110 ${iconBg} ${iconHoverBg} ${iconColor} ${iconHoverColor}`}>
          {icon}
        </div>
      </div>
    </div>
  );
};

export default OverlayCard;
