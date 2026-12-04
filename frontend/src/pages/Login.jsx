import { useState } from "react"
import { Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { Button } from "../components/ui/button"

function getFriendlyError(err) {
    if (!err.response) return "Unable to connect to the server. Please try again."
    const message = err.response?.data?.message
    if (message) return message
    const status = err.response?.status
    if (status === 401) return "Invalid email or password."
    if (status === 400) return "Please fill in all required fields."
    if (status === 500) return "Server error. Please try again later."
    return "Login failed. Please try again."
}

export default function Login() {
    const { login }                   = useAuth()
    const [form, setForm]             = useState({ email: "", password: "" })
    const [message, setMessage]       = useState(null)
    const [error, setError]           = useState(null)
    const [submitting, setSubmitting] = useState(false)

    function handleChange(e) {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    }

    async function handleSubmit(e) {
        e.preventDefault()
        setMessage(null)
        setError(null)

        if (!form.email || !form.password) {
            setError("Please fill in all required fields.")
            return
        }

        try {
            setSubmitting(true)
            await login(form.email, form.password)
            setMessage("Login successful")
            setForm({ email: "", password: "" })
        } catch (err) {
            setError(getFriendlyError(err))
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <div className="max-w-md">
            <h1 className="text-2xl font-bold text-green-700 mb-6">Login</h1>

            {message && (
                <p className="mb-4 text-sm text-green-700 bg-green-50 border border-green-200 rounded-md px-4 py-2">
                    ✓ {message}
                </p>
            )}

            {error && (
                <p className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md px-4 py-2">
                    ✗ {error}
                </p>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                    <input
                        name="password"
                        type="password"
                        value={form.password}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                    />
                </div>

                <Button type="submit" disabled={submitting}>
                    {submitting ? "Logging in..." : "Login"}
                </Button>
            </form>

            <p className="mt-4 text-sm text-gray-500">
                Don't have an account?{" "}
                <Link to="/register" className="text-green-600 hover:underline">
                    Register here
                </Link>
            </p>
        </div>
    )
}
