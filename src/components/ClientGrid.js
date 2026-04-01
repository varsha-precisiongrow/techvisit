import React from "react";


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
  { name: "IIT", logo: client1 },
  { name: "Ministry of Defence", logo: client2 },
  { name: "AurionPro", logo: client3 },
  { name: "CDAC", logo: client4 },
  { name: "Accutest", logo: client5 },
  { name: "CRPF", logo: client6 },
  { name: "NISM", logo: client7 },
  { name: "Mahindra", logo: client8 },
  { name: "Paras", logo: client9 },
  { name: "NOVAC", logo: client10 },
  { name: "BSNL", logo: client11 },
  { name: "Milan", logo: client12 },
];

const COLUMNS = 4; // number of columns in grid

const ClientGrid = () => {
  return (
    <>
    <div className="my-8">
    <SubTitle
              text="Our Valuable Clients"
              color="text-[#174f85]"
              align="center"
              casing="Camelcase"
            />
    </div>
 
       <div className="w-full md:w-[80%] mx-auto my-5">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4">
        {clients.map((client, index) => {
          const isLastCol = (index + 1) % COLUMNS === 0;
          const isFirstCol = index % COLUMNS === 0;
          const isFirstRow = index < COLUMNS;
          const isLastRow = index >= clients.length - COLUMNS;

          return (
            <div
              key={index}
              className={`flex items-center justify-center h-40 p-4 bg-white 
                border border-gray-300
                ${isFirstCol ? "border-l-0" : ""}
                ${isFirstRow ? "border-t-0" : ""}
                ${isLastCol ? "border-r-0" : ""}
                ${isLastRow ? "border-b-0" : ""}
              `}
            >
              <img
                src={client.logo}
                alt={client.name}
                className="max-h-20 object-contain"
              />
            </div>
          );
        })}
      </div>
    </div>
    </>
 
  );
};

export default ClientGrid;
