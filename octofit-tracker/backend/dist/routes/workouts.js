import { Router } from 'express';
import { Workout } from '../models/Workout.js';
const workoutsRouter = Router();
workoutsRouter.get('/', async (_req, res) => {
    const workouts = await Workout.find().sort({ createdAt: -1 });
    res.json(workouts);
});
workoutsRouter.get('/:id', async (req, res) => {
    const workout = await Workout.findById(req.params.id);
    if (!workout) {
        return res.status(404).json({ message: 'Workout not found' });
    }
    return res.json(workout);
});
workoutsRouter.post('/', async (req, res) => {
    const workout = await Workout.create(req.body);
    return res.status(201).json(workout);
});
export default workoutsRouter;
//# sourceMappingURL=workouts.js.map