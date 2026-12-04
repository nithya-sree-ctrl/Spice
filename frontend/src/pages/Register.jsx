import { useState } from "react"
import { Link } from "react-router-dom"
import axios from "axios"
import { Button } from "../components/ui/button"

const BASE_URL = import.meta.env.VITE_BASE_URL

function getFriendlyError(err) {
    if (!err.response) return "Unable to connect to the server. Please try again."
    const message = err.response?.data?.message
    if (message) return message
    const status = err.response?.status
    if (status === 409) return "This email is already registered."
    if (status === 400) return "Please fill in all required fields."
    if (status === 500) return "Registration could not be completed due to a server error."
    return "Registration failed. Please try again."
}

export default function Register() {
    const [form, setForm]             = useState({ name: "", email: "", password: "" })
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

        if (!form.name || !form.email || !form.password) {
            setError("Please fill in all required fields.")
            return
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(form.email)) {
            setError("Please enter a valid email address.")
            return
        }

        if (form.password.length < 8) {
            setError("Password must contain at least 8 characters.")
            return
        }

        try {
            setSubmitting(true)
            const response = await axios.post(
                `${BASE_URL}/api/auth/register`,
                form,
                { withCredentials: true }
            )
            setMessage(response.data.message)
            setForm({ name: "", email: "", password: "" })
        } catch (err) {
            setError(getFriendlyError(err))
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <div className="max-w-md">
            <h1 className="text-2xl font-bold text-green-700 mb-6">Registration</h1>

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
                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                    <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                    />
                </div>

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
                    {submitting ? "Registering..." : "Register"}
                </Button>
            </form>

            <p className="mt-4 text-sm text-gray-500">
                Already have an account?{" "}
                <Link to="/login" className="text-green-600 hover:underline">
                    Login here
                </Link>
            </p>
        </div>
    )
}
