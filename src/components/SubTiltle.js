import React from "react";

const SubTitle = ({
  text,
  color = "text-gray-600",
  align = "left",
  casing = "normal-case", // options: uppercase, lowercase, capitalize
  tag = "p", // change to "h3", "span", etc. if needed
}) => {
  const alignment = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  const Tag = tag;

  return (
    <Tag
      className={`text-[1.3rem] md:text-4xl font-bold ${color} ${alignment[align]} ${casing}`}
    >
      {text}
    </Tag>
  );
};

export default SubTitle;
