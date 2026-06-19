import React from 'react'

function NewsLatter() {
    const onSubmintHandler= async(e)=>{
        e.preventDefault();

    }
  return (
    <div className='text-center'>
        <p className='text-2xl font-semibold text-gray-800'>Subscribe now & get 20% off</p>
        <p className='text-gray-500 mt-2'>For the latest updates and exclusive offers sign up to our newsletter</p>
        <form onSubmit={onSubmintHandler} className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3'>
            <input type="email" placeholder='Enter your email' className='w-full sm:flex-1 outline-none'required />
            <button type='submit' className='bg-black text-white text-xs px-10 py-4 '>Subscribe Now</button>
        </form>
      
    </div>
  )
}

export default NewsLatter
