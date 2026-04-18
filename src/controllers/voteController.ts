import { Response } from 'express';
import Candidate from '../models/Candidate';
import Vote from '../models/Vote';
import User from '../models/User';
import Election from '../models/Election';

export const getCandidates = async (req: any, res: Response): Promise<void> => {
  try {
    const candidates = await Candidate.find();
    res.json(candidates);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching candidates', error: (error as Error).message });
  }
};

export const vote = async (req: any, res: Response): Promise<void> => {
  try {
    const { candidateId, position } = req.body;
    const userId = req.userId;

    if (!candidateId || !position) {
      res.status(400).json({ message: 'Candidate ID and position are required' });
      return;
    }

    const user = await User.findById(userId);
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    if (user.hasVoted) {
      res.status(400).json({ message: 'You have already voted' });
      return;
    }

    const candidate = await Candidate.findById(candidateId);
    if (!candidate) {
      res.status(404).json({ message: 'Candidate not found' });
      return;
    }

    const vote = new Vote({
      voterId: userId,
      candidateId,
      position,
    });

    await vote.save();
    candidate.votes += 1;
    await candidate.save();
    user.hasVoted = true;
    await user.save();

    const election = await Election.findOne();
    if (election) {
      election.totalVotes += 1;
      await election.save();
    }

    res.json({ message: 'Vote recorded successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error recording vote', error: (error as Error).message });
  }
};

export const getResults = async (req: any, res: Response): Promise<void> => {
  try {
    const results = await Candidate.find().sort({ votes: -1 });
    const totalVotes = await Vote.countDocuments();
    
    res.json({
      totalVotes,
      results: results.map(candidate => ({
        id: candidate._id,
        name: candidate.name,
        party: candidate.party,
        position: candidate.position,
        votes: candidate.votes,
        percentage: totalVotes > 0 ? ((candidate.votes / totalVotes) * 100).toFixed(2) : 0,
      }))
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching results', error: (error as Error).message });
  }
};
