import Link from 'next/link';
import React from 'react';

const NotFoundPage = () => {
    return (
        <div className='justify-center items-center mx-auto bg-amber-100 p-10 rounded-lg text-center mt-20'>
            <h2 className='text-4xl mb-10'>404 - Page Not Found</h2>
            <Link
                href="/"
                className="inline-block bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
            >
                Go back to Home
            </Link>
        </div>
    );
};

export default NotFoundPage;