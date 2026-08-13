import mongoose, { Document, Schema } from 'mongoose';
const workoutSchema = new Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },
    level: {
        type: String,
        enum: ['beginner', 'intermediate', 'advanced'],
        required: true,
    },
    category: {
        type: String,
        enum: ['cardio', 'strength', 'mobility', 'recovery'],
        required: true,
    },
    durationMinutes: {
        type: Number,
        required: true,
        min: 5,
    },
    description: {
        type: String,
        required: true,
        trim: true,
    },
}, { timestamps: true });
export const Workout = mongoose.model('Workout', workoutSchema);
//# sourceMappingURL=Workout.js.map