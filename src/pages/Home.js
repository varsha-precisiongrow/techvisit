import React, { useState } from 'react'
import BannerSection from '../components/BannerSection'
import GridSection from '../components/GridSection'
import InfoCard from '../components/InfoCard'
import img1 from '../assets/banner/bg-cta-home2.jpg'
import img2 from '../assets/img/aboutcompany2.webp'
import img3 from '../assets/img/aboutcompany.webp'
import img4 from '../assets/img/image1-home5.png'
import CardsCarousel from '../components/CardsCarousel'
import Button from '../components/Button'
import Title from '../components/Title'
import SubTitle from '../components/SubTiltle'
import LogoCarousel from '../components/LogoCarousel'
import ClientGrid from '../components/ClientGrid'
// import ProductCard from '../components/ProductCard'
const Home = () => {
  const [activeCardId, setActiveCardId] = useState(null);

const products = [
  {
    id: 1,
    title: "3-in-1 Wireless Charger",
    image: img3,
    features: [
      "15W Qi2 Wireless Charging – Fast and efficient charging",
      "Supports StandBy Mode – Style your iPhone display",
      "40W Power Supply Included with USB-C cable",
      "Case-Friendly – Works with MagSafe & other cases up to 3mm",
      "Made from post-consumer recycled materials",
      "Ships in 100% plastic-free packaging",
      "2-Year Warranty for peace of mind",
      "$2,500 Connected Equipment Warranty"
    ],
  },  {
    id: 2,
    title: "3-in-1 Wireless Charger",
    image: img3,
    features: [
      "15W Qi2 Wireless Charging – Fast and efficient charging",
      "Supports StandBy Mode – Style your iPhone display",
      "40W Power Supply Included with USB-C cable",
      "Case-Friendly – Works with MagSafe & other cases up to 3mm",
      "Made from post-consumer recycled materials",
      "Ships in 100% plastic-free packaging",
      "2-Year Warranty for peace of mind",
      "$2,500 Connected Equipment Warranty"
    ],
  },
];


  const cardData = [
  {
    title: "CYBER SECURITY",
    description:
      "Some of our security solutions include Email Security, Mobile Device Management, Data Loss Prevention, Encryption, Vulnerability Management, Network Monitoring, Enterprise Assets Management, Endpoint Detection and Response etc.",
    icon: "FaShieldAlt"
  },
  {
    title: "NETWORKING",
    description:
      "With wired and wireless solutions that range from large-scaleenterprise campus network to small offices, we are a one-stop shop for a complete, secure, easy-to-manage networking solutions that will meet your needs today and tomorrow.",
    icon: "FaNetworkWired"
  },
  {
    title: "BACKUP/DATA RECOVERY",
    description:
      "Our backup solutions enable the data infrastructure needed to efficiently capture, deliver, manage and protect data with superior performance and economics and span physical, virtual and cloud infrastructure, providing greater flexibility with reduced complexity and broad platform support.",
    icon: "FaDatabase"
  },
  {
    title: "IP cameras, NVR and video data encryption",
    description:
      "Tech Visit  brings with it the technological advancements from the worldwide market combined with a team of professionals with thorough knowledge and experience of the local market.",
    icon: "FaNetworkWired"
  },
{
  title: "WIRELESS WIFI",
  description:
    "We offer the broadest portfolio of wireless solutions which are secure, scalable, cost-effective wireless LANs for business critical mobility covering everything from stand-alone appliance, cloud, virtual or infrastructure-based solutions that can scale to suit all businesses.",
  icon: "FaWifi"
},
  {
  title: "CLOUD SOLUTIONS",
  description:
    "Our Enterprise Cloud Computing Service Model enables infrastructural transformation, hybrid-IT architecture, and seamless adaptation to cloud. Explore scalability, agility, enhanced security, and performance optimization for modern businesses.",
  icon: "FaCloud"
}

];

  return (
    <>
      <BannerSection/>
<GridSection
  title="ABOUT COMPANY"
  subtitle="TECH VISIT "
  subtitleColor="text-[#174f85]"
  
  sideParagraphs={[
    <>
      Established in 2015, <b>TECH VISIT </b> was formed with a charter to develop an effective hardware distribution channel. The company has grown over the last 9 years into a sound. A long term player in the market. Indian owned with strong financial backing.
    </>,
        <>
      <b>TECH VISIT </b> caters for almost every aspect of IT computing from the humble floppy drive to networking and Enterprise server and backup solutions and the convergence of multimedia technologies now becoming more widely accepted into the more traditional computing arenas such as IP addressable large format digital display advertising.
    </>
  ]}
 
  
  images={[img2, img3]}
  reverse={true}
  gradientColor="bg-gradient-to-br from-[#57b3ff40] to-[#ffffff10]"
  buttonText="LEARN MORE ABOUT US"
  buttonLink="/about"
/>


<section className="w-full px-4 py-36 bg-[#061421] relative z-10">
  {/* Info Cards Section */}
<div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start justify-between gap-4 mb-8">
  {/* Left: Title and Subtitle */}
  <div>
    <Title
      text="OUR SERVICE"
      align="left"
      color="text-[#57b3ff]"
      accentColor="bg-[#57b3ff]"
      tag="h2"
    />
    <SubTitle
      text="We Offer a Wide
Variety of IT Services"
      color="text-white"
      align="start"
      casing="Camelcase"
    />
  </div>

  {/* Right: Button */}
  <div className="mt-4 md:mt-0">
    <Button text="ALL SERVICES" textColorClass="text-[#1b2c49]" bgColorClass="bg-[#4fe5fe]" to="/about" />

  </div>
    </div>
  <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
    
    {cardData.map((card, index) => (
      <InfoCard
        key={index}
        title={card.title}
        description={card.description}
        icon={card.icon}
      />
    ))}
  </div>

</section>

{/* Overlapping Box with Image and Content on Top */}
<div className="w-full flex justify-center -mt-20 z-20 relative">
  <div className="w-[90%] md:w-[80%] shadow-lg overflow-hidden relative bg-cover py-6 bg-center bg-no-repeat"
       style={{ backgroundImage: `url(${img1})` }}>
    
   

    {/* Content on Top of Image */}
    <div className="relative z-10 p-8 md:p-10 flex flex-col md:flex-row items-center text-white">
      {/* Left Text Content */}
      <div className="w-full md:w-1/2 mb-6 md:mb-0">
        <p className="text-xl text-white mb-2">Drop us a line! We are here to answer your questions 24/7</p>
        <h2 className="text-5xl font-bold mb-10">
          NEED A HELP?
        </h2>
                <Button text="CONTACT US" textColorClass="text-[#1b2c49]" bgColorClass="bg-[#4fe5fe]" to="/about" />

      </div>

      {/* Optional Spacer or empty side if needed */}
      <div className="w-full md:w-1/2"></div>
    </div>
  </div>
  
</div>

  <div className='px-5 lg:px-40 py-12'>
    <Title
      text="latest case studies"
      align="left"
      color="text-[#57b3ff]"
      accentColor="bg-[#57b3ff]"
      tag="h2"
    />
    <SubTitle
      text="Our Products"
      color="text-[#174f85]"
      align="start"
      casing="Camelcase"
    />
    </div>
<CardsCarousel/>
<div className="w-full md:w-[80%] mx-auto text-center mt-12">
  <SubTitle
      text="Our Technology Partners"
      color="text-[#174f85]"
      align="start"
      casing="Camelcase"
    />
  <p className="text-[#6D6D6D] text-lg leading-relaxed py-10">
    We are also engaged with leading OEM's like HP, Acer, Canon, Microsoft, Cisco, Epson, Dell, Lenovo, Hikvision for their business series hardware products like Desktops, Laptops, Servers, Storage devices as well as Microsoft's Software products like desktop and server operating systems, Office suites, Office 365, Email Solutions, Azure Enterprise storage solutions.


  </p>
  <LogoCarousel/>
  </div>

<div
      className="w-full bg-[#182c48] mt-10"
    >
      <GridSection
  title="Company"
  subtitle="Why Choose Us"
  subtitleColor="text-white" // Subtitle color dynamically set
  paragraphColor="text-white"
  sideParagraphs={[
    "Ours is a company where we provide PAN India sales and support under one roof within 48 hours. We specialize in structure cabling, domain administration, centralized data security, systematic data backup We provide centralized network connectivity (through server) for different regional offices for any corporate business.",
    "We have an expertise in the installations of IP cameras, NVR and video data encryption.",
  ]}
  images={[img4]} // Pass your image source
  reverse={true}
  gradientColor="bg-gradient-to-br from-[#ffffff00] to-[#ffffff00]"
  buttonText="LEARN MORE"
  buttonLink="/about"
/>

    </div>
      <ClientGrid/>
    </>
  )
}

export default Home
