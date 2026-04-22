import React from 'react';

const Checkbox = ({ label, id }) => {
    return (
        <div className='text-left'>
            <input type="checkbox" id={id} className='mr-1' />
            <label htmlFor={id}>{label}</label>
        </div>
    );
};

export default Checkbox;