import { useEffect, useState } from "react";

/* ------------------------------ Configuration ------------------------------ */

const MOVE_MS = 1400;
const EASE = "cubic-bezier(0.65, 0, 0.35, 1)";

const REFLECTION_RATIO = 0.45;
const REFLECTION_GAP = "1px";

const KEYFRAMES = `
@keyframes heroSlideIn {
    from {
        transform: translate3d(160%, 0, 0);
    }
    to {
        transform: translate3d(0, 0, 0);
    }
}

@keyframes heroSlideOut {
    0% {
        transform: translate3d(0, 0, 0);
        opacity: 1;
    }
    70% {
        opacity: 0;
    }
    100% {
        transform: translate3d(-250%, 0, 0);
        opacity: 0;
    }
}

@keyframes heroFadeIn {
    from {
        opacity: 0;
    }
    to {
        opacity: 1;
    }
}

@keyframes heroFadeOut {
    from {
        opacity: 1;
    }
    to {
        opacity: 0;
    }
}
`;

const REFLECTION_MASK =
    "linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, transparent 85%)";

const getAnimation = (role, reduced) => {
    const name = reduced
        ? role === "in"
            ? "heroFadeIn"
            : "heroFadeOut"
        : role === "in"
            ? "heroSlideIn"
            : "heroSlideOut";

    return `${name} ${MOVE_MS}ms ${EASE} both`;
};

/* -------------------------------- Component -------------------------------- */

const HeroImageCarousel = ({
    activeSrc,
    activeAlt = "",
    activeKey,
}) => {
    const [slides, setSlides] = useState(() => ({
        current: {
            uid: 0,
            activeKey,
            src: activeSrc,
            alt: activeAlt,
        },
        leaving: null,
    }));

    const [reduced, setReduced] = useState(
    () =>
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
);

    // Respect reduced-motion preferences.
    useEffect(() => {
        const mediaQuery = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        setReduced(mediaQuery.matches);

        const handleChange = (event) => {
            setReduced(event.matches);
        };

        mediaQuery.addEventListener?.("change", handleChange);

        return () => {
            mediaQuery.removeEventListener?.("change", handleChange);
        };
    }, []);

    // Change slides only when the active product changes.
    useEffect(() => {
        setSlides((previous) => {
            if (
                previous.current.activeKey === activeKey &&
                previous.current.src === activeSrc
            ) {
                return previous;
            }

            return {
                current: {
                    uid: previous.current.uid + 1,
                    activeKey,
                    src: activeSrc,
                    alt: activeAlt,
                },
                leaving: previous.current,
            };
        });
    }, [activeKey, activeSrc, activeAlt]);

    // Remove the previous slide after its animation completes.
    const leavingUid = slides.leaving?.uid;

    useEffect(() => {
        if (leavingUid === undefined) return;

        const timeoutId = window.setTimeout(() => {
            setSlides((previous) =>
                previous.leaving?.uid === leavingUid
                    ? { ...previous, leaving: null }
                    : previous
            );
        }, MOVE_MS + 100);

        return () => window.clearTimeout(timeoutId);
    }, [leavingUid]);

    // Prepare only the slides that need to be rendered.
    const rendered = [];

    if (slides.leaving?.src) {
        rendered.push({
            ...slides.leaving,
            role: "out",
        });
    }

    if (slides.current.src) {
        rendered.push({
            ...slides.current,
            role: "in",
        });
    }

    if (rendered.length === 0) return null;

    return (
        <div
            aria-hidden="true"
            className="
                pointer-events-none
                absolute
                right-[4%]
                top-[10px]
                -z-10
                h-[calc(60%-10px)]
                w-[68%]
                sm:w-[52%]
                md:w-[44%]
                lg:w-[38%]
            "
        >
            <style>{KEYFRAMES}</style>

            {rendered.map(({ uid, src, alt, role }) => {
                const isCurrent = role === "in";

                return (
                    <div
                        key={uid}
                        className="absolute inset-0"
                        style={{
                            animation: getAnimation(role, reduced),
                           willChange: "auto",
                        }}
                    >
                        {/* Main elevator image */}
                        <img
                            src={src}
                            alt={alt || "NVANZ home elevator"}
                            title={alt || "NVANZ home elevator"}
                            loading={isCurrent ? "eager" : "lazy"}
                            fetchPriority={
                                isCurrent && !slides.leaving?.src
                                    ? "high"
                                    : "auto"
                            }
                            decoding="async"
                            draggable={false}
                            className="
                                block
                                h-full
                                w-full
                                object-contain
                                object-bottom
                            "
                        />

                        {/* Mirror reflection */}
                        <div
                            className="
                                absolute
                                left-0
                                w-full
                                overflow-hidden
                                opacity-50
                            "
                            style={{
                                top: `calc(100% + ${REFLECTION_GAP})`,
                                height: `${REFLECTION_RATIO * 100}%`,
                                WebkitMaskImage: REFLECTION_MASK,
                                maskImage: REFLECTION_MASK,
                            }}
                        >
                            <img
                                src={src}
                                alt=""
                                aria-hidden="true"
                                loading="lazy"
                                decoding="async"
                                draggable={false}
                                className="
                                    block
                                    w-full
                                    -scale-y-100
                                    object-contain
                                    object-bottom
                                "
                                style={{
                                    height: `${100 / REFLECTION_RATIO}%`,
                                }}
                            />
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default HeroImageCarousel;