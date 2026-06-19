import React from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <div className='flex flex-col sm:grid sm:grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
      <div>
        <img src={assets.logo} className="mb-5 w-32" alt="Logo" />
        <p className='text-gray-600 w-full md:w-2/3'>
          We are a leading e-commerce platform dedicated to providing a seamless and enjoyable shopping experience for our customers.
        </p>
      </div>
      <div>
        <p className='text-xl font-medium mb-5'>Company</p>
        <ul className='flex flex-col gap-1 text-gray-600'>
          <Link to='/' className='cursor-pointer hover:text-black transition'>Home</Link>
          <Link to='/about' className='cursor-pointer hover:text-black transition'>About us</Link>
          <Link className='cursor-pointer hover:text-black transition'>Delivery</Link>
          <Link className='cursor-pointer hover:text-black transition'>Privacy Policy</Link>
        </ul>
      </div>
      <div>
        <p className='text-xl font-medium mb-5'>Get in touch</p>
        <ul className='flex flex-col gap-1 text-gray-600'>
          <li>Phone: +91 9341841151</li>
          <li>Email: ky550563@gmail.com</li>
        </ul>
      </div>
      <div className='col-span-3 text-sm  text-center text-gray-600'>
        <hr />
        <p className='mt-5 '>© 2026 Ecommerce. All rights reserved.</p>
      </div>
    </div>
  )
}

export default Footer

