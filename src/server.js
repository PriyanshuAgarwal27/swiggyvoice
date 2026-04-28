require('dotenv').config();
const express = require('express');
const twilio = require('twilio');
const { getAgentResponse } = require('./agent');
const { clearSession } = require('./session');

const app = express();
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

const twilioClient = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

app.get('/', (req, res) => {
  res.send('SwiggyVoice server is running.');
});

app.post('/webhook', async (req, res) => {
  const userMessage = req.body.Body?.trim();
  const userId = req.body.From;
  const toNumber = req.body.To;

  if (!userMessage || !userId) {
    return res.status(400).send('Bad request');
  }

  console.log(`[${userId}] ${userMessage}`);

  try {
    if (userMessage.toLowerCase() === 'reset') {
      clearSession(userId);
    }

    const reply = await getAgentResponse(userId, userMessage);

    await twilioClient.messages.create({
      from: toNumber,
      to: userId,
      body: reply,
    });

    res.status(200).send('OK');
  } catch (err) {
    console.error('Error:', err.message);
    res.status(500).send('Error');
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`SwiggyVoice server running on port ${PORT}`);
});