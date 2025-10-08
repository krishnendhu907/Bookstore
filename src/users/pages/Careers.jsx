import React from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowUpRightFromSquare, faLocationDot } from '@fortawesome/free-solid-svg-icons'




const Careers = () => {
  return (
    <>
      <Header />
      <div className='md:px-40 p-5'>
        <div className="text-center my-5">
          <h1 className='text-3xl font-bold mb-5'>Careers</h1>
          <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Distinctio fugiat eaque in corporis quidem praesentium, recusandae ipsum unde excepturi aspernatur quos quisquam. Tempora asperiores repellendus excepturi iusto quam molestiae fugiat!
            Quod recusandae nesciunt consequatur mollitia atque labore id debitis aperiam? Iusto repellendus quod accusantium expedita mollitia beatae iste nobis iure pariatur itaque unde blanditiis, quas odio ducimus, fugiat voluptates error.</p>
        </div>
        <div className="my-10">
          <h1 className='h1 text-2xl font-bold'>Current Openings </h1>
          <div className="flex my-10 justify-center items-center">
            <input type="text" className="p-2  rounded-l-lg border border-gray-200 text-black w-100 placeholder-gray-600 " placeholder='Job Title' />
            <button className="bg-green-900 hover:bg-blue-800 text-white p-2  ">
              search
            </button>

          </div>
          {/*duplicate job opening*/}
          <div className="border border-gray-200 p-5 shadow my-5">
            <div className="flex mb-5">
              <div className='w-full'>
                <h1 className='text-xl '>Hr Assistant</h1>
                <br />
              </div>
              <button className="bg-blue-900 hover:bg-blue-800 text-white p-2 ms-5 flex items-center ">
                Apply <FontAwesomeIcon icon={faArrowUpRightFromSquare} className='ms-2' />
              </button>

            </div>
            <p className='text-lg my-2'>    <FontAwesomeIcon icon={faLocationDot} /> kochi</p>
            <p className='text-lg my-2'> Job Type : Full-Time</p>
            <p className='text-lg my-2'> Salary : 20000-300000/Month</p>
            <p className='text-lg my-2'> Qualification :</p>
            <p className='text-lg my-2'> Experience : 1-2yr</p>
            <p className='text-lg my-2'> Description :</p>





          </div>

        </div>

      </div>
      <Footer />

    </>
  )
}

export default Careers
