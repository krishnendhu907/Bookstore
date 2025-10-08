import { faBook, faGear, faGraduationCap, faHouse } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { Link } from 'react-router-dom'





const AdminSideBar = () => {
  return (
    <div className='bg-blue-300 md:min-h-screen h-fit md:flex text-center flex-col py-10'>
      <div className='flex justify-center'>
        <img style={{ width: '100px', height: '100px', borderRadius: '50%' }} src="https://static.vecteezy.com/system/resources/previews/002/002/403/non_2x/man-with-beard-avatar-character-isolated-icon-free-vector.jpg" alt="admin profile" />

      </div>
      <h1 className='text-xl font-bold my-5'>Admin Name</h1>
      <div className='md:text-left mx-auto mt-10' >
        <div className="mt-3">
          <Link to={'/admin-dashboard'}> <FontAwesomeIcon icon={faHouse} />Home</Link>
        </div>
        <div className="mt-3">
          <Link to={'/admin-resources'}><FontAwesomeIcon icon={faBook} />Resources</Link>
        </div>
        <div className="mt-3">
          <Link to={'/admin-careers'}><FontAwesomeIcon icon={faGraduationCap} />Carriers</Link>
        </div>
        <div className="mt-3">
            
      <Link to={'/admin-settings'}><FontAwesomeIcon icon={faGear} />Settings </Link>
        </div>
      </div>
    </div>
  )
}

export default AdminSideBar
