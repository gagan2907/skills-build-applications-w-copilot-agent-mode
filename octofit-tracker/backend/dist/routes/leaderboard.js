import { Router } from 'express';
import { Leaderboard } from '../models/Leaderboard.js';
const leaderboardRouter = Router();
leaderboardRouter.get('/', async (req, res) => {
    const periodParam = req.query.period;
    const period = periodParam === 'weekly' || periodParam === 'monthly' || periodParam === 'all-time'
        ? periodParam
        : 'all-time';
    const rows = await Leaderboard.find({ period })
        .populate('userId', 'username fullName')
        .sort({ rank: 1 });
    res.json(rows);
});
leaderboardRouter.post('/', async (req, res) => {
    const row = await Leaderboard.create(req.body);
    return res.status(201).json(row);
});
export default leaderboardRouter;
//# sourceMappingURL=leaderboard.js.map