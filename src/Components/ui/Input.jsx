import React from 'react'
import { forwardRef, useId } from 'react'
import clsx from 'clsx'
import { twMerge } from 'tailwind-merge'

const Input = forwardRef(function Input({
    label,
    labelClassName = "",
    type = "text",
    className = "",
    ...props
}, ref) {

    const id = useId()

    return (
        <div className='w-full'>
            {label && <label
                htmlFor={id}
                className={twMerge(clsx(`inline-block mb-1 pl-1 text-xl`, labelClassName))} // twMarge us to marge css classes like some time added same class in multi time 
            >
                {label}
            </label>}
            <input
                type={type}
                className={`px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-300 w-full ${className}`}
                {...props}
                ref={ref}
                id={id}
            />

        </div>
    )
})

export default Input