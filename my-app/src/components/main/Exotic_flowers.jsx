import React from 'react'
import { assets } from '../../assets/assets'

const Card = ({ data }) => {
  return (
    <div className='my-4 w-full sm:w-1/2 md:w-1/3 lg:w-1/4 px-2 '>
      {/* Image */}
      <div className='flex justify-center'>
        <img src={data.img} alt={data.name} className='rounded-3xl md:w-11/12 w-10/12 md:aspect-1/1' />
      </div>

      {/* Details */}
      <div className='md:px-2 px-12 text-[var(--primary)] '>
        <p className='md:pt-2 pt-6 md:text-xl text-3xl font-semibold'>{data.name}</p>
        <p className='md:pt-2 pt-4 md:text-lg text-2xl font-semibold '>
          ₹{data.price_1} - ₹{data.price_2}
        </p>
        <p className='pt-2 md:text-sm '>{data.delivery}</p>
        <div className='md:pt-4 pt-6 text-center flex items-end'>
          <button className='text-white md:py-3 py-4 md:text-lg text-2xl font-medium bg-[var(--primary)] rounded-full w-10/12 cursor-pointer'>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

const Exotic_Flowers = () => {
  const CardData = [
    { id: 1, img: assets.image_57, name: "Pure Elegance White Rose Bouquet", price_1: "100", price_2: "499", delivery: "Home Delivery Available" },
    { id: 2, img: assets.image_58, name: "Blushing Beauty Bouquet", price_1: "100", price_2: "499", delivery: "Home Delivery Available" },
    { id: 3, img: assets.image_59, name: "Classic Elegance Bouquet", price_1: "100", price_2: "499", delivery: "Home Delivery Available" },
    { id: 4, img: assets.image_60, name: "Crimson Charm Rose Bouquet", price_1: "100", price_2: "499", delivery: "Home Delivery Available" },
    { id: 5, img: assets.image_57, name: "Pure Elegance White Rose Bouquet", price_1: "100", price_2: "499", delivery: "Home Delivery Available" },
    { id: 6, img: assets.image_58, name: "Blushing Beauty Bouquet", price_1: "100", price_2: "499", delivery: "Home Delivery Available" },
    { id: 7, img: assets.image_59, name: "Classic Elegance Bouquet", price_1: "100", price_2: "499", delivery: "Home Delivery Available" },
    { id: 8, img: assets.image_60, name: "Crimson Charm Rose Bouquet", price_1: "100", price_2: "499", delivery: "Home Delivery Available" },


  ]

  return (
    <div className='bg-[var(--bg_white)] w-full '>
      <div className='max-w-[80vw] mx-auto '>
        <h1 className='text-3xl text-[var(--primary)] font-bold px-4 pt-8 pb-4 text-center'>
          Exotic Flowers
        </h1>
        <div className='flex flex-wrap justify-center '>
          {CardData.map((item) => (
            <Card key={item.id} data={item} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Exotic_Flowers
