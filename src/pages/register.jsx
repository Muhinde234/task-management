import React, { useState } from 'react';
import InputField from '../components/input';
import Checkbox from '../components/checkbox';
import Button from '../components/button';


const Register= () => {
    const [email,setEmail]=useState(""); 
    const [password,setPassword]=useState("");
    const [confirmPassword,setConfirmPassword]=useState("") ;
    const [name,setName]=useState("") ;



    return (
        <div className='min-h-screen flex items-center justify-center '>
        <div className='bg-gray-100 p-8 rounded-lg shadow-lg w-full max-w-md'>
            <h1 className='text-3xl font-bold text-center text-black-500 mb-6'>Register Here!</h1>
            <InputField label="Email" type="text" id="Email" placeholder="Type your Email"  value={email}/>
            <InputField label="Username" type="text" id="username" placeholder="Type your username" value={name}/>
            <InputField label="Password" type="password" id="password" placeholder="Type your password"  value={name} />
            <InputField label="Confirm password" type="password" id="password" placeholder="Type your password" value={confirmPassword}/>


            
            <div className=' p-3'>
                <Checkbox label="Trust this browser for 30 days" id="rememberMe" />
                <Checkbox label=" Don't trust this browser " id="rememberMe" />

                
            </div>

            <Button>Register</Button>
        </div>
        </div>


    );
};

export default Register;