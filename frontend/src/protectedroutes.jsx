import { Navigate } from 'react-router-dom'
import { jwtDecode } from 'jwt-decode'
import api from './api'
import { ACCESS_TOKEN, REFRESH_TOKEN } from './constants'
import { useEffect, useState } from 'react'

function ProtectedRoutes({ children }) {
    const [isAuthorized, setIsAuthorized] = useState(null)

    const refreshToken = async () => {
        const refresh = localStorage.getItem(REFRESH_TOKEN)
        if (!refresh) {
            return false
        }

        try {
            const res = await api.post('/api/token/refresh/', { refresh })
            if (res.status === 200 && res.data.access) {
                localStorage.setItem(ACCESS_TOKEN, res.data.access)
                return true
            }
            return false
        } catch (error) {
            console.log(error)
            return false
        }
    }

    const verifyToken = async () => {
        const token = localStorage.getItem(ACCESS_TOKEN)
        if (!token) {
            const refreshed = await refreshToken()
            setIsAuthorized(refreshed)
            return
        }

        try {
            const { exp } = jwtDecode(token)
            const now = Date.now() / 1000
            const isExpired = exp <= now

            if (isExpired) {
                const refreshed = await refreshToken()
                setIsAuthorized(refreshed)
            } else {
                setIsAuthorized(true)
            }
        } catch (error) {
            const refreshed = await refreshToken()
            setIsAuthorized(refreshed)
        }
    }

    useEffect(() => {
        verifyToken()
    }, [])

    if (isAuthorized === null) {
        return <div>loading...</div>
    }

    return isAuthorized ? children : <Navigate to="/login" />
}

export default ProtectedRoutes