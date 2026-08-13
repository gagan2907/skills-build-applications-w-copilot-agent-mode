import express from 'express';
import apiRouter from './routes/index.js';
import { connectDatabase, connectionString } from './config/database.js';
import { getBackendBaseUrl } from './utils/baseUrl.js';
const app = express();
const PORT = process.env.PORT || 8000;
// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Health check route
app.get('/health', (req, res) => {
    res.json({ status: 'OK', message: 'OctoFit Tracker API is running' });
});
app.use('/api', apiRouter);
app.use((error, _req, res, _next) => {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
});
// Start server
async function startServer() {
    try {
        await connectDatabase();
        const baseUrl = getBackendBaseUrl(Number(PORT));
        app.listen(PORT, () => {
            console.log(`Server running on ${baseUrl}`);
            console.log(`MongoDB: ${connectionString}`);
        });
    }
    catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
}
startServer();
export default app;
//# sourceMappingURL=server.js.map