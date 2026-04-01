import React from "react";

// Sample client logos (replace with real paths)
import client1 from "../assets/logo/client-10.png";
import client2 from "../assets/logo/client-11.png";
import client3 from "../assets/logo/client-12.png";
import client4 from "../assets/logo/client-13.png";
import client5 from "../assets/logo/client-14.png";
import client6 from "../assets/logo/client-15.png";
import client7 from "../assets/logo/client-16.png";
import client8 from "../assets/logo/client-17.png";
import client9 from "../assets/logo/11.png";
import client10 from "../assets/logo/12.png";
import client11 from "../assets/logo/13.png";
import client12 from "../assets/logo/14.png";
import SubTitle from "./SubTiltle";




const clients = [
  { logo: client1 },
  {  logo: client2 },
  { logo: client3 },
  { logo: client4 },
  {logo: client5 },
  {  logo: client6 },
  {  logo: client7 },
  {  logo: client8 },
  {  logo: client9 },
  {  logo: client10 },
  {  logo: client11 },
  {  logo: client12},
];

const ClientSection = () => {
  return (
    <section className="w-full py-16 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 text-center">
      
          <SubTitle
      text="Our Valuable Clients"
      color="text-[#174f85]"
      align="start"
      casing="Camelcase"
    />
     
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 mt-16 lg:grid-cols-6 gap-3 items-center">
          {clients.map((client, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 shadow-md rounded-xl p-4 hover:scale-105 transition-transform duration-300"
            >
              <img
                src={client.logo}
                alt={client.name}
                className="h-full mx-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientSection;
