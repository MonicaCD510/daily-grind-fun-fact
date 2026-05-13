const express = require('express');
const axios = require('axios');

const app = express();

const port = 3000;

app.get('/api/fun-fact', async (req, res) => {
  try {
    const response = await axios.get('https://uselessfacts.jsph.pl/api/v2/facts/random');

    const funFact = response.data.text;

    res.json({
      fact: funFact
    });
  } catch (error) {
    console.error('Error fetching fact:', error.message);

    res.status(500).json({
      error: 'Could not fetch fact'
    });
  }
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});