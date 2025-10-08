import React, { useState } from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCamera, faEye } from '@fortawesome/free-regular-svg-icons'
import { faBackward, faXmark } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'




const ViewBook = () => {
  const [modalStatus, setModalStatus] = useState(false)
  return (
    <>
      <Header />

      <div className='md:m-10 m-5'>
        <div className="border p-5 shadow border-gray-200">
          <div className="md:grid grid-cols-4 gap-x-10">
            <div className="grid-span-1">
              <img className='w-full' src="https://marketplace.canva.com/EAFfSnGl7II/2/0/1003w/canva-elegant-dark-woods-fantasy-photo-book-cover-vAt8PH1CmqQ.jpg" alt="book" />
            </div>
            <div className="col-span-3">
              <div className='flex justify-between'>
                <h1 className="text-xl font-bold">Title</h1>
                <button onClick={() => setModalStatus(true)} className='text-gray-400'><FontAwesomeIcon icon={faEye} /></button>
              </div>
              <p className='my-5 text-blue-700'>- Author</p>
              <div className="md:grid grid-cols-3 gap-5 my-10">
                <p className="font-bold">publisher : demo </p>
                <p className="font-bold">Language : demo </p>
                <p className="font-bold">No. of pages : demo </p>
                <p className="font-bold">seller mail : demo </p>
                <p className="font-bold">Real price: demo </p>
                <p className="font-bold">ISBN: demo </p>


              </div>
              <div className="md:my-10 my-4 ">
                <p className="font-bold text-lg">Lorem ipsum dolor sit amet consectetur adipisicing elit. In provident nam maxime ducimus atque, beatae quaerat, ipsam ipsum eligendi sapiente, corrupti reprehenderit ullam laborum? Pariatur aliquam saepe est accusantium sapiente. Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quisquam quibusdam ducimus nam consequuntur assumenda obcaecati vitae neque praesentium itaque dolorem inventore ipsum accusamus accusantium soluta eaque repellendus laudantium, minus labore.</p>
                <div className="flex justify-end p-2">
                  <Link to={'/all-books'} className="bg-blue-900 hover:bg-blue-800 text-white p-2 rounded"><FontAwesomeIcon icon={faBackward} className='me-3' />Back </Link>
                  <button className="bg-green-900 hover:bg-blue-800 text-white p-2 ms-5 rounded ">Buy $ 123 </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {
        modalStatus &&
        <div className='relative z-10' onClick={() => setModalStatus(false)}>
          <div className="bg-gray-500/75 fixed inset-0 ">
            <div className="flex justify-center items-center min-h-screen">

              <div style={{ width: '900px' }} className='bg-white rounded-2xl '>
                <div className='bg-black text-white flex justify-between items-center p-3 rounded-l'>
                  <h3>Books Images</h3>
                  <FontAwesomeIcon onClick={() => setModalStatus(false)} icon={faXmark} />
                </div>
                <div className=' my-5 ml-5'>
                  <p className='text-blue-600'><FontAwesomeIcon icon={faCamera} className='me-2' />camara click of the book in the hand of seller</p>
                  {/*duplicate images*/}
                  <div className="md:flex my-4 flex-wrap">
                    <img width={'250px'} height={'250px'} className='mx-2 my-3' src="https://media.s-bol.com/gPK7Wrmk60L6/lzvVGl/523x840.jpg" alt="book images" />

                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      }


      <Footer />

    </>
  )
}

export default ViewBook












