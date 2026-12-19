import Job from '../models/Job.js';
const fields = ['company','role','location','jobType','status','appliedDate','deadline','salary','url','notes'];
const clean = body => Object.fromEntries(fields.filter(k => body[k] !== undefined).map(k => [k, body[k]]));
export async function listJobs(req, res) {
  try {
    const { search, status } = req.query;
    const filter = { user: req.userId };
    if (status && status !== 'All') filter.status = status;
    if (search) filter.$or = ['company','role','location'].map(k => ({ [k]: { $regex: search, $options: 'i' } }));
    res.json(await Job.find(filter).sort({ appliedDate: -1, createdAt: -1 }));
  } catch { res.status(500).json({ message: 'Could not load applications' }); }
}
export async function createJob(req, res) {
  try {
    if (!req.body.company || !req.body.role) return res.status(400).json({ message: 'Company and role are required' });
    res.status(201).json(await Job.create({ ...clean(req.body), user: req.userId }));
  } catch { res.status(400).json({ message: 'Could not create application' }); }
}
export async function updateJob(req, res) {
  try {
    const job = await Job.findOneAndUpdate({ _id: req.params.id, user: req.userId }, clean(req.body), { new: true, runValidators: true });
    if (!job) return res.status(404).json({ message: 'Application not found' });
    res.json(job);
  } catch { res.status(400).json({ message: 'Could not update application' }); }
}
export async function deleteJob(req, res) {
  try {
    const job = await Job.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!job) return res.status(404).json({ message: 'Application not found' });
    res.json({ message: 'Application deleted' });
  } catch { res.status(500).json({ message: 'Could not delete application' }); }
}
export async function stats(req, res) {
  try {
    const jobs = await Job.find({ user: req.userId }).select('status');
    const counts = { total: jobs.length, Wishlist: 0, Applied: 0, Interview: 0, Offer: 0, Rejected: 0 };
    jobs.forEach(j => counts[j.status]++);
    res.json(counts);
  } catch { res.status(500).json({ message: 'Could not load statistics' }); }
}
