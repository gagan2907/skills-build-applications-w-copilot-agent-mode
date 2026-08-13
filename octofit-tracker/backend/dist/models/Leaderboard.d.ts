import mongoose, { Document, Types } from 'mongoose';
export interface ILeaderboard extends Document {
    userId: Types.ObjectId;
    totalPoints: number;
    rank: number;
    period: 'weekly' | 'monthly' | 'all-time';
}
export declare const Leaderboard: mongoose.Model<ILeaderboard, {}, {}, {}, Document<unknown, {}, ILeaderboard, {}, mongoose.DefaultSchemaOptions> & ILeaderboard & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, ILeaderboard>;
//# sourceMappingURL=Leaderboard.d.ts.map