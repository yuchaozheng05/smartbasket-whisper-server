import 'dotenv/config';
import express from 'express';
import multer from 'multer';
import fs from 'fs';
import OpenAI from 'openai';

const app = express();
const upload = multer({ dest: 'uploads/' });

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post('/transcribe', upload.single('file'), async (req, res) => {
  try {
    const result = await openai.audio.transcriptions.create({
      file: fs.createReadStream(req.file.path),
      model: 'whisper-1',
    });

    fs.unlinkSync(req.file.path);
    res.json({ text: result.text });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Transcription failed' });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`✅ Whisper server running on port ${port}`);
});

