import { Response } from 'express';
import Candidate from '../models/Candidate';
import Election from '../models/Election';
import User from '../models/User';
import Vote from '../models/Vote';

export const addCandidate = async (req: any, res: Response): Promise<void> => {
  try {
    const { name, party, position } = req.body;

    if (!name || !party || !position) {
      res.status(400).json({ message: 'All fields are required' });
      return;
    }

    const candidate = new Candidate({ name, party, position });
    await candidate.save();

    res.status(201).json({ message: 'Candidate added successfully', candidate });
  } catch (error) {
    res.status(500).json({ message: 'Error adding candidate', error: (error as Error).message });
  }
};

export const deleteCandidate = async (req: any, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    await Candidate.findByIdAndDelete(id);
    res.json({ message: 'Candidate deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting candidate', error: (error as Error).message });
  }
};

export const createElection = async (req: any, res: Response): Promise<void> => {
  try {
    const { title, startDate, endDate } = req.body;

    if (!title || !startDate || !endDate) {
      res.status(400).json({ message: 'All fields are required' });
      return;
    }

    const totalVoters = await User.countDocuments({ role: 'voter' });

    const election = new Election({
      title,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      totalVoters,
      status: 'upcoming',
    });

    await election.save();
    res.status(201).json({ message: 'Election created successfully', election });
  } catch (error) {
    res.status(500).json({ message: 'Error creating election', error: (error as Error).message });
  }
};

export const getElectionStats = async (req: any, res: Response): Promise<void> => {
  try {
    const election = await Election.findOne();
    const totalUsers = await User.countDocuments();
    const totalVoters = await User.countDocuments({ hasVoted: true });
    const totalCandidates = await Candidate.countDocuments();
    const totalVotes = await Vote.countDocuments();

    res.json({
      election,
      totalUsers,
      totalVoters,
      totalCandidates,
      totalVotes,
      votingPercentage: totalUsers > 0 ? ((totalVoters / totalUsers) * 100).toFixed(2) : 0,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching stats', error: (error as Error).message });
  }
};
