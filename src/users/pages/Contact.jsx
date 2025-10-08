import React from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

import { faLocationDot, faPhone } from '@fortawesome/free-solid-svg-icons'
import { faEnvelope, faPaperPlane } from '@fortawesome/free-regular-svg-icons'





const Contact = () => {
  return (
    <>

      <Header />

      <div className='md:px-40 p-5'>
        <div className="text-center my-5 ">
          <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Aut ad nihil odit ut dolorem, eum facere excepturi delectus aliquam fugiat, saepe aspernatur nemo voluptate cupiditate quo aperiam autem eveniet nam?
            Voluptates eius praesentium, repellendus, cumque necessitatibus quo totam voluptatem, reprehenderit accusantium natus iste sit voluptas corporis quod at quos? Tempora reiciendis eius explicabo. Est, repudiandae illo voluptate nulla veniam vitae.</p>

        </div>
        <div className="md:flex  justify-evenly items-center my-10">
          <div className="flex items-center w-75 md:mt-0 mt-5">
            <div style={{ width: '50px', height: '50px', borderRadius: '50%' }} className=" bg-gray-300 flex justify-evenly items-center me-5 ">
              <FontAwesomeIcon icon={faLocationDot} />

            </div>
            <p>123 Main Street, Apt 48 Anytown,CA 91234</p>
          </div>
          <div className="flex items-center w-75 md:mt-0 mt-5">
            <div style={{ width: '50px', height: '50px', borderRadius: '50%' }} className=" bg-gray-300 flex justify-evenly items-center me-5">
              <FontAwesomeIcon icon={faPhone} />

            </div>
            <p>+9092884600</p>
          </div>
          <div className="flex items-center w-75 md:mt-0 mt-5">
            <div style={{ width: '50px', height: '50px', borderRadius: '50%' }} className=" bg-gray-300 flex justify-evenly items-center me-5 ">
              <FontAwesomeIcon icon={faEnvelope} />

            </div>
            <p>bookstore@gmail.com</p>
          </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:px-30">
          <div className="bg-gray-100 p-6 rounded-lg shadow-md">
            <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">Send Me a Message</h1>
            <div className="my-3">
            <input placeholder='Name' type="text" className="bg-white text-black placeholder-gray-500 w-full p-2 rounded" />  
            </div>
             <div className="my-3">
            <input placeholder='E Mail Id' type="text" className="bg-white text-black placeholder-gray-500 w-full p-2 rounded" />  
            </div>
            <div className="my-3">
            <textarea placeholder='Message' type="text" className="bg-white text-black placeholder-gray-500 w-full p-2 rounded" rows={'5'} />  
            </div>
            <div className="my-3">
          <div className="button bg-black w-ffull text-white p-2 text-center">Send <FontAwesomeIcon icon={faPaperPlane}  className='ms-2'/></div>
            </div>
          </div>
          <div className='w-full h-full min-h-[450px] rounded-lg overflow-hidden shadow-md'>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.315188825838!2d77.22730237610196!3d28.590334975688645!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce2db9a26569d%3A0x11f362145e5b4f4!2sIndia%20Gate!5e0!3m2!1sen!2sin!4v1675785718531!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

      </div>
      <Footer />

    </>
  )
}

export default Contact
