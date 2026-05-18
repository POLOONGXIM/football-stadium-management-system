import express from 'express';
import { getMatches, createMatch, acceptMatch } from '../controllers/match.controller.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.route('/').get(getMatches).post(protect, createMatch);
router.put('/:id/accept', protect, acceptMatch);

export default router;
