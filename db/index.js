// db/index.js
const mongoose = require('mongoose');
const dbConfig = require('./db.config'); // or use process.env.MONGO_URL directly

mongoose.connect(dbConfig.url /* or process.env.MONGO_URL */, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(()=> console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

module.exports = mongoose.connection;
