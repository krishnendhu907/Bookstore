import React from 'react';
import Header from '../components/Header';
import Footer from '../../components/Footer';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <>
      <Header />
      {/*Landing*/}
      <div style={{ height: '500px' }} className="flex flex-col justify-center items-center bg-[url(/backgroundimage.jpg)] bg-cover bg-center text-white">
        <div style={{ height: '500px', backgroundColor: 'rgba(0,0,0,0.5)' }} className='w-full flex flex-col justify-center items-center'>
          <h1 className='text-5xl font-bold'>Wonderful Gifts</h1>
          <p>Give Your Family and Friends a Book</p>

          {/* === CORRECTED SEARCH BAR === */}
          <div className="mt-9 relative flex items-center">
            <input type="text" placeholder="Search Books" className='bg-white p-2 pr-10 rounded-3xl placeholder-gray-500 text-black w-80' />
            <FontAwesomeIcon icon={faMagnifyingGlass} className="absolute right-3 text-gray-500" />
          </div>
        </div>
      </div>
      {/*arrival*/}

      <section className='md:px-40 p-5 flex flex-col justify-center items-center'>
        <h1 className='text-2xl font-bold'>NEW ARRIVALS</h1>
        <h1 className='text-3xl'>Explore Our Latest Collection</h1>
        <div className="md:grid grid-cols-4 w-full mt-5">
          <div className="p-3">
            <div className="shadow  p-3 mx-4  rounded">
              <img width={'100%'} height={'300px'} src="https://cdn.pixabay.com/photo/2022/04/17/10/19/eyeglasses-7137804_1280.jpg" alt="book" />
              <div className="flex  flex-col justify-center items-center mt-4">
                <p className="text-blue-700 font-bold text-lg">Author</p>
                <p className="text-blue-700">Book Title</p>
                <p>$ 400</p>
              </div>
            </div>
          </div>
            <div className="p-3">
            <div className="shadow  p-3 mx-4  rounded">
              <img width={'100%'} height={'300px'} src="https://cdn.pixabay.com/photo/2022/04/17/10/19/eyeglasses-7137804_1280.jpg" alt="book" />
              <div className="flex  flex-col justify-center items-center mt-4">
                <p className="text-blue-700 font-bold text-lg">Author</p>
                <p className="text-blue-700">Book Title</p>
                <p>$ 400</p>
              </div>
            </div>
          </div>
            <div className="p-3">
            <div className="shadow p-3 mx-4 rounded">
              <img width={'100%'} height={'300px'} src="https://cdn.pixabay.com/photo/2022/04/17/10/19/eyeglasses-7137804_1280.jpg" alt="book" />
              <div className="flex  flex-col justify-center items-center mt-4">
                <p className="text-blue-700 font-bold text-lg">Author</p>
                <p className="text-blue-700">Book Title</p>
                <p>$ 400</p>
              </div>
            </div>
          </div>
            <div className="p-3">
            <div className="shadow p-3 mx-4 6 rounded">
              <img width={'100%'} height={'300px'} src="https://cdn.pixabay.com/photo/2022/04/17/10/19/eyeglasses-7137804_1280.jpg" alt="book" />
              <div className="flex  flex-col justify-center items-center mt-4">
                <p className="text-blue-700 font-bold text-lg">Author</p>
                <p className="text-blue-700">Book Title</p>
                <p>$ 400</p>
              </div>
            </div>
          </div>
        </div>
        

        <div className="text-center my-10">
          <Link to={'/all-books'} className='bg-blue-700 p-3 text-white font-bold rounded'>Explore More...</Link>
        </div>

      </section>

      {/*author*/}
      <section className="md:grid grid-cols-2 items-center gap-7   my-5 md:px-40 p-5">
        <div className="text-center">
          <h1 className='text-xl font-medium'>FEATURED AUTHORS</h1>
          <h2 className='text-2xl mb-5'>Capitavates with evert word</h2>
          <p className='text-justify'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus, laborum ut? Molestias veniam unde minus blanditiis nobis architecto voluptatem. Corrupti dolores quis tempore in, ad quam laborum modi provident iure. Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque consequuntur assumenda laboriosam, veritatis soluta illum impedit ullam, alias, tenetur tempora ducimus expedita esse placeat doloribus ea quae voluptas provident odit?Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur doloremque aperiam ab quisquam suscipit nesciunt, veniam facilis, ut dolore eligendi consequatur sunt impedit maxime amet, asperiores eveniet delectus laboriosam ullam!
          </p> <br />
          <p className='text-justify'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus, laborum ut? Molestias veniam unde minus blanditiis nobis architecto voluptatem. Corrupti dolores quis tempore in, ad quam laborum modi provident iure. Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque consequuntur assumenda laboriosam, veritatis soluta illum impedit ullam, alias, tenetur tempora ducimus expedita esse placeat doloribus ea quae voluptas provident odit?Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur doloremque aperiam ab quisquam suscipit nesciunt, veniam facilis, ut dolore eligendi consequatur sunt impedit maxime amet, asperiores eveniet delectus laboriosam ullam!
          </p>
        </div>
        <div className='p-5 flex justify-center items-center '>
          <img className='max-h-90 w-auto object-contain'

            src="https://images.squarespace-cdn.com/content/v1/6091c3e4f5f6071721c43f77/8722ad5e-1398-445d-afdb-30c7bd402a59/DSC06581.jpg"
            alt="auther"
          />
        </div>
      </section>
      {/*testimony*/}
      <section className='md:px-40 p-5 flex flex-col justify-center items-center'>
         <h1 className='text-2xl font-bold'>TESTIMONIALS</h1>
        <h1 className='text-3xl'>See What Others Are Saying</h1>
        <div className='my-5 flex flex-col justify-center items-center'>
          <img width={'200px'} height={'200px'} style={{borderRadius:'50%'}} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZjFK99N6ohOCljy_6k-2xoXIbM4JZeA_8bg&s" alt="user" />
          <h4 className='my-3'>John Joseph</h4>
          <p className='text-justify'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt sit quo distinctio rerum error laborum, exercitationem consectetur esse numquam voluptatum aut. Repellendus reiciendis ut sunt voluptate esse eos nemo facere. Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus hic cumque, commodi ratione tempore laborum voluptas officiis voluptatum quia quidem molestiae quibusdam nemo, deleniti velit veritatis sit quaerat odio nobis.
          </p>
        </div>

      </section>
      <Footer />
    </>
  )
}

export default Home;