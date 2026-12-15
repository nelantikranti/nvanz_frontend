
import images from "../../assets/Images/index.js";
import aboutUsContent from "../../Content/aboutUsContent.js";
import AnimatedImageCard from "../AnimatedImageCard.jsx";
import Button from "../Buttons/Button.jsx";
import { useNavigate } from "react-router-dom";

import video from '../../../src/assets/Images/about-us-hero-section.mp4'


const AboutUsHeroSection = () => {

    const navigate = useNavigate();

    return(
        <div className="relative min-h-[calc(100svh-5rem)] w-full overflow-hidden bg-black md:h-[calc(100svh-5rem)]">
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "radial-gradient(50% 50% at 75% 45%, rgba(225, 159, 13, 0.35) 0%, rgba(233, 166, 15, 0) 100%)",
                }}
                aria-hidden="true"
            />
            <div className="absolute inset-0 grid place-items-center" aria-hidden="true">
                <span className="w-full select-none whitespace-nowrap text-center text-[min(520px,40vw)] font-[400] leading-none text-white/5 font-bebas">
                    NVANZ
                </span>
            </div>
            <div className="relative z-10 box-border h-full py-4 md:py-8">
               <div className="mx-auto flex h-full w-[90%] flex-col justify-center gap-6 md:flex-row md:items-center md:justify-between md:gap-8 lg:gap-10">

    <div className="min-w-0 md:flex-1">
        <span className="font-inter inline-block font-[700] text-[10px] text-[#E9A60F] px-[10px] py-[3px] border-[1px] border-[#E9A60F] rounded-full">
            {aboutUsContent?.hero?.subHeading}
        </span>

        {/* smaller heading on md, original size from lg */}
        <h1 className="font-bebas mt-[20px] break-words leading-[1] text-white text-[clamp(32px,7vw,104px)] md:text-[clamp(32px,5vw,64px)] lg:text-[clamp(32px,7vw,104px)]">
            {aboutUsContent?.hero?.heading}<br />
            <span className="text-[#E9A60F]">{aboutUsContent?.hero?.highlightedHeading}</span>
        </h1>

        <p className="mt-[10px] w-full max-w-[520px] font-inter text-[clamp(14px,1.3vw,19px)] text-[#D8D2C6] lg:mt-[24px]">
            {aboutUsContent?.hero?.description}
        </p>

        {/* wrap buttons instead of forcing one row */}
        <div className="mt-[10px] flex flex-col items-start gap-[10px] md:mt-[20px] md:flex-row md:flex-wrap md:gap-[12px] lg:mt-[30px] lg:gap-[20px]">
            <Button
                onClick={() => {
                    window.open(
                        "https://wa.me/918978039911?text=Hello%2C%20I%20am%20interested%20in%20your%20services.",
                        "_blank",
                        "noopener,noreferrer"
                    );
                }}
                borderColor="#FFFFFF"
                bgColor="#FFFFFF"
                textColor="#141210"
                hoverBgColor="#E9A60F"
                hoverTextColor="#141210"
                text={aboutUsContent?.hero?.btnText1}
            />

            <Button
                onClick={() => navigate("/products")}
                borderColor="#FFFFFF"
                textColor="#FFFFFF"
                hoverBgColor="#FFFFFF"
                hoverTextColor="#141210"
                text={aboutUsContent?.hero?.btnText2}
            />
        </div>
    </div>

    {/* narrower video on md, 380px from lg */}
    <div className="mx-auto w-full max-w-[380px] md:mx-0 md:h-full md:w-[280px] md:shrink-0 lg:w-[380px]">
        <video
            src={video}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="aspect-[4/3] h-auto w-full rounded-[10px] border-[2px] border-[#E9A60F] object-cover transition-transform duration-700 ease-in-out hover:-translate-y-3 md:aspect-auto md:h-full lg:rounded-[20px]"
            aria-label="NVANZ luxury elevator showcase video"
        />
    </div>
</div>

                <div>

                </div>
                
            </div>
        </div>
    )
}
export default AboutUsHeroSection