import React from 'react'
import PageSection from '../components/PageBanner'
import aboutImage from '../assets/banner/Aboutus.webp'
import GridSection from '../components/GridSection'
import aboutimg from '../assets/img/why-choose-us.webp'
import aboutimg1 from '../assets/banner/bg-art-home4.png'
import LogoCarousel from '../components/LogoCarousel'
import SubTitle from '../components/SubTiltle'
import AboutTabs from '../components/AboutTabs'




function About() {
  return (
    <>
         <PageSection
        title="About Us"
        backgroundImage={aboutImage}
        paths={[
          { label: 'About', link: '' }
        ]}
      />
       <section
  className="w-full py-16 bg-left-bottom bg-no-repeat"
  style={{ backgroundImage: `url(${aboutimg1})` }}
>
  <div className="w-full">
   <GridSection
  title="Company"
  subtitle="Why Choose Us"
  subtitleColor="text-[#174f85]"
  sideParagraphs={[
    <>
<b>Established in 2015, “TECH VISIT ” was formed with a charter to develop an effective hardware distribution channel. The company has grown over the last 9 years into a sound. A long term player in the market. Indian owned with strong financial backing.</b>    </>,
  <>
<b>TECH VISIT</b> caters for almost every aspect of IT computing from the humble floppy drive to networking and Enterprise server and backup solutions and the convergence of multimedia technologies now becoming more widely accepted into the more traditional computing arenas such as IP addressable large format digital display advertising.
</>,  
  ]}
  fullWidthParagraphs={[
    <>
      Local additions to the line-up includes the <b>TECH VISIT</b> PCs and Server range. Through successful deployment and implementation these systems have found their way into many of India's Government and Corporate offices and are resold Indian wide through a national reseller base.
    </>,
    <>
<b>TECH VISIT</b> understands the needs and demands placed on businesses today and the importance of expedient accurate supply of high quality product while also delivering a personal level of expert advice and customer service.

    </>
  ]}
  images={[aboutimg]}
  reverse={true} // ✅ will flip the layout
  gradientColor="bg-gradient-to-br from-[#ffffff00] to-[#ffffff00]"
  buttonText="LEARN MORE"
  buttonLink="/about"
/>

  </div>
</section>
  <AboutTabs/>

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
    </>
  )
}

export default About