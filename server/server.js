console.log('Server is starting...');
import express from 'express';
import { configDotenv } from 'dotenv';
import cors from 'cors';

import askAI from './utils/handleAI.js';


configDotenv();
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json())
app.use(express.urlencoded({extended : true}))

app.use(cors())

app.post('/test', async(req, res) => {

    const {question} = req.body

    console.log(question, 'from body quesiton')
    const aiMessage = await askAI(question);

  res.json({message : aiMessage, success : true});
});


app.listen(PORT, () => {console.log('port is running on ' + PORT) })