import Application from '../models/Application.js';
import { validateApplication } from '../utils/validation.js';

export async function getApplications(req, res, next) {
  try {
    const { search = '', status = '' } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (search.trim()) filter.$or = [
      { company: { $regex: search.trim(), $options: 'i' } },
      { role: { $regex: search.trim(), $options: 'i' } },
      { location: { $regex: search.trim(), $options: 'i' } }
    ];
    const applications = await Application.find(filter).sort({ updatedAt: -1 });
    res.json({ applications, count: applications.length });
  } catch (error) { next(error); }
}

export async function getApplication(req, res, next) {
  try {
    const application = await Application.findById(req.params.id);
    if (!application) return res.status(404).json({ message: 'Application not found.' });
    res.json(application);
  } catch (error) { next(error); }
}

export async function createApplication(req, res, next) {
  try {
    const { errors, value } = validateApplication(req.body);
    if (Object.keys(errors).length) return res.status(400).json({ message: 'Please correct the highlighted fields.', errors });
    const application = await Application.create(value);
    res.status(201).json(application);
  } catch (error) { next(error); }
}

export async function updateApplication(req, res, next) {
  try {
    const { errors, value } = validateApplication(req.body);
    if (Object.keys(errors).length) return res.status(400).json({ message: 'Please correct the highlighted fields.', errors });
    const application = await Application.findByIdAndUpdate(req.params.id, value, { new: true, runValidators: true });
    if (!application) return res.status(404).json({ message: 'Application not found.' });
    res.json(application);
  } catch (error) { next(error); }
}

export async function deleteApplication(req, res, next) {
  try {
    const application = await Application.findByIdAndDelete(req.params.id);
    if (!application) return res.status(404).json({ message: 'Application not found.' });
    res.json({ message: 'Application deleted successfully.' });
  } catch (error) { next(error); }
}

export async function getStats(req, res, next) {
  try {
    const grouped = await Application.aggregate([{ $group: { _id: '$status', total: { $sum: 1 } } }]);
    const stats = { total: 0, Wishlist: 0, Applied: 0, Interview: 0, Offer: 0, Rejected: 0 };
    grouped.forEach(item => { stats[item._id] = item.total; stats.total += item.total; });
    res.json(stats);
  } catch (error) { next(error); }
}
