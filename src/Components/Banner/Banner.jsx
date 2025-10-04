import React from 'react';
import img from '../../assets/books.jpg'

const Banner = () => {
    return (
        <div className='bg-[#1313130d] flex justify-between py-20 px-30  items-center rounded-4xl m-10'>
            <div>
                <h1 className='font-bold text-5xl '>Books to freshen up <br /> your bookshelf</h1>
                <button className='btn bg-[#23BE0A] text-white font-semibold mt-10 text-2xl rounded-lg py-4'>View The List</button>
            </div>
            <div>
                <img className='rounded-3xl' src={img} alt="" />
            </div>
        </div>
    );
};

export default Banner;