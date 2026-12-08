import { Helmet } from "react-helmet-async"
import { FiArrowUpRight, FiHome } from "react-icons/fi"
import { Link } from "react-router-dom"
import images from "../assets/Images"

const ErrorPage = () => {
  return (
    <>
      <Helmet>
        <title>Page Not Found (404) | NVANZ Elevators</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      
<main className="relative isolate flex min-h-[calc(100svh-5rem)] items-center justify-center overflow-hidden bg-[#141210] px-5 py-20 text-white sm:px-8">

  {/* Background Video - Continuous Playback */}
  <video
    autoPlay
     muted
    loop
    playsInline
    preload="auto"
    aria-hidden="true"
    className="absolute inset-0 -z-20 h-full w-full object-cover object-bottom  pointer-events-none"
  >
    <source src={images?.mouseAndCatVideo} type="video/mp4" />
  </video>

  {/* Dark Overlay */}
  

  {/* Gold Gradient Overlay */}
  <div
    className="absolute inset-0 -z-10"
    style={{
      background:
        "radial-gradient(ellipse at 75% 45%, rgba(233, 166, 15, 0.18), transparent 55%)",
    }}
    aria-hidden="true"
  />

  <div className="mx-auto w-full max-w-3xl text-center absolute bottom-[20px]">
    {/* <p className="font-inter text-sm font-semibold uppercase tracking-[0.3em] text-[#E9A60F]">
      Error 404
    </p> */}

    {/* <h1 className="mt-5 font-bebas text-[clamp(3.25rem,10vw,6.5rem)] leading-[0.95] text-white">
      We couldn&apos;t find that page.
    </h1> */}

    <p className="mx-auto mt-6 max-w-lg font-babes font-[600] text-base leading-7 text-[#FFF] sm:text-[30px]">
     Oops! Looks like you've reached the Wrong floor.
    </p>

    <div className="mt-[10px] flex flex-col items-center justify-center gap-4 sm:flex-row">
      <Link
        to="/"
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#E9A60F] px-6 py-3 font-inter font-semibold text-[#141210] transition-colors  focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9A60F] motion-reduce:transition-none"
      >
        <FiHome aria-hidden="true" />
        Back to home
      </Link>

      <Link
        to="/products/"
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full  bg-[#000000]  px-6 py-3 font-inter font-semibold text-white transition-colors   focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9A60F] motion-reduce:transition-none"
      >
        Explore elevators
        <FiArrowUpRight aria-hidden="true" />
      </Link>
    </div>

    <p className="mt-[10px] font-inter text-sm text-[#FFFFFF]">
      Still need help?{" "}
      <Link
        to="/contact-us/"
        className="font-semibold text-[#E9A60F] underline decoration-[#E9A60F80] underline-offset-4  focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9A60F]"
      >
        Contact our team
      </Link>
      .
    </p>
  </div>
</main>

    </>
  )
}

export default ErrorPage
