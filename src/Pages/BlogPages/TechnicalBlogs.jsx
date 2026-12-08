import { Helmet } from "react-helmet-async"
import images from "../../assets/Images"
import BlogCard from "../../Components/BlogsComponents/BlogCard"
import BlogHeroSection from "../../Components/BlogsComponents/BlogsHeroSection"
import { blogArticles } from "../../Content/blogDummyData"

const TechnicalBlogs=()=>{
    const technicalArticles = blogArticles.filter((article) => article.type === "technical")

    return(

        <>

     
           <Helmet>
                          <title>Technical Elevator Blogs & Guides | NVANZ Elevators</title>
                        
                          <meta
                            name="description"
                            content="Explore technical elevator blogs by NVANZ Elevators. Learn about hydraulic lifts, flat belt technology, elevator systems, engineering and maintenance."
                          />
                        
                          <link
                            rel="canonical"
                            href="https://nvanzelevators.com/blogs/technical/"
                          />
                        
                          <meta
                            name="robots"
                            content="index, follow, max-image-preview:large"
                          />
                        
                        
                          <meta
                          name="keywords"
                          content=" Technical elevators, hydraulic elevator working principle, hydraulic lift mechanism, hydraulic elevator components , hydraulic lift installation ,"
                        /> 
                        
                        
                          <meta property="og:type" content="website" />
                          <meta property="og:title" content="Technical Blogs on Home Elevators | NVANZ" />
                        
                          <meta
                            property="og:description"
                            content="Learn how hydraulic and flat belt home elevators work. Read simple technical guides on lift mechanisms, components and maintenance from NVANZ Elevators."
                          />
                        
                          <meta property="og:url" content="https://nvanzelevators.com/blogs/technical/" />
                        
                          <meta
                            property="og:image"
                            content="https://nvanzelevators.com/assets/wheelchair-accessible-home-elevator.webp"
                          />
                        
                          <meta property="og:image:width" content="1200" />
                          <meta property="og:image:height" content="630" />
                          <meta property="og:image:alt" content="Technical home elevator blogs by NVANZ Elevators" />
                          <meta property="og:site_name" content="NVANZ Elevators" />
                          <meta property="og:locale" content="en_IN" />
                        
                          <meta name="twitter:card" content="summary_large_image" />
                          <meta name="twitter:title" content="Technical Blogs on Home Elevators | NVANZ" />
                        
                          <meta
                            name="twitter:description"
                            content="Learn how hydraulic and flat belt home elevators work. Read simple technical guides on lift mechanisms, components and maintenance from NVANZ Elevators."
                          />
                        
                          <meta
                            name="twitter:image"
                            content="https://nvanzelevators.com/assets/wheelchair-accessible-home-elevator.webp"
                          />
                        
                        <meta name="twitter:image:alt" content="Technical home elevator blogs by NVANZ Elevators" />
                          <meta property="og:locale" content="en_IN" />
                        
                          {/* Organization Schema */}
                          <script type="application/ld+json">
                            {JSON.stringify(
                      {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://nvanzelevators.com/blogs/technical/#webpage",
      "url": "https://nvanzelevators.com/blogs/technical/",
      "name": "Non-Technical Elevator Blogs & Guides | NVANZ Elevators",
      "description": "Explore technical elevator blogs covering hydraulic lifts, flat belt technology, elevator engineering and residential elevator systems.",
      "isPartOf": {
        "@id": "https://nvanzelevators.com/#website"
      },
      "mainEntity": {
        "@id": "https://nvanzelevators.com/blogs/technical/#articles"
      },
      "breadcrumb": {
        "@id": "https://nvanzelevators.com/blogs/technical/#breadcrumb"
      }
    },
    {
      "@type": "ItemList",
      "@id": "https://nvanzelevators.com/blogs/technical/#articles",
      "name": "Non-Technical Elevator Articles",
      "itemListOrder": "https://schema.org/ItemListOrderAscending",
      "numberOfItems": 2,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "url": "https://nvanzelevators.com/blog/hydraulic-home-elevator-works/",
          "name": "What Is a Hydraulic Home Elevator?"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "url": "https://nvanzelevators.com/blog/flat-belt-vs-steel-rope-elevators-difference/",
          "name": "What Is a Flat Belt Elevator?"
        }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://nvanzelevators.com/blogs/technical/#breadcrumb",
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
          "name": "Technical Blogs",
          "item": "https://nvanzelevators.com/blogs/technical/"
        }
      ]
    }
  ]
}
                            )}
                          </script>
        
                        
                          
                        
                        </Helmet>

 <main>
            <BlogHeroSection
                backgroundImage={images?.BlogImg1}
                imageAlt="Elevator engineering and technical articles from NVANZ"
                title="TECHNICAL"
                badge="BLOGS · TECHNICAL"
                titleSize="text-[64px] sm:text-[96px]"
            />
            <section className="bg-[linear-gradient(135deg,#0D0B09_0%,#261B0A_100%)] py-12 sm:py-16">
                <div className="mx-auto w-[90%] max-w-7xl">
                    <div className="mb-8 max-w-2xl">
                        <p className="font-inter text-[12px] font-bold uppercase tracking-[0.18em] text-[#E9A60F]">
                            Knowledge &amp; engineering
                        </p>
                        <h2 className="mt-2 font-bebas text-[42px] leading-none text-white sm:text-[54px]">
                            ALL TECHNICAL BLOGS
                        </h2>
                    </div>
                    {technicalArticles.length > 0 ? (
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                            {technicalArticles.map((article) => (
                                <BlogCard key={article.id} data={article} />
                            ))}
                        </div>
                    ) : (
                        <p className="rounded-xl border border-white/10 bg-white/5 p-6 font-inter text-[#D8D2C6]">
                            Technical articles will be available here soon.
                        </p>
                    )}
                </div>
            </section>
        </main>

        </>
       
    )
}

export default TechnicalBlogs