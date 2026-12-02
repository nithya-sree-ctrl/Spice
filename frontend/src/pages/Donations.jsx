import { useState, useEffect } from "react"
import { getDonations, addDonation, updateDonation, deleteDonation } from "../services/donationService"
import { Button } from "../components/ui/button"

const emptyForm = { foodName: "", quantity: "", description: "", location: "" }

export default function Donations() {
  const [donations, setDonations]   = useState([])
  const [form, setForm]             = useState(emptyForm)
  const [editingId, setEditingId]   = useState(null)
  const [loading, setLoading]       = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError]           = useState(null)
  const [formError, setFormError]   = useState(null)
  const [successMsg, setSuccessMsg] = useState(null)

  useEffect(() => {
    fetchDonations()
  }, [])

  async function fetchDonations() {
    try {
      setLoading(true)
      setError(null)
      const res = await getDonations()
      setDonations(res.data)
    } catch (err) {
      setError(err.response?.data?.message || err.message)
    } finally {
      setLoading(false)
    }
  }

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function showSuccess(msg) {
    setSuccessMsg(msg)
    setTimeout(() => setSuccessMsg(null), 3000)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setFormError(null)

    const { foodName, quantity, description, location } = form

    if (!foodName.trim())        return setFormError("Food name is required.")
    if (!quantity || Number(quantity) <= 0) return setFormError("Quantity must be a positive number.")
    if (!description.trim())     return setFormError("Description is required.")
    if (!location.trim())        return setFormError("Location is required.")

    try {
      setSubmitting(true)
      const payload = { foodName, quantity: Number(quantity), description, location }

      if (editingId) {
        const res = await updateDonation(editingId, payload)
        setDonations((prev) => prev.map((d) => (d._id === editingId ? res.data : d)))
        setEditingId(null)
        showSuccess("Donation updated successfully.")
      } else {
        const res = await addDonation(payload)
        setDonations((prev) => [res.data, ...prev])
        showSuccess("Donation added successfully.")
      }

      setForm(emptyForm)
    } catch (err) {
      setFormError(err.response?.data?.message || err.message)
    } finally {
      setSubmitting(false)
    }
  }

  function handleEdit(donation) {
    setEditingId(donation._id)
    setForm({
      foodName:    donation.foodName,
      quantity:    String(donation.quantity),
      description: donation.description,
      location:    donation.location,
    })
    setFormError(null)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  function handleCancel() {
    setEditingId(null)
    setForm(emptyForm)
    setFormError(null)
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this donation?")) return
    try {
      await deleteDonation(id)
      setDonations((prev) => prev.filter((d) => d._id !== id))
      showSuccess("Donation deleted successfully.")
    } catch (err) {
      setError(err.response?.data?.message || err.message)
    }
  }

  return (
    <div className="max-w-2xl">

      {/* ── Form ── */}
      <h1 className="text-2xl font-bold text-green-700 mb-6">
        {editingId ? "Edit Donation" : "Donate Food"}
      </h1>

      {formError && (
        <p className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md px-4 py-2">
          ✗ {formError}
        </p>
      )}

      {successMsg && (
        <p className="mb-4 text-sm text-green-700 bg-green-50 border border-green-200 rounded-md px-4 py-2">
          ✓ {successMsg}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4 mb-10">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Food Name</label>
          <input
            name="foodName"
            value={form.foodName}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
          <input
            name="quantity"
            type="number"
            value={form.quantity}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={3}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
          <input
            name="location"
            value={form.location}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
          />
        </div>

        <div className="flex gap-2">
          <Button type="submit" disabled={submitting}>
            {submitting ? "Saving..." : editingId ? "Update Donation" : "Submit Donation"}
          </Button>
          {editingId && (
            <Button type="button" variant="outline" onClick={handleCancel}>
              Cancel
            </Button>
          )}
        </div>
      </form>

      {/* ── Donations List ── */}
      <h2 className="text-lg font-semibold text-green-700 mb-4">My Donations</h2>

      {error && (
        <p className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md px-4 py-2">
          ✗ {error}
        </p>
      )}

      {loading ? (
        <p className="text-sm text-gray-500">Loading donations...</p>
      ) : donations.length === 0 ? (
        <p className="text-sm text-gray-500">No donations yet. Use the form above to add one.</p>
      ) : (
        <div className="space-y-4">
          {donations.map((donation) => (
            <div key={donation._id} className="bg-white border border-green-100 rounded-xl shadow p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-gray-800">{donation.foodName}</p>
                  <p className="text-xs text-gray-500">
                    Qty: {donation.quantity}&nbsp;&nbsp;|&nbsp;&nbsp;{donation.location}
                  </p>
                  <p className="text-xs text-gray-400">{donation.description}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <Button variant="outline" onClick={() => handleEdit(donation)}>
                    Edit
                  </Button>
                  <button
                    onClick={() => handleDelete(donation._id)}
                    className="px-3 py-1.5 text-xs rounded-md bg-red-500 text-white hover:bg-red-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
