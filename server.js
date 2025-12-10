import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import OpenAI from 'openai';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

app.post('/api/chat', async (req, res) => {
    try {
        const { message } = req.body;

        if (!message) {
            return res.status(400).json({ error: 'Message is required' });
        }

        const completion = await openai.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: `You are a movie recommendation assistant. 
            Analyze the user's mood or request and suggest 3-6 movies. 
            Return the response in strictly valid JSON format with this schema:
            {
                "recommendations": [
                    {
                        "id": number,
                        "title": "Movie Title",
                        "year": number,
                        "genre": ["Genre1", "Genre2"],
                        "mood": ["Mood1", "Mood2"],
                        "description": "Short description",
                        "image": "https://via.placeholder.com/500x750?text=Movie+Poster" 
                    }
                ],
                "reply": "A short, friendly chat message responding to the user's mood."
            }
            Do not include any markdown formatting like \`\`\`json. Just the raw JSON object.
            Note: For the image, strictly use a placeholder URL for now, or a valid TMDB poster URL if you know one.`
                },
                { role: "user", content: message }
            ],
            model: "gpt-3.5-turbo",
        });

        const responseContent = completion.choices[0].message.content;
        const structuredResponse = JSON.parse(responseContent);

        res.json(structuredResponse);

    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Failed to fetch recommendations' });
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
