import mongoose from 'mongoose';

const tournamentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Vui lòng nhập tên giải đấu'],
    trim: true
  },
  organizer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  field: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Field',
    required: true
  },
  description: {
    type: String,
    required: true
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  registrationDeadline: {
    type: Date,
    required: true
  },
  maxTeams: {
    type: Number,
    required: true,
    min: 2
  },
  registeredTeams: [{
    team: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    teamName: String,
    players: [{
      name: String,
      number: Number
    }],
    registeredAt: {
      type: Date,
      default: Date.now
    }
  }],
  entryFee: {
    type: Number,
    required: true,
    min: 0
  },
  prizePool: {
    first: Number,
    second: Number,
    third: Number
  },
  format: {
    type: String,
    enum: ['knockout', 'round_robin', 'group_stage'],
    required: true
  },
  matches: [{
    round: String,
    team1: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    team2: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    date: Date,
    timeSlot: {
      start: String,
      end: String
    },
    score: {
      team1: Number,
      team2: Number
    },
    winner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    status: {
      type: String,
      enum: ['scheduled', 'in_progress', 'completed', 'cancelled'],
      default: 'scheduled'
    }
  }],
  standings: [{
    team: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    played: { type: Number, default: 0 },
    won: { type: Number, default: 0 },
    drawn: { type: Number, default: 0 },
    lost: { type: Number, default: 0 },
    goalsFor: { type: Number, default: 0 },
    goalsAgainst: { type: Number, default: 0 },
    goalDifference: { type: Number, default: 0 },
    points: { type: Number, default: 0 }
  }],
  status: {
    type: String,
    enum: ['draft', 'open', 'full', 'in_progress', 'completed', 'cancelled'],
    default: 'draft'
  },
  rules: String,
  images: [{
    type: String
  }]
}, {
  timestamps: true
});

const Tournament = mongoose.model('Tournament', tournamentSchema);

export default Tournament;
