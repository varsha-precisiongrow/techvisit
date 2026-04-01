import React, { useRef, useEffect, useState } from "react";

const ProductCard = ({ images, title, features, isActive, onClose,brand  }) => {
  const contentRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (isActive && contentRef.current) {
      contentRef.current.scrollTop = 0;
      setProgress(0);
    }
  }, [isActive]);

  const handleScroll = () => {
    const el = contentRef.current;
    const scrollHeight = el.scrollHeight - el.clientHeight;
    const scrolled = (el.scrollTop / scrollHeight) * 100;
    setProgress(scrolled);
  };

  return (
    <div className="relative w-full overflow-hidden  shadow-lg bg-white flex flex-col items-center rounded-xl border">
      {/* Product Image */}
             {/* Progress Bar */}
          <div className="sticky bottom-[100] left-0 w-full h-1 bg-gray-300 z-20">
            <div
              className="h-full bg-blue-500 transition-all duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>
      <div className="relative w-full p-5">
       

        <img
          src={images}
          alt={title}
          className={`w-full h-80 object-contain transition duration-300 ${
            isActive ? "brightness-50" : ""
          }`}
        />
        {!isActive && (
          <div className="absolute w-[90%] text-center bottom-0 left-1/2 -translate-x-1/2 bg-black/70 text-white px-3 py-1 rounded text-lg font-semibold z-20">
            {title}
          </div>
        )}
      </div>

      {/* Info Overlay */}
      {isActive && (
        <>
    
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white text-2xl font-bold bg-black/60 rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-600 z-[49]"
          >
            ×
          </button>

         <div
  ref={contentRef}
  onScroll={handleScroll}
  className="absolute inset-0 bg-gradient-to-br from-black via-[#101f2a] to-[#197bb7] text-white px-5 pt-16 pb-6 overflow-y-auto transition-all duration-500 scrollbar-hide z-10"
>

            <h2 className="text-xl font-semibold mb-4">{title}</h2>
            {features?.length ? (
              <ul className="text-sm list-disc list-inside space-y-2 pr-2">
                {features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-gray-300">No features available.</p>
            )}
          </div>
       {isActive && brand && (
  <div className="absolute bottom-3 right-4 text-white/20 text-4xl font-extrabold italic pointer-events-none z-10">
    {brand}
  </div>
)}


        </>
      )}
    </div>
  );
};

export default ProductCard;
