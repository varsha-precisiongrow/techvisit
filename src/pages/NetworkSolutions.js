import React from 'react'
import GridSection from '../components/GridSection'
import netsol from '../assets/img/network.jpg'
import OverlayCard from '../components/OverlayCard'
import {
  MdSyncAlt,         // Active Passive Networking
  MdWifi,            // Wireless and Wired
  MdSwitchCamera,    // Routing and Switching
  MdDns,             // Datacenter Networking
  MdCable,           // Structured Cabling
  MdVpnKey           // VPN
} from "react-icons/md";
import PageSection from '../components/PageBanner';
import network from '../assets/banner/network-b.jpg'
const cardData1 = [
  {
    title: "Active Passive Networking",
    description: "Trust our professionals with the security of your Ethernet and Fiber Channel communications.",
    icon: <MdSyncAlt />,
  },
  {
    title: "Wireless and Wired",
    description: "To maximise your business's potential, you'll need a fully managed and secure wired and wireless network.",
    icon: <MdWifi />,
  },
  {
    title: "Routing and Switching",
    description: "To maximise your business's potential, you'll need a fully managed and secure wired and wireless network.",
    icon: <MdSwitchCamera />,
  },
  {
    title: "Datacenter Networking",
    description: "Using our datacenter networking services, automate adherence to application policies in existing infrastructure.",
    icon: <MdDns />,
  },
  {
    title: "Structured Cabling",
    description: "Easily identify and isolate flaws, then remedy them with intentional segregation.",
    icon: <MdCable />,
  },
  {
    title: "VPN (Virtual Private Network)",
    description: "Increase your Internet reach without having to invest in new infrastructure.",
    icon: <MdVpnKey />,
  },
];
function NetworkSolutions() {
  return (
    <>
     <PageSection
        title="Networking Solutions"
        backgroundImage={network}
        paths={[
          { label: 'Network solution', link: '' }
        ]}
      />
       <GridSection
  title="Networking Solutions"
  subtitle="Align your networking solutions to your business goals and objectives
"
  subtitleColor="text-[#174f85]"
  
  sideParagraphs={[
    <>
     IT is networking, which will determine a large portion of your work performance and serve as the most efficient accelerator for your digital transformation. As a result, this enabler must be less difficult, extremely simple, and infinitely adaptable. As a result, professionals should be hired to implement, run, optimise, manage, and, most importantly, seamlessly connect it with cloud and virtualization.


    </>,
     
  ]}
 
  
  images={[netsol]}
  reverse={false}
  gradientColor="bg-gradient-to-br from-[#57b3ff40] to-[#ffffff10]"
/>
 <div className="w-[80%] mx-auto">
   
    <h3 className='text-5xl text-[#174f85] font-extrabold text-center capitalize'>With Cloud you get a secure, responsive and an agile platform
to perform your best</h3>
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 px-6 gap-5 py-16">
      {cardData1.map((item, index) => (
        <OverlayCard
          key={index}
          title={item.title}
          description={item.description}
          icon={item.icon}
             gradientColor="from-yellow-400/20 via-cyan-500/20 to-transparent"
  iconBg="bg-cyan-100"
  iconHoverBg="group-hover:bg-cyan-500"
  iconColor="text-cyan-600"
  iconHoverColor="group-hover:text-white"
  titleHoverColor="group-hover:text-[#f88912]"
  descriptionColor="text-cyan-600"

        />
      ))}
    </div>
</div>
    </>
  )
}

export default NetworkSolutions
