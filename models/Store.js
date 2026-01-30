const mongoose = require('mongoose');

const storeSchema = new mongoose.Schema({
  name: String,
  description: String,
  link: String,
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  isPrivate: Boolean,
});

module.exports = mongoose.model('Store', storeSchema);
