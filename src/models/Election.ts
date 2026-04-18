import mongoose, { Schema, Document } from 'mongoose';

interface IElection extends Document {
  title: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  startDate: Date;
  endDate: Date;
  totalVoters: number;
  totalVotes: number;
  createdAt: Date;
}

const electionSchema = new Schema<IElection>(
  {
    title: { type: String, required: [true, 'Election title is required'] },
    status: { 
      type: String, 
      enum: ['upcoming', 'ongoing', 'completed'], 
      default: 'upcoming' 
    },
    startDate: { type: Date, required: [true, 'Start date is required'] },
    endDate: { type: Date, required: [true, 'End date is required'] },
    totalVoters: { type: Number, default: 0 },
    totalVotes: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model<IElection>('Election', electionSchema);
