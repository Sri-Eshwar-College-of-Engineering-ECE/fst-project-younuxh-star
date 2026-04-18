import mongoose, { Schema, Document } from 'mongoose';

interface IVote extends Document {
  voterId: mongoose.Types.ObjectId;
  candidateId: mongoose.Types.ObjectId;
  position: string;
  timestamp: Date;
}

const voteSchema = new Schema<IVote>({
  voterId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Voter ID is required'],
  },
  candidateId: {
    type: Schema.Types.ObjectId,
    ref: 'Candidate',
    required: [true, 'Candidate ID is required'],
  },
  position: { type: String, required: [true, 'Position is required'] },
  timestamp: { type: Date, default: Date.now },
});

export default mongoose.model<IVote>('Vote', voteSchema);
