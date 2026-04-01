import React from 'react'
import Title from '../components/Title'
import SubTitle from '../components/SubTiltle'
import PageSection from '../components/PageBanner'
import WatermarkSection from '../components/WatermarkSection'
import khus from '../assets/img/poopy-seeds.jpg'
import poppyb from '../assets/banner/Poppyseedsbanner.webp'

function PoopySeed() {
  return (
    <>
 <div>
        <PageSection
  title="Poppy Seeds (Khus Khus)"
  backgroundImage={poppyb}
  titleColor="text-[brown]"
  breadcrumbColor="text-[brown]"
  paths={[
    { label: "Poppy Seeds (Khus Khus)"}
  ]}
/>
          <div className="px-5 text-center lg:px-40 py-12">
            <Title
              text="Our Producs"
              align="center"
              color="text-[#57b3ff]"
              accentColor="bg-[#57b3ff]"
              tag="h2"
            />
            <SubTitle
              text="Poppy Seeds (Khus Khus)"
              color="text-[#174f85]"
              align="start"
              casing="Camelcase"
            />
            <div className="text-[#4a4a4a] mt-5 text-base md:text-xl leading-loose py-10 px-4 md:px-10 bg-[#f9f9f9d6] rounded-xl border-l-4 border-r-4 border-[#3aa6e5] space-y-6">
              <p >
                Khus Khus is an oilseed obtained from the poppy flower. Poppy seeds (Khus Khus) have strong anti-inflammatory ability, and thus actively used in Ayurvedic preparations for treating inflammation. This magical seed treats sleep disorders like insomnia. If insomnia occurs due to emotional issues such as anger or distress, these can also be treated with Khus Khus. It scores high on several accounts like dietary fiber, minerals (calcium and iron), vitamins, and omega-6 fatty acids. This herb has medicinal properties and thus used in bath soaps for external application.

              </p>
            
            </div>
          </div>
        </div>
          <div className="">
            <WatermarkSection 
            image={khus} 
            watermark="Khus Khus" 
            imageClassName=" "
            alttext="Poppy seeds close-up" >

                <p className=' text-xl leading-loose'>"The small kidney-shaped seeds of Khus Khus are popularly known as Poppy seeds in the English language. This herb is referred by different names around the world, and it should not be confused with the Poppy cultivation done in certain countries for narcotics. In terms of the chemical composition, Poppy seed contains benzoic acid and furfuroland vetiverol that offers significant health benefits. This herb is widely used in the Indian cuisine and in preparation of Ayurvedic medicines. In its pure form, Khus Khus is used for manufacturing cosmetics and for making drinking water aromatic."</p>
            </WatermarkSection>
        </div> 
    </>
  )
}

export default PoopySeed