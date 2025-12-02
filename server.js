require('dotenv').config(); 

const express = require('express');
const mongoose = require('mongoose');
const todoRoutes = require('./routes/todos'); 

const app = express();

app.use(express.json()); 

app.use('/api/todos', todoRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`Connected to DB & server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.log(error);
  });