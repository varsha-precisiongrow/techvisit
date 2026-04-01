import React from 'react'
import PageSection from '../components/PageBanner'
import Title from '../components/Title'
import SubTitle from '../components/SubTiltle'
import bgcoffeimg from '../assets/banner/Coffeebg.webp'
import WatermarkSection from '../components/WatermarkSection'
import r1 from '../assets/img/Roastedcoffeebean.webp'
import r2 from '../assets/img/Greencoffeebean.webp'
function CoffeeBeans() {
  return (
    <>
      <div
        className="bg-cover bg-left-bottom bg-no-repeat min-h-screen"
        // style={{ backgroundImage: `url(${bgcoffeimg})` }}
      >
        {/* Overlay (optional for readability) */}
        <div className="min-h-screen">
          <PageSection
            title="Coffee Beans"
            backgroundImage={bgcoffeimg}
            paths={[{ label: 'Coffee Beans', link: '' }]}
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
              text="Coffee Beans"
              color="text-[#174f85]"
              align="start"
              casing="Camelcase"
            />
            <div className="text-[#4a4a4a] mt-5 text-base md:text-xl text-justify py-10 px-4 md:px-10 bg-[#f9f9f9d6] rounded-xl border-l-4 border-r-4 border-[#3aa6e5] space-y-6">
              <p>
                India is one of the few countries in the world that have initiated research efforts in coffee with an objective of providing technical guidance to the planting community. The United planters Association of South India (UPASI) established in 1892 took first major step in organizing research efforts to tackle various pests and diseases afflicting the coffee plantations. Later, Dr.L.C.Coleman, the Director of Agriculture in the erstwhile Mysore government, in a major visionary effort established an exclusive research station for coffee namely the Mysore Coffee Experimental Station near Balehonnur in Chikmagalur district of Karnataka in the year 1925, with primary objectives of breeding resistant varieties and to evolve control measures against pests and diseases. Dr.M.K.Venkata Rao, a Mycologist was the first Research Officer in-charge of the Experimental Station and was responsible for collection of leaf disease resistant arabica material from different areas between 1925-31.


              </p>
              <p>
               Coffee is one of the world's most beloved beverages, with millions of people starting their day with a cup of this aromatic brew. However, behind every cup of coffee lies a complex global market of coffee beans as commodities. Coffee beans are traded extensively on commodity exchanges worldwide, playing a crucial role in the economies of many countries.


              </p>
              <p>
               Coffee beans are typically categorized into two main types based on their processing stage : <b>Roasted and Green</b>.
              </p>
            </div>
          </div>
        </div>

         <section className='flex items-stretch justify-center h-full  flex-col lg:flex-row'>
        <WatermarkSection 
        image={r1} 
        watermark="Roasted"
        className="flex-1"
        imageClassName="h-full" 
        alttext="Roasted coffee beans">
            <h3 className='font-bold text-4xl text-[#9d4722] mb-4 p-2'>Roasted Coffee Beans</h3>
            <p className='text-xl text-black'>First things first, the main benefit of drinking freshly roasted coffee is a gradual improvement of your overall health. From weight loss to increased longevity to diminished risks for cancer, there seem to be endless gains in every cup of steaming hot java.</p>
        </WatermarkSection>
        <WatermarkSection
        image={r2} 
        watermark="Green"
        className="flex-1"
        imageClassName="h-full" 
        alttext="Green coffee beans" >
            <h3 className='font-bold text-4xl text-[#75952a] mb-4 p-2'>Green Coffee Beans</h3>
            <p className='text-xl text-black'>Green coffee beans are raw, unroasted coffee beans. The roasting process seems to destroy some of the healthy, natural chemicals in the beans. Because of media attention, green coffee has become a popular supplement for weight loss.</p>
        </WatermarkSection>
    </section>
      </div>
    </>
  )
}

export default CoffeeBeans
