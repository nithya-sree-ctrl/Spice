import express from "express"
import {
  getDonations,
  addDonation,
  getDonation,
  updateDonation,
  deleteDonation,
} from "../controller/DonationController.js"
import validateSchema from "../middleware/validateSchema.js"

const router = express.Router()

router.get("/", getDonations)
router.post("/", validateSchema, addDonation)
router.get("/:id", getDonation)
router.put("/:id", validateSchema, updateDonation)
router.delete("/:id", deleteDonation)

export default router;
