import { connectDatabase, disconnectDatabase } from '../config/database.js';
import { Activity } from '../models/Activity.js';
import { Leaderboard } from '../models/Leaderboard.js';
import { Team } from '../models/Team.js';
import { User } from '../models/User.js';
import { Workout } from '../models/Workout.js';
/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
    try {
        await connectDatabase();
        await Promise.all([
            Activity.deleteMany({}),
            Leaderboard.deleteMany({}),
            Team.deleteMany({}),
            User.deleteMany({}),
            Workout.deleteMany({}),
        ]);
        const users = await User.insertMany([
            {
                username: 'alex_runner',
                email: 'alex@example.com',
                fullName: 'Alex Runner',
                age: 16,
                fitnessLevel: 'intermediate',
                points: 150,
            },
            {
                username: 'sam_lifter',
                email: 'sam@example.com',
                fullName: 'Sam Lifter',
                age: 17,
                fitnessLevel: 'beginner',
                points: 120,
            },
        ]);
        await Team.create({
            name: 'Cardio Crew',
            description: 'Team focused on endurance challenges',
            createdBy: users[0]._id,
            members: [users[0]._id, users[1]._id],
        });
        await Activity.insertMany([
            {
                userId: users[0]._id,
                type: 'running',
                durationMinutes: 30,
                caloriesBurned: 320,
            },
            {
                userId: users[1]._id,
                type: 'strength',
                durationMinutes: 40,
                caloriesBurned: 280,
            },
        ]);
        await Workout.insertMany([
            {
                title: 'Morning Cardio Blast',
                level: 'beginner',
                category: 'cardio',
                durationMinutes: 20,
                description: 'Easy cardio session to build consistency',
            },
            {
                title: 'Power Strength Circuit',
                level: 'intermediate',
                category: 'strength',
                durationMinutes: 35,
                description: 'Full-body strength workout using bodyweight',
            },
        ]);
        await Leaderboard.insertMany([
            {
                userId: users[0]._id,
                totalPoints: 150,
                rank: 1,
                period: 'all-time',
            },
            {
                userId: users[1]._id,
                totalPoints: 120,
                rank: 2,
                period: 'all-time',
            },
        ]);
        console.log('Database seeding complete');
        await disconnectDatabase();
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}
seedDatabase();
//# sourceMappingURL=seed.js.map