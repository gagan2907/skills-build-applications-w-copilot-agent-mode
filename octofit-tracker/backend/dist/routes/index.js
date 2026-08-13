import { Router } from 'express';
import activitiesRouter from './activities.js';
import leaderboardRouter from './leaderboard.js';
import teamsRouter from './teams.js';
import usersRouter from './users.js';
import workoutsRouter from './workouts.js';
const apiRouter = Router();
apiRouter.get('/health', (_req, res) => {
    res.json({ status: 'OK', message: 'OctoFit API routes are healthy' });
});
apiRouter.use('/users', usersRouter);
apiRouter.use('/teams', teamsRouter);
apiRouter.use('/activities', activitiesRouter);
apiRouter.use('/leaderboard', leaderboardRouter);
apiRouter.use('/workouts', workoutsRouter);
export default apiRouter;
//# sourceMappingURL=index.js.map