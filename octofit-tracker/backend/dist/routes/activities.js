import { Router } from 'express';
import { Activity } from '../models/Activity.js';
const activitiesRouter = Router();
activitiesRouter.get('/', async (_req, res) => {
    const activities = await Activity.find()
        .populate('userId', 'username fullName')
        .sort({ performedAt: -1 });
    res.json(activities);
});
activitiesRouter.get('/:id', async (req, res) => {
    const activity = await Activity.findById(req.params.id).populate('userId', 'username fullName');
    if (!activity) {
        return res.status(404).json({ message: 'Activity not found' });
    }
    return res.json(activity);
});
activitiesRouter.post('/', async (req, res) => {
    const activity = await Activity.create(req.body);
    return res.status(201).json(activity);
});
export default activitiesRouter;
//# sourceMappingURL=activities.js.map