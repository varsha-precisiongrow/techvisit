import React from 'react'
import sdwan from '../assets/img/sd-wan.jpg'

import GridSection from '../components/GridSection';
import SubTitle from '../components/SubTiltle';
import PageSection from '../components/PageBanner';
import sdwan2 from '../assets/banner/sdwan.jpg'
function SdWan() {
  return (
    <>
    <PageSection
        title="SD-WAN (Software Defined Wan)"
        backgroundImage={sdwan2}
        paths={[
          { label: 'SD-WAN (Software Defined Wan)', link: '' }
        ]}
      />
  <div className="w-[80%] mx-auto">
    <GridSection
  title="SD-WAN (Software Defined Wan)"
  subtitle="What is Sd-WAN and why it is important now?"
  subtitleColor="text-[#174f85]"
  
  sideParagraphs={[
    <>
      Software-defined WAN (SD-WAN) is a network traffic distribution solution that employs software-defined networking (SDN) concepts to automatically find the most efficient way to route traffic to and from branch offices and data centre sites across wide area networks (WAN).
    </>,
     
  ]}
 
  
  images={[sdwan]}
  reverse={true}
  gradientColor="bg-gradient-to-br from-[#57b3ff40] to-[#ffffff10]"
/>
     <SubTitle
              text="How SD-WAN is Improving Business Outcomes"
              color="text-[#174f85]"
              align="start"
              casing="Camelcase"
            />
    <p className='text-[#6D6D6D] text-xl leading-relaxed pb-5'>Technology has generated new sorts of enterprises and disrupted entire industries during the last two decades. As enterprises rely more and more on mobile devices, IoT, and media-rich apps to accomplish a wide range of operations in order to gain productivity, efficiency, and cost savings, the current shift from MPLS-based networks to Software Defined Wide Area Network (SD-WAN) is such a game changer.
</p>
<p className='text-[#6D6D6D] text-xl leading-relaxed pb-5'>SD-WAN is a game-changer in a market that has been stagnant for the previous 20 years, focusing on an MPLS Network topology.
</p>
 <SubTitle
              text="SD-WAN is the outcome of the convergence of two new technologies:"
              color="text-[#174f85]"
              align="start"
              casing="Camelcase"
            />
        <ul className='text-[#6D6D6D] text-xl leading-relaxed pb-8'>
  <li className='pb-3'>
    1 - Hybrid networking to transport business applications and data via Internet and mobile connectivity as alternative platform to MPLS.
  </li>
  <li>
    2 - Software solutions that provide central management and control over the WAN Routers, often deployed globally or in locations with limited local IT resources.
  </li>
</ul>

 <SubTitle
              text="Benefits you can achieve by using SD-WAN"
              color="text-[#174f85]"
              align="start"
              casing="Camelcase"
            />
        <ul className='text-[#6D6D6D] text-xl leading-relaxed'>
  <li className='pb-3'>
    1 - <b>Savings of $20 million on Operating Expenses(Op Ex)</b> over three years for a retailer
  </li>
  <li className='pb-3'>
    2 - <b>An 80% reduction in cost/Mbps</b> for a national insurance provider
  </li>
  <li className='pb-3'>
    3 - <b>Achieving 100% application uptime during network failures</b> for a national food distributor
  </li>
  <li className='pb-3'>
    4 - <b>A 5-fold improvement</b> in Office 365 performance for an energy provider
  </li>
  <li className='pb-3'>
    5 - <b>A 4-fold improvement in application latency</b> for a healthcare provider
  </li>
  <li className='pb-3'>
    6 - <b>A 12-fold improvement in change control time</b> for a 3,000-site bank
  </li>
  <li className='pb-3'>
    7 - <b>Completing M&A integration in under 2 weeks</b> for a Fortune 50 healthcare provider
  </li>
  <li className='pb-3'>
    8 - <b>Deploying guest wireless service at more than 1,000 stores</b> for a retailer
  </li>
  <li className='pb-3'>
    9 - <b>Securely isolating more than 100 business partners</b> for a manufacturer with more than 1,000 sites in the US.
  </li>
</ul>

   
</div>
    </>
  )
}

export default SdWan
