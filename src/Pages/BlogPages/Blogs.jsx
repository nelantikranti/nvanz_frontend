
import images from "../../assets/Images"
import BlogMainSection2 from "../../Components/BlogsComponents/BlogMainSection2"
import BlogHeroSection from "../../Components/BlogsComponents/BlogsHeroSection"
import BlogCard from "../../Components/BlogsComponents/BlogCard"
import { blogArticles } from "../../Content/blogDummyData"
import { Helmet } from "react-helmet-async"

const Blogs=()=>{
    return(

        <>

          <Helmet>
                  <title> Home Elevator Blogs & Guides | NVANZ Elevators  </title>
                
                  <meta
                    name="description"
                    content="Explore expert home elevator blogs, maintenance tips, elevator technologies, safety guides and buying advice from the NVANZ Elevators team."
                  />
                
                  <link
                    rel="canonical"
                    href="https://nvanzelevators.com/blogs/"
                  />
                
                  <meta
                    name="robots"
                    content="index, follow, max-image-preview:large"
                  />
                
                
                  <meta
                  name="keywords"
                  content="Technical elevators, Home elevator guides, Residential elevator information, Home lift maintenance tips, Home elevator technology, Elevator safety tips"
                /> 
                
                
                  <meta property="og:type" content="website" />
                  <meta property="og:title" content="Home Elevator Blogs & Guides | NVANZ Elevators" />
                
                  <meta
                    property="og:description"
                    content="Explore expert home elevator blogs, maintenance tips, elevator technologies, safety guides and buying advice from the NVANZ Elevators team."
                  />
                
                  <meta property="og:url" content="https://nvanzelevators.com/blogs/" />
                
                  <meta
                    property="og:image"
                    content="https://nvanzelevators.com/assets/blog3HeroImg.webp"
                  />
                
                  <meta property="og:image:width" content="1200" />
                  <meta property="og:image:height" content="630" />
                  <meta property="og:image:alt" content="Modern NVANZ home elevator interior" />
                  <meta property="og:site_name" content="NVANZ Elevators" />
                  <meta property="og:locale" content="en_IN" />
                
                  <meta name="twitter:card" content="summary_large_image" />
                  <meta name="twitter:title" content="Home Elevator Blogs & Guides | NVANZ Elevators" />
                
                  <meta
                    name="twitter:description"
                    content="Explore home elevator technology, maintenance, safety and buying guides from NVANZ Elevators."
                  />
                
                  <meta
                    name="twitter:image"
                    content="https://nvanzelevators.com/assets/home-elevator-maintenance-tips.webp"
                  />
                
                <meta name="twitter:image:alt" content="Modern NVANZ home elevator interior" />
                  <meta property="og:locale" content="en_IN" />
                
                  {/* Organization Schema */}
                  <script type="application/ld+json">
                    {JSON.stringify(
                     {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "name": "Home Elevator Blogs and Guides",
  "description": "Explore home elevator technology, maintenance, safety and buying guides from NVANZ Elevators.",
  "url": "https://nvanzelevators.com/blogs/",
  "isPartOf": {
    "@type": "WebSite",
    "name": "NVANZ Elevators",
    "url": "https://nvanzelevators.com/"
  },
  "mainEntity": {
    "@type": "ItemList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "url": "https://nvanzelevators.com/blog/wheelchair-accessible-elevator-buying-guide/",
        "name": "Wheelchair Accessible Elevator: A Simple Buying Guide"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "url": "https://nvanzelevators.com/blog/elevator-maintenance-tips/",
        "name": "Why Is Regular Home Elevator Maintenance Important?"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "url": "https://nvanzelevators.com/blog/hydraulic-home-elevator-works/",
        "name": "What Is a Hydraulic Home Elevator?"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "url": "https://nvanzelevators.com/blog/flat-belt-vs-steel-rope-elevators-difference/",
        "name": "What Is a Flat Belt Elevator?"
      }
    ]
  }
}        
                    )}
                  </script>
                
                  
                
                </Helmet>

                
         <div>
        <BlogHeroSection
            backgroundImage={images?.BlogImgMain}
            imageAlt="NVANZ blog articles about home and commercial elevators"
            title="BLOGS"
            badge="BLOGS"
        />

   <BlogMainSection2/>
        <section className="bg-[linear-gradient(135deg,#0D0B09_0%,#261B0A_100%)] py-12 sm:py-16">
            <div className="mx-auto w-[90%] max-w-7xl">
                <div className="mb-8">
                    <p className="font-inter text-[12px] font-bold uppercase tracking-[0.18em] text-[#E9A60F]">
                        From the NVANZ team
                    </p>
                    <h2 className="mt-2 font-bebas text-[44px] leading-none text-white sm:text-[56px]">
                        LATEST ARTICLES
                    </h2>
                </div>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {blogArticles.map((article) => (
                        <BlogCard key={article.id} data={article} />
                    ))}
                </div>
            </div>
        </section>
       </div>
        
        </>
      
    )
}

export default Blogs