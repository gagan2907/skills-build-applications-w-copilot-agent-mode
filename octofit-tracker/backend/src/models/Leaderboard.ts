import mongoose, { Document, Schema, Types } from 'mongoose';

export interface ILeaderboard extends Document {
  userId: Types.ObjectId;
  totalPoints: number;
  rank: number;
  period: 'weekly' | 'monthly' | 'all-time';
}

const leaderboardSchema = new Schema<ILeaderboard>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    totalPoints: {
      type: Number,
      required: true,
      min: 0,
    },
    rank: {
      type: Number,
      required: true,
      min: 1,
    },
    period: {
      type: String,
      enum: ['weekly', 'monthly', 'all-time'],
      default: 'all-time',
    },
  },
  { timestamps: true }
);

leaderboardSchema.index({ period: 1, rank: 1 }, { unique: true });

export const Leaderboard = mongoose.model<ILeaderboard>('Leaderboard', leaderboardSchema);
