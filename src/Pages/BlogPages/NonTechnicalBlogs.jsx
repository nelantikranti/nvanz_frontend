import { Helmet } from "react-helmet-async"
import images from "../../assets/Images"
import BlogCard from "../../Components/BlogsComponents/BlogCard"
import BlogHeroSection from "../../Components/BlogsComponents/BlogsHeroSection"
import { blogArticles } from "../../Content/blogDummyData"

const NonTechnicalBlogs=()=>{
    const nonTechnicalArticles = blogArticles.filter((article) => article.type === "non-technical")

    return(

        <>



           <Helmet>
                  <title>Non-Technical Blogs on Home Elevators | NVANZ </title>
                
                  <meta
                    name="description"
                    content="Explore informative non-technical blogs by NVANZ Elevators covering home elevator benefits, safety, maintenance, design ideas and solutions for modern homes."
                  />
                
                  <link
                    rel="canonical"
                    href="https://nvanzelevators.com/blogs/non-technical/"
                  />
                
                  <meta
                    name="robots"
                    content="index, follow, max-image-preview:large"
                  />
                
                
                  <meta
                  name="keywords"
                  content="hydraulic home elevator ,hydraulic elevator working principle ,hydraulic lift mechanism ,hydraulic elevator components,hydraulic lift installation     "
                /> 
                
                
                  <meta property="og:type" content="website" />
                  <meta property="og:title" content="Non-Technical Blogs on Home Elevators | NVANZ" />
                
                  <meta
                    property="og:description"
                    content="Explore informative blogs about home elevator benefits, safety, maintenance and design ideas from NVANZ Elevators."
                  />
                
                  <meta property="og:url" content="https://nvanzelevators.com/blogs/non-technical/" />
                
                  <meta
                    property="og:image"
                    content="https://nvanzelevators.com/assets/wheelchair-accessible-home-elevator.webp"
                  />
                
                  <meta property="og:image:width" content="1200" />
                  <meta property="og:image:height" content="630" />
                  <meta property="og:image:alt" content="Non-technical home elevator blogs by NVANZ Elevators" />
                  <meta property="og:site_name" content="NVANZ Elevators" />
                  <meta property="og:locale" content="en_IN" />
                
                  <meta name="twitter:card" content="summary_large_image" />
                  <meta name="twitter:title" content="Non-Technical Blogs on Home Elevators | NVANZ" />
                
                  <meta
                    name="twitter:description"
                    content="Explore informative blogs about home elevator benefits, safety, maintenance and design ideas from NVANZ Elevators."
                  />
                
                  <meta
                    name="twitter:image"
                    content="https://nvanzelevators.com/assets/wheelchair-accessible-home-elevator.webp"
                  />
                
                <meta name="twitter:image:alt" content="Non-technical home elevator blogs by NVANZ Elevators" />
                  <meta property="og:locale" content="en_IN" />
                
                  {/* Organization Schema */}
                  <script type="application/ld+json">
                    {JSON.stringify(
                {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": "https://nvanzelevators.com/blogs/non-technical/#webpage",
  "url": "https://nvanzelevators.com/blogs/non-technical/",
  "name": "Non-Technical Blogs on Home Elevators | NVANZ",
  "description": "Explore informative non-technical blogs by NVANZ Elevators covering home elevator benefits, safety, maintenance and design ideas.",
  "isPartOf": {
    "@type": "WebSite",
    "@id": "https://nvanzelevators.com/#website",
    "name": "NVANZ Elevators",
    "url": "https://nvanzelevators.com/"
  },
  "about": {
    "@type": "Thing",
    "name": "Home Elevators and Residential Mobility"
  },
  "inLanguage": "en-IN",
  "breadcrumb": {
    "@id": "https://nvanzelevators.com/blogs/non-technical/#breadcrumb"
  }
}

        
                    )}
                  </script>


                    <script type="application/ld+json">
                    {JSON.stringify(
                      {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://nvanzelevators.com/blogs/non-technical/#breadcrumb",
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
      "name": "Blogs",
      "item": "https://nvanzelevators.com/blogs/"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Non-Technical Blogs",
      "item": "https://nvanzelevators.com/blogs/non-technical/"
    }
  ]
}
                    )}
                  </script>
                
                  
                
                </Helmet>


         <main>
            <BlogHeroSection
                backgroundImage={images?.BlogImg2}
                imageAlt="Home elevator advice and lifestyle articles from NVANZ"
                title="NON-TECHNICAL"
                badge="BLOGS · NON-TECHNICAL"
                titleSize="text-[48px] sm:text-[82px]"
            />
            <section className="bg-[linear-gradient(135deg,#0D0B09_0%,#261B0A_100%)] py-12 sm:py-16">
                <div className="mx-auto w-[90%] max-w-7xl">
                    <div className="mb-8 max-w-2xl">
                        <p className="font-inter text-[12px] font-bold uppercase tracking-[0.18em] text-[#E9A60F]">
                            Ideas for everyday living
                        </p>
                        <h1 className="mt-2 font-bebas text-[42px] leading-none text-white sm:text-[54px]">
                            ALL NON-TECHNICAL BLOGS
                        </h1>
                    </div>
                    {nonTechnicalArticles.length > 0 ? (
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                            {nonTechnicalArticles.map((article) => (
                                <BlogCard key={article.id} data={article} />
                            ))}
                        </div>
                    ) : (
                        <p className="rounded-xl border border-white/10 bg-white/5 p-6 font-inter text-[#D8D2C6]">
                            Non-technical articles will be available here soon.
                        </p>
                    )}
                </div>
            </section>
        </main>
        
        
        </>
       
    )

}

export default NonTechnicalBlogs