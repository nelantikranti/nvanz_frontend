import Button from "../../Components/Buttons/Button"
import BannerSection from "../../Components/ProductsComponents/BannerSection"
import CommercialElevatorSection2 from "../../Components/ProductsComponents/CommercialElevatorSection2"
import { Helmet } from "react-helmet-async"
const CommercialPage=()=>{
    const data={
        heading:"COMMERCIAL ELEVATORS",
        desc:"Each one is planned around your space, your needs, and your safety.",
        capsuleText:"PRODUCT · COMMERCIAL ELEVATORS"
    }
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
            href="https://www.nvanzelevators.com/commercial-elevator-products/"
          />
        
          <meta
            name="robots"
            content="index, follow, max-image-preview:large"
          />
        
        
          <meta
          name="keywords"
          content="commercial elevators , commercial elevator manufacturers, commercial lifts, commercial passenger elevators , commercial elevator solutions"
        />
        
        
          <meta property="og:type" content="website" />
          <meta property="og:title" content="Commercial Elevators for Buildings | NVANZ Elevators" />
        
         <meta property="og:description" content="Explore NVANZ commercial elevators for offices, apartments, hotels and hospitals. Discover reliable passenger and goods lift solutions for modern buildings." />
        
          <meta property="og:url" content="https://nvanzelevators.com/commercial-elevator-products" />
        
          <meta property="og:image" content="https://nvanzelevators.com/assets/commercial-elevator-solutions.webp" />
        
        <meta property="og:image:alt" content="Commercial elevator solutions for modern buildings by NVANZ" />   


          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
         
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
  "@id": "https://nvanzelevators.com/commercial-elevator-products#webpage",
  "url": "https://nvanzelevators.com/commercial-elevator-products",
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

         <div>
            <BannerSection content={data} />
            <CommercialElevatorSection2/>
        </div>
        </>
       

    )
}

export default CommercialPage