import { faPowerOff } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'


const AdminHeader = () => {
  return (
    <>
      <div className="flex justify-between items-center p-3 md:px-20">
        {/*logo*/}
        <div className='flex items-center'>
          <img width={'50px'} height={'50px'} src="/logo.png" alt="logo" />
          <h1 className="text-2xl font-bold ms-2 ">BOOKSTORE</h1>
        </div>

        {/*logoutblock*/}
        <button className='border border-black  rounded px-3 py-2 ms-3 hover:bg-black hover:text-white'>{''}  <FontAwesomeIcon icon={faPowerOff} className='me-1' />Logout{""}
        </button>
      </div>
   <div class='w-full p-3  bg-black text-white shadow-xl'>
    <marquee 
        behavior="scroll" 
        direction="left" 
        scrollamount="6" 
        class="md:text-lg text-sm font-medium tracking-wider"
    >
        Welcome, Admin! You're set to manage and monitor the system. Let's go to work!
    </marquee>
</div>
    </>
  )
}

export default AdminHeader




