import React from "react";
import {
  FaShieldAlt,
  FaNetworkWired,
  FaHdd,
  FaCamera,
  FaWifi,
} from "react-icons/fa";
import HorizontalServiceCard from "../components/HorizontalProgressCard";
import aboutImage from '../assets/banner/Services.webp'
import PageSection from "../components/PageBanner";
import Title from "../components/Title";
import SubTitle from "../components/SubTiltle";

const services = [
  {
    icon: FaShieldAlt,
    title: "Cyber Security",
    description:
      "Our robust portfolio of comprehensive and industry leading products and solutions deliver unparalleled costs from the endpoint to the data center to cloud. Some of our security solutions include Email Security, Mobile Device Management, Data Loss Prevention, Encryption, Vulnerability Management, Network Monitoring, Enterprise Assets Management, Endpoint Detection and Response etc.",
  },
  {
    icon: FaNetworkWired,
    title: "Networking",
    description:
      "With wired and wireless solutions that range from large-scaleenterprise campus network to small offices, we are a one-stop shop for a complete, secure, easy-to-manage networking solutions that will meet your needs today and tomorrow.",
  },
  {
    icon: FaHdd,
    title: "Backup / Data Recovery",
    description:
      "Our backup solutions enable the data infrastructure needed to efficiently capture, deliver, manage and protect data with superior performance and economics and span physical, virtual and cloud infrastructure, providing greater flexibility with reduced complexity and broad platform support.",
  },
  {
    icon: FaCamera,
    title: "IP cameras, NVR and Video Data Encryption",
    description:
      "Tech Visit Pvt.Ltd brings with it the technological advancements from the worldwide market combined with a team of professionals with thorough knowledge and experience of the local market. Understanding the concerns, needs and services required both in the residential as well as the corporate industry. Tech Visit Pvt.Ltd supplies,installs,designs and maintains products and systems.",
  },
  {
    icon: FaWifi,
    title: "Wireless WiFi",
    description:
      "We offer the broadest portfolio of wireless solutions which are secure, scalable, cost-effective wireless LANs for business critical mobility covering everything from stand-alone appliance, cloud, virtual or infrastructure-based solutions that can scale to suite all businesses. Our offering include industry specific solutions across verticals and high-performance wireless products and solutions.",
  },
];

const Service = () => {
  return (
    <>
   
    <PageSection
        title="Services"
        backgroundImage={aboutImage}
        paths={[
          { label: 'Service', link: '' }
        ]}
      />
       
       <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto space-y-6">
          <div>
    <Title
      text="OUR SERVICE"
      align="left"
      color="text-[#57b3ff]"
      accentColor="bg-[#57b3ff]"
      tag="h2"
    />
    <SubTitle
      text="IT SERVICES"
      color="text-[#174f85]"
      align="start"
      casing="Camelcase"
    />
  </div>
        {services.map((item, index) => (
          <HorizontalServiceCard
            key={index}
            icon={item.icon}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </section>
    </>
   
  );
};

export default Service;
