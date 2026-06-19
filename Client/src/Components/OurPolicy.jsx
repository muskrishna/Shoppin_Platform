import React from 'react'
import { assets } from '../assets/assets'

function OurPolicy() {
  return (
    <div className='grid grid-cols-1 sm:grid-cols-3 justify-around gap-12 sm:gap-4 text-center py-20 sm:text-sm md:text-base text-gray-700'>
        {/* Card 1 */}
        <div className='border rounded-2xl p-8 hover:bg-gray-200 hover:scale-105 transition-all duration-300 ease-in-out cursor-pointer shadow-sm hover:shadow-md'>
            <img src={assets.exchange_icon} className='w-12 m-auto mb-5' alt="Exchange" />
            <p className='font-semibold text-gray-800'>Easy Exchange</p>
            <p className='text-gray-400 mt-2'>We offer hassle-free returns and exchanges on all our products.</p>
        </div>

        {/* Card 2 */}
        <div className='border rounded-2xl p-8 hover:bg-gray-200 hover:scale-105 transition-all duration-300 ease-in-out cursor-pointer shadow-sm hover:shadow-md'>
            <img src={assets.quality_icon} className='w-12 m-auto mb-5' alt="Quality" />
            <p className='font-semibold text-gray-800'>7 Day Return Policy</p>
            <p className='text-gray-400 mt-2'>We offer a 7-day return policy for all our products.</p>
        </div>

        {/* Card 3 */}
        <div className='border rounded-2xl p-8 hover:bg-gray-200 hover:scale-105 transition-all duration-300 ease-in-out cursor-pointer shadow-sm hover:shadow-md'>
            <img src={assets.support_img} className='w-12 m-auto mb-5' alt="Support" />
            <p className='font-semibold text-gray-800'>24/7 Customer Support</p>
            <p className='text-gray-400 mt-2'>Our dedicated support team is available around the clock to assist you.</p>
        </div>
    </div>
  )
}

export default OurPolicy
