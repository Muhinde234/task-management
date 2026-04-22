import React from 'react';

const Button = ({ children, onClick }) => {
    return (
        <button
            className='w-full text-white py-2 px-4 rounded-lg bg-blue-300 focus:outline-none'
            onClick={onClick}
        >
            {children}
        </button>
    );
};

export default Button;