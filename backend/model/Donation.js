import mongoose from "mongoose"

const donationSchema = new mongoose.Schema(
    {
        foodName:    { type: String, required: [true, "Food name is required."] },
        quantity:    { type: Number, required: [true, "Quantity is required."], min: [1, "Quantity must be a positive number."] },
        description: { type: String, required: [true, "Description is required."] },
        location:    { type: String, required: [true, "Location is required."] },
        imageUrl:    { type: String },
    },
    { timestamps: true }
)

const Donation = mongoose.model("Donation", donationSchema)

export default Donation
