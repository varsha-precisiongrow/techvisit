import React from "react";
import Title from "./Title";
import Button from "./Button";
import SubTitle from "./SubTiltle.js";

const GridSection = ({
  title,
  subtitle,
  subtitleColor = "text-white",
  paragraphColor = "text-[#6D6D6D]",
  sideParagraphs = [],
  fullWidthParagraphs = [],
  images = [],
  reverse = false,
  gradientColor = "bg-gradient-to-br from-[#57b3ff40] to-[#ffffff10]",
  buttonText = "",
  buttonLink = "/",
}) => {
  return (
    <section className="w-full px-6 py-10" aria-labelledby="section-title">
      <div
        className={`max-w-7xl mx-auto flex flex-col ${
          reverse ? "lg:flex-row-reverse" : "lg:flex-row"
        } items-start gap-0 lg:gap-12`}
      >
        {/* Image Section */}
        <div className="flex-1 relative w-full h-auto lg:h-[450px]">
          <div
            className={`absolute top-32 left-2 xl:left-36 w-[87%] h-[85%] z-0 ${gradientColor} rounded-lg hidden lg:block`}
          />
          {images[0] && (
            <img
              src={images[0]}
              alt="Main visual"
              loading="lazy"
              className="w-full h-full relative z-10"
            />
          )}
          {images[1] && (
            <img
              src={images[1]}
              alt="Overlay visual"
              loading="lazy"
              className="hidden w-80 lg:block shadow-xl border-[10px] border-white lg:absolute lg:bottom-0 lg:right-0 translate-x-3 xl:translate-x-8 lg:translate-y-8 z-20"
            />
          )}
        </div>

        {/* Content Section */}
        <div className="flex-1 text-left">
          <Title
            text={title}
            align="left"
            color="text-[#57b3ff]"
            accentColor="bg-[#57b3ff]"
            tag="h2"
            id="section-title"
          />

          <SubTitle
            text={subtitle}
            color={subtitleColor}
            align="left"
            casing="uppercase"
          />

          {/* Side Paragraphs */}
          {sideParagraphs.length > 0 && (
            <div
              className={`text-xl font-normal leading-loose mt-4 space-y-6 ${paragraphColor}`}
            >
              {sideParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Full-width Paragraphs */}
      {fullWidthParagraphs.length > 0 && (
        <div
          className={`max-w-7xl mx-auto mt-10 text-xl font-normal leading-loose space-y-6 ${paragraphColor}`}
        >
          {fullWidthParagraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      )}

      {/* Learn More Button always at the bottom */}
      <div className="max-w-7xl mx-auto flex justify-start mt-6">
        <Button
          text={buttonText}
          textColorClass="text-[#43baff]"
          to={buttonLink}
        />
      </div>
    </section>
  );
};

export default GridSection;
