console.log('Server is starting...');
import express from 'express';
import { configDotenv } from 'dotenv';
import cors from 'cors';
import { createResponse } from './routes/createResponse.js';

import askAI from './utils/handleAI.js';


configDotenv();
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json())
app.use(express.urlencoded({extended : true}))

app.use(cors())

app.use('/test', createResponse())

app.listen(PORT, () => {console.log('port is running on ' + PORT) })