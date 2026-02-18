require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

const extractJson = (text) => {
    try {
        const start = text.indexOf('[');
        const end = text.lastIndexOf(']');
        if (start !== -1 && end !== -1 && end > start) return text.substring(start, end + 1);
        return text;
    } catch (e) { return text; }
};

function chunkArray(array, size) {
    const chunks = [];
    for (let i = 0; i < array.length; i += size) {
        chunks.push(array.slice(i, i + size));
    }
    return chunks;
}

app.post('/api/start-interview', async (req, res) => {
    const { role, type, limit } = req.body;
    const questionCount = parseInt(limit) || 5;

    if (!role) return res.status(400).json({ error: "Role is required" });

    try {
        let prompt = "";
        
        // SPEED OPTIMIZATION: Added "KEEP QUESTIONS SHORT" and "JSON ONLY"
        if (type === 'mcq') {
            prompt = `Create ${questionCount} multiple-choice questions for ${role}.
            Strict JSON array. No markdown.
            [{"id": 1, "question": "Short question?", "options": ["A", "B", "C", "D"], "correct_answer": "Option A"}]`;
        } else {
            prompt = `Create ${questionCount} interview questions for ${role}.
            Strict JSON array. No markdown. Keep answers concise.
            [{"id": 1, "question": "Short question?", "ideal_answer": "Brief answer."}]`;
        }

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        const jsonText = extractJson(text);
        
        try {
            const questions = JSON.parse(jsonText);
            res.json({ questions });
        } catch (parseError) {
            console.error("JSON PARSE CRASH:", parseError);
            res.status(500).json({ error: "AI response error." });
        }

    } catch (error) {
        console.error("Generative Error:", error);
        res.status(500).json({ error: "Failed to generate questions." });
    }
});

app.post('/api/submit-interview', async (req, res) => {
    const { answers, type } = req.body; 

    if (type === 'mcq') {
        let score = 0;
        answers.forEach(item => {
            if (item.user_answer === item.ideal_answer) score++;
        });
        return res.json({
            score: score,
            total: answers.length,
            feedback: `You answered ${score} out of ${answers.length} correctly.`
        });
    }

    // AI GRADING
    const answerChunks = chunkArray(answers, 5); 
    let totalScore = 0;
    let feedbackSummary = [];

    try {
        for (const chunk of answerChunks) {
            try {
                // SPEED OPTIMIZATION: Concise instructions
                const prompt = `Grade these answers. JSON only. {"correct_count": number, "feedback": "Short summary"}. Data: ${JSON.stringify(chunk)}`;
                const result = await model.generateContent(prompt);
                const response = await result.response;
                const text = extractJson(response.text());
                const batchResult = JSON.parse(text);
                
                totalScore += batchResult.correct_count || 0;
                if (batchResult.feedback) feedbackSummary.push(batchResult.feedback);
            } catch (innerError) {
                console.error("Batch Grading Failed:", innerError.message);
            }
        }

        res.json({
            score: totalScore,
            total: answers.length,
            feedback: feedbackSummary.join(" ") || "Evaluation complete."
        });

    } catch (error) {
        res.json({ score: 0, total: answers.length, feedback: "Grading unavailable." });
    }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));