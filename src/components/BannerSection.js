import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import { motion } from "framer-motion";
import slide1 from "../assets/banner/security-home.webp";
import slide2 from "../assets/banner/Wireless-wifi.webp";
import slide3 from "../assets/banner/networking-banner.webp";

const slides = [
  {
    img: slide1,
    heading: "CYBER SECURITY",
    paragraph:
      "Our robust portfolio of comprehensive and industry leading products and solutions deliver unparalleled costs from the endpoint to the data center to cloud.",
  },
  {
    img: slide2,
    heading: "WIRELESS  WIFI",
    paragraph:
      "Our offerings include industry-specific solutions across verticals and high-performance wireless products and solutions.",
  },
  {
    img: slide3,
    heading: "NETWORKING",
    paragraph:
      "With wired and wireless solutions that range from large-scale enterprise easy-to-manage networking solutions that will meet your needs today and tomorrow.",
  },
];

const BannerSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="w-full h-screen">
      <Swiper
        modules={[Autoplay, Navigation, Pagination, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        autoplay={{ delay: 4000 }}
        loop={true}
        navigation
        pagination={false}
        className="w-full"
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
      >
        {slides.map((slide, i) => (
          <SwiperSlide className="relative" key={i}>
            <img
              src={slide.img}
              alt={`Slide ${i + 1}`}
              className="w-full h-screen object-cover"
            />

            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent z-10"></div>

            {activeIndex === i && (
              <div className="absolute z-20 p-4 top-1/2 left-1/2 lg:left-40 w-[87%] lg:w-auto max-w-none lg:max-w-2xl text-white transform -translate-x-1/2 lg:-translate-x-0 -translate-y-1/2">
                <motion.h2
                  className="text-[2rem] md:text-[4.3rem] font-extrabold flex flex-wrap"
                  initial="hidden"
                  animate="visible"
                  variants={{
                    visible: {
                      transition: {
                        staggerChildren: 0.05,
                      },
                    },
                  }}
                >
                  {slide.heading.split("").map((char, index) => (
                    <motion.span
                      key={index}
                      className="inline-block"
                      variants={{
                        hidden: { opacity: 0, x: 20 },
                        visible: { opacity: 1, x: 0 },
                      }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                    >
                      {char === " " ? "\u00A0" : char}
                    </motion.span>
                  ))}
                </motion.h2>

                <motion.p
                  className="text-xl mt-4"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8, duration: 0.6, ease: "easeOut" }}
                >
                  {slide.paragraph}
                </motion.p>

                <motion.button
                  className="mt-6 px-6 py-4 bg-[#4fe5fe] text-[#094752] font-semibold shadow-lg hover:bg-gray-200 transition-all"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2, duration: 0.5 }}
                >
                  LEARN MORE
                </motion.button>
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default BannerSection;
