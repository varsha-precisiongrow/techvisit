import React from "react";

export default function WatermarkSection({
  image,
  children,
  watermark,
  className,
  imageClassName,
  alttext,
}) {
  return (
    <div
      className={`relative flex-1 flex flex-col md:flex-row items-start gap-4 px-4 md:px-8 h-full py-12 bg-[#b5de674d] ${className}`}
    >
      <div className="w-full xl:w-[80%] mx-auto">
        {/* ✅ Watermark text */}
        <div
          aria-hidden="true"
          className="absolute left-[10%] bottom-0 flex justify-center items-end text-[4rem] md:text-[6rem] lg:text-[7rem] font-extrabold text-white opacity-50 pointer-events-none select-none z-30"
        >
          {watermark}
        </div>

        {/* ✅ Content section */}
        <div className="relative flex flex-col lg:flex-row gap-4 z-20">
          {/* ✅ Image block */}
          <div
            className={`lg:w-1/2 w-full border-2 p-4 border-red-800 ${imageClassName}`}
          >
            <img
              src={image}
              alt={alttext}
              loading="lazy"
              className="w-full h-[400px] object-cover rounded-sm shadow-lg"
            />
          </div>

          {/* ✅ Text Content */}
          <div className="flex items-center justify-center text-left text-[#6d749f] leading-relaxed text-lg lg:w-1/2 w-full">
            <div className="w-full">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
