import { Helmet } from "react-helmet-async"
import images from "../../assets/Images"
import BannerSection from "../../Components/ProductsComponents/BannerSection"
import ProductPageSection2 from "../../Components/ProductsComponents/ProductPageSection2"


const ProductPage=()=>{
    const data={
        heading:"PRODUCT",
        desc:"Each one is planned around your space, your needs, and your safety.",
        capsuleText:"PRODUCT"
    }

    return(

        <>

        
           <Helmet>
          <title> Home Elevators & Residential Lifts | NVANZ Elevators  </title>
        
          <meta
            name="description"
            content="Explore premium home elevators by NVANZ. Discover modern residential lifts with advanced safety, elegant designs and reliable solutions for your home. "
          />
        
          <link
            rel="canonical"
            href="https://nvanzelevators.com/products/"
          />
        
          <meta
            name="robots"
            content="index, follow, max-image-preview:large"
          />
        
        
          <meta
          name="keywords"
          content="Home Elevators ,Residential elevators ,Home lifts  ,Residential lifts, Home elevator models,Luxury home elevators, Home elevator manufacturer, Modern home elevators, Home elevator solutions  "
        /> 
        
        
          <meta property="og:type" content="website" />
          <meta property="og:title" content="Home Elevators & Residential Lifts | NVANZ Elevators" />
        
          <meta
            property="og:description"
            content="Explore premium home elevators by NVANZ. Discover modern residential lifts with advanced safety, elegant designs and reliable solutions for your home."
          />
        
          <meta property="og:url" content="https://nvanzelevators.com/products/" />
        
          <meta
            property="og:image"
            content="https://nvanzelevators.com/assets/product-page-banner-img.webp"
          />
        
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta property="og:image:alt" content="NVANZ premium home elevator collection" />
          <meta property="og:site_name" content="NVANZ Elevators" />
          <meta property="og:locale" content="en_IN" />
        
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content="Home Elevators & Residential Lifts | NVANZ Elevators" />
        
          <meta
            name="twitter:description"
            content="Explore premium home elevators by NVANZ. Discover modern residential lifts with advanced safety, elegant designs and reliable solutions for your home."
          />
        
          <meta
            name="twitter:image"
            content="https://nvanzelevators.com/assets/product-page-banner-img.webp"
          />
        
        <meta name="twitter:image:alt" content="NVANZ premium home elevator collection" />
          <meta property="og:locale" content="en_IN" />
        
          {/* Organization Schema */}
          <script type="application/ld+json">
            {JSON.stringify(
               {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://nvanzelevators.com/products/#webpage",
      "url": "https://nvanzelevators.com/products/",
      "name": "Home Elevators & Residential Lifts | NVANZ Elevators",
      "description": "Explore premium home elevators by NVANZ. Discover modern residential lifts with advanced safety, elegant designs and reliable solutions for your home.",
      "isPartOf": {
        "@id": "https://nvanzelevators.com/#website"
      },
      "mainEntity": {
        "@id": "https://nvanzelevators.com/products/#product-list"
      },
      "breadcrumb": {
        "@id": "https://nvanzelevators.com/products/#breadcrumb"
      }
    },
    {
      "@type": "ItemList",
      "@id": "https://nvanzelevators.com/products/#product-list",
      "name": "NVANZ Home Elevator Models",
      "itemListOrder": "https://schema.org/ItemListOrderAscending",
      "numberOfItems": 3,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "url": "https://nvanzelevators.com/products/signature-traction-1101/",
          "name": "Signature 1101 Home Elevator"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "url": "https://nvanzelevators.com/products/prestige-mrl-rope-elevator-1110/",
          "name": "Prestige MRL Rope Home Elevator 1110"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "url": "https://nvanzelevators.com/products/prestige-mrl-flat-belt-elevator-1110/",
          "name": "Prestige MRL Flat Belt Home Elevator 1110"
        }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://nvanzelevators.com/products/#breadcrumb",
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
  ]
}

            )}
          </script>
        
          
        
        </Helmet>

         <div>
<BannerSection  content={data} backgroundImage={images?.productBannerImg} alt="Product Page Banner Img" imageFit="cover"/>

<ProductPageSection2/>
        </div>
        
        </>
       )
}

export default ProductPage