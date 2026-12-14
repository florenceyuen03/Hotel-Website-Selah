import mongoose from 'mongoose'

const inquirySchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    topic: { type: String, required: true },
    message: { type: String, required: true, trim: true },
  },
  { timestamps: true }
)

export default mongoose.model('Inquiry', inquirySchema)