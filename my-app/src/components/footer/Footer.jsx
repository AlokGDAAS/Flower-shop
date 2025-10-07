import React from 'react'
import { assets } from '../../assets/assets'
import Map_1 from './Map_1'

const Footer = () => {
  return (
    <div className='bg-[var(--primary)] p-16'>
        <div className='  text-[var(--bg_white)] md:text-xs text-3xl md:font-semibold leading-normal md:pt-16'>
            <div className='flex flex-col md:flex-row  justify-between' >
                {/* logo */}
                <div className='basis-2/12 hidden md:block'>
                    
                </div>
                
                <div className='md:basis-4/12 flex flex-col md:flex-row items-center' >
                <div className='flex items-center'>
                    <img src={assets.image_1} alt='image_1' className='w-40'/>
                </div>
                <div className='pl-8 mt-8 md:mt-0'>
                    {/* Social icons */}
                    <div className='flex gap-2 pb-4'>

                        <div>
                            <img src={assets.image_43} alt='image_43'/>
                        </div>
                        <div>
                            <img src={assets.image_44} alt='image_44'/>
                        </div>
                        <div>
                            <img src={assets.image_45} alt='image_45'/>
                        </div>

                    </div>
                    {/* Address */}
                    <div className='hidden md:block'>
                        <p className='pb-2'>Florawise Solutions Pvt Ltd , Parishram House, Punit Pol, Vadodara, Gujarat, India. 390001</p>
                        <p className='text-[10px]'>© Alok Dev, 2022-2025</p>
                    </div>
                    </div>


                </div>

                {/*Quick Links */}
                <div className='md:basis-1/12 my-8 md:my-0'>
                    <ul className='flex flex-col gap-3 link items-center md:items-start'>
                        <li>Home</li>
                        <li>Return & Refund</li>
                        <li>Privacy Policy</li>
                        <li>FAQ</li>
                        <li>Career</li>
                    </ul>
                </div>
                {/* Quick Links */}
                <div  className='md:basis-2/12  mb-8 md:mb-0'>
                    <ul  className='flex flex-col gap-3 link items-center md:items-start'>
                        <li>Subscription</li>
                        <li>Genda Phool Daily</li>
                        <li>Pooja Flower Subscription</li>
                        <li>Exotic Flowers Subscription</li>
                        <li>Genda Phool Store</li>
                    </ul>
                </div>
                {/* Google map */}
                <div  className='md:basis-3/12 w-11/12 mx-auto'>
                    <Map_1/>
                </div>

            {/* Address */}
            <div className=' md:block text-center w-11/12 mx-auto  my-8 md:my-0'>
                <p className='pb-2'>Pushp Kala Kendra , Dubey Ka Parao Agra Road Aligarh</p>
                <p className='md:text-[10px] '>© Alok Dev, 2022-2025</p>
            </div>
                
            </div>

        </div>
    </div>
  )
}

export default Footer