const mongoose = require('mongoose');

const showSchema = new mongoose.Schema({
  movie: { type: mongoose.Schema.Types.ObjectId, ref: 'Movie' },
  screen: { type: mongoose.Schema.Types.ObjectId, ref: 'Screen' },
  date: Date,
  time: String,

  bookedSeats: {
    type: [String],
    default: []
  }
});

module.exports = mongoose.model('Show', showSchema);
