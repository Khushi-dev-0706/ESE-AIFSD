import axios from "axios";

export const analyzeComplaint = async (req, res) => {
  try {
    const { title, description, category } = req.body;

    const prompt = `
    Analyze this complaint.

    Title: ${title}
    Description: ${description}
    Category: ${category}

    Return:
    1. Priority
    2. Department
    3. Short Summary
    4. Auto Response
    `;

    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "openai/gpt-3.5-turbo",

        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    const aiResult = response.data.choices[0].message.content;

    res.status(200).json({
      result: aiResult,
    });
  } catch (error) {
    console.log(error.response?.data || error.message);

    res.status(500).json({
      message: "AI analysis failed",
    });
  }
};