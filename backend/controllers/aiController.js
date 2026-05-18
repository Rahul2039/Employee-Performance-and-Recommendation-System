const axios = require('axios');
const Employee = require('../models/Employee');

// @desc    Generate AI Recommendation
// @route   POST /api/ai/recommend
exports.generateRecommendation = async (req, res) => {
  try {
    const { employees } = req.body; // Can accept single or multiple employees

    if (!employees || employees.length === 0) {
      return res.status(400).json({ message: 'Please provide employee data for recommendation' });
    }

    const openRouterApiKey = process.env.OPENROUTER_API_KEY;

    let prompt = `You are an expert HR AI Assistant. Analyze the following employee(s) and provide:
1. Promotion Recommendation for high performers (score >= 80).
2. Improvement feedback for low performers (score < 80).
3. Skill enhancement training suggestions for missing/weak skills based on their department.
4. If multiple employees are provided, rank them based on performance score and experience.

Employee Data:
${JSON.stringify(employees, null, 2)}

Provide a clear, professional, and structured response in Markdown format.`;

    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'google/gemini-2.5-pro',
        messages: [{ role: 'user', content: prompt }]
      },
      {
        headers: {
          'Authorization': `Bearer ${openRouterApiKey}`,
          'Content-Type': 'application/json'
        }
      }
    );

    const recommendation = response.data.choices[0].message.content;
    res.json({ recommendation });
  } catch (error) {
    console.error('AI API Error:', error.response ? error.response.data : error.message);
    res.status(500).json({ message: 'Failed to generate AI recommendation' });
  }
};
