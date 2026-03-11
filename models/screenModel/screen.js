const mongoose = require('mongoose');

const screenSchema = new mongoose.Schema({
  screenNumber: String,
  theater: { type: mongoose.Schema.Types.ObjectId, ref: 'Theater' }
});

module.exports = mongoose.model('Screen', screenSchema);
