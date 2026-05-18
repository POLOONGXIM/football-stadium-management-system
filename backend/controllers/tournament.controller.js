import Tournament from '../models/Tournament.model.js';

export const getTournaments = async (req, res, next) => {
  try {
    const { status } = req.query;
    const query = status ? { status } : {};
    const tournaments = await Tournament.find(query)
      .populate('organizer', 'name')
      .populate('field', 'name address')
      .sort('-startDate');
    res.json({ success: true, data: tournaments });
  } catch (error) {
    next(error);
  }
};

export const getTournament = async (req, res, next) => {
  try {
    const tournament = await Tournament.findById(req.params.id)
      .populate('organizer', 'name email phone')
      .populate('field')
      .populate('registeredTeams.team', 'name');
    res.json({ success: true, data: tournament });
  } catch (error) {
    next(error);
  }
};

export const createTournament = async (req, res, next) => {
  try {
    const tournament = await Tournament.create({
      ...req.body,
      organizer: req.user.id
    });
    res.status(201).json({ success: true, data: tournament });
  } catch (error) {
    next(error);
  }
};

export const registerTeam = async (req, res, next) => {
  try {
    const tournament = await Tournament.findById(req.params.id);
    
    if (!tournament || tournament.status !== 'open') {
      return res.status(400).json({ success: false, message: 'Giải đấu không mở đăng ký' });
    }

    if (tournament.registeredTeams.length >= tournament.maxTeams) {
      return res.status(400).json({ success: false, message: 'Giải đấu đã đủ đội' });
    }

    const alreadyRegistered = tournament.registeredTeams.some(
      t => t.team.toString() === req.user.id
    );

    if (alreadyRegistered) {
      return res.status(400).json({ success: false, message: 'Đã đăng ký' });
    }

    tournament.registeredTeams.push({
      team: req.user.id,
      teamName: req.body.teamName,
      players: req.body.players
    });

    if (tournament.registeredTeams.length === tournament.maxTeams) {
      tournament.status = 'full';
    }

    await tournament.save();
    res.json({ success: true, data: tournament });
  } catch (error) {
    next(error);
  }
};
