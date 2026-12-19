import mongoose from 'mongoose';
const jobSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  company: { type: String, required: true, trim: true },
  role: { type: String, required: true, trim: true },
  location: { type: String, default: '' },
  jobType: { type: String, enum: ['Full-time','Part-time','Internship','Contract','Remote'], default: 'Full-time' },
  status: { type: String, enum: ['Wishlist','Applied','Interview','Offer','Rejected'], default: 'Applied' },
  appliedDate: { type: Date, default: Date.now },
  deadline: { type: Date },
  salary: { type: String, default: '' },
  url: { type: String, default: '' },
  notes: { type: String, default: '' }
}, { timestamps: true });
jobSchema.index({ user:  1, appliedDate: -1 });
export default mongoose.model('Job', jobSchema);
