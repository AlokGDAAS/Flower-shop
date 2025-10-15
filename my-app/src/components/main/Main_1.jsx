import React from "react";
import { assets } from "../../assets/assets";

const Section_1 = ({data})=>{
  return(

    <div className=" p-8 md:p-0">
          {/* first */}
          <div className="flex items-center justify-between">
            {/* image */}
            <div className="basis-3/12 ">
              <img src={data.img} alt={data.alt} className="rounded-full md:w-32 w-50 boder border-3 border-[var(--ternary)]"/>
            </div>

            {/* Text */}
            <div className="basis-9/12 ">
            <div className=" relative bg-[var(--bg_white)] text-[var(--primary)] md:pl-10 pl-16 md:pt-6 pt-6 md:pb-5 pb-9 rounded-full text-lg boder border-3 border-[var(--ternary)] ml-4">
              <p className="font-bold md:text-xl text-4xl md:pb-1 pb-4">{data.head}</p>
              <div className="flex divide-x gap-2 font-bold md:text-sm text-xl">
                <p className="pr-2 ">{data.item_1}</p>
                <p className="pr-2">{data.item_2}</p>
                <p className="pr-2">{data.item_3}</p>
              </div>
              <img src={assets.image_54} alt="image_54" className="absolute bottom-0 right-0 md:w-15 w-20"/>
            </div>
            </div>
          </div>
          
          <div className="divider-sm"></div>
    </div>
  )
}

const Main_1 = () => {

  const section_data = [
    {
     id:1,
     img:assets.image_46,
     alt:"image_46",
     head:"Genda Phool Store",
     item_1:"Pooja Flowers",
     item_2:"Leaves",
     item_3:"Garlands",
    },
    {
     id:2,
     img:assets.image_46,
     alt:"image_46",
     head:"Sajawat by Genda Phool",
     item_1:"Floral Decor",
     item_2:"Design",
     item_3:"Planning",
    },
    {
     id:3,
     img:assets.image_46,
     alt:"image_46",
     head:"Bouquets & Exotic Flowers",
     item_1:"Farm Fresh",
     item_2:"Home Delivery",
     item_3:""
    },
  ]


  return (
    <div className="">
      <div className="divider-sm"></div>
      <div className="divider-sm"></div>
    <div className="flex  justify-center ">
            <div className="max-w-[980px] md:flex">
        {/* Left */}
        <div className="basis-13/24 ">
          {section_data.map((item ,i)=>(
           <Section_1 key={item.id} data={item}/>
          ))}
    
        </div>

        {/* middile */}
         <div className="basis-2/24 hidden md:block"></div>
       
            

            <div className="flex w-full justify-center md:hidden">
              <img src={assets.image_55} alt="" className=""/>
              <img src={assets.image_55} alt="" className=""/>
              <img src={assets.image_55} alt="" className=""/>
              </div>
              <div className="divider-sm md:hidden"></div>
          
          


        {/* Right */}
        <div className="basis-9/24 px-10 md:px-0">
        <div className="relative bg-[var(--bg_white)]  md:px-8 px-16 md:pt-8 pt-12 pb-24 rounded-[30px] shadow-lg boder border-2 border-[var(--ternary)] text-[var(--primary)] mb-8 ">
          <div className="">
          <h2 className="font-bold md:text-xl text-4xl md:pb-1 pb-4 ">Have a Question ?</h2>
          <p className="font-bold md:font-medium md:text-sm text-xl py-4 md:py-0">Read Our Frequently Asked Questions</p>
          <button className="bg-[var(--ternary)] md:px-8 px-12 md:py-2 py-4 rounded-full text-[var(--bg_white)] md:text-sm text-2xl cursor-pointer mt-2">Faq</button>
          </div>

          <hr className="md:my-8 my-12"/>
          <div>
            <h2 className="font-bold md:text-xl text-4xl md:pb-1 pb-4">Manage Your Subscription</h2>
          <p className="font-bold md:font-medium md:text-sm text-xl py-4 md:py-0">
            Pause/resume delivery, change pack, make payment, check billing
            history, raise a support ticket and more!
          </p>
          <button className="bg-[var(--ternary)] md:px-8 px-12 md:py-2 py-4  rounded-full text-[var(--bg_white)] md:text-sm text-2xl cursor-pointer mt-4">Subscription</button>
          </div>
          

          <img src={assets.image_54} alt="image_54" className="absolute -bottom-[1%] -right-[1%] w-20"/>
        </div>
        </div>
      </div>
    </div>
    
    </div>
    
  );
};

export default Main_1;
