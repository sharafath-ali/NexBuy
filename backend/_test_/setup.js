import mongoose from 'mongoose';
import { configDotenv } from 'dotenv';
import path from 'path';

// Load the root .env file
configDotenv({ path: path.resolve(process.cwd(), '.env') });

beforeAll(async () => {
  // Connect to the actual database before running any tests
  if (mongoose.connection.readyState === 0) {
    if (!process.env.MONGODBURL) {
      throw new Error('MONGODBURL is missing in .env');
    }
    await mongoose.connect(process.env.MONGODBURL);
  }
});

import { redis } from '../lib/redis.js';

afterAll(async () => {
  // Disconnect from the database to ensure Jest can exit cleanly
  await mongoose.connection.close();
  // Disconnect from Redis to prevent open handles
  await redis.quit();
});
