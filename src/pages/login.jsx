import React, {useState} from 'react';
import InputField from '../components/input';
import Checkbox from '../components/checkbox';
import Button from '../components/button';
import Link from '../components/link';

const Login = () => {

    const [password,setPassword]=useState("");
    const [name,setName]=useState("") ;
    
    return (
    <div className='min-h-screen flex items-center justify-center '>
        <div className='bg-gray-100 p-8 rounded-lg shadow-lg w-full max-w-md'>
            <h1 className='text-3xl font-bold text-center text-black-500 mb-6'>Welcome back</h1>

            <InputField label="Username" type="text" id="username" placeholder="Type your username"  value={name}/>
            <InputField label="Password" type="password" id="password" placeholder="Type your password"  value={password} />

            <div className='flex p-3'>
                <Checkbox label="Remember Me" id="rememberMe" />
                <div className='text-right ml-auto'>
                    <Link href="#">Forgot password?</Link>
                </div>
            </div>

            <Button>LOGIN</Button>
        </div>
    </div>
    );
};

export default Login;