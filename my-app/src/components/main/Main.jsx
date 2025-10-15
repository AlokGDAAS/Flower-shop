import React from 'react'

import Main_1 from './Main_1'
import Main_slider_1 from './Main_slider_1'
import Pooja_Flowers from './Pooja_flowers'
import Exotic_Flowers from './Exotic_flowers'

const Main = () => {
  return (
    <div className=' bg-[var(--secondary)]  '>
      <div className='divider-sm'></div>
       <Main_slider_1/>
       <Main_1/>
       <Pooja_Flowers/>
       <div className='divider-sm bg-[var(--bg_white)]'></div>
       <div className='divider-sm bg-[var(--bg_white)]'></div>
       <Exotic_Flowers/>
    </div>
  )
}

export default Main