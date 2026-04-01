import { useDispatch, useSelector } from "react-redux";
import ProductCard from "../../components/ProductCard";
import { useEffect, useState } from "react";
import { fetchHardware } from "../../redux/hardwareSlice";
import PageSection from "../../components/PageBanner";
import Hardware1 from '../../assets/banner/Hardware.webp';
import SubTitle from "../../components/SubTiltle";

const HardwareList = () => {
  const dispatch = useDispatch();
  const { items, loading } = useSelector((state) => state.hardware);
  const [activeCardId, setActiveCardId] = useState(null);

  useEffect(() => {
    dispatch(fetchHardware());
  }, [dispatch]);

  return (
    <>
     <PageSection
            title="Hardware"
            backgroundImage={Hardware1}
            paths={[{ label: 'Hardware', link: '' }]}
          />
  
    <div className="p-6">
 <SubTitle
      text="Belkin Hardware Solutions"
      color="text-[#174f85]"
      align="start"
    />
    <p className="text-lg my-4">Belkin offers a wide range of innovative and high-quality hardware products designed to enhance your digital lifestyle. From fast-charging power banks and secure wireless chargers to reliable USB-C hubs and sturdy laptop stands, Belkin combines advanced technology with user-friendly design. Whether you're working from home, traveling, or upgrading your workspace, Belkin hardware ensures performance, convenience, and durability you can count on.</p>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 w-[90%] mx-auto gap-6">
          {items.map((product) => (
            <div key={product.id} className="flex flex-col items-center mb-5">
              {/* Card */}
              <ProductCard
                images={product.images}
                title={product.title}
                features={product.description}
                isActive={activeCardId === product.id}
                onClose={() => setActiveCardId(null)}
                brand={product.brand}
              />

           {/* External Buttons */}
{activeCardId !== product.id && (
  <div className="mt-4 flex gap-3 flex-wrap justify-center">
    <button
      onClick={() => setActiveCardId(product.id)}
      className="bg-[#197bb7] hover:bg-black text-white px-4 py-2 rounded-md transition duration-300 shadow"
    >
      View Info
    </button>

    {product.type === "hardware" && (
      <button
        onClick={() => alert("Show similar products")}
        className="border border-[#197bb7] text-[#197bb7] hover:bg-[#197bb7] hover:text-white px-4 py-2 rounded-md transition duration-300"
      >
        Similar Products
      </button>
    )}
  </div>
)}

            </div>
          ))}
        </div>
      )}
    </div>
      </>
  );
};

export default HardwareList;
