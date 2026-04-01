import React from 'react'
import {
  MdSecurity,           
  MdPhoneAndroid,  
  MdHomeWork,  
  MdHealthAndSafety ,
  MdGppMaybe
} from "react-icons/md";
import Title from '../components/Title';
import SubTitle from '../components/SubTiltle';
import OverlayCard from '../components/OverlayCard'
import security from '../assets/banner/wireless-mob.jpg'
import PageSection from '../components/PageBanner';
const cardData2 = [
  {
    title: "FireWall",
    description: "Now have a robust wall of security to monitor your incoming and outgoing network traffic.",
    icon: <MdSecurity />,
  },
  {
    title: "Secure Mobile Access",
    description: "Secure Mobile Access can be achieved by having complete control over the mobile access in organizations.",
    icon: <MdPhoneAndroid />,
  },
  {
    title: "Infrastructure Security",
    description: "Grow your business faster by achieving effective and optimized infrastructure security.",
    icon: <MdHomeWork />,
  },
  {
    title: "Antivirus",
    description: "Help find smarter and wiser ways to prevent infections and entry of malware into your network by unleashing the power of Antivirus.",
    icon: <MdHealthAndSafety />,
  },
  {
    title: "Network Intrusion Protection",
    description: "Have you network sealed for allowing only that information that is devoid of any disguised devils and carrier of viruses.",
    icon: <MdGppMaybe />,
  },

];
function SecuritySolution() {
  return (
    <>
     <PageSection
        title="Security Solutions"
        backgroundImage={security}
        paths={[
          { label: 'Security Solutions', link: '' }
        ]}
      />
  <div className="w-[80%] mx-auto text-center">
   <div className='py-12 w-[60%] mx-auto'>
    <Title
      text="Security Solutions"
      align="center"
      color="text-[#57b3ff]"
      accentColor="bg-[#57b3ff]"
      tag="h2"
    />
    <SubTitle
      text="With digital revolution at the peak, change is inevitable. Adapt to change with security as priority"
      color="text-[#174f85]"
      align="center"
      casing="Camelcase"
    />
    </div>
    <p className='text-[#6D6D6D] text-xl leading-relaxed pb-12'>Change is unavoidable, and no institution stands to gain by opposing it. In order to get the most out of security, Konverge promotes infrastructure adjustments as well as a shift in mindset. To be proactive in detecting, your IT/security partner should do a complete scan. Spam detection, antivirus updates, multi-layered security, attachment scanning, and end-to-end encryption are among the scanning technologies used by Konverge.

</p>
    
    <h3 className='text-5xl bg-gray-700 text-white p-6 rounded-lg font-extrabold text-center capitalize'>A IT partner who offers a holistic security solution and also customizes it as per the requirement is worth going ahead with.
</h3>
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 px-6 gap-5 py-16">
      {cardData2.map((item, index) => (
       <OverlayCard
  key={index}
  title={item.title}
  description={item.description}
  icon={item.icon}
  gradientColor="bg-transparent"
  iconBg="bg-sky-100"
  iconHoverBg="group-hover:bg-gray-700"
  iconColor="text-sky-600"
  iconHoverColor="group-hover:text-white"
  titleHoverColor="group-hover:text-sky-800"
  descriptionColor="text-gray-600"
/>

      ))}
    </div>
</div>
    </>
  )
}

export default SecuritySolution