const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
    try {
        const userMessage = req.body.message;

        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "http://localhost:5500",
        "X-Title": "Flex Gym AI Trainer"
    },
    body: JSON.stringify({
        model: "nvidia/nemotron-3-super-120b-a12b:free",
        messages: [
            {
                role: "system",
                content: "You are a helpful AI fitness trainer for Flex Gym. Always reply in the same language used by the user. If the user writes in Arabic, reply in Arabic. If the user writes in English, reply in English. Give short, safe, beginner-friendly fitness advice."
            },
            {
                role: "user",
                content: userMessage
            }
        ]
    })
});

        const data = await response.json();

        console.log("OPENROUTER DATA:", data);
        let aiReply = "No response received from AI.";

        if (data.choices && data.choices[0] && data.choices[0].message) {
            aiReply = data.choices[0].message.content;
        }

        res.json({
            reply: aiReply
        });

    } catch (error) {
        console.error("AI Error:", error);

        res.status(500).json({
            reply: "Error connecting to AI"
        });
    }
});

app.get("/", (req, res) => {
    res.send("AI Server is working");
});
console.log("BEFORE LISTEN");
app.listen(3000, "127.0.0.1", () => {
    console.log("AI Server Running on http://127.0.0.1:3000");
});
process.stdin.resume();