import React from 'react'
import { BsSearch } from 'react-icons/bs';
import { BsFillPersonFill } from 'react-icons/bs';
import { BsCart2 } from 'react-icons/bs';

const Navbar = () => {
  return (
    <div className='absolute -bottom-[18%]   hidden md:block w-full'>
      <div className=' flex  gap-8  justify-center w-full mx-auto'>
        {/* section-1 */}
      <div className='flex items-center '>
              <div className='text-[var(--ternary)] bg-[var(--bg_white)] py-3  rounded-full  border border-[var(--ternary)] flex items-center px-2 w-40' >
                <BsSearch className='mx-4 font-bold text-lg '/>
         <input className='outline-none w-20'/>
      </div>
      </div>
      {/* section-2 */}
      <div>
         <ul className='flex gap-8 text-[var(--ternary)]  font-bold bg-[var(--bg_white)] py-6 px-4 rounded-full  border border-[var(--ternary)]'>
          <li className='nav-hover'>Genda Phool Daily</li>
          <li className='nav-hover'>Genda Phool Store</li>
          <li className='nav-hover'>My Subscription</li>
          <li className='nav-hover'>Support</li>
          <li className='nav-hover'>More</li>
         </ul> 
      </div>
      {/* section-3 */}
      <div className='flex items-center '>
        <div  className=' text-[var(--ternary)]  bg-[var(--bg_white)] py-2 pr-1 pl-4 rounded-full  border border-[var(--ternary)] flex items-center justify-center gap-2 w-40'>
          <BsFillPersonFill className='text-[var(--bg_white)] bg-[var(--ternary)]  text-3xl rounded-full'/>
          <p className='font-bold text-sm'>Log in</p>
          <BsCart2 className='text-4xl mx-2'/>

        </div>
      </div>
    </div>
    </div>

  )
}

export default Navbar