import mongoose, { Document, Types } from 'mongoose';
export interface IActivity extends Document {
    userId: Types.ObjectId;
    type: 'running' | 'walking' | 'cycling' | 'strength' | 'yoga' | 'other';
    durationMinutes: number;
    caloriesBurned: number;
    notes?: string;
    performedAt: Date;
}
export declare const Activity: mongoose.Model<IActivity, {}, {}, {}, Document<unknown, {}, IActivity, {}, mongoose.DefaultSchemaOptions> & IActivity & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IActivity>;
//# sourceMappingURL=Activity.d.ts.map