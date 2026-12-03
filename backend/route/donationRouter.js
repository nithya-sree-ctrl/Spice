import express from "express"
import {
    getDonations,
    addDonation,
    getDonation,
    updateDonation,
    deleteDonation,
} from "../controller/DonationController.js"
import validateSchema from "../middleware/validateSchema.js"
import upload from "../middleware/upload.js"

const router = express.Router()

router.get("/", getDonations)
router.post("/", upload.single("image"), validateSchema, addDonation)
router.get("/:id", getDonation)
router.put("/:id", upload.single("image"), validateSchema, updateDonation)
router.delete("/:id", deleteDonation)

export default router
