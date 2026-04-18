import mongoose, { Schema, Document } from 'mongoose';

interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  nationalId: string;
  role: 'voter' | 'admin';
  hasVoted: boolean;
  createdAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: [true, 'Name is required'] },
    email: { type: String, required: [true, 'Email is required'], unique: true, lowercase: true },
    password: { type: String, required: [true, 'Password is required'], minlength: 6 },
    nationalId: { type: String, required: [true, 'National ID is required'], unique: true },
    role: { type: String, enum: ['voter', 'admin'], default: 'voter' },
    hasVoted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model<IUser>('User', userSchema);
