// BACKEND SETUP 
require('dotenv').config();
const PORT = 5000
const express = require('express');
const cors = require('cors');
const app = express();

app.use(express.json()) // Allows us to start working with Json, when we start sending stuff from the backend to the frontend. 
app.use(cors())


// API KEY 
const API_KEY = process.env.API_KEY;



// Creates our routes. 

app.get('/', (req, res) => {
    res.send('Hello from the backend');
});


app.post('/chat', async (req, res) => {

    try {
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                "model": "openai/gpt-5-chat",
                "messages": [{ role: "user", content: req.body.message }],
                max_tokens: 100

            })
        });
        const data = await response.json();
        res.send(data);



    } catch (error) {
        console.error('There is an error', error)

    }

})



// Server is listening 
app.listen(PORT, () => console.log(`Your server is running on PORT ${PORT}`))