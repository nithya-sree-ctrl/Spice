const validateSchema = (req, res, next) => {
  const { foodName, quantity, description, location } = req.body

  if (!foodName || typeof foodName !== "string" || foodName.trim() === "") {
    return res.status(400).json({ success: false, message: "Food name is required." })
  }

  if (quantity === undefined || quantity === null || isNaN(quantity) || Number(quantity) <= 0) {
    return res.status(400).json({ success: false, message: "Quantity must be a positive number." })
  }

  if (!description || typeof description !== "string" || description.trim() === "") {
    return res.status(400).json({ success: false, message: "Description is required." })
  }

  if (!location || typeof location !== "string" || location.trim() === "") {
    return res.status(400).json({ success: false, message: "Location is required." })
  }

  next()
}

export default validateSchema
