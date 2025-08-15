const express = require('express');
const multer = require('multer');
const Tesseract = require('tesseract.js');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

app.use(cors({
  origin: 'https://multi-lingual-ocr-app-lox1.vercel.app/'
}));
const app = express();
app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb+srv://roshansharma404error:YZxYf55Io4jBpgXk@cluster0.t6gnssl.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Schema
const OcrResultSchema = new mongoose.Schema({
  filename: String,
  text: String,
  language: String,
  createdAt: { type: Date, default: Date.now }
});
const OcrResult = mongoose.model('OcrResult', OcrResultSchema);

// File upload
const upload = multer({ dest: 'uploads/' });

// OCR route
app.post('/upload', upload.single('file'), async (req, res) => {
  const { lang } = req.body; // e.g., 'eng', 'hin', 'tam'
  try {
    const result = await Tesseract.recognize(
      req.file.path,
      lang || 'eng',
      { logger: m => console.log(m) }
    );

    const newResult = new OcrResult({
      filename: req.file.originalname,
      text: result.data.text,
      language: lang
    });
    await newResult.save();

    res.json({ text: result.data.text });
  } catch (error) {
    res.status(500).json({ error: 'OCR failed', details: error.message });
  }
});

app.listen(5000, () => console.log('Server running on port 5000'));
