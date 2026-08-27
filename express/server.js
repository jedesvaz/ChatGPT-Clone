import express from 'express';
import axios from 'axios';
import { Low } from 'lowdb';
import { JSONFile } from 'lowdb/node';

const app = express();
const port = 8080;

// Middleware para parsear JSON
app.use(express.json());

// Configura LowDB con un archivo db.json
const adapter = new JSONFile('db.json');
const db = new Low(adapter, { messages: [], currentChat: [] });

// Lee la base de datos al iniciar
await db.read();
db.data ||= { messages: [], currentChat: [] };

// Ruta GET básica
app.get('/', (req, res) => {
    res.send('Hello World!');
});

// Ruta POST básica
app.post('/data', (req, res) => {
    console.log('Body recibido:', req.body);
    res.json({
        message: 'Datos recibidos correctamente',
        data: req.body,
    });
});

// Endpoint que recibe el prompt y llama a Ollama
app.post('/api/ask', async (req, res) => {
    const { prompt } = req.body;
    if (!prompt) {
        return res.status(400).json({ error: 'Prompt is required' });
    }
    try {
        const ollamaResponse = await axios.post(
            'http://localhost:11434/api/generate',
            {
                model: 'deepseek-r1:1.5b',
                prompt,
                max_tokens: 500,
                stream: false,
            }
        );
        let result = ollamaResponse.data?.response || '';
        result = result.replace(/<think>[\s\S]*?<\/think>/g, '').trim();
        res.json({ response: result });
    } catch (error) {
        console.error('Error en /api/ask:', error);
        res.status(500).json({ error: error.message || 'Error interno' });
    }
});

// Obtener todos los mensajes guardados en LowDB
app.get('/api/messages', async (req, res) => {
    await db.read();
    res.json(db.data.messages);
});

// Guardar un mensaje en LowDB
app.post('/api/messages', async (req, res) => {
    const { id, title, content } = req.body;
    if (!id || !title || !content) {
        return res.status(400).json({ error: 'ID, title and content are required' });
    }
    db.data.messages.push({ id, title, content });
    await db.write();
    res.status(201).json({ message: 'Message saved successfully' });
});

app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});