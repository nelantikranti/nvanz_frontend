import { Helmet } from 'react-helmet-async'
import {termsAndConditions} from '../Content/termsAndConditions.js'

const TermsAndConditions = ()=>{

    return(

        <>

            <Helmet>
      <title>Terms & Conditions | NVANZ Elevators</title>
    
      <meta
        name="description"
        content="Read the terms and conditions for using the NVANZ Elevators website and our elevator products, installation and service offerings."
      />
        <link
    rel="canonical"
    href="https://nvanzelevators.com/terms-and-conditions/"
  />

   <meta
    name="robots"
    content="index, follow, max-image-preview:large"
  />
    
    {/* OG TAG */}

    <meta property="og:type" content="website"/>
<meta property="og:site_name" content="NVANZ Elevators"/>
<meta property="og:title" content="Terms & Conditions: Quotes, Warranty | NVANZ Elevators"/>
<meta property="og:description" content="Read NVANZ Elevators terms for website use, quotations, payments, installation and warranty."/>
<meta property="og:url" content="https://nvanzelevators.com/terms-and-conditions/"/>
<meta property="og:image" content="https://nvanzelevators.com/assets/product-page-banner-img.webp"/>
<meta property="og:image:alt" content="NVANZ Elevators - modern home elevators"/>
<meta property="og:locale" content="en_IN"/>

{/* Twitter Card */}

<meta name="twitter:card" content="summary_large_image"/>
<meta name="twitter:title" content="Terms & Conditions | NVANZ Elevators"/>
<meta name="twitter:description" content="Terms for website use, quotations, payments, installation and warranty."/>
<meta name="twitter:image" content="https://nvanzelevators.com/assets/product-page-banner-img.webp"/>


      
       <script type="application/ld+json">
    {JSON.stringify(
        {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://nvanzelevators.com/terms-and-conditions/#webpage",
      "url": "https://nvanzelevators.com/terms-and-conditions/",
      "name": "Terms & Conditions | NVANZ Elevators",
      "inLanguage": "en-IN",
      "isPartOf": { "@id": "https://nvanzelevators.com/#website" },
      "publisher": { "@id": "https://nvanzelevators.com/#organization" },
      "dateModified": "2026-12-03"
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://nvanzelevators.com/" },
        { "@type": "ListItem", "position": 2, "name": "Terms & Conditions", "item": "https://nvanzelevators.com/terms-and-conditions/" }
      ]
    }
  ]
}

    )}
  </script>
    
    
    </Helmet>


         <div>
               <div className="relative flex min-h-[calc(40svh-5rem)] lg:min-h-[calc(60svh-5rem)] w-full flex-col justify-center overflow-hidden bg-cover bg-no-repeat bg-[linear-gradient(135deg,#0D0B09_0%,#1C1610_60%,#2A1D08_100%)] py-[35px] sm:py-[45px] lg:py-[50px]">    
<h1 className='mx-auto text-center 
    break-words
    text-[40px]
    md:text-[80px]
    lg:text-[104px]
    font-bebas
    text-transparent
    leading-[0.9]
    [-webkit-text-stroke:1.5px_#E9A60F]
    bg-[linear-gradient(110deg,transparent_35%,#E9A60F_45%,#FFF2C2_50%,#E9A60F_55%,transparent_65%)]
    bg-[length:250%_100%]
    bg-clip-text
    animate-text-flash'>TERMS & CONDITIONS</h1>

    </div>


    <div className=' mx-auto bg-[#000000] py-[50px]'>
            <div className='w-[90%] lg:w-[80%] mx-auto'>
    
                <p className='text-[14px] md:text-[16px] lg:text-[20px] text-[#E9A60F]'>Effective date: <span className='text-[#E6E0D4]'>December 3, 2026</span> </p>
    
                <p className="text-[#E6E0D4] font-inter text-[14px] md:text-[16px] lg:text-[20px] mt-[10px]">Welcome to NVANZ Elevators. These Terms & Conditions (“Terms”) apply when you use https://nvanzelevators.com (the “Website”) or enquire about our elevators and services. Please read them carefully. If you do not agree, please do not use the Website.</p>
               
    
    {
      termsAndConditions.map((policy, index) => (
    
          <div key={index}>
                    <p className="text-[#E9A60F] font-bold text-[16px] md:text-[20px] lg:text-[24px] mt-[20px]">{policy?.heading} </p>
    
                    <p className="text-[#E6E0D4] font-inter text-[14px] md:text-[16px] lg:text-[20px] mt-[10px]">{policy?.desc}</p>
    
    {
        policy?.points.map((point, index) => (
    
            <div> 
                <p className="text-[#E9A60F] font-inter text-[14px] md:text-[16px] lg:text-[20px] mt-[10px]">{point?.heading} </p>
    
    {
        point?.points.map((subPoint, index) => (
            <div>
                <ul className="list-disc ml-[20px]">
                    <li className="text-[#E6E0D4] font-inter text-[14px] md:text-[16px] lg:text-[20px] mt-[10px]">{subPoint}</li>
                </ul>
            </div>  ))
    }
                 
                </div>
    
        ))
    }
                   
    
                   <p className="text-[#E6E0D4] font-inter text-[14px] md:text-[16px] lg:text-[20px] mt-[10px]">We do not sell your personal information</p>
                </div>
      
          ))
        
    }
              
    
    
            </div>
    
            
        </div>

        </div>
        
        
        </>
       
    )
}


export default TermsAndConditions