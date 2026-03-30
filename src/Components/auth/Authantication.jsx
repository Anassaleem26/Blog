import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'


function Authantication({ children, authantication = true }) {
    const [loader, setLoader] = useState(true)
    const navigate = useNavigate()
    const authStatus = useSelector(state => state.auth.status)

    useEffect(() => {
        (() => {
            if (authantication && !authStatus) {
                navigate("/Login")
            } else if (!authantication && authStatus) navigate("/")
                setLoader(false)
        })()
    }, [authantication, navigate, authStatus])

    return loader ? <h1>loading...</h1> : <>{children}</>
}

export default Authantication