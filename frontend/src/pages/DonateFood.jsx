import { useState } from "react"
import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "../components/ui/button"
import { addDonation } from "../services/donationService"

const schema = z.object({
    foodName:    z.string().min(1, "Food name is required."),
    quantity:    z.number({ invalid_type_error: "Quantity must be a number." }).positive("Quantity must be a positive number."),
    description: z.string().min(1, "Food description is required."),
    location:    z.string().min(1, "Location is required."),
})

export default function DonateFood() {
    const navigate = useNavigate()
    const [apiError, setApiError]     = useState(null)
    const [submitting, setSubmitting] = useState(false)
    const [imageFile, setImageFile]   = useState(null)
    const [imagePreview, setImagePreview] = useState(null)
    const [imageError, setImageError] = useState(null)

    const { register, handleSubmit, reset, formState: { errors } } = useForm({
        resolver: zodResolver(schema),
    })

    function handleImageChange(e) {
        const file = e.target.files[0]
        setImageError(null)

        if (!file) {
            setImageFile(null)
            setImagePreview(null)
            return
        }

        if (file.size > 5 * 1024 * 1024) {
            setImageError("Image must be smaller than 5 MB.")
            setImageFile(null)
            setImagePreview(null)
            return
        }

        setImageFile(file)
        setImagePreview(URL.createObjectURL(file))
    }

    async function onSubmit(data) {
        try {
            setApiError(null)
            setSubmitting(true)

            const formData = new FormData()
            formData.append("foodName", data.foodName)
            formData.append("quantity", data.quantity)
            formData.append("description", data.description)
            formData.append("location", data.location)
            if (imageFile) {
                formData.append("image", imageFile)
            }

            await addDonation(formData)
            reset()
            setImageFile(null)
            setImagePreview(null)
            navigate("/my-donations")
        } catch (err) {
            setApiError(err.response?.data?.message || err.message)
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <div className="max-w-lg">
            <h1 className="text-2xl font-bold text-green-700 mb-6">Donate Food</h1>

            {apiError && (
                <p className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md px-4 py-2">
                    ✗ {apiError}
                </p>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Food Name</label>
                    <input
                        {...register("foodName")}
                        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                    />
                    {errors.foodName && <p className="text-red-500 text-xs mt-1">{errors.foodName.message}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
                    <input
                        type="number"
                        {...register("quantity", { valueAsNumber: true })}
                        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                    />
                    {errors.quantity && <p className="text-red-500 text-xs mt-1">{errors.quantity.message}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Food Description</label>
                    <textarea
                        {...register("description")}
                        rows={3}
                        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                    />
                    {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                    <input
                        {...register("location")}
                        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                    />
                    {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location.message}</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Food Image (optional)</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="w-full text-sm text-gray-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-sm file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
                    />
                    {imageError && <p className="text-red-500 text-xs mt-1">{imageError}</p>}
                    {imagePreview && (
                        <img
                            src={imagePreview}
                            alt="Preview"
                            className="mt-3 w-full max-h-48 object-cover rounded-md border border-green-100"
                        />
                    )}
                </div>

                <Button type="submit" disabled={submitting}>
                    {submitting ? "Submitting..." : "Submit Donation"}
                </Button>
            </form>
        </div>
    )
}
