import BannerSection from "../../Components/ProductsComponents/BannerSection"
import HomeElevatorSection2 from "../../Components/ProductsComponents/HomeElevatorSection2"

import { Helmet } from "react-helmet-async"
const HomeElevator=()=>{

     const data={
        heading:"HOME ELEVATORS",
        desc:"Each one is planned around your space, your needs, and your safety.",
        capsuleText:"PRODUCT · HOME ELEVATORS"
    }

    return(
        <>
               
       <Helmet>
  <title>Home Elevators for Modern Homes | Explore NVANZ Models</title>

  <meta
    name="description"
    content="Explore NVANZ home elevators featuring premium residential lift models, advanced technology and elegant designs. Find the right elevator for your home. "
  />

  <link
    rel="canonical"
    href="https://nvanzelevators.com/home-elevator-products/"
  />

  <meta
    name="robots"
    content="index, follow, max-image-preview:large"
  />


  <meta
  name="keywords"
  content="Home Elevator Models , Home Elevators, Residential Elevators, Home Elevator Types, Home Lifts"
/>


  <meta property="og:type" content="website" />
  <meta property="og:title" content="Home Elevator Models & Types in India | NVANZ" />

  <meta
    property="og:description"
    content="Explore NVANZ home elevators featuring premium residential lift models, advanced technology and elegant designs."
  />

  <meta property="og:url" content="https://nvanzelevators.com/home-elevator-products/" />

  <meta
    property="og:image"
    content="https://nvanzelevators.com/assets/nvanz-panorama-circular-glass-home-elevator-1805.webp"
  />

  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="NVANZ premium home elevator product collection" />
  <meta property="og:site_name" content="NVANZ Elevators" />
  <meta property="og:locale" content="en_IN" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Home Elevator Models & Types in India | NVANZ" />

  <meta
    name="twitter:description"
    content="Explore NVANZ home elevators featuring premium residential lift models and elegant designs."
  />

  <meta
    name="twitter:image"
    content="https://nvanzelevators.com/assets/nvanz-panorama-circular-glass-home-elevator-1805.webp"
  />

  <meta property="og:locale" content="en_IN" />

  <meta
  name="twitter:image:alt"
  content="NVANZ premium home elevator product collection"
/>


  {/* CollectionPage Schema */}
  <script type="application/ld+json">
    {JSON.stringify(
       {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": "https://nvanzelevators.com/home-elevator-products/#webpage",
  "url": "https://nvanzelevators.com/home-elevator-products/",
  "name": "Home Elevator Models & Types in India | NVANZ",
  "description": "Explore NVANZ home elevators featuring premium residential lift models, advanced technology and elegant designs.",
  "isPartOf": {
    "@type": "WebSite",
    "@id": "https://nvanzelevators.com/#website",
    "name": "NVANZ Elevators",
    "url": "https://nvanzelevators.com/"
  },
  "mainEntity": {
    "@type": "ItemList",
    "name": "NVANZ Home Elevator Models",
    "itemListOrder": "https://schema.org/ItemListOrderAscending",
    "numberOfItems": 4,
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Signature 1101",
        "url": "https://nvanzelevators.com/products/signature-traction-1101/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Prestige MRL Rope Home Elevator 1110",
        "url": "https://nvanzelevators.com/products/prestige-mrl-rope-elevator-1110/"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Prestige MRL Flat Belt Home Elevator 1110",
        "url": "https://nvanzelevators.com/products/prestige-mrl-flat-belt-elevator-1110/"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Panorama Circular Elevator 1805",
        "url": "https://nvanzelevators.com/products/panorama-circular-elevator-1805/"
      }
    ]
  }
}

    )}
  </script>

    <script type="application/ld+json">
    {JSON.stringify(
        {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://nvanzelevators.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Products",
      "item": "https://nvanzelevators.com/products/"
    }
  ]
}

)}
  </script>


</Helmet>



        <div>
<BannerSection content={data}/>
<HomeElevatorSection2/>
        </div>
        </>
    )
}

export default HomeElevator