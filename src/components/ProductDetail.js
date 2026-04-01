import React, { useState } from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import SubTitle from "./SubTiltle";

const ProductDetail = ({ data }) => {
  const { id } = useParams();
  const location = useLocation();

  const Product = data.find((item) => item.id === Number(id));
  const [selectedImage, setSelectedImage] = useState(Product?.images[0]);

  if (!Product) return <div className="p-10 text-center">Product Not Found</div>;

  // ✅ Get category from path (like 'software', 'hardware', etc.)
  const category = location.pathname.split("/")[1]; // example: 'software'
  const capitalizedCategory = category.charAt(0).toUpperCase() + category.slice(1); // Software

  return (
    <div className="bg-gray-100 pt-20 pb-40 px-4 md:px-8">

      {/* ✅ Dynamic Breadcrumb */}
      <div className="text-lg mb-16 pl-0 xl:pl-40 text-gray-600">
        <Link to="/" className="hover:underline text-blue-600">Home</Link> /{" "}
        <Link to={`/${category}`} className="hover:underline text-blue-600">{capitalizedCategory}</Link> /{" "}
        <span className="text-gray-800 font-medium">{Product?.title}</span>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-10">

        {/* Left section */}
        <div className="flex flex-col lg:flex-row gap-7 items-center">
          <div className="order-1 lg:order-2 w-[300px] h-[300px] sm:w-[500px] md:w-[400px] lg:w-[500px] sm:h-[400px] transition-all duration-300 ease-in-out">
            <img
              src={selectedImage}
              alt={Product?.title}
              className="rounded-lg shadow-md object-cover w-full h-full"
            />
          </div>

          <div className="flex lg:flex-col order-2 lg:order-1 gap-6">
            {Product?.images.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`thumb-${idx}`}
                className={`w-16 h-16 object-cover cursor-pointer rounded border-2 ${
                  selectedImage === img ? "border-blue-500" : "border-transparent"
                }`}
                onClick={() => setSelectedImage(img)}
              />
            ))}
          </div>
        </div>

        {/* Right section */}
        <div className="max-w-lg text-left space-y-4">
          <SubTitle
            text={Product?.title}
            color="text-[#174f85]"
            align="start"
            casing="Camelcase"
          />
          <ul className="flex flex-col gap-2 text-[#6D6D6D] text-xl leading-relaxed">
            {Product?.description.map((li, index) => (
              <li key={index}>{li}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
