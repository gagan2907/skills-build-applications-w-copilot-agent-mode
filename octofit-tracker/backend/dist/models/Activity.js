import mongoose, { Document, Schema, Types } from 'mongoose';
const activitySchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    type: {
        type: String,
        enum: ['running', 'walking', 'cycling', 'strength', 'yoga', 'other'],
        required: true,
    },
    durationMinutes: {
        type: Number,
        required: true,
        min: 1,
    },
    caloriesBurned: {
        type: Number,
        required: true,
        min: 0,
    },
    notes: {
        type: String,
        trim: true,
    },
    performedAt: {
        type: Date,
        default: Date.now,
    },
}, { timestamps: true });
export const Activity = mongoose.model('Activity', activitySchema);
//# sourceMappingURL=Activity.js.map