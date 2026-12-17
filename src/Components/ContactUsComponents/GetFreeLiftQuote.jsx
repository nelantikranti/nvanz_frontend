// import { useRef, useState } from "react";

import toast from "react-hot-toast";
import IndiaGlobe,{LOCATIONS} from "../IndiaGlobe/IndiaGlobe";
import { useEffect, useRef, useState } from "react";

const GetFreeLiftQuote = () => {
  const locations = [
    {
      id: "hyd",
      name: "Hyderabad",
      address:
        "Appejay Business Center, Raj Bhavan Rd, Somajiguda, Hyderabad, Telangana 500082",
      phone: "89780 39911",
    },
    {
       id: "ap",
      name: "Andhra Pradesh",
      address: "P8F7+7MG, D.No:10-28-2/2/1,Business Bay, Near Four points Hotel, beside Life Style Building, Waltair Uplands, Ram Nagar, Visakhapatnam, Andhra Pradesh 530003",
      phone: "89780 39911",
    },
    {
      id: "tn",
      name: "Tamil Nadu",
      address: "Shakti Tower 1, 766, Anna Salai, Thousand Lights, Chennai, Tamil Nadu 600002",
      phone: "89780 39911",
    },
    {
      id: "kar",
      name: "Karnataka",
      address: "#N-505 to N-508, 5th Floor, Property No. 71/57, Brigade Plaza, Gubbi Veeranna Road, SC Road, Gandhi Nagar, Bengaluru 560009",
      phone: "89780 39911",
    },
    {
      id: "kl",
      name: "Kerala",
      address:
        "Metro Pillar 327, Monlash Business Centre, Crescens Tower, 566, National Highway, Changampuzha Nagar, P. O, South Kalamassery, Edappally, Kochi, Ernakulam, Keralam 682033",
      phone: "89780 39911",
    },
    {
      id: "lko",
      name: "Lucknow",
      address:
        "212, 2nd Floor, Levana Cyber Heights, Vibhuti Khand, Gomti Nagar, Lucknow-226010.",
      phone: "89780 39911",
    },
  ];

  const [selectedId, setSelectedId] = useState("hyd");
const selectedLocation = locations.find((l) => l.id === selectedId) ?? locations[0];
  const scrollRef = useRef(null);

  const scrollLocations = (direction) => {
    if (!scrollRef.current) return;

    scrollRef.current.scrollBy({
      left: direction * 250,
      behavior: "smooth",
    });
  };


  useEffect(() => {
  const el = scrollRef.current?.querySelector(`[data-id="${selectedId}"]`);
  el?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
}, [selectedId]);


const getDeviceInfo = () => {
  const ua = navigator.userAgent;

  let deviceType = "Desktop";
  let deviceName = "Unknown Device";

  if (/iPad|Tablet|PlayBook|Silk/i.test(ua)) {
    deviceType = "Tablet";
    deviceName = "Tablet";
  } else if (
    /Android/i.test(ua) ||
    /iPhone|iPod|Mobile/i.test(ua)
  ) {
    deviceType = "Mobile";

    if (/iPhone/i.test(ua)) {
      deviceName = "iPhone";
    } else if (/Android/i.test(ua)) {
      deviceName = "Android Device";
    } else {
      deviceName = "Mobile Device";
    }
  } else if (/Windows/i.test(ua)) {
    deviceName = "Windows PC";
  } else if (/Macintosh|Mac OS/i.test(ua)) {
    deviceName = "Mac";
  } else if (/Linux/i.test(ua)) {
    deviceName = "Linux PC";
  }

  return {
    deviceType,
    deviceName,
  };
};



const [isSubmitting, setIsSubmitting] = useState(false);

const [formData, setFormData] = useState({
  name: "",
  email: "",
  liftType: "",
});

const handleInputChange = (e) => {
  const { name, value } = e.target;

  setFormData((prev) => ({
    ...prev,
    [name]: value,
  }));
};

const handleSubmit = async (e) => {
  e.preventDefault();

  if (isSubmitting) return;

  const name = formData.name.trim();
  const email = formData.email.trim().toLowerCase();

  if (!name || !email || !formData.liftType) {
    toast.error("Please fill in all required fields.");
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    toast.error("Please enter a valid email address.");
    return;
  }

  const { deviceType, deviceName } = getDeviceInfo();

  const payload = {
    name,
    email,
    deviceType,
    deviceName,
    liftType: formData.liftType,
  };

  setIsSubmitting(true);

  const loadingToast = toast.loading("Submitting your enquiry...");

  try {
    const response = await fetch(
      "http://localhost:5000/api/contact",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      }
    );

    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(
        result.message || "Unable to submit your enquiry."
      );
    }

    toast.dismiss(loadingToast);

    toast.success(
      "Your enquiry has been submitted successfully! Our team will contact you soon."
    );

    setFormData({
      name: "",
      email: "",
      liftType: "",
    });

  } catch (error) {
    toast.dismiss(loadingToast);

    console.error("Contact form submission error:", error);

    toast.error(
      error.message ||
      "Something went wrong. Please try again later."
    );

  } finally {
    setIsSubmitting(false);
  }
};

  return (
    <div className="w-full bg-[linear-gradient(135deg,#0D0B09_0%,#1C1610_60%,#2A1D08_100%)] py-[35px] sm:py-[45px] lg:py-[50px]">

      <div className="mx-auto w-[92%] sm:w-[90%]">

        {/* Location Selector Section */}
        <div className="w-full py-[20px] sm:py-[25px] lg:py-[30px]">

          {/* Selection Container */}
          <div
            className="mx-auto flex w-full items-center gap-[8px] rounded-full border border-[#E9A60F66] bg-[#00000059] px-[8px] py-[8px]
            sm:w-[95%] sm:gap-[12px] sm:px-[12px]
            md:w-[90%] md:gap-[15px] md:px-[15px]
            lg:w-[85%] lg:gap-[20px] lg:px-[20px]"
          >

            {/* Left Arrow */}
           <button
  type="button"
  onClick={() => scrollLocations(-1)}
  aria-label="Scroll locations left"
  className="flex size-[34px] shrink-0 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-[#E9A60F] text-[#E9A60F] transition-all duration-300 hover:bg-[#E9A60F] hover:text-[#141210]
  sm:size-[42px]
  md:size-[50px]
  lg:size-[60px] lg:border-[2px]"
>
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-[14px] sm:size-[17px] md:size-[20px] lg:size-[24px]"
  >
    <path d="M15 18l-6-6 6-6" />
  </svg>
</button>

            {/* Scrollable Location Options */}
            <div
              ref={scrollRef}
              className="scrollbar-hide flex min-w-0 flex-1 items-center gap-[8px] overflow-x-auto scroll-smooth whitespace-nowrap
              sm:gap-[10px] md:gap-[12px] lg:gap-[15px]"
            >
             {locations.map((location) => (
  <button
    key={location.id}
    data-id={location.id}
    type="button"
    onClick={() => setSelectedId(location.id)}
    aria-pressed={selectedId === location.id}
    className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border font-inter font-bold transition-all duration-300
      px-[14px] py-[9px] text-[12px]
      sm:px-[18px] sm:py-[11px] sm:text-[13px]
      md:px-[24px] md:py-[13px] md:text-[15px]
      lg:px-[35px] lg:py-[15px] lg:text-[17px]
      ${
        selectedId === location.id
          ? "border-[#E9A60F] bg-[#E9A60F] text-[#141210]"
          : "border-transparent bg-transparent text-[#D8D2C6] hover:text-white"
      }`}
  >
    {location.name}
  </button>
))}
            </div>

            {/* Right Arrow */}
            
<button
  type="button"
  onClick={() => scrollLocations(1)}
  aria-label="Scroll locations right"
  className="flex size-[34px] shrink-0 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-[#E9A60F] text-[#E9A60F] transition-all duration-300 hover:bg-[#E9A60F] hover:text-[#141210]
  sm:size-[42px]
  md:size-[50px]
  lg:size-[60px] lg:border-[2px]"
>
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-[14px] sm:size-[17px] md:size-[20px] lg:size-[24px]"
  >
    <path d="M9 18l6-6-6-6" />
  </svg>
</button>


          </div>

          {/* Selected Location Details */}
          <div className="mx-auto mt-[20px] w-full px-[5px] text-center sm:mt-[22px] sm:w-[90%] md:mt-[25px] lg:w-[90%]">

            <p className="break-words font-inter text-[12px] leading-[1.8] text-[#D8D2C6] sm:text-[14px] md:text-[16px] lg:text-[18px]">
              <span className="font-bold text-white">
                {selectedLocation.name}
              </span>
              {" · "}
              {selectedLocation.address}
              {" · "}
             {selectedLocation.phone}
            </p>

          </div>
        </div>

<div className="flex items-center justify-center ">
  <IndiaGlobe selectedId={selectedId} onSelect={setSelectedId} />
  </div>
       

        {/* Free Quote Form */}
        <div className="mx-auto mt-[0px] w-full max-w-[450px] rounded-[16px] border-[2px] border-[#E9A60F99] px-[18px] py-[20px]
          sm:mt-[20px] sm:rounded-[18px] sm:px-[25px] sm:py-[22px]
          md:px-[30px] md:py-[25px]
          lg:rounded-[20px] lg:py-[10px]"
        >

          {/* Form Heading */}
          <h2 className="text-center font-bebas text-[30px] leading-tight text-white sm:text-[32px] md:text-[34px]">
            GET A FREE ELEVATOR QUOTE
          </h2>

          {/* Form Description */}
          <p className="mx-auto mt-[5px] w-full text-center font-inter text-[12px] leading-[1.6] text-[#D8D2C6] sm:w-[85%] sm:text-[13px] md:w-[80%] lg:w-[60%]">
            Share three quick details. Our team will respond within 24 hours
          </p>

          {/* Form Inputs */}
          
<form
  onSubmit={handleSubmit}
  className="mt-[20px] flex flex-col gap-[10px] sm:mt-[22px]"
>
  {/* Name */}
  <input
    type="text"
    name="name"
    value={formData.name}
    onChange={handleInputChange}
    placeholder="Your Name"
    autoComplete="name"
    required
    minLength={2}
    maxLength={100}
    disabled={isSubmitting}
    className="w-full rounded-[10px] border border-[#E9A60F66] bg-[#00000073] px-[15px] py-[11px] font-inter text-[13px] text-white outline-none placeholder:text-[#A79F90] focus:border-[#E9A60F] disabled:opacity-60 sm:px-[20px] sm:py-[12px] sm:text-[14px]"
  />

  {/* Email */}
  <input
    type="email"
    name="email"
    value={formData.email}
    onChange={handleInputChange}
    placeholder="Your Email Address"
    autoComplete="email"
    required
    maxLength={254}
    disabled={isSubmitting}
    className="w-full rounded-[10px] border border-[#E9A60F66] bg-[#00000073] px-[15px] py-[11px] font-inter text-[13px] text-white outline-none placeholder:text-[#A79F90] focus:border-[#E9A60F] disabled:opacity-60 sm:px-[20px] sm:py-[12px] sm:text-[14px]"
  />

  {/* Lift Type */}
  <select
    name="liftType"
    value={formData.liftType}
    onChange={handleInputChange}
    required
    disabled={isSubmitting}
    className={`w-full cursor-pointer rounded-[10px] border border-[#E9A60F66] bg-[#00000073] px-[15px] py-[11px] font-inter text-[13px] outline-none focus:border-[#E9A60F] disabled:opacity-60 sm:px-[20px] sm:py-[12px] sm:text-[14px] ${
      formData.liftType ? "text-white" : "text-[#A79F90]"
    }`}
  >
    <option value="" disabled className="bg-black text-white">
      What do you need?
    </option>

    <option value="Home Elevator" className="bg-black text-white">
      Home Elevator
    </option>

    <option value="Commercial Elevator" className="bg-black text-white">
      Commercial Elevator
    </option>
     <option value="Passenger Elevator" className="bg-black text-white">
      Passenger Elevator
    </option>

    <option value="Hospital Elevator" className="bg-black text-white">
      Hospital Elevator
    </option>

    <option value="Goods Elevator" className="bg-black text-white">
      Goods Elevator
    </option>

    <option value="Car Parking Elevator" className="bg-black text-white">
     Car Parking Elevator
    </option>

     <option value="Maintenance/Repair" className="bg-black text-white">
     Maintenance/Repair
    </option>

    <option value="Other" className="bg-black text-white">
      Other
    </option>
  </select>

  {/* Submit Button */}
  <button
    type="submit"
    disabled={isSubmitting}
    className="flex w-full cursor-pointer items-center justify-center gap-[8px] rounded-full bg-[#E9A60F] py-[12px] font-inter text-[13px] font-bold text-[#141210] transition-all duration-300 hover:bg-white disabled:cursor-not-allowed disabled:opacity-60 sm:py-[14px] sm:text-[14px] md:text-[15px]"
  >
    {isSubmitting ? (
      <>
        <span className="size-[16px] animate-spin rounded-full border-2 border-[#141210] border-t-transparent" />
        Submitting...
      </>
    ) : (
      "Get My Free Quote"
    )}
  </button>

  {/* Privacy Text */}
  <p className="text-center font-inter text-[10px] leading-[1.6] text-[#A79F90] sm:text-[11px] md:text-[12px]">
    We respect your privacy. Your details will only be used
    to respond to your enquiry.
  </p>
</form>

        </div>

      </div>
    </div>
  );
};

export default GetFreeLiftQuote;
