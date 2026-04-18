import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './models/User';
import Candidate from './models/Candidate';
import Election from './models/Election';
import dotenv from 'dotenv';

dotenv.config();

const seedDatabase = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/evoting';
    await mongoose.connect(mongoURI);
    console.log('✓ MongoDB connected');

    // Clear existing data (optional - remove if you want to preserve data)
    await User.deleteMany({});
    await Candidate.deleteMany({});
    await Election.deleteMany({});
    console.log('✓ Database cleared');

    // Create admin user
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const adminUser = new User({
      name: 'System Administrator',
      email: 'admin@evoting.com',
      password: hashedPassword,
      nationalId: 'ADMIN001',
      role: 'admin',
      hasVoted: false,
    });
    await adminUser.save();
    console.log('✓ Admin user created');

    // Create sample candidates
    const candidates = [
      { name: 'John Smith', party: 'Democratic Party', position: 'President', votes: 0 },
      { name: 'Sarah Johnson', party: 'Republican Party', position: 'President', votes: 0 },
      { name: 'Michael Brown', party: 'Independent', position: 'President', votes: 0 },
      { name: 'Emily Davis', party: 'Green Party', position: 'President', votes: 0 },
    ];

    await Candidate.insertMany(candidates);
    console.log('✓ Sample candidates created');

    // Create election
    const now = new Date();
    const election = new Election({
      title: '2024 Presidential Election',
      status: 'ongoing',
      startDate: new Date(now.getTime() - 24 * 60 * 60 * 1000),
      endDate: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000),
      totalVoters: 0,
      totalVotes: 0,
    });
    await election.save();
    console.log('✓ Election created');

    console.log('\n✓ Database seeding completed successfully!');
    console.log('\nAdmin Credentials:');
    console.log('  Email: admin@evoting.com');
    console.log('  Password: admin123');
    console.log('\nCandidates created: 4');

    process.exit(0);
  } catch (error) {
    console.error('✗ Database seeding failed:', error);
    process.exit(1);
  }
};

seedDatabase();
