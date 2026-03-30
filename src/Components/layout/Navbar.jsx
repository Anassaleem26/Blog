
// import React, { useRef, useState } from "react";
// import useOnClickOutside from "../../hooks/useOnClickOutside";
// import useOnClickOutside from "../../../hooks/useOnClickOutside";

import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import LogoutBtn from "../LogoutBtn";
import { Login } from "../Login";
// import Login from "../../Page/Login";


export default function Navbar() {
    //   const ref = useRef<HTMLDivElement>(null);

    //   const [isModalOpen, setModalOpen] = useState(false);
    //  
    //   useOnClickOutside(ref, () => setModalOpen(false));
    // console.log(Navbar());


    const authStatus = useSelector((state) => state.auth.status)

    return (
        <header className="px-4 bg-coolGray-100 text-coolGray-800 w-full shadow-xl">
            <div className="container flex  justify-between h-16 mx-auto ">
                <Link
                    to="/"
                    aria-label="Back to homepage"
                    className="flex items-center p-2"

                >
                    <img className="w-40" src="/src/assets/Nav Logo/Blog_logo-removebg-preview.png" alt="" />
                </Link>

                <ul className="items-stretch hidden space-x-3 lg:flex text-center ">


                    < li className="flex">
                        <Link
                            to="/"
                            className="flex items-center px-4 -mb-1 border-b-2 border-transparent"
                            onClick={() => console.log("Home Clicked")
                            }
                        >
                            Home
                        </Link>
                    </li>


                    {authStatus && (
                        <li className="flex">
                            <Link
                                to="/all-post"
                                className="flex items-center px-4 -mb-1 border-b-2 border-transparent"
                                onClick={() => console.log("All-post page Clicked")
                                }

                            >
                                All Post
                            </Link>
                        </li>
                    )}

                    {authStatus && (
                        <li className="flex">
                            <Link
                                to="/add-post"
                                className="flex items-center px-4 -mb-1 border-b-2 border-transparent"
                                onClick={() => console.log("Add-post page Clicked")
                                }
                            >
                                Add Post
                            </Link>
                        </li>
                    )}
                </ul>

                {!authStatus && (
                    <div className="items-center flex-shrink-0 hidden lg:flex gap-4 ">

                        <Link to='/Login'>
                            <button
                                className="self-center px-8 py-3 rounded-md cursor-pointer active:translate-y-1 transform transition-transform duration-150 active:translate-y-1 active:scale-95 active:scale-95  border-2 border-gray-300"
                            > Sign in</button>
                        </Link>

                        <Link to='/Signup'>
                            <button className="self-center px-8 py-3 font-semibold rounded-md cursor-pointer active:translate-y-1 transform transition-transform duration-150
                   active:translate-y-1 active:scale-95 active:scale-95 border-2 border-blue-600 bg-blue-600 text-white">
                                Sign up
                            </button>
                        </Link>
                    </div>
                )}


                {authStatus && (
                    <Link to='/'>
                        <div className="self-center px-8 py-3 mt-1.5 rounded-md cursor-pointer active:translate-y-1 transform transition-transform duration-150 active:translate-y-1 active:scale-95 active:scale-95  border-2 border-gray-300">


                            <LogoutBtn />
                        </div>
                    </Link>
                )}



                {/* <button className="p-4 lg:hidden">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        className="w-6 h-6 text-coolGray-800"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M4 6h16M4 12h16M4 18h16"
                        ></path>
                    </svg>

                </button> */}


            </div>
        </header >
    );
}
