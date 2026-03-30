import React, { useState } from 'react'
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom';
import authservice from '../Appwrite/auth-service';
import { login as authLogin } from '../store/authSlice'
import { Input } from './blog';
import clsx from 'clsx';



export function Login() {


    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors } } = useForm()
    const [error, setError] = useState(null)

    const login = async (data) => {
        setError("")
        try {

            let session = await authservice.userLogin(data)

            if (session) {
                let userData = await authservice.getCurrentUser()
                // console.log("userData from login:", userData)

                if (userData) {
                    dispatch(authLogin(userData))
                    navigate("/")
                }
            }
        } catch (error) {
            console.error(error);
            setError(error.message)
        }

    }

    return (
        <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">

            <div className="sm:mx-auto sm:w-full sm:max-w-sm">

                <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-gray-900">
                    Sign in to your account
                </h2>

            </div>

            <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">

                <form onSubmit={handleSubmit(login)} method="POST" className="space-y-6">
                    <div>
                        {error && <p className="text-red-600 mt-8 text-center"> {error} </p>}

                        <div className="mt-2">

                            <Input
                                label="Email adress"
                                labelClassName="block text-sm/6 font-medium text-gray-900"
                                placeholder='Enter your email'
                                type="email"
                                autoComplete="email"
                                className={clsx("block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6",
                                    error ? "border-red-500" : "border-green-500"
                                )}
                                {...register("email", {
                                    required: true,
                                    validate: {
                                        matchpattern: (value) => /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) || "Email address must be a valid address",
                                    }
                                })}
                            />
                            {errors.email && <p className="text-red-600 mt-8 text-center"> {errors.email.message} </p>}
                        </div>

                    </div>

                    <div>

                        <div className="mt-2">



                            <Input
                                label="Password"
                                labelClassName="block text-sm/6 font-medium text-gray-900"
                                type="password"
                                autoComplete="current-password"
                                className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                                {...register("password", {
                                    // required: true,
                                    // validate: {
                                    //     matchpattern: (value) => /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/.test(value) || " Wrong Password",
                                    // }
                                })}
                            />
                            {errors.password && <p className="text-red-600 mt-8 text-center"> {errors.password.message} </p>}
                        </div>

                    </div>

                    <div>
                        <button
                            type="submit"
                            className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 active:translate-y-0.5 transition-transform active:scale-99 "
                        >
                            Sign in
                        </button>
                    </div>
                </form>

                <p className="mt-10 text-center text-sm/6 text-gray-500">
                    Don&apos;t have any account?&nbsp;
                    <Link
                        to="/Signup"
                        className='text-lg ml-1 hover:underline text-black hover:text-blue-600 transition-all  ' >
                        Sign Up
                    </Link>

                </p>
            </div >
        </div >
    )
}

// export default Login