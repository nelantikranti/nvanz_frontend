import { lazy, Suspense, useEffect, useRef } from "react"
import { useNavigate } from "react-router-dom"
import { Helmet } from "react-helmet-async"
import { contactDetails, faqQuestions } from "../Content/homeContent"
import HomePageHeroSectionNew from "../Components/HomeComponents/HomePageHeroSectionNew"
import images from "../assets/Images"

// Below-the-fold sections are split out of the first JavaScript download
const HomePageSection2 = lazy(() => import("../Components/HomeComponents/HomePageSection2"))
const HomePageSection3 = lazy(() => import("../Components/HomeComponents/HomePageSection3"))
const HomePageSection4 = lazy(() => import("../Components/HomeComponents/HomePageSection4"))
const HowItWorks = lazy(() => import("../Components/HomeComponents/HowItWorks"))
const CommonFAQ = lazy(() => import("../Components/CommonFAQ"))
const ContactCTASection = lazy(() => import("../Components/ContactCTASection"))

const REVEAL_SELECTOR =
    "h1, h2, h3, h4, h5, h6, p, button, a, li, article:not([data-scroll-reveal-ignore]), figure, table tr, img:not(.animate-elevator-door-left img):not(.animate-elevator-door-right img), [class*=\"rounded-\"][class*=\"border-\"]:not([data-scroll-reveal-ignore])"

const Home = () => {
    const pageRef = useRef(null)
    const belowFoldRef = useRef(null)
    const navigate = useNavigate()

    useEffect(() => {
        const page = pageRef.current
        const belowFold = belowFoldRef.current
        if (
            !page ||
            !belowFold ||
            window.matchMedia("(max-width: 767px), (prefers-reduced-motion: reduce)").matches ||
            !("IntersectionObserver" in window)
        ) {
            return
        }

        page.dataset.scrollRevealReady = "true"

        const observer = new IntersectionObserver(
            (entries, currentObserver) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.dataset.scrollRevealed = "true"
                        currentObserver.unobserve(entry.target)
                    }
                })
            },
            { threshold: 0.1, rootMargin: "0px 0px -48px 0px" }
        )

        const observeNew = (root) => {
            root.querySelectorAll(REVEAL_SELECTOR).forEach((element) => {
                if (element.dataset.scrollReveal) return
                element.dataset.scrollReveal = "true"
                observer.observe(element)
            })
        }

        observeNew(page)

        // Lazy sections appear after this effect runs, so watch for them
        const mutationObserver = new MutationObserver(() => observeNew(belowFold))
        mutationObserver.observe(belowFold, { childList: true, subtree: true })

        return () => {
            mutationObserver.disconnect()
            observer.disconnect()
            delete page.dataset.scrollRevealReady
            page.querySelectorAll("[data-scroll-reveal]").forEach((element) => {
                delete element.dataset.scrollReveal
                delete element.dataset.scrollRevealed
            })
        }
    }, [])

    return (
        <>
            <Helmet>
                <title>Premium Home Elevator Manufacturer in India | NVANZ Elevators</title>
                {/* <link rel="preload" as="image" href={images.signatureImg} fetchPriority="high" /> */}

                <meta name="description" content="Explore premium NVANZ home elevators: hydraulic, traction, MRL and panoramic lifts built for comfort, safety and modern living." />
                <meta name="robots" content="index, follow, max-image-preview:large" />
                <meta name="keywords" content="home elevator manufacturer, home elevators, residential elevators, home lifts, luxury home elevators" />

                <meta property="og:type" content="website" />
                <meta property="og:title" content="Premium Home Elevator Manufacturer in India | NVANZ Elevators" />
                <meta property="og:description" content="Explore premium home elevator solutions from NVANZ, including hydraulic, traction, MRL and panoramic elevators." />
                <meta property="og:url" content="https://nvanzelevators.com/" />
                <meta property="og:image" content="https://nvanzelevators.com/assets/luxury-home-elevators-nvanz-elevators.webp" />
                <meta property="og:image:width" content="1200" />
                <meta property="og:image:height" content="630" />
                <meta property="og:image:alt" content="Premium residential home elevators by NVANZ Elevators" />
                <meta property="og:site_name" content="NVANZ Elevators" />
                <meta property="og:locale" content="en_IN" />

                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Premium Home Elevator Manufacturer in India | NVANZ Elevators" />
                <meta name="twitter:description" content="Explore premium home elevator solutions from NVANZ, including hydraulic, traction, MRL and panoramic elevators." />
                <meta name="twitter:image" content="https://nvanzelevators.com/assets/luxury-home-elevators-nvanz-elevators.webp" />

                {/* Organization Schema */}
                <script type="application/ld+json">
                    {JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "Organization",
                        "@id": "https://nvanzelevators.com/#organization",
                        name: "NVANZ Elevators",
                        url: "https://nvanzelevators.com/",
                        logo: {
                            "@type": "ImageObject",
                            url: "https://nvanzelevators.com/NVANZLOGO.png"
                        },
                        description: "NVANZ Elevators provides premium residential elevator solutions, including hydraulic, traction, MRL and panoramic elevators.",
                        address: {
                            "@type": "PostalAddress",
                            streetAddress: "Appejay Business Center, Raj Bhavan Road",
                            addressLocality: "Hyderabad",
                            addressRegion: "Telangana",
                            postalCode: "500082",
                            addressCountry: "IN"
                        },
                        knowsAbout: [
                            "Home Elevators",
                            "Residential Elevators",
                            "Hydraulic Home Elevators",
                            "Traction Home Elevators",
                            "MRL Home Elevators",
                            "Panoramic Home Elevators"
                        ]
                    })}
                </script>

                <script type="application/ld+json">
                    {JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "WebSite",
                        "@id": "https://nvanzelevators.com/#website",
                        url: "https://nvanzelevators.com/",
                        name: "NVANZ Elevators",
                        publisher: { "@id": "https://nvanzelevators.com/#organization" },
                        inLanguage: "en-IN"
                    })}
                </script>
            </Helmet>

            <div ref={pageRef}>
                <HomePageHeroSectionNew />

                <div ref={belowFoldRef}>
                    <Suspense fallback={<div className="min-h-screen" />}>
                        <HomePageSection2 />
                        <HomePageSection3 />
                        <HomePageSection4 />
                        <HowItWorks />
                        <CommonFAQ
                            heading={faqQuestions?.heading}
                            questionsAndAns={faqQuestions?.questionsAndAns}
                        />
                        <ContactCTASection
                            onClick={() => navigate("/contact-us")}
                            onClick2={() => {
                                window.open(
                                    "https://wa.me/918978039911?text=Hello%2C%20I%20am%20interested%20in%20your%20services.",
                                    "_blank",
                                    "noopener,noreferrer"
                                )
                            }}
                            contact={contactDetails}
                        />
                    </Suspense>
                </div>
            </div>
        </>
    )
}

export default Home