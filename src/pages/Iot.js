import React from 'react'
import Title from '../components/Title'
import SubTitle from '../components/SubTiltle'
import iot from '../assets/banner/iot.jpg'
import PageSection from '../components/PageBanner'
import iot1  from '../assets/img/iot.jpg'
function Iot() {
  return (
    <>
     <PageSection
        title="IoT (Internet of Things)"
        backgroundImage={iot}
        paths={[
          { label: 'IoT (Internet of Things)', link: '' }
        ]}
      />
      <div className="w-[80%] mx-auto mt-6">
       <Title
      text="IoT (Internet of Things)"
      align="start"
      color="text-[#57b3ff]"
      accentColor="bg-[#57b3ff]"
      tag="h2"
    />
    <SubTitle
      text="The internet of things (IoT) is a catch-all name for a rising number of gadgets that aren’t standard computing equipment but are connected to the internet to send or receive data or instructions."
      color="text-[#174f85]"
      align="left"
      casing="Camelcase"
    />
   
    <div className="flex justify-center my-14 items-center ">
  <img 
    src={iot1}
    alt="IoT Devices" 
    className="float-left mr-5 w-[400px] h-auto rounded-lg"
  />
  <div>
 <SubTitle
      text="IoT and Our Business
"
      color="text-[#174f85]"
      align="left"
      casing="Camelcase"
    />
  <p className="text-[#6D6D6D] text-xl leading-relaxed py-5">
   The internet of things (IoT) connects physical items to the internet, data processing, and analytics. Consumers will be able to interact with the global information network without using a keyboard or a screen; many of their everyday products and appliances will be able to take orders from the network with minimal human participation.
  </p>
  </div>

</div>

<ul className='text-[#6D6D6D] text-xl leading-relaxed'>
  <li className='mb-5'>
    [1] <b className='text-gray-800'>Home (commercial or end-user)</b> : IoT devices appear in homes for energy management, security and even some important task automation.
    <ul className='list-disc ml-5'>
      <li>Thermostats and lighting can be scheduled and controlled through internet applications.</li>
      <li>Motion-activated sensors can trigger video and audio streams to homeowner smartphones.</li>
      <li>Water sensors can watch basements for leaks.</li>
      <li>Smoke, fire and CO2 detectors can report the danger to users.</li>
      <li>IoT actuators can lock and unlock doors remotely.</li>
      <li>Thermostats and lighting can be scheduled and controlled through internet applications.</li>
      <li>Smart refrigerators can track contents, and automated vacuums keep the home clean without direct human intervention.</li>
    </ul>
  </li>
  <div>
  {/* Text Content */}
  <div className="md:w-2/3">
    <li className="mb-5 list-none">
      [2] <b className="text-gray-800">Manufacture</b>: IoT devices have found broad adoption in all manner of manufacturing and industrial settings:
      <ul className="list-disc ml-5 mt-2  space-y-1">
        <li>IoT tags can track, locate and inventory enterprise assets.</li>
        <li>IoT devices can help monitor and optimize the use of energy, such as lowering lighting when human-occupied areas are idle or lowering temperature settings during off-hours.</li>
        <li>IoT sensors and actuators can support process automation and optimization.</li>
        <li>IoT devices can monitor all types of machine behaviors and parameters during normal operation, enabling ML to guide predictive maintenance to optimize process uptime.</li>
      </ul>
    </li>
  </div>

</div>

   <li className='mb-5'>
    [3] <b className='text-gray-800'>Public (health and safety)</b> : IoT sensors with cellular-class connectivity can operate collaboratively across metropolitan areas to serve a wide range of purposes.
   <ul className='list-disc ml-5'>
      <li>IoT devices can detect the presence of vehicle traffic, enabling cities to adjust street lighting on idle streets and off hours.</li>
      <li>Crime prevention efforts might include camera-based surveillance while connected audio detection can direct police to areas where gunfire is detected.</li>
      <li>Cameras can be used to determine and optimize traffic, while transponders and cameras can read license plates or toll boxes to direct toll collection and management.</li>
      <li>Interconnected parking systems enable cities to track parking spots and alert drivers to available spots through an app.</li>
      <li>Sensors can watch bridges and other structures for stress and problems, enabling early detection and remediation.</li>
      <li>Sensors can monitor water quality, enabling early detection of contaminants or pollutants.</li>
    </ul>
  </li>
</ul>

</div>
    </>
  )
}

export default Iot