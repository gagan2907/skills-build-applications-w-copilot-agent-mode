import { Router } from 'express';
import { User } from '../models/User.js';
const usersRouter = Router();
usersRouter.get('/', async (_req, res) => {
    const users = await User.find().sort({ createdAt: -1 });
    res.json(users);
});
usersRouter.get('/:id', async (req, res) => {
    const user = await User.findById(req.params.id);
    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }
    return res.json(user);
});
usersRouter.post('/', async (req, res) => {
    const user = await User.create(req.body);
    return res.status(201).json(user);
});
export default usersRouter;
//# sourceMappingURL=users.js.map