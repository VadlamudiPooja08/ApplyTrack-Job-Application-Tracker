import mongoose from 'mongoose';
import { STATUSES } from '../utils/validation.js';

const applicationSchema = new mongoose.Schema({
  company: { type: String, required: true, trim: true, maxlength: 100 },
  role: { type: String, required: true, trim: true, maxlength: 100 },
  status: { type: String, enum: STATUSES, default: 'Wishlist' },
  appliedDate: { type: Date, default: Date.now },
  location: { type: String, trim: true, maxlength: 100, default: '' },
  jobType: { type: String, enum: ['Full-time', 'Part-time', 'Internship', 'Contract', ''], default: '' },
  jobUrl: { type: String, trim: true, default: '' },
  contactEmail: { type: String, trim: true, lowercase: true, default: '' },
  notes: { type: String, trim: true, maxlength: 2000, default: '' }
}, { timestamps: true });

applicationSchema.index({ company: 'text', role: 'text', location: 'text' });
export default mongoose.model('Application', applicationSchema);
