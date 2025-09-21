import React from 'react'
import { IoLogoInstagram } from 'react-icons/io'
import { RiTwitterXLine } from 'react-icons/ri'
import { TbBrandMeta, TbFilePhone } from 'react-icons/tb'
import { Link } from 'react-router-dom'
const Footer = () => {
  return (
    <footer className='border-t border-gray-200 py-12 px-10'>   
    <div className='container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-4 lg:px-0'>
         <div>
            <h3 className='text-lg hover:text-gray-800 mb-4 cursor-pointer'>NewsLetter</h3>
            <p  className='text-gray-800 text-sm mb-4'> 
                Be the first to hear about new products, exclusive events,
                & Online Offers.
            </p>
            <p 
            className='font-medium text-sm text-gray-800 mb-6 hover:text-green-900'>
            Sign up and get 10% Off on your first Order
            </p>
   
    {/* NewsletterForm */}
          <form className="flex">
            <input
            type='email'
            placeholder='Enter you email'
            className='p-3 w-full text-sm '
            required/>
            <button 
            type='submit'
            className='bg-black text-white px-6 py-3 text-sm transition-all'
            >
            Subscribe
            </button>
          </form>   
        </div> 

    {/* Shop Links */}
    <div>
      <h3 className='text-lg text-black mb-4' >Products</h3>
      <ul className='space-y-2 text-sm text-gray-400'></ul>
      <li>
        <Link 
        to="/products"
        className="hover:text-gray-800 transition-colors">
        All Products
        </Link>
      </li>
      <li>
        <Link 
        to="/products/CoilNailer"
        className="hover:text-gray-800 transition-colors">
       Pneumatic Coil Nailers
        </Link>
      </li>
      <li>
        <Link 
        to="/products/CoilNails"
        className="hover:text-gray-800 transition-colors">
        Coil Nails
        </Link>
      </li>
      <li>
        <Link 
        to="/products/FramingNailer"
        className="hover:text-gray-800 transition-colors">
        Pnuematic Framing Nailer
        </Link>
      </li>
    </div>

    {/* Support Links */}
    <div>
      <h3 className='text-lg text-black mb-4' >Support</h3>
      <ul className='space-y-2 text-gray-400'></ul>
      <li>
        <Link 
        to="/contact"
        className="hover:text-gray-800 transition-colors">
        Contact us
        </Link>
      </li>
      <li>
        <Link 
        to="/about"
        className="hover:text-gray-800 transition-colors">
        About us
        </Link>
      </li>
      <li>
        <Link 
        to="#"
        className="hover:text-gray-800 transition-colors">
          FAQs
        </Link>
      </li>
      <li>
        <Link 
        to="#"
        className="hover:text-gray-800 transition-colors">
        Features
        </Link>
      </li>
    </div>    

    {/* Follow us */}
    <div>
      <h3 className='text-lg text-black mb-4'>Follow Us</h3>
      <div className='flex items-center space-x-4 mb-6'>
        <a 
        href="https://www.facebook.com"
        target="_blank"
        rel='noopener noreferrer'
        className='hover:text-gray-900'>
          <TbBrandMeta className='h-5 w-5'/>
        </a>
        <a 
        href="https://www.facebook.com"
        target="_blank"
        rel='noopener noreferrer'
        className='hover:text-gray-900'>
          <IoLogoInstagram className='h-5 w-5'/>
        </a>
        <a 
        href="https://www.facebook.com"
        target="_blank"
        rel='noopener noreferrer'
        className='hover:text-gray-900 '>
          <RiTwitterXLine className='h-4 w-4'/>
        </a>
      </div>
      <p className='text-black'> Call Us</p>
      <p>
        <TbFilePhone className="inline-block mr-2"/>
        +91 98924 66259
      </p>
    </div>
    </div>


  {/* Footer Bottom */}
  <div className='container mx-auto mt-12 px-4 lg:px-0 '>
  <p className='text-black text-sm tracking-tighter text-center '>
  © 2025, sra1. All Rights Reserved.
  </p>
  </div>
  </footer>
  )
}

export default Footer