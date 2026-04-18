import mongoose, { Schema, Document } from 'mongoose';

interface ICandidate extends Document {
  name: string;
  party: string;
  position: string;
  votes: number;
  image?: string;
  createdAt: Date;
}

const candidateSchema = new Schema<ICandidate>(
  {
    name: { type: String, required: [true, 'Candidate name is required'] },
    party: { type: String, required: [true, 'Party name is required'] },
    position: { type: String, required: [true, 'Position is required'] },
    votes: { type: Number, default: 0 },
    image: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model<ICandidate>('Candidate', candidateSchema);
