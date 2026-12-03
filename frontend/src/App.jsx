import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import Navbar from "./components/Navbar"
import Sidebar from "./components/Sidebar"
import Footer from "./components/Footer"
import Dashboard from "./pages/Dashboard"
import DonateFood from "./pages/DonateFood"
import AvailableFood from "./pages/AvailableFood"
import MyDonations from "./pages/MyDonations"
import Requests from "./pages/Requests"
import Register from "./pages/Register"

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex flex-1">
          <Sidebar />
          <main className="flex-1 p-8 bg-gray-50">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/donate-food" element={<DonateFood />} />
              <Route path="/available-food" element={<AvailableFood />} />
              <Route path="/my-donations" element={<MyDonations />} />
              <Route path="/requests" element={<Requests />} />
              <Route path="/register" element={<Register />} />
            </Routes>
          </main>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
