import React from 'react'

import Main_1 from './Main_1'
import Main_slider_1 from './Main_slider_1'

const Main = () => {
  return (
    <div className='bg-[var(--secondary)] p-8 '>
      <div className='divider-sm'></div>
       <Main_slider_1/>
       <Main_1/>
    </div>
  )
}

export default Main