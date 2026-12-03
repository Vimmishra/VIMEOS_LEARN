
require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");

// Initialize Gemini
const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
    console.error("FATAL ERROR: GEMINI_API_KEY is missing.");
}

const genAI = apiKey
    ? new GoogleGenAI({ apiKey })
    : null;


// Generate Quiz Controller
exports.generateQuiz = async (req, res) => {

    if (!genAI) {
        return res.status(500).json({
            error: "Gemini API key is missing."
        });
    }

    try {

        const { topic, numQuestions } = req.body;

        // Validate input
        if (
            !topic ||
            typeof topic !== "string" ||
            !Number.isInteger(numQuestions) ||
            numQuestions < 1 ||
            numQuestions > 50
        ) {
            return res.status(400).json({
                error: "Enter a valid topic and question count (1-50)."
            });
        }

        console.log("Generating quiz:", topic);
        console.log("Number of questions:", numQuestions);


        // Create prompt
        const prompt = `
Generate exactly ${numQuestions} multiple-choice questions
on the topic "${topic}".

Requirements:
1. Each question must have exactly four options.
2. Options must be labeled A, B, C, D.
3. Only one answer should be correct.
4. Questions should be unique.
5. Return valid JSON only.

JSON format:
[
    {
        "question": "Question here?",
        "options": [
            "Option A",
            "Option B",
            "Option C",
            "Option D"
        ],
        "correctAnswer": "A"
    }
]
`;


        // Generate content
        const response = await genAI.models.generateContent({

            model: "gemini-2.5-flash",

            contents: prompt,

            config: {
                responseMimeType: "application/json",

                responseSchema: {
                    type: "ARRAY",
                    items: {
                        type: "OBJECT",
                        properties: {
                            question: {
                                type: "STRING"
                            },
                            options: {
                                type: "ARRAY",
                                items: {
                                    type: "STRING"
                                }
                            },
                            correctAnswer: {
                                type: "STRING",
                                enum: ["A", "B", "C", "D"]
                            }
                        },
                        required: [
                            "question",
                            "options",
                            "correctAnswer"
                        ]
                    }
                }
            }
        });


        // Get response text
        const text = response.text;

        console.log("Raw Gemini Response:", text);

        if (!text) {
            throw new Error("Empty Gemini response.");
        }


        // Parse JSON
        const questions = JSON.parse(text);


        // Validate generated questions
        if (
            !Array.isArray(questions) ||
            questions.length !== numQuestions
        ) {
            throw new Error("Invalid number of generated questions.");
        }

        for (const q of questions) {

            if (
                !q.question ||
                !Array.isArray(q.options) ||
                q.options.length !== 4 ||
                !["A", "B", "C", "D"].includes(q.correctAnswer)
            ) {
                throw new Error("Invalid question structure.");
            }

        }


        // Send response
        return res.status(200).json({
            success: true,
            topic: topic,
            totalQuestions: questions.length,
            quiz: questions
        });


    } catch (error) {

        console.error("Gemini API Error:", error);

        if (
            error.message?.toLowerCase().includes("api key") ||
            error.status === 401 ||
            error.status === 403
        ) {
            return res.status(401).json({
                error: "Invalid Gemini API key."
            });
        }

        return res.status(500).json({
            error: "Failed to generate quiz."
        });

    }

};
