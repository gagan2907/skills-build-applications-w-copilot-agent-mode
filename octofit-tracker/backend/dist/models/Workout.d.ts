import mongoose, { Document } from 'mongoose';
export interface IWorkout extends Document {
    title: string;
    level: 'beginner' | 'intermediate' | 'advanced';
    category: 'cardio' | 'strength' | 'mobility' | 'recovery';
    durationMinutes: number;
    description: string;
}
export declare const Workout: mongoose.Model<IWorkout, {}, {}, {}, Document<unknown, {}, IWorkout, {}, mongoose.DefaultSchemaOptions> & IWorkout & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IWorkout>;
//# sourceMappingURL=Workout.d.ts.map