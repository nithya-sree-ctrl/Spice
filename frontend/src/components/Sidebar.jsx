import { NavLink } from "react-router-dom"

const links = [
    { label: "Dashboard",      to: "/dashboard" },
    { label: "Donate Food",    to: "/donate-food" },
    { label: "Available Food", to: "/available-food" },
    { label: "My Donations",   to: "/my-donations" },
    { label: "Requests",       to: "/requests" },
    { label: "Login",          to: "/login" },
    { label: "Registration",   to: "/register" },
    { label: "Token Check",    to: "/token-check" },
]

export default function Sidebar() {
    return (
        <aside className="w-52 bg-green-50 border-r border-green-200 min-h-screen p-4">
            <ul className="space-y-2">
                {links.map(({ label, to }) => (
                    <li key={to}>
                        <NavLink
                            to={to}
                            className={({ isActive }) =>
                                `block px-3 py-2 rounded-md text-sm font-medium ${
                                    isActive
                                        ? "bg-green-600 text-white"
                                        : "text-green-800 hover:bg-green-200"
                                }`
                            }
                        >
                            {label}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </aside>
    )
}
