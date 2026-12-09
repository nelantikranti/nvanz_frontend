

const BlogHeroSection = ({
    title = "BLOGS",
    badge = "BLOGS",
    backgroundImage,
    imageAlt = `${title} blog articles`,
    height = "h-[150px] sm:min-h-[420px]",
    titleSize = "text-[clamp(3rem,9vw,96px)]",
    left="left-[0px]"
}) => {
    return (
        <div
            className={`${height} relative isolate flex flex-col justify-center overflow-hidden bg-[#141210] bg-cover bg-center bg-no-repeat py-10 sm:py-12`}
        >
            {backgroundImage && (
                <img
                    src={backgroundImage}
                    alt={imageAlt}
                    title={imageAlt}
                    className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
                />
            )}
            <div className="mx-auto w-[90%]">

                <span className="inline-block max-w-full rounded-full border border-[#E9A60F] px-[10px] py-[5px] font-inter text-[11px] text-[#E9A60F]">
                    {badge}
                </span>

                <h1
                    className={`
                        m-0 mt-5 w-fit max-w-full p-0 leading-none
                        ${titleSize}
                        relative ${left}
                        font-bebas
                        text-transparent
                        [-webkit-text-stroke:1.5px_#E9A60F]
                        bg-[linear-gradient(110deg,transparent_35%,#E9A60F_45%,#FFF2C2_50%,#E9A60F_55%,transparent_65%)]
                        bg-[length:250%_100%]
                        bg-clip-text
                        animate-text-flash
                    `}
                >
                    {title}
                </h1>

            </div>
        </div>
    );
};

export default BlogHeroSection;
