import Match from '../models/Match.model.js';
import Notification from '../models/Notification.model.js';

export const getMatches = async (req, res, next) => {
  try {
    const { level, date } = req.query;
    const query = { status: 'open' };
    if (level) query.level = level;
    if (date) query.date = new Date(date);

    const matches = await Match.find(query)
      .populate('creator', 'name')
      .populate('field', 'name address')
      .sort('-createdAt');

    res.json({ success: true, data: matches });
  } catch (error) {
    next(error);
  }
};

export const createMatch = async (req, res, next) => {
  try {
    const match = await Match.create({
      ...req.body,
      creator: req.user.id
    });
    res.status(201).json({ success: true, data: match });
  } catch (error) {
    next(error);
  }
};

export const acceptMatch = async (req, res, next) => {
  try {
    const match = await Match.findById(req.params.id);
    if (!match || match.status !== 'open') {
      return res.status(400).json({ success: false, message: 'Không hợp lệ' });
    }

    match.status = 'matched';
    match.opponent = req.user.id;
    match.opponentTeamName = req.body.teamName;
    match.matchedAt = new Date();
    await match.save();

    await Notification.create({
      user: match.creator,
      type: 'match_accepted',
      title: 'Có đội chấp nhận ghép kèo',
      message: `${req.body.teamName} đã chấp nhận ghép kèo`,
      data: { matchId: match._id }
    });

    res.json({ success: true, data: match });
  } catch (error) {
    next(error);
  }
};
