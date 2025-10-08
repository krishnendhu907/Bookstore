import { faInstagram, faXTwitter,faFacebook,faLinkedin } from '@fortawesome/free-brands-svg-icons'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'





const Footer = () => {
  return (
    <>
      <div className="md:grid grid-cols-3 gap-15 bg-gray-900 text-white p-10">
      <div>
        <h4 className='font-bold'>ABOUT US</h4>
        <p className='text-justify mt-5'>Lorem ipsum dolor sit amet consectetur adipisicing elit. At nostrum id alias, nobis optio consequatur enim eveniet et repudiandae iste animi, corrupti a dolore veritatis blanditiis cum reprehenderit recusandae? Iure?</p>
      </div>
      <div>
      <h4 className='font-bold'>NEWSLETTER</h4>
      <p className='my-5'>stay updated with our latest trends</p>
      <div className="flex">
        <input type="text" placeholder='EMAIL ID' className="p-2 bg-white placeholder-gray-500" />
        <button className='bg-yellow-400 py-2 px-3'><FontAwesomeIcon icon={faArrowRight} /></button>
      </div>
      </div>
      <div>

        <h4 className='font-bold'>FOLLOW US</h4>
        <p className='my-5'>Let us be social</p>
        <div className="flex">
          <FontAwesomeIcon icon={faInstagram} />
          <FontAwesomeIcon icon={faXTwitter} />
          <FontAwesomeIcon icon={faFacebook} />
          <FontAwesomeIcon icon={faLinkedin} />
        </div>

      </div>
      </div>
    <div className="bg-black p-3 text-center text-white">
      <p>copyright @2023 All rights reserved| This web site is made with by Krishnendhu CK</p>
    </div>

    </>
  )
}

export default Footer
