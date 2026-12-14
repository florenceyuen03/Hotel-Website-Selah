import { Router } from 'express'
import Inquiry from '../models/Inquiry.js'

const router = Router()

// Save a new inquiry
router.post('/', async (req, res) => {
  try {
    const inquiry = await Inquiry.create(req.body)
    res.status(201).json(inquiry)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// List all inquiries (for testing)
router.get('/', async (req, res) => {
  const inquiries = await Inquiry.find().sort({ createdAt: -1 })
  res.json(inquiries)
})

export default router