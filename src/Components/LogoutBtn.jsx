import React from 'react'
import { useDispatch } from 'react-redux'
import authservice from '../Appwrite/auth-service'
import { logout } from '../store/authSlice'


function LogoutBtn() {

    const dispatch = useDispatch();
    const logoutHandler = async () => {

        try {
            await authservice.logout()
            dispatch(logout())

        } catch (error) {
            console.log("Logout failed", error);

        }

    }

    return (
        <button
            className="btn"
            onClick={logoutHandler}
        >Logout</button>
    )
}

export default LogoutBtn