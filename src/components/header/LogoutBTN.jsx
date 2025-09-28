import React from 'react'
import {useDispatch} from 'react-redux'
import authService from '../../AppWrite/auth'
import {logout} from '../../Store/authSlice'

function LogoutBTN() {
    const dispatch = useDispatch();

    const logouthandler = () => {
        authService.logout().then(() => {
            dispatch(logout());
        })
    }
    
    return (
        <button 
            className='inline-bock px-6 py-2 duration-200 hover:bg-blue-100 rounded-full'
            onClick={logouthandler}
        >
            LogOut
        </button>
    )
}

export default LogoutBTN
