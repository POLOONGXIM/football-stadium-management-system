import express from 'express';
import { getTournaments, getTournament, createTournament, registerTeam } from '../controllers/tournament.controller.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.route('/').get(getTournaments).post(protect, createTournament);
router.get('/:id', getTournament);
router.post('/:id/register', protect, registerTeam);

export default router;
