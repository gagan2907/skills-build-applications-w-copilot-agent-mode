import { Router } from 'express';
import { Team } from '../models/Team.js';
const teamsRouter = Router();
teamsRouter.get('/', async (_req, res) => {
    const teams = await Team.find()
        .populate('createdBy', 'username fullName')
        .populate('members', 'username fullName')
        .sort({ createdAt: -1 });
    res.json(teams);
});
teamsRouter.get('/:id', async (req, res) => {
    const team = await Team.findById(req.params.id)
        .populate('createdBy', 'username fullName')
        .populate('members', 'username fullName');
    if (!team) {
        return res.status(404).json({ message: 'Team not found' });
    }
    return res.json(team);
});
teamsRouter.post('/', async (req, res) => {
    const team = await Team.create(req.body);
    return res.status(201).json(team);
});
export default teamsRouter;
//# sourceMappingURL=teams.js.map