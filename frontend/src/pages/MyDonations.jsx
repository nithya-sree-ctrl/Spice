import { useState, useEffect } from "react"
import { getDonations, updateDonation, deleteDonation } from "../services/donationService"
import { Button } from "../components/ui/button"

const fields = [
    { key: "foodName",    label: "Food Name",       type: "text"   },
    { key: "quantity",    label: "Quantity",         type: "number" },
    { key: "description", label: "Food Description", type: "text"   },
    { key: "location",    label: "Location",         type: "text"   },
]

export default function MyDonations() {
    const [donations, setDonations]       = useState([])
    const [loading, setLoading]           = useState(true)
    const [error, setError]               = useState(null)
    const [editingId, setEditingId]       = useState(null)
    const [editForm, setEditForm]         = useState({})
    const [editImageFile, setEditImageFile]   = useState(null)
    const [editImagePreview, setEditImagePreview] = useState(null)
    const [editError, setEditError]       = useState(null)
    const [successId, setSuccessId]       = useState(null)
    const [deletedMsg, setDeletedMsg]     = useState(false)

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

    function startEdit(donation) {
        setEditingId(donation._id)
        setEditForm({
            foodName:    donation.foodName,
            quantity:    donation.quantity,
            description: donation.description,
            location:    donation.location,
        })
        setEditImageFile(null)
        setEditImagePreview(donation.imageUrl || null)
        setEditError(null)
        setSuccessId(null)
    }

    function cancelEdit() {
        setEditingId(null)
        setEditForm({})
        setEditImageFile(null)
        setEditImagePreview(null)
        setEditError(null)
    }

    function handleEditChange(e, key) {
        setEditForm((prev) => ({
            ...prev,
            [key]: key === "quantity" ? Number(e.target.value) : e.target.value,
        }))
    }

    function handleEditImageChange(e) {
        const file = e.target.files[0]
        if (!file) return
        if (file.size > 5 * 1024 * 1024) {
            setEditError("Image must be smaller than 5 MB.")
            return
        }
        setEditImageFile(file)
        setEditImagePreview(URL.createObjectURL(file))
        setEditError(null)
    }

    async function handleUpdate(id) {
        try {
            setEditError(null)

            const formData = new FormData()
            formData.append("foodName", editForm.foodName)
            formData.append("quantity", editForm.quantity)
            formData.append("description", editForm.description)
            formData.append("location", editForm.location)
            if (editImageFile) {
                formData.append("image", editImageFile)
            }

            const res = await updateDonation(id, formData)
            setDonations((prev) =>
                prev.map((d) => (d._id === id ? res.data : d))
            )
            setEditingId(null)
            setEditForm({})
            setEditImageFile(null)
            setEditImagePreview(null)
            setSuccessId(id)
            setTimeout(() => setSuccessId(null), 3000)
        } catch (err) {
            setEditError(err.response?.data?.message || err.message)
        }
    }

    async function handleDelete(id) {
        const confirmed = window.confirm("Are you sure you want to delete this donation?")
        if (!confirmed) return
        try {
            await deleteDonation(id)
            setDonations((prev) => prev.filter((d) => d._id !== id))
            setDeletedMsg(true)
            setTimeout(() => setDeletedMsg(false), 3000)
        } catch (err) {
            setError(err.response?.data?.message || err.message)
        }
    }

    if (loading) {
        return (
            <div className="max-w-2xl">
                <h1 className="text-2xl font-bold text-green-700 mb-6">My Donations</h1>
                <p className="text-sm text-gray-500">Loading donations...</p>
            </div>
        )
    }

    return (
        <div className="max-w-2xl">
            <h1 className="text-2xl font-bold text-green-700 mb-6">My Donations</h1>

            {error && (
                <p className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md px-4 py-2">
                    ✗ {error}
                </p>
            )}

            {deletedMsg && (
                <p className="mb-4 text-sm text-green-700 bg-green-50 border border-green-200 rounded-md px-4 py-2">
                    ✓ Donation deleted successfully.
                </p>
            )}

            {donations.length === 0 ? (
                <p className="text-sm text-gray-500">No donations yet. Go to Donate Food to add one.</p>
            ) : (
                <div className="space-y-4">
                    {donations.map((donation) =>
                        editingId === donation._id ? (

                            /* ── Edit card ── */
                            <div key={donation._id} className="bg-white border border-green-300 rounded-xl shadow p-5 space-y-3">
                                <p className="text-sm font-semibold text-green-700">Editing Donation</p>

                                {editError && (
                                    <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded px-3 py-1">
                                        ✗ {editError}
                                    </p>
                                )}

                                {fields.map(({ key, label, type }) => (
                                    <div key={key}>
                                        <label className="block text-xs font-medium text-gray-500 mb-1">{label}</label>
                                        <input
                                            type={type}
                                            value={editForm[key] ?? ""}
                                            onChange={(e) => handleEditChange(e, key)}
                                            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                                        />
                                    </div>
                                ))}

                                <div>
                                    <label className="block text-xs font-medium text-gray-500 mb-1">Replace Image (optional)</label>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleEditImageChange}
                                        className="w-full text-sm text-gray-500 file:mr-3 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-xs file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
                                    />
                                    {editImagePreview && (
                                        <img
                                            src={editImagePreview}
                                            alt="Preview"
                                            className="mt-2 w-full max-h-40 object-cover rounded-md border border-green-100"
                                        />
                                    )}
                                </div>

                                <div className="flex gap-2 pt-2">
                                    <Button onClick={() => handleUpdate(donation._id)}>Update</Button>
                                    <Button variant="outline" onClick={cancelEdit}>Cancel</Button>
                                </div>
                            </div>

                        ) : (

                            /* ── Display card ── */
                            <div key={donation._id} className="bg-white border border-green-100 rounded-xl shadow p-5">
                                {successId === donation._id && (
                                    <p className="mb-2 text-xs text-green-700 bg-green-50 border border-green-200 rounded px-3 py-1">
                                        ✓ Updated successfully.
                                    </p>
                                )}

                                {donation.imageUrl && (
                                    <img
                                        src={donation.imageUrl}
                                        alt={donation.foodName}
                                        className="w-full max-h-48 object-cover rounded-md mb-3 border border-green-100"
                                        onError={(e) => { e.target.style.display = "none" }}
                                    />
                                )}

                                <div className="flex items-start justify-between gap-4">
                                    <div className="space-y-1">
                                        <p className="text-sm font-semibold text-gray-800">{donation.foodName}</p>
                                        <p className="text-xs text-gray-500">
                                            Qty: {donation.quantity}&nbsp;&nbsp;|&nbsp;&nbsp;{donation.location}
                                        </p>
                                        <p className="text-xs text-gray-400">{donation.description}</p>
                                    </div>

                                    <div className="flex gap-2 shrink-0">
                                        <Button variant="outline" onClick={() => startEdit(donation)}>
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

                        )
                    )}
                </div>
            )}
        </div>
    )
}
