
const ProductsDetailsSection6=({isRightForHome})=>{

    return(
        <div className="bg-[linear-gradient(135deg,#0D0B09_0%,#261B0A_100%)] py-[30px]">
            <div className="mx-auto w-[90%]">
 <h2 className="text-white font-bebas text-[clamp(2.5rem,8vw,60px)] leading-[0.95]">{isRightForHome?.heading}</h2>




 <div className="mt-6 flex flex-wrap justify-center gap-5 sm:gap-[30px]">

{
    isRightForHome?.cardDetails?.map((data,index)=>(
        <div key={index} className="h-auto min-h-[260px] w-full max-w-[400px] rounded-[20px] border-[1px] border-[#E9A60F] p-[20px] transition-[translate,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:border-[2px] hover:shadow-[0_15px_45px_rgba(233,166,15,0.15),0_0_70px_rgba(233,166,15,0.10)] sm:h-[360px]">
                    <h3 className="text-[#E9A60F] text-[32px] font-bebas">{data?.title}</h3>
                    {
                        data?.description ? <p className="text-[15px] font-inter text-[#D8D2C6]">{ data?.description}</p>
 :""
                    }


                   {data?.points && (
  <li>
    <ul className="list-disc pl-5 space-y-2">
      {data.points.map((point, index) => (
        <li className="text-[15px] font-inter text-[#D8D2C6]" key={index}>{point}</li>
      ))}
    </ul>
  </li>
)}
                   

                </div>

    ))
}
                

            </div>




            </div>

            
           
        </div>
    )
}

export default ProductsDetailsSection6