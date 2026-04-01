import React from "react";
import { Link } from "react-router-dom"; // Only if you're using React Router

const Button = ({
  text = "Read More",
  bgColorClass = "bg-transparent",
  textColorClass = "text-black",
  className = "",
  to = "",         // Path or URL to link
  external = false // If true, use <a>, else <Link>
}) => {
  const commonClasses = `group inline-flex items-center p-5 font-medium transition duration-300 ease-in-out
    ${bgColorClass} hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
    ${className}`;

  const content = (
    <>
      <span
        className={`transition-transform duration-300 text-lg font-bold ease-in-out group-hover:translate-x-1 ${textColorClass}`}
      >
        {text}
      </span>
      <span
        className={`ml-2 transition-transform duration-300 ease-in-out group-hover:translate-x-2 ${textColorClass}`}
        aria-hidden="true"
      >
        →
      </span>
    </>
  );

  if (to) {
    return external ? (
      <a href={to} target="_blank" rel="noopener noreferrer" className={commonClasses}>
        {content}
      </a>
    ) : (
      <Link to={to} className={commonClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button className={commonClasses} aria-label={text}>
      {content}
    </button>
  );
};

export default Button;
