import { useState } from "react"
import axios from "axios"
import { Button } from "../components/ui/button"

const BASE_URL = import.meta.env.VITE_BASE_URL

export default function TokenCheck() {
    const [loginForm, setLoginForm]   = useState({ email: "", password: "" })
    const [loginMsg, setLoginMsg]     = useState(null)
    const [loginErr, setLoginErr]     = useState(null)
    const [tokenData, setTokenData]   = useState(null)
    const [tokenErr, setTokenErr]     = useState(null)
    const [loading, setLoading]       = useState(false)

    function handleChange(e) {
        setLoginForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    }

    async function handleLogin(e) {
        e.preventDefault()
        setLoginMsg(null)
        setLoginErr(null)
        setTokenData(null)
        setTokenErr(null)

        if (!loginForm.email || !loginForm.password) {
            setLoginErr("Please fill in both fields.")
            return
        }

        try {
            setLoading(true)
            await axios.post(`${BASE_URL}/api/auth/login`, loginForm, { withCredentials: true })
            setLoginMsg("Login successful — cookie set in browser.")
            setLoginForm({ email: "", password: "" })
        } catch (err) {
            setLoginErr(err.response?.data?.message || "Login failed.")
        } finally {
            setLoading(false)
        }
    }

    async function handleTokenCheck() {
        setTokenData(null)
        setTokenErr(null)
        try {
            const res = await axios.get(`${BASE_URL}/api/auth/token-check`, { withCredentials: true })
            setTokenData(res.data)
        } catch (err) {
            setTokenErr(err.response?.data?.message || "Token check failed.")
        }
    }

    return (
        <div className="max-w-xl space-y-8">
            <h1 className="text-2xl font-bold text-green-700">Token Check</h1>

            {/* Step 1 — Login to get cookie */}
            <div className="bg-white border border-green-100 rounded-xl shadow p-5 space-y-4">
                <p className="text-sm font-semibold text-green-700">Step 1 — Login to set the cookie</p>

                {loginMsg && (
                    <p className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-md px-4 py-2">
                        ✓ {loginMsg}
                    </p>
                )}
                {loginErr && (
                    <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-md px-4 py-2">
                        ✗ {loginErr}
                    </p>
                )}

                <form onSubmit={handleLogin} className="space-y-3">
                    <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">Email</label>
                        <input
                            name="email"
                            type="email"
                            value={loginForm.email}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">Password</label>
                        <input
                            name="password"
                            type="password"
                            value={loginForm.password}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                        />
                    </div>
                    <Button type="submit" disabled={loading}>
                        {loading ? "Logging in..." : "Login"}
                    </Button>
                </form>
            </div>

            {/* Step 2 — Check token */}
            <div className="bg-white border border-green-100 rounded-xl shadow p-5 space-y-4">
                <p className="text-sm font-semibold text-green-700">Step 2 — Check the JWT token</p>
                <p className="text-xs text-gray-500">
                    After logging in above, click this button. Axios sends the HttpOnly cookie automatically.
                </p>

                <Button onClick={handleTokenCheck}>Check Token</Button>

                {tokenErr && (
                    <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-md px-4 py-2">
                        ✗ {tokenErr}
                    </p>
                )}

                {tokenData && (
                    <div className="space-y-3">
                        <p className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-md px-4 py-2">
                            ✓ {tokenData.message}
                        </p>

                        <div className="space-y-2">
                            <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Raw Token</p>
                            <p className="text-xs break-all bg-gray-50 border border-gray-200 rounded-md px-3 py-2 font-mono text-gray-700">
                                {tokenData.token}
                            </p>
                            <p className="text-xs text-gray-400">
                                Copy this and paste it into{" "}
                                <a
                                    href="https://jwt.io"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-green-600 underline"
                                >
                                    jwt.io
                                </a>{" "}
                                to inspect the full payload.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Decoded Payload</p>
                            <div className="bg-gray-50 border border-gray-200 rounded-md px-3 py-2 space-y-1">
                                <p className="text-xs font-mono text-gray-700">
                                    <span className="text-green-600">id</span>: {tokenData.decoded.id}
                                </p>
                                <p className="text-xs font-mono text-gray-700">
                                    <span className="text-green-600">iat</span>: {tokenData.decoded.iat}{" "}
                                    <span className="text-gray-400">
                                        ({new Date(tokenData.decoded.iat * 1000).toLocaleString()})
                                    </span>
                                </p>
                                <p className="text-xs font-mono text-gray-700">
                                    <span className="text-green-600">exp</span>: {tokenData.decoded.exp}{" "}
                                    <span className="text-gray-400">
                                        ({new Date(tokenData.decoded.exp * 1000).toLocaleString()})
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
