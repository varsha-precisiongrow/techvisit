import React from 'react';
import {
  MdCloudDownload,
  MdRouter,
  MdCloudQueue,
  MdSecurity,
  MdBackup,
  MdAssessment
} from "react-icons/md";
import OverlayCard from '../components/OverlayCard';
import GridSection from '../components/GridSection';
import cloudsol from '../assets/img/cloud.jpg'
import PageSection from '../components/PageBanner';
import cloud from '../assets/banner/security.jpg'
const cardData = [
  {
    title: "Cloud Computing",
    description: "Optimize your IT resources with Cloud Computing.",
    icon: <MdCloudDownload />,
  },
  {
    title: "Cloud Networking Solutions",
    description: "Accelerate business growth with Cloud Networking.",
    icon: <MdRouter />,
  },
  {
    title: "Application on Cloud",
    description: "Derive the best of Cloud with versatile applications on Cloud.",
    icon: <MdCloudQueue />,
  },
  {
    title: "Cloud Security",
    description: "Now protect your critical data and applications anytime, anywhere.",
    icon: <MdSecurity />,
  },
  {
    title: "Cloud Backup",
    description: "With Cloud Backup, protect your critical data which is the most important asset of your organization.",
    icon: <MdBackup />,
  },
  {
    title: "Accelerate performance",
    description: "Konverge provides the best Cloud solutions that accelerate your organization’s performance.",
    icon: <MdAssessment />,
  },
];

function CloudSolution() {
  return (
    <>
      <PageSection
        title="Cloud Solutions"
        backgroundImage={cloud}
        paths={[
          { label: 'Cloud Solutions', link: '' }
        ]}
      />
    <GridSection
  title="Cloud Solutions"
  subtitle=" Enterprise Cloud Computing Service Model"
  subtitleColor="text-[#174f85]"
  
  sideParagraphs={[
    <>
      It’s a necessary to be digitally ahead and have an infrastructural transformation with Cloud if you want to accelerate your aspirations by entering new markets and exploring novel possibilities. It is critical to adapt to Cloud and services that bring about the necessary adjustment and shift that will help your organisation in every manner imaginable. You can lower your security and performance concerns and make room for a hybrid-IT architecture with the enterprise cloud computing service model.
    </>,
     
  ]}
 
  
  images={[cloudsol]}
  reverse={true}
  gradientColor="bg-gradient-to-br from-[#57b3ff40] to-[#ffffff10]"
/>
 
    <div className="w-[80%] mx-auto">
   
    <h3 className='my-6 text-5xl text-[#174f85] font-extrabold text-center capitalize'>With Cloud you get a secure, responsive and an agile platform
to perform your best</h3>
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 px-6 gap-5 py-16">
      {cardData.map((item, index) => (
        <OverlayCard
          key={index}
          title={item.title}
          description={item.description}
          icon={item.icon}
            gradientColor="from-green-400/20 via-green-100/20 to-transparent"

        />
      ))}
    </div>
    </div>

    </>
  
  );
}

export default CloudSolution;
