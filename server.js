// import required packages
const express = require('express');
const axios = require('axios');

// create express app
const app = express();

// set server port
const port = 3000;

// create route to get random fun fact
app.get('/api/fun-fact', async (req, res) => {

  try {

    // fetch random fact from external API
    const response = await axios.get(
      'https://uselessfacts.jsph.pl/api/v2/facts/random'
    );

    // extract only the fact text
    const funFact = response.data.text;

    // send formatted JSON response
    res.json({
      fact: funFact
    });

  } catch (error) {

    // log error in terminal
    console.error('Error fetching fact:', error.message);

    // send error response to client
    res.status(500).json({
      error: 'Could not fetch fact'
    });
  }
});

// start server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});