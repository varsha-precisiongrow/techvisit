import { useDispatch, useSelector } from "react-redux";
import { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import { fetchAccessories } from "../../redux/accessoriesSlice";
import ProductCard from "../../components/ProductCard";
import PageSection from "../../components/PageBanner";
import Hardware1 from '../../assets/banner/Hardware.webp';
import SubTitle from "../../components/SubTiltle";

const AccessoriesList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { subcategory } = useParams();

  const { items, loading } = useSelector((state) => state.accessories);
  const [activeCardId, setActiveCardId] = useState(null);

  // ✅ Always fetch fresh (JSON update reflected)
  useEffect(() => {
    dispatch(fetchAccessories());
  }, [dispatch]);

  // 🔄 Reset Info Card on Category Change
  useEffect(() => {
    setActiveCardId(null);
  }, [subcategory]);

  // 🧠 Get current category
  const category = useMemo(() => {
    if (!subcategory) return null;
    return items.find(
      (cat) => cat.subcategory.toLowerCase() === subcategory.toLowerCase()
    );
  }, [items, subcategory]);

  // 🧠 Get products to show
  const productsToShow = useMemo(() => {
    if (subcategory && category) {
      return category.items || [];
    }
    return items.map((cat) => cat.items[0]); // default view
  }, [items, subcategory, category]);

  return (
    <>
      <PageSection
        title="Accessories"
        backgroundImage={Hardware1}
        paths={[{ label: 'Hardware', link: '' }]}
      />

      <div className="p-6">
        <SubTitle
          text="Enhance Your Digital Experience with Belkin Accessories"
          color="text-[#174f85]"
          align="start"
        />

        <p className="text-lg my-4">
Belkin brings you a wide range of premium accessories engineered for performance, durability, and style. From high-speed chargers and protective cases to cutting-edge stands, screen protectors, and travel-ready gadgets — our accessories seamlessly integrate with your lifestyle and devices. Explore innovative solutions designed to power, protect, and elevate your tech experience, whether at home, work, or on the go.

        </p>

        {loading || (subcategory && !category) ? (
          <p className="text-blue-600 text-center">Product is loading...</p>
        ) : (
          <>
            {subcategory && category && (
              <h3 className="text-2xl font-semibold text-red-400 capitalize mb-6">
                Category: {subcategory}
              </h3>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 w-[90%] mx-auto gap-6">
              {productsToShow.map((product, index) => (
                <div key={product.id || index} className="flex flex-col items-center mb-5">
                  <ProductCard
                    images={product.images}
                    title={product.title}
                    features={product.description}
                    isActive={activeCardId === product.id}
                    onClose={() => setActiveCardId(null)}
                                    brand={product.brand}

                  />

                  <div className="mt-4 flex gap-3 flex-wrap justify-center">
  {activeCardId !== product.id && (
    <button
      onClick={() => setActiveCardId(product.id)}
      className="bg-[#197bb7] hover:bg-black text-white px-4 py-2 rounded-md transition duration-300 shadow"
    >
      View Info
    </button>
  )}

  {!subcategory && (
    <button
      onClick={() => {
        const category = items.find(cat =>
          cat.items.includes(product)
        );
        if (category) {
          navigate(`/accessories1/${category.subcategory.toLowerCase()}`);
        }
      }}
      className="border border-[#197bb7] text-[#197bb7] hover:bg-[#197bb7] hover:text-white px-4 py-2 rounded-md transition duration-300"
    >
      View Similar Products
    </button>
  )}
</div>

                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default AccessoriesList;
