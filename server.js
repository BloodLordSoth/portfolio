import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { sendMail } from './mailer.js';

const app = express()
const PORT = 5000
app.use(express.json())
app.use(cors())
const __file = fileURLToPath(import.meta.url)
const __dir = path.dirname(__file)
app.use(express.static(path.join(__dir, 'frontend')))

app.get('/', (req, res) => {
    res.sendFile(path.join(__dir, 'frontend', 'index.html'))
})

app.post('/mail', async (req, res) => {
    const { email, subject, message } = req.body

    if (!email || !subject || !message) return res.sendStatus(400);

    try {
        const data = await sendMail(email, subject, message)
        res.status(200).send(data)
    }
    catch (e) {
        console.error(e)
        res.sendStatus(500)
    }
})

app.listen(PORT, () => {
    console.log(`Listening on localhost:${PORT}`)
})
