import mongoose, { Document, Types } from 'mongoose';
export interface ITeam extends Document {
    name: string;
    description: string;
    createdBy: Types.ObjectId;
    members: Types.ObjectId[];
}
export declare const Team: mongoose.Model<ITeam, {}, {}, {}, Document<unknown, {}, ITeam, {}, mongoose.DefaultSchemaOptions> & ITeam & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, ITeam>;
//# sourceMappingURL=Team.d.ts.map