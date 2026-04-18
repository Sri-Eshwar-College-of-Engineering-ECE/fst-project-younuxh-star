import express from 'express';
import { getCandidates, vote, getResults } from '../controllers/voteController';
import { authMiddleware } from '../middleware/auth';

const router = express.Router();

router.get('/candidates', getCandidates);
router.post('/vote', authMiddleware, vote);
router.get('/results', getResults);

export default router;
