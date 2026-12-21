import { useEffect, useRef, useState } from "react"
import images from "../assets/Images"

const DURATION = 1600 // ms: increase to open more slowly

const ElevatorIntro = () => {
    const [isVisible, setIsVisible] = useState(
    () => !window.matchMedia("(max-width: 767px), (prefers-reduced-motion: reduce)").matches
)
    const [isReady, setIsReady] = useState(false)
    const loadedCount = useRef(0)

    const handleImageDone = () => {
        loadedCount.current += 1
        if (loadedCount.current >= 2) setIsReady(true)
    }

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            const timeout = window.setTimeout(() => setIsVisible(false), 50)
            return () => window.clearTimeout(timeout)
        }

        // start anyway if the images are very slow
        const fallback = window.setTimeout(() => setIsReady(true), 2500)
        return () => window.clearTimeout(fallback)
    }, [])

    useEffect(() => {
        if (!isReady) return

        // safety net in case animationend never fires
        const timeout = window.setTimeout(() => setIsVisible(false), DURATION + 800)
        return () => window.clearTimeout(timeout)
    }, [isReady])

    useEffect(() => {
    if (!isVisible) return
    const fallback = window.setTimeout(() => setIsReady(true), 2500)
    return () => window.clearTimeout(fallback)
}, [isVisible])



    const animationStyle = {
        animationDuration: `${DURATION}ms`,
        animationPlayState: isReady ? "running" : "paused",
    }

    return (
        <div className="fixed inset-0 z-[100] overflow-hidden" aria-hidden="true">
            <div
                style={animationStyle}
                onAnimationEnd={() => setIsVisible(false)}
                className="absolute inset-y-0 left-0 z-10 w-1/2 overflow-hidden origin-left bg-[#d89b0e] shadow-[inset_-12px_0_24px_rgba(20,18,16,0.12)] animate-elevator-door-left motion-reduce:animate-none"
            >
                <img
                    src={images?.leftDoor2}
                    alt=""
                    onLoad={handleImageDone}
                    onError={handleImageDone}
                    className="block h-full w-full object-cover object-right"
                />
            </div>

            <div
                style={animationStyle}
                className="absolute inset-y-0 right-0 z-10 w-1/2 overflow-hidden origin-right bg-[#d89b0e] shadow-[inset_12px_0_24px_rgba(20,18,16,0.12)] animate-elevator-door-right motion-reduce:animate-none"
            >
                <img
                    src={images?.rightDoor2}
                    alt=""
                    onLoad={handleImageDone}
                    onError={handleImageDone}
                    className="block h-full w-full object-cover object-left"
                />
            </div>

            <div
                style={animationStyle}
                className="absolute inset-y-0 left-1/2 z-10 w-[1px] -translate-x-1/2 bg-[#141210]/50 animate-elevator-line motion-reduce:animate-none"
            />
        </div>
    )
}

export default ElevatorIntro