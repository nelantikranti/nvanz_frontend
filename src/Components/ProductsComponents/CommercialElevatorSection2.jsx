import { useNavigate } from "react-router-dom"
import images from "../../assets/Images"
import { commercialElevatorContent } from "../../Content/commercialElevatorContent"

const CommercialElevatorSection2=()=>{
    const navigate=useNavigate()
    return(
        <>

        <div className="bg-[linear-gradient(135deg,#0D0B09_0%,#261B0A_100%)] py-[30px]">
            <div className="w-[90%] mx-auto flex flex-wrap justify-center   gap-[30px]">

                {
                    commercialElevatorContent?.map((data,index)=>(

                      <div
  key={index}
  className="
    group
    border-[2px] flex min-w-0 flex-col justify-between items-start
    border-[#E9A60F80]
    w-full max-w-[400px] h-[420px]
    rounded-[20px] p-[20px]
    transition-all duration-500
    ease-[cubic-bezier(0.16,1,0.3,1)]
    hover:-translate-y-2
    hover:border-[#E9A60F]
    hover:shadow-[0_15px_45px_rgba(233,166,15,0.15),0_0_70px_rgba(233,166,15,0.10)]
  "
>
  <div
    className="
      w-full h-auto aspect-[83/52]
      rounded-[8px]
      border-[2px] border-dashed border-[#E9A60F80]
      overflow-hidden flex items-center justify-center
      transition-all duration-500
      group-hover:border-[#E9A60F]
      sm:h-[220px] sm:aspect-auto
    "
  >
   <img
    src={data?.images[0]}
    alt={`${data?.title ?? "Commercial"} elevator`}
    title={`${data?.title ?? "Commercial"} elevator`}
    width="1000"
    height="1000"
    loading="lazy"
    decoding="async"
    className="w-full h-full object-cover rounded-[8px]"
/>
  </div>

  <p className="text-[clamp(2rem,7.2vw,46px)] text-white font-bebas">
    {data?.title}
  </p>

  <button
    onClick={() => navigate("/contact-us")}
    className="text-[#E9A60F] px-[20px] py-[5px] inline-block font-bold font-inter border-[1px] border-[#E9A60F] rounded-full cursor-pointer"
  >
    Book →
  </button>
</div>

                    ))
                }

              
            </div>

        </div>
        </>
    )
}

export default CommercialElevatorSection2

