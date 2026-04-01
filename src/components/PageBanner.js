import React from 'react';
import { Link } from 'react-router-dom';

const PageSection = ({
  title = "About Us",
  backgroundImage,
  paths = [],
  titleColor = "text-white", // default white
  breadcrumbColor = "text-gray-200" // default light gray
}) => {
  return (
    <div
      className="w-full h-[250px] border-2 shadow-2xl md:h-[350px] flex items-center relative rounded-b-[60px] overflow-hidden"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
  

      {/* Content aligned to left */}
      <div className="relative z-10 max-w-7xl w-full px-6 md:px-16">
        <h1 className={`text-3xl md:text-5xl font-bold animate-fadeInDown ${titleColor}`}>
          {title}
        </h1>

        {/* Breadcrumb */}
        <div className={`mt-2 text-sm md:text-base flex flex-wrap items-center gap-x-2 animate-fadeIn ${breadcrumbColor}`}>
          <Link to="/" className="hover:text-white underline">Home</Link>
          {paths.map((item, index) => (
            <React.Fragment key={index}>
              <span>/</span>
              {item.link ? (
                <Link to={item.link} className="hover:text-white underline">
                  {item.label}
                </Link>
              ) : (
                <span>{item.label}</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PageSection;
