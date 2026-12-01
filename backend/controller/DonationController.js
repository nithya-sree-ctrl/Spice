import Donation from "../model/Donation.js"

// GET all donations
export const getDonations = async (req, res, next) => {
  try {
    const donations = await Donation.find().sort({ createdAt: -1 })
    res.status(200).json({ success: true, data: donations })
  } catch (error) {
    next(error)
  }
}

// POST add donation
export const addDonation = async (req, res, next) => {
  try {
    const donation = await Donation.create(req.body)
    res.status(201).json({ success: true, data: donation })
  } catch (error) {
    next(error)
  }
}

// GET one donation
export const getDonation = async (req, res, next) => {
  try {
    const donation = await Donation.findById(req.params.id)
    if (!donation) {
      return res.status(404).json({ success: false, message: "Donation not found." })
    }
    res.status(200).json({ success: true, data: donation })
  } catch (error) {
    next(error)
  }
}

// PUT update donation
export const updateDonation = async (req, res, next) => {
  try {
    const donation = await Donation.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
    if (!donation) {
      return res.status(404).json({ success: false, message: "Donation not found." })
    }
    res.status(200).json({ success: true, data: donation })
  } catch (error) {
    next(error)
  }
}

// DELETE donation
export const deleteDonation = async (req, res, next) => {
  try {
    const donation = await Donation.findByIdAndDelete(req.params.id)
    if (!donation) {
      return res.status(404).json({ success: false, message: "Donation not found." })
    }
    res.status(200).json({ success: true, message: "Donation deleted successfully." })
  } catch (error) {
    next(error)
  }
}
