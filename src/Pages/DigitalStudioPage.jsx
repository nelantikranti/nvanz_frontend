
import Configurator from '../Components/Configurator/Configurator.jsx';

import { useState } from 'react'

import Studio from '../Components/Studio/Studio.jsx';
import { Helmet } from 'react-helmet-async';


function DigitalStudioPage() {
    const [activeTab, setActiveTab] = useState("studio");
  return (

    <>
     <Helmet>
          <title>Design Studio | NVANZ Elevators</title>
        
          <meta
            name="description"
            content=" Read how NVANZ Elevators collects, uses and protects your personal information when you visit our website or enquire about our elevators."
          />
    
           <link
        rel="canonical"
        href="https://nvanzelevators.com/design-studio/"
      />
        </Helmet>
  
     <div className="relative w-full overflow-hidden bg-black flex items-center bg-[linear-gradient(135deg,#0D0B09_0%,#1C1610_45%,#2A1D08_100%)]">
            {/* <div
                className="absolute inset-0 "
                style={{
                    background:
                        "radial-gradient(50% 50% at 75% 45%, rgba(225, 159, 13, 0.35) 0%, rgba(233, 166, 15, 0) 100%)",
                }}
              
            /> */}

            {/* <p className='mx-auto text-center 
    break-words
    text-[40px]
    md:text-[60px]
    lg:text-[80px]
    font-bebas
    text-transparent
    leading-[0.9]
    [-webkit-text-stroke:1.5px_#E9A60F]
    bg-[linear-gradient(110deg,transparent_35%,#E9A60F_45%,#FFF2C2_50%,#E9A60F_55%,transparent_65%)]
    bg-[length:250%_100%]
    bg-clip-text
    animate-text-flash'>Something Exciting is Coming! This page will be available soon.</p> */}
<div className='w-[90%] mx-auto h-[100%] py-[50px]'>
    <div className="text-center">
  <span className="text-[11px] mx-auto font-inter font-[700] text-center text-[#E9A60F] leading-none inline-block px-[20px] py-[5px] rounded-full border-[1px] border-[#E9A60F]">
    DESIGN STUDIO
  </span>
</div>
    <h1 className="text-[64px] font-babas font-[700] text-center text-white leading-none">DESIGN YOUR <span className="text-[#E9A60F]">ELEVATOR</span> </h1>


<p className="text-[15px] mt-[20px] font-inter font-[400] text-center text-[#D8D2C6] leading-relaxed">
    Drag the cabin to look around, pick a panel, then choose how it looks.
  </p>

 <div className="w-[550px] max-w-full mt-[30px] bg-[#00000066] h-[60px] p-[5px] rounded-full border-[2px] border-[#E9A60F80] mx-auto flex">

  <button
    onClick={() => setActiveTab("studio")}
    className={`font-inter cursor-pointer font-[700] flex-1 px-[20px] rounded-full transition-all duration-300
      ${
        activeTab === "studio"
          ? "bg-[#E9A60F] text-[#000000]"
          : "bg-transparent text-[#E9A60F]"
      }`}
  >
    Studio
  </button>

  <button
    onClick={() => setActiveTab("configurator")}
    className={`font-inter cursor-pointer font-[700] flex-1 px-[20px] rounded-full transition-all duration-300
      ${
        activeTab === "configurator"
          ? "bg-[#E9A60F] text-[#000000]"
          : "bg-transparent text-[#E9A60F]"
      }`}
  >
    Configurator
  </button>

</div>

{
    activeTab === "studio" ? (
        <Studio/>
    ) : ( <Configurator/>  )
}






</div>

<div className=''>
    </div>


            </div>

              </>
  )
}

export default DigitalStudioPage