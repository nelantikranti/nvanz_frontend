
import { useEffect, useRef, useState } from "react"
import images from "../assets/Images"

const logoPair = [images.LogoWhite, images.logo]
const marqueeLogos = Array.from({ length: 5 }, () => logoPair).flat()

const LogoAutoScroll = () => {
    const containerRef = useRef(null)
    const [isNearViewport, setIsNearViewport] = useState(
        () => typeof IntersectionObserver === "undefined"
    )

    useEffect(() => {
        if (isNearViewport) return

        const container = containerRef.current
        if (!container) return

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsNearViewport(true)
                    observer.disconnect()
                }
            },
            { rootMargin: "200px" }
        )

        observer.observe(container)
        return () => observer.disconnect()
    }, [isNearViewport])

    return(
        <div className=" mx-auto w-[90%] ">
            <div
                ref={containerRef}
                className="mt-[20px] h-[50px] overflow-hidden"
            >
                {isNearViewport && (
                    <div className="flex w-max animate-logo-marquee motion-reduce:animate-none">
                    {[0, 1].map((copy) => (
                        <div
                            className="flex shrink-0 items-center gap-[20px] pr-[20px]"
                            aria-hidden={copy === 1}
                            key={copy}
                        >
                            {marqueeLogos.map((logo, index) => (
                                <img
                                    className="h-[50px] w-[100px] shrink-0 object-contain"
                                    src={logo}
                                    alt="Nvanz Elevator Logo"
                                    title="Nvanz Elevator Logo"
                                    loading="lazy"
                                    decoding="async"
                                    key={`${copy}-${index}`}
                                />
                            ))}
                        </div>
                    ))}
                    </div>
                )}
            </div>

        </div>
    )
}

export default LogoAutoScroll