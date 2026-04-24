import express from 'express';
import cors from 'cors';
import multer from 'multer';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = 'uploads/';
    if (!fs.existsSync(dir)) fs.mkdirSync(dir);
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running', aiTools: ['Copilot', 'Cursor', 'Claude'] });
});

app.post('/api/analyze', upload.single('resume'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
    if (!req.body.jobDescription) return res.status(400).json({ error: 'No job description' });
    
    const filePath = req.file.path;
    const text = fs.readFileSync(filePath, 'utf-8');
    fs.unlinkSync(filePath);
    
    res.json({
      success: true,
      analysis: {
        matchScore: 75,
        matchedKeywords: ['React', 'Node.js', 'JavaScript'],
        missingKeywords: ['TypeScript', 'AI Tools'],
        experienceGap: 'Some missing skills',
        suggestions: ['Add TypeScript experience', 'Highlight AI tool usage'],
        strengths: ['Good React foundation', 'Clean code'],
        recommendedNextSteps: ['Update resume with keywords', 'Learn TypeScript']
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
