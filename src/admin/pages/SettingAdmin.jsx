import React from 'react'
import AdminHeader from '../components/AdminHeader'
import Footer from '../../components/Footer'
import AdminSideBar from "../components/AdminSideBar";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPen } from '@fortawesome/free-solid-svg-icons';

const SettingAdmin = () => {
  return (
    <>

      <AdminHeader />
      <div className="md:grid grid-cols-5  gap-2">

        <div className="col-span-1">
          <AdminSideBar />
        </div>

        <div className="col-span-4">
          <h1 className="text-2xl font-bold text-center my-10">Settings</h1>
          <div className="md:grid grid-cols-2 gap-5 m-5 items-center">
            <div>
              <p className='text-justify'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Tenetur explicabo repellendus porro possimus laborum animi vitae, eum molestiae. Tempora nihil quis porro et veniam accusamus dolorem cum aperiam rerum perferendis? Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus beatae voluptates quos soluta mollitia rem tempora reiciendis harum natus ipsum magnam error dolorum, autem, fuga perferendis iusto atque quod nobis! Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus quaerat quibusdam consectetur molestias .</p> <br />
              <p className='text-justify'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Maiores ullam quod sunt fugiat, beatae corrupti repudiandae veritatis iure laborum laboriosam modi nemo amet similique fuga, perferendis quo nihil tempora dignissimos. Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci, quod quisquam! Repellat quia voluptatum pariatur quam quos assumenda odio excepturi earum quo? Quae quo at assumenda consequatur laboriosam quod perferendis. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sapiente quibusda.</p>
            </div>
            <div className="rounded bg-blue-300 p-5 flex justify-center items-center flex-col mt-5 md:mt-0">
              <input type="file" name="" id="adminpic" className='hidden' />
              <label htmlFor="adminpic" className='mb-3'>
                <img style={{ width: '200px', height: '200px', borderRadius: '50%' }} src="https://static.vecteezy.com/system/resources/previews/002/002/403/non_2x/man-with-beard-avatar-character-isolated-icon-free-vector.jpg" alt="admin profile" />
                <FontAwesomeIcon icon={faPen} style={{ marginLeft: '140px', marginTop: '-100px' }} className="bg-yellow-400 p-2 text-white rounded" />
              </label>
              <div className="mb-3 w-full">

                <input type="text" className="p-2 bg-white rounded-l-lg border border-gray-200 text-black w-full placeholder-gray-600 " placeholder='Password' />
                <input type="text" className="p-2 mt-3 bg-white rounded-l-lg border border-gray-200 text-black w-full placeholder-gray-600 " placeholder='Password' />
                <input type="text" className="p-2 mt-3 bg-white rounded-l-lg border border-gray-200 text-black w-full placeholder-gray-600 " placeholder='Conform password' />
              </div>
              <div className='mb-3 w-full flex justify-evenly'>
                <button className="bg-orange-600 hover:bg-blue-800 text-white px-4 p-2 rounded  ">RESET</button>

                <button className="bg-green-900 hover:bg-blue-800 text-white px-4 p-2 rounded  ">UPDATE</button>


              </div>

            </div>
            <div>
            </div>
          </div>
        </div>

      </div>




      <Footer />
    </>
  )
}

export default SettingAdmin
