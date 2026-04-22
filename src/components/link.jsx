import React from 'react';

const Link = ({ href, children }) => {
    return (
        <a href={href} className='text-sm text-purple-500 hover:text-blue-700'>
            {children}
        </a>
    );
};

export default Link;