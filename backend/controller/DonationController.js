
import Donation from "../model/Donation.js";
import uploadToCloudinary from "../utils/uploadToCloudinary.js";

// GET all donations
export const getDonations = async (req, res, next) => {
    try {
        const donations = await Donation.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: donations
        });
    } catch (error) {
        next(error);
    }
};

// POST add donation
export const addDonation = async (req, res, next) => {
    try {
        const { foodName, quantity, description, location } = req.body;

        let imageUrl = "";

        if (req.file) {
            imageUrl = await uploadToCloudinary(req.file.buffer)
        }

        const donation = await Donation.create({
            foodName,
            quantity,
            description,
            location,
            imageUrl
        });

        res.status(201).json({
            success: true,
            message: "Donation created successfully",
            data: donation
        });

    } catch (error) {
        next(error);
    }
};

// GET one donation
export const getDonation = async (req, res, next) => {
    try {
        const donation = await Donation.findById(req.params.id);

        if (!donation) {
            return res.status(404).json({
                success: false,
                message: "Donation not found."
            });
        }

        res.status(200).json({
            success: true,
            data: donation
        });

    } catch (error) {
        next(error);
    }
};

// PUT update donation
export const updateDonation = async (req, res, next) => {
    try {
        const { foodName, quantity, description, location } = req.body;

        const updateData = {
            foodName,
            quantity,
            description,
            location
        };

        if (req.file) {
            updateData.imageUrl = await uploadToCloudinary(req.file.buffer)
        }

        const donation = await Donation.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true, runValidators: true }
        );

        if (!donation) {
            return res.status(404).json({
                success: false,
                message: "Donation not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Donation updated successfully",
            data: donation
        });

    } catch (error) {
        next(error);
    }
};

// DELETE donation
export const deleteDonation = async (req, res, next) => {
    try {
        const donation = await Donation.findByIdAndDelete(req.params.id);

        if (!donation) {
            return res.status(404).json({
                success: false,
                message: "Donation not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Donation deleted successfully."
        });

    } catch (error) {
        next(error);
    }
};
