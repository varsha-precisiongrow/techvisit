import React from 'react'
import OverlayCard from '../components/OverlayCard'
import {
  MdWifi,             // Wireless Solutions
  MdSignalCellularAlt, // Network Optimization for Wireless
  MdRouter,            // Wireless WAN
  MdDeviceHub,         // Integration and Connectivity
  MdPhonelinkSetup,    // Unified Access Solutions
  MdPhoneIphone        // BYOD Solution
} from "react-icons/md";
  import wireless from '../assets/banner/Wireless-and-mobility.webp'
import Title from '../components/Title';
import SubTitle from '../components/SubTiltle';
import PageSection from '../components/PageBanner';
const cardData2 = [
  {
    title: "Wireless Solutions",
    description: "New Network adaptation is the key to the growth of your business.",
    icon: <MdWifi />,
  },
  {
    title: "Network Optimization for Wireless",
    description: "Optimize your network to let it increase and leverage bandwidth.",
    icon: <MdSignalCellularAlt />,
  },
  {
    title: "Wireless WAN",
    description: "Reduce operational complexity with Wireless Wan.",
    icon: <MdRouter />,
  },
  {
    title: "Integration and Connectivity",
    description: "Stay connected always, anywhere, anytime with enhanced integration and connectivity.",
    icon: <MdDeviceHub />,
  },
  {
    title: "Unified Access Solutions",
    description: "Gain control over your network with an end-to-end strategy and plan for access.",
    icon: <MdPhonelinkSetup />,
  },
  {
    title: "BYOD Solution",
    description: "Increase productivity while you mitigate risks with BYOD.",
    icon: <MdPhoneIphone />,
  },
];
function WirelessMobility() {
  return (
    <>
     <PageSection
        title="Wireless and Mobility Solutions"
        backgroundImage={wireless}
        paths={[
          { label: 'Wireless and Mobility Solutions', link: '' }
        ]}
      />
       <div className="w-[80%] mx-auto text-center">
   <div className='py-12 w-[60%] mx-auto'>
    <Title
      text="Wireless and Mobility Solutions"
      align="center"
      color="text-[#57b3ff]"
      accentColor="bg-[#57b3ff]"
      tag="h2"
    />
    <SubTitle
      text="Having a secure network is imperative for efficient wireless and mobility"
      color="text-[#174f85]"
      align="center"
      casing="Camelcase"
    />
    </div>
    <p className='text-[#6D6D6D] text-xl leading-relaxed pb-12'>Wireless and mobility are at the forefront of driving IT connectivity and collaboration to new heights. Networking and security have also become increasingly important as a result of mobility. Mobility has expanded your work environment outside the four walls of your company, allowing you to be more flexible and agile in your work. Another advantage of mobilisation is personalization.

</p>
    
    <h3 className='text-4xl text-[#174f85] font-extrabold text-center capitalize'>We focus on how seamlessly you can integrate wireless and mobility applications for better performance</h3>
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 px-6 gap-5 py-16">
      {cardData2.map((item, index) => (
        <OverlayCard
          key={index}
          title={item.title}
          description={item.description}
          icon={item.icon}
             gradientColor="from-gray-400 via-cyan-500/20 to-transparent"
  iconBg="bg-cyan-100"
  iconHoverBg="group-hover:bg-cyan-500"
  iconColor="text-gray-600"
  iconHoverColor="group-hover:text-white"
  titleHoverColor="group-hover:text-[gray-900]"
  descriptionColor="text-cyan-600"

        />
      ))}
    </div>
</div>
    </>
  )
}

export default WirelessMobility
