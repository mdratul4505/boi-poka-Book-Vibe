import React, { Suspense } from 'react';
import Book from '../Book/Book';

const Books = ({ data }) => {
    // const bookPromise = fetch('./BookData.json').then(res=>res.json())
    return (
        <div>
            <h1 className='text-center font-semibold text-3xl pb-6'>Books</h1>

            <Suspense fallback={<sapn>loading....</sapn>}>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-10'>
                    {
                        data.map(book => <Book
                            key={book.bookId}
                            book={book}></Book>)
                    }
                </div>

            </Suspense>
        </div>
    );
};

export default Books;