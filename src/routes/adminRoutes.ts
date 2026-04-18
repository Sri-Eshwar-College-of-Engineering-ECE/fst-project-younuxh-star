import express from 'express';
import { authMiddleware, adminMiddleware } from '../middleware/auth';
import { addCandidate, deleteCandidate, createElection, getElectionStats } from '../controllers/adminController';

const router = express.Router();

router.post('/candidate', authMiddleware, adminMiddleware, addCandidate);
router.delete('/candidate/:id', authMiddleware, adminMiddleware, deleteCandidate);
router.post('/election', authMiddleware, adminMiddleware, createElection);
router.get('/stats', authMiddleware, adminMiddleware, getElectionStats);

export default router;
