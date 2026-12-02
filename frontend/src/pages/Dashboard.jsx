import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "../components/ui/button"
import api from "../api/axios"
import { getDonations } from "../services/donationService"

export default function Dashboard() {
  const navigate = useNavigate()
  const [backendStatus, setBackendStatus] = useState(null)
  const [apiError, setApiError]           = useState(null)
  const [stats, setStats]                 = useState({ total: 0 })

  useEffect(() => {
    document.title = "FoodRescue Dashboard"

    api.get("/api/health")
      .then((res) => setBackendStatus(res.data.message))
      .catch((err) => setApiError(err.message))

    getDonations()
      .then((res) => setStats({ total: res.data.length }))
      .catch(() => {})
  }, [])

  const cards = [
    { label: "Total Donations", value: stats.total },
  ]

  return (
    <div>
      <h1 className="text-2xl font-bold text-green-700 mb-6">Welcome to FoodRescue</h1>

      {backendStatus && (
        <p className="mb-6 text-sm text-green-700 bg-green-50 border border-green-200 rounded-md px-4 py-2">
          ✓ {backendStatus}
        </p>
      )}

      {apiError && (
        <p className="mb-6 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md px-4 py-2">
          ✗ Backend unavailable: {apiError}
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        {cards.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl shadow p-6 border border-green-100">
            <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
            <p className="text-3xl font-bold text-green-600">{stat.value}</p>
          </div>
        ))}
      </div>

      <Button onClick={() => navigate("/donate-food")}>Donate Food</Button>
    </div>
  )
}
