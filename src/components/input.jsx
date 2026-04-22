import React from 'react';

const InputField = ({ label, type, id, onChange,placeholder ,className ,props,value}) => {
    return (
        <div className='mb-2'>
            <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor={id}>
                {label}
            </label>
            <input
                type={type}
                id={id}
                onChange={onChange}
                placeholder={placeholder}
                className={`${className} w-full px-3 py-2 border-b-1 border-gray-300 p-3 focus:outline-none`} 
                {...props}
                value={value}

            />
        </div>
    );
};

export default InputField;