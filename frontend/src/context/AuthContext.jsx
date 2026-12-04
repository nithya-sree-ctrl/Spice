import { createContext, useContext, useState, useEffect } from "react"
import axios from "axios"

const AuthContext = createContext(null)

const BASE_URL = import.meta.env.VITE_BASE_URL

export function AuthProvider({ children }) {
    const [user, setUser]       = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        axios
            .get(`${BASE_URL}/api/auth/me`, { withCredentials: true })
            .then((res) => setUser(res.data.data))
            .catch(() => setUser(null))
            .finally(() => setLoading(false))
    }, [])

    async function login(email, password) {
        await axios.post(
            `${BASE_URL}/api/auth/login`,
            { email, password },
            { withCredentials: true }
        )
        const res = await axios.get(`${BASE_URL}/api/auth/me`, { withCredentials: true })
        setUser(res.data.data)
    }

    async function logout() {
        await axios.post(`${BASE_URL}/api/auth/logout`, {}, { withCredentials: true })
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{ user, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    return useContext(AuthContext)
}
