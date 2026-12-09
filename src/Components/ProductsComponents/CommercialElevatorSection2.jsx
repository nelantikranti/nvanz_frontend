import { useNavigate } from "react-router-dom"
import images from "../../assets/Images"
import { commercialElevatorContent } from "../../Content/commercialElevatorContent"
import { Helmet } from "react-helmet-async"

const CommercialElevatorSection2=()=>{
    const navigate=useNavigate()
    return(
        <>

          <Helmet>
          <title>Commercial Elevators for Buildings & offices | NVANZ Elevators</title>
        
          <meta
            name="description"
            content="Explore NVANZ commercial elevators for offices, apartments, hotels and hospitals. Discover reliable passenger and goods lift solutions for modern buildings."
          />
        
          <link
            rel="canonical"
            href="https://nvanzelevators.com/commercial-elevator-products/"
          />
        
          <meta
            name="robots"
            content="index, follow, max-image-preview:large"
          />
        
        
          <meta
          name="keywords"
          content="commercial elevators  , commercial elevator manufacturers , commercial lifts, commercial passenger elevators ,commercial elevator solutions "
        />
        
        
          <meta property="og:type" content="website" />
          <meta property="og:title" content="Commercial Elevators for Buildings | NVANZ Elevators" />
        
          <meta
            property="og:description"
            content="Explore NVANZ commercial elevators for offices, apartments, hotels and hospitals. Discover reliable passenger and goods lift solutions for modern buildings."
          />
        
          <meta property="og:url" content="https://nvanzelevators.com/commercial-elevator-products/" />
         <meta property="og:image" content="https://nvanzelevators.com/assets/commercial-elevator-solutions.webp" />
        
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta property="og:image:alt" content="Commercial elevator solutions for modern buildings by NVANZ" />
         <meta property="og:site_name" content="NVANZ Elevators" />
          <meta property="og:locale" content="en_IN" />
        
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content="Commercial Elevators for Buildings | NVANZ Elevators" />
        
          <meta
            name="twitter:description"
            content="Explore NVANZ commercial elevators for offices, apartments, hotels and hospitals. Discover reliable passenger and goods lift solutions for modern buildings."
          />
        
          <meta
            name="twitter:image"
            content="https://nvanzelevators.com/assets/commercial-elevator-solutions.webp"
          />
        
          <meta property="og:locale" content="en_IN" />
        
          <meta
          name="twitter:image:alt"
          content="Commercial elevator solutions for modern buildings by NVANZ"
        />
        
        
          {/* CollectionPage Schema */}
          <script type="application/ld+json">
            {JSON.stringify(
            {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": "https://nvanzelevators.com/commercial-elevator-products/#webpage",
  "url": "https://nvanzelevators.com/commercial-elevator-products/",
  "name": "Commercial Elevators for Buildings | NVANZ Elevators",
  "description": "Explore NVANZ commercial elevators for offices, apartments, hotels and hospitals. Discover reliable passenger and goods lift solutions for modern buildings.",
  "isPartOf": {
    "@id": "https://nvanzelevators.com/#website"
  },
  "about": {
    "@type": "Thing",
    "name": "Commercial Elevators"
  },
  "mainEntity": {
    "@type": "ItemList",
    "name": "NVANZ Commercial Elevator Solutions",
    "itemListOrder": "https://schema.org/ItemListUnordered",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Passenger Elevators"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Office Elevators"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Apartment Elevators"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Hotel Elevators"
      },
      {
        "@type": "ListItem",
        "position": 5,
        "name": "Hospital Elevators"
      },
      {
        "@type": "ListItem",
        "position": 6,
        "name": "Goods and Service Elevators"
      },
      {
        "@type": "ListItem",
        "position": 7,
        "name": "Car Parking Elevators"
      }
    ]
  }
}

            )}
          </script>
        
        
        </Helmet>
        <div className="bg-[linear-gradient(135deg,#0D0B09_0%,#261B0A_100%)] py-[30px]">
            <div className="w-[90%] mx-auto flex flex-wrap justify-center   gap-[30px]">

                {
                    commercialElevatorContent?.map((data,index)=>(

                      <div
  key={index}
  className="
    group
    border-[2px] flex min-w-0 flex-col justify-between items-start
    border-[#E9A60F80]
    w-full max-w-[400px] h-[420px]
    rounded-[20px] p-[20px]
    transition-all duration-500
    ease-[cubic-bezier(0.16,1,0.3,1)]
    hover:-translate-y-2
    hover:border-[#E9A60F]
    hover:shadow-[0_15px_45px_rgba(233,166,15,0.15),0_0_70px_rgba(233,166,15,0.10)]
  "
>
  <div
    className="
      w-full h-auto aspect-[83/52]
      rounded-[8px]
      border-[2px] border-dashed border-[#E9A60F80]
      overflow-hidden flex items-center justify-center
      transition-all duration-500
      group-hover:border-[#E9A60F]
      sm:h-[220px] sm:aspect-auto
    "
  >
    <img
      src={data?.images[0]}
      alt={`${data?.title ?? "Commercial"} elevator`}
      title={`${data?.title ?? "Commercial"} elevator`}
      className="w-full h-full object-cover rounded-[8px]"
    />
  </div>

  <p className="text-[clamp(2rem,7.2vw,46px)] text-white font-bebas">
    {data?.title}
  </p>

  <button
    onClick={() => navigate("/contact-us/")}
    className="text-[#E9A60F] px-[20px] py-[5px] inline-block font-bold font-inter border-[1px] border-[#E9A60F] rounded-full cursor-pointer"
  >
    Book →
  </button>
</div>

                    ))
                }

              
            </div>

        </div>
        </>
    )
}

export default CommercialElevatorSection2

