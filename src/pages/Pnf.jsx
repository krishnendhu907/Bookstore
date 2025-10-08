import React from 'react'
import { Link } from 'react-router-dom'


const Pnf = () => {
  return (
    <div className='min-h-screen w-full flex justify-center items-center flex-col'>
    <img src="https://www.scopycode.com/includes/images/blog/404_error_page_not_found.gif" alt="pagenotfoundimage" />
    <p>Oh NO!</p>
    <h1 className="text-3xl font-semibold">
      Look Like you're Lost
    </h1>
    <p>The page you are looking for is not available</p>
    <Link to={'/'} className='bg-blue-900 text-white rounded p-2'>Back Home</Link>
    </div>
  )
}

export default Pnf
