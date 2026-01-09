import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';
import router from './route/user_router.js';
import cors from 'cors';

dotenv.config(); // ⭐ MUST be on top

const app = express();

// ⭐ Body middleware (POST body fix)
app.use(bodyParser.json());
app.use(express.json()); // extra safe
app.use(cors()); // Enable CORS

// Routes
app.use('/api', router);

const PORT = process.env.PORT || 8000;
const MONGO_URL = process.env.MONGO_URL;

mongoose
  .connect(MONGO_URL)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Error connecting to MongoDB:', error);
  });
