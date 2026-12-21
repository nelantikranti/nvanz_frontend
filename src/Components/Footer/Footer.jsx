import { useEffect, useRef, useState } from "react"
import images from "../../assets/Images"
import { FiYoutube } from "react-icons/fi"
import { FaFacebook, FaInstagram } from "react-icons/fa"
import { CiLinkedin } from "react-icons/ci"

import { useNavigate } from "react-router-dom"

const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about-us" },
    { name: "Product", href: "/products" },
    { name: "Projects / Case Studies", href: "/" },
    { name: "Blog", href: "/blogs" },
    { name: "Contact Us", href: "/contact-us" },
]

const elevators = [
    
    {
        name:"Signature Traction Elevator (1101)",
        href:"/products/signature-traction-1101"
    },
    {
        name:"Prestige MRL Elevator (1110)",
        href:"/products/prestige-mrl-rope-elevator-1110"
    },
    {
        name:"Ground Hydraulic Elevator (1506)",
        href:"/products/ground-hydraulic-elevator-1506"
    },
    {
        name:"Panorama 360° Circular Elevator (1805)",
        href:"/products/panorama-circular-elevator-1805"
    },
    {
        name:"Compact Panoramic Elevator (1805)",
        href:"/products/compact-360-panoramic-circular-elevator-1805"
    },
]

const socials = [
    {
        label: "Instagram",
        href: "https://www.instagram.com/nvanzelevators?utm_source=ig_web_button_share_sheet&stkn=ZDNlZDc0MzIxNw%3D%3D",
        Icon: FaInstagram,
    },
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/company/nvanz-elevators/",
        Icon: CiLinkedin,
    },
    {
        label: "Facebook",
        href: "https://www.facebook.com/people/NVANZ-Elevators/61595375391562/",
        Icon: FaFacebook,
    },
    {
        label: "YouTube",
        href: "https://www.youtube.com/@NVANZElevators",
        Icon: FiYoutube,
    },
]

const headingClass =
    "font-inter text-[15px] font-bold uppercase leading-none tracking-[0.12em] text-[#E9A60F]"
const linkClass =
    "font-babes text-[15px] leading-snug text-[#E6E0D4] transition-colors duration-200 hover:text-[#E9A60F]"
const labelClass =
    "mb-1 block font-inter text-[12px] font-semibold uppercase tracking-wider text-[#E9A60F]"

const Footer = () => {
    const footerRef = useRef(null)
    const [watermarkSize, setWatermarkSize] = useState(80)

    const navigate=useNavigate()

    useEffect(() => {
        const footer = footerRef.current
        if (!footer) return

        const resizeObserver = new ResizeObserver(([entry]) => {
            const { width, height } = entry.contentRect
            setWatermarkSize(Math.max(32, Math.min(width / 3, height * 0.6)))
        })

        resizeObserver.observe(footer)
        return () => resizeObserver.disconnect()
    }, [])

    return (
        <footer ref={footerRef} className="relative overflow-hidden bg-[#0A0909] pt-16 md:pt-20">
            <span
                className="pointer-events-none absolute inset-0 grid select-none place-items-center whitespace-nowrap font-bebas leading-none text-[#5244242E]"
                style={{ fontSize: `${watermarkSize}px` }}
                aria-hidden="true"
            >
                NVANZ
            </span>

            <div className="relative z-10 mx-auto w-[90%] max-w-[1280px]">
                {/* Main columns */}
                <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1.3fr_1.3fr] lg:gap-10">
                    {/* Brand */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        <img
                            src={images.logo}
                            alt="NVANZ Elevator Logo"
                            title="NVANZ Elevator Logo"
                            loading="lazy"
                            decoding="async"
                            className="h-[66px] w-[220px] object-contain object-left"
                        />
                        <p className="mt-5 font-inter text-[18px] font-bold text-[#E9A60F]">
                            A Modern Vantage
                        </p>
                        <p className="mt-1 text-[#E6E0D4] font-inter  text-[15px]  font-babes ">
  Designs and installs modern, premium, and safe elevators for homes and buildings. With <span className="text-[#E9A60F]">Italian-inspired design</span>  and <span className="text-[#E9A60F]">ISO 9001:2015 certified</span>  quality, we offer reliable service from planning to after-Installations support.
</p>
                    </div>

                    {/* Quick links */}
                    <nav aria-label="Footer quick links">
                        <h2 className={headingClass}>Quick Links</h2>
                        <ul className="mt-6 space-y-3 ">
                            {quickLinks.map((item) => (
                                <li key={item.name}>
                                    <a className={linkClass} href={item.href}>
                                        {item.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Elevators */}
                    <div>
                        <h2 className={headingClass}>Our Elevators</h2>
                        <ul className="mt-6 space-y-3">
                            {elevators.map((data) => (
                                <li key={data.name} className={linkClass}>
                                    <a href={data.href}>
                                        {data.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h2 className={headingClass}>Contact Us</h2>
                        <ul className="mt-6 space-y-4 font-inter text-[15px] leading-relaxed text-[#E6E0D4]">
                            <li className="text-[#E6E0D4]  font-babes">
                                <span className={labelClass}>Address</span>
                                Appejay Business Center, Raj Bhavan Rd, Somajiguda, Hyderabad 500082
                            </li>
                            <li className="text-[#E6E0D4] font-babes">
                                <span className={labelClass}>Phone / WhatsApp</span>
                                <a
                                    href="tel:+918978039911"
                                    className="transition-colors  duration-200 hover:text-[#E9A60F]"
                                >
                                    +91 89780 39911
                                </a>
                            </li>
                            <li className="text-[#E6E0D4]  font-babes">
                                <span className={labelClass}>Email</span>
                                <a
                                    href="mailto:info@nvanzelevators.com"
                                    className="break-all  transition-colors duration-200 hover:text-[#E9A60F]"
                                >
                                    info@nvanzelevators.com
                                </a>
                            </li>
                            <li className="text-[#E6E0D4]  font-babes">
                                <span className={labelClass}>Open</span>
                                Monday to Sunday, 24 hours
                            </li>
                        </ul>
                    </div>
                </div>


            <div className="flex flex-col gap-[10px] items-center">
                <button onClick={()=>navigate("/contact-us")} className="text-[26px] bg-[#e9a60f] font-bebas text-[#FFFFFF] px-[30px] py-[5px] rounded-full cursor-pointer">GET A FREE QUOTE</button>
               
               <div className="flex gap-[20px]">
                 <a href="/terms-and-conditions" className="text-[15px] font-inter text-[#E6E0D4]">Terms & Conditions</a>
                 <a href="/privacy-policy" className="text-[15px] font-inter text-[#E6E0D4]">Privacy & Policy</a>

                </div>
            </div>

                {/* Bottom bar */}
                <div className="mt-14 flex flex-col items-center justify-between gap-6 border-t border-[#E9A60F]/20 py-8 sm:flex-row">
                    <p className="text-center font-inter text-[13px] text-[#C9C2B4]">
                        © {new Date().getFullYear()} NVANZ Elevators. All rights reserved.
                    </p>

                    <div className="flex items-center gap-6">
                        {socials.map(({ label, href, Icon }) => (
                            <a
                                key={label}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Visit our ${label}`}
                                className="text-[#E9A60F] transition-all duration-300 hover:-translate-y-[3px] hover:scale-110"
                            >
                                <Icon className="text-[26px]" />
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer