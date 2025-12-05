const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const pollRoutes = require('./routes/polls');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/polls', pollRoutes);

const MONGO = 'mongodb://127.0.0.1:27017/polling-app';
mongoose.connect(MONGO)
  .then(()=> console.log('Mongo connected'))
  .catch(err => console.error(err));

const PORT = 3000;
app.listen(PORT, ()=> console.log('Server running on', PORT));
