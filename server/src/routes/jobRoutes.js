import { Router } from 'express';
import auth from '../middleware/auth.js';
import { listJobs, createJob, updateJob, deleteJob, stats } from '../controllers/jobController.js';
const router = Router();
router.use(auth);
router.get('/stats', stats); router.route('/').get(listJobs).post(createJob);
router.route('/:id').put(updateJob).delete(deleteJob);
export default router;
