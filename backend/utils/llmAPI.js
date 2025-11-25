const axios = require('axios');

exports.generateContent = async (prompt) => {
  const API_KEY = process.env.LLM_API_KEY;
  try {
    const response = await axios.post('https://api.llmprovider.com/generate', {
      prompt,
      max_tokens: 3000
    }, {
      headers: { Authorization: `Bearer ${API_KEY}` }
    });
    return response.data.text;
  } catch (err) {
    console.error(err);
    throw new Error('LLM API request failed');
  }
};
