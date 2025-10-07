import React from 'react'
import { assets } from '../../assets/assets'

const Header_1 = () => {
  return (
    <div> 
      <p className='text-[var(--black)]]  font-bold text-center bg-[var(--bg_white)] block md:hidden'>Delivering only in Aligarh</p>
    <div className='bg-[var(--primary)] pt-4 pb-16'>
      <div className='flex justify-center'>
        <img src={assets.image_1} alt='image_1 ' className='min-w-28'/>
      </div>
      <p className='text-[var(--penta)] text-sm font-bold text-center py-2 hidden md:block'>Delivering only in Aligarh</p>


    </div>
    </div>
  )
}

export default Header_1