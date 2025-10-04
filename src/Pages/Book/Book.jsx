// import React, { use } from 'react';



const Book = ({book}) => {
    console.log(book)
    const {bookName ,publisher,image, rating ,category ,tags ,yearOfPublishing} = book
    return (
        <div className="card bg-base-100  shadow-sm border border-gray-300 ">
  <figure className="bg-[rgba(19,19,19,0.05)] p-8 m-6 rounded-2xl">
    <img className='h-50 '
      src={image}
      alt="Shoes" />
  </figure>
  <div className="card-body p-6">
    <div className=" flex justify-center gap-15 text-xl  mb-4">
        {
            tags.map(tag => <button className="text-[#23BE0A] bg-[#23be0a0d] py-1 px-6 rounded-full">{tag}</button>)
        }
    </div>
    <h2 className="card-title flex justify-between">
      {bookName}
      <div >Published : <span className="badge badge-secondary">{yearOfPublishing}</span></div>
    </h2>
    <p> Book By : {publisher}</p>
    
      
      <div className="flex justify-between border-t border-dashed border-gray-300">
        <h2>{category}</h2>
        <h2>{rating}</h2>
      </div>
    
  </div>
</div>
    );
};

export default Book;