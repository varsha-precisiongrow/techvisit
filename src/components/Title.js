import React from "react";

const Title = ({
  text,
  color = "text-gray-900",
  align = "left",
  accentColor = "bg-blue-500",
  tag = "h2",
}) => {
  const alignment = {
    left: "justify-start text-left",
    center: "justify-center text-center",
    right: "justify-end text-right",
  };

  const Tag = tag;

  return (
    <div className={`flex items-center gap-1 ${alignment[align]} w-full`}>
      {/* Decorative double lines in column */}
      <div className="flex flex-col gap-[2px] mt-1">
        <span className={`w-4 h-[3px] -rotate-[54deg] rounded-sm ${accentColor}`}></span>
        <span className={`w-6 h-[3px] -rotate-[53deg] rounded-sm ${accentColor}`}></span>
      </div>

      {/* Title text */}
      <Tag className={`text-[0.8rem] md:text-lg font-bold ${color}`}>
        {text}
      </Tag>
    </div>
  );
};

export default Title;
