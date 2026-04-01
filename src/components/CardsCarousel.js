import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import img1 from "../assets/img/coffee-seeds.jpg"
import img2 from "../assets/img/hardware.jpg"

import img3 from "../assets/img/poopy-seeds.jpg"

import img4 from "../assets/img/satellite-imaginary.jpg"

import img5 from "../assets/img/telecom.jpg"
import { FaArrowRight } from "react-icons/fa";


const cards = [
  {
    title: "Coffee Seeds",
    description: "READ MORE",
    image: img1,
  },
  {
    title: "Hardware",
    description: "READ MORE",
    image: img2,
  },
  {
    title: "Poopy Seeds",
    description: "READ MORE",
    image: img3,
  },
  {
    title: "Satellite",
    description: "READ MORE",
    image: img4,
  },
  {
    title: "Telecom",
    description: "READ MORE",
    image: img5,
  },
];

const CardsCarousel = () => {
  return (
    <div className="w-full mx-auto px-4 overflow-visible">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        autoplay={{ delay: 2000 }}
        loop={true}
        navigation
        pagination={{ clickable: true }}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 4 },
          2560: { slidesPerView: 4 }
        }}
      >
        {cards.map((card, index) => (
          <SwiperSlide key={index}>
            <div className="relative bg-white group overflow-visible pb-16 mb-5">
              {/* Image */}
              <img
                src={card.image}
                alt={card.title}
                className=" w-full h-64 object-cover group-hover:grayscale "
              />

              {/* Overlapping Box */}
              <div className="absolute bottom-6 overflow-hidden left-1/2 transform -translate-x-1/2 w-[85%] bg-[#0c2239] text-white px-6 py-5 shadow-xl z-10 h-[100px] group">
                <h3 className="text-xl font-bold">{card.title}</h3>
                <p className="text-blue-300 font-semibold">{card.description}</p>

                {/* Replace after with actual icon */}
                <div className="relative">
                  <div className="w-[200px] h-[200px] rounded-full bg-gray-400 absolute right-[-100px] bottom-[0px] transition-colors duration-500 ease-in-out group-hover:bg-blue-300 flex items-end justify-center pb-8 pr-5">
                    <FaArrowRight className="text-white text-2xl" />
                  </div>
                </div>
              </div>
              </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default CardsCarousel;
