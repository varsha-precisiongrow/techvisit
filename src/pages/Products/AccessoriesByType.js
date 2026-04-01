import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAccessories } from "../../redux/accessoriesSlice";
import ProductCard from "../../components/ProductCard";

const subcategoryDescriptions = {
 stand: {
    title: "Wireless Chargers, Charging Pads & Stations ",
    description:
      "Discover wireless chargers compatible with Apple and Samsung devices including iPhones, AirPods, Apple Watch, and Samsung Galaxy. Explore 3-in-1 charging stands and pads, along with 2-in-1 chargers ideal for home, office, and travel. 24/7 customer support. ",
  },
  charger: {
    title: "Charger",
    description:
      "Wall and mobile charging for MacBook, laptops, tablets, iPhone, Apple Watch, AirPods, Samsung and more. Explore convenient chargers for home, office and travel.24/7 customer support.",
  },
  screenprotector: {
    title: "Screen Protectors",
    description:
      "Best screen protectors for iPhone, Samsung, iPad and MacBook. Protect your device and enhance your experience with privacy filter and blue light protection. Limited Lifetime Warranty. Free shipping on orders $75+ and 24/7 customer support.",
  },
    ninetendoswitch: {
    title: "Nintendo Switch 2 Accessories",
    description:
      "Best Nintendo Switch cases, chargers, and screen protectors to safeguard and enhance your gaming experience. Protect your console wherever you play, keep it powered with fast-charging solutions, and defend your screen from scratches and damage.",
  },
    cables: {
    title: "Cables",
    description:
      "Explore a diverse range of Belkin cables, meticulously designed to empower your digital lifestyle. Whether you are looking to seamlessly link your devices, transform your viewing experience, ensure a swift charging process, or optimize your workflow, our collection of USB-C, AV, charging, and computer cables will elevate your tech game.",
  },
  default: {
    title: "Belkin Accessories",
    description:
      "Explore Belkin’s wide range of tech accessories designed for performance, reliability, and innovation. From smart charging to device protection, we've got you covered.",
  },
};

const AccessoriesByType = () => {
  const { subcategory } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items, loading } = useSelector((state) => state.accessories);
  const [activeCardId, setActiveCardId] = useState(null);

  useEffect(() => {
    if (!items.length) {
      dispatch(fetchAccessories());
    }
  }, [dispatch, items.length]);

  if (loading || !items.length) {
    return (
      <div className="p-6 text-center text-lg text-blue-600">
        Loading products...
      </div>
    );
  }

  const category = items.find(
    (cat) => cat.subcategory.toLowerCase() === subcategory?.toLowerCase()
  );

  if (!category) {
    return (
      <div className="p-6 text-center text-red-500">
        No accessories found for this category.
      </div>
    );
  }

  const content =
    subcategoryDescriptions[subcategory?.toLowerCase()] ||
    subcategoryDescriptions.default;

  return (
    <div className="p-6">
      {/* 🧭 Breadcrumb */}
      <nav className="text-sm text-gray-600 mb-4">
        <span
          onClick={() => navigate("/")}
          className="cursor-pointer text-blue-600 hover:underline"
        >
          Home
        </span>{" "}
        /{" "}
        <span
          onClick={() => navigate("/accesories")}
          className="cursor-pointer text-blue-600 hover:underline"
        >
          Accessories
        </span>{" "}
        /{" "}
        <span className="capitalize text-gray-900 font-medium">
          {subcategory}
        </span>
      </nav>

      {/* 📢 Title & Description */}
      <h2 className="text-4xl font-bold text-[#174f85] mb-2">{content.title}</h2>
      <p className="text-lg mb-6">{content.description}</p>

      {/* 🛒 Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 w-[90%] mx-auto gap-6">
        {category.items.map((product) => (
          <div key={product.id} className="flex flex-col items-center">
            <ProductCard
              images={product.images}
              title={product.title}
              features={product.description}
              isActive={activeCardId === product.id}
              onClose={() => setActiveCardId(null)}
                              brand={product.brand}

            />
            {activeCardId !== product.id && (
              <div className="mt-4">
                <button
                  onClick={() => setActiveCardId(product.id)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
                >
                  View Info
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AccessoriesByType;
