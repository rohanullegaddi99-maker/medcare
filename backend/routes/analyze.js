import express from 'express';
import multer from 'multer';
import Tesseract from 'tesseract.js';
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

dotenv.config();

const router = express.Router();
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

const __dirname = path.resolve();
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}
const upload = multer({ dest: uploadDir });

// --- 🩺 DOCTOR GUIDANCE ENGINE ---

function doctorGuidanceParser(text) {
  const lines = text.split(/\n|\r/).map(l => l.trim()).filter(Boolean);
  const blocks = [];
  let current = [];
  const markers = /(mg|ml|tab|tablet|cap|capsule|syrup|shampoo|syp|lotion|wash|soap)/i;

  lines.forEach(line => {
    if (markers.test(line) && current.length > 0) {
      blocks.push(current.join(" "));
      current = [line];
    } else {
      current.push(line);
    }
  });
  if (current.length) blocks.push(current.join(" "));

  const ignore = ["tablet", "tab", "capsule", "cap", "syrup", "shampoo", "weekly", "daily", "label", "days", "month", "use", "take", "clinic", "skin", "doctor", "hospital"];

  const medicines = blocks.map(block => {
    const lowerBlock = block.toLowerCase();
    const doseMatch = block.match(/(\d+\s?(mg|ml|mcg|unit|g|%))/i);
    const dosage = doseMatch ? doseMatch[1].toLowerCase() : "";

    const words = block.split(/\s+/).filter(w => w.length > 3);
    const nameCandidate = words.find(w => !ignore.includes(w.toLowerCase())) || "Medicine";
    let name = nameCandidate.replace(/[^a-zA-Z]/g, '').charAt(0).toUpperCase() + nameCandidate.slice(1).toLowerCase();

    // --- 💬 STEP 3 & 5: DOCTOR STYLE CONVERSION ---
    let humanTiming = "as directed by your doctor";
    if (/twice weekly|weekly twice/i.test(lowerBlock)) humanTiming = "two times a week";
    else if (/10 days\/month|month/i.test(lowerBlock)) humanTiming = "for 10 days every month";
    else if (/twice|1-0-1/i.test(lowerBlock)) humanTiming = "in the morning and at night after eating";
    else if (/night|0-0-1/i.test(lowerBlock)) humanTiming = "at night before sleeping";
    else if (/morning|1-0-0/i.test(lowerBlock)) humanTiming = "once every day in the morning after eating";
    else if (/daily/i.test(lowerBlock)) humanTiming = "once every day";

    // --- 🧩 STEP 4: ADD HELPFUL CONTEXT ---
    let advice = "";
    if (/shampoo|wash|soap|lotion/i.test(lowerBlock)) {
      advice = `Use ${name} shampoo ${humanTiming}. Apply it on your scalp, leave it for a few minutes, then wash it off.`;
    } else if (/tab|cap|tablet|capsule/i.test(lowerBlock)) {
      advice = `Take one ${name} ${dosage} tablet ${humanTiming}. Swallow it with water.`;
    } else if (/syrup|syp/i.test(lowerBlock)) {
      advice = `Take ${name} ${dosage} syrup ${humanTiming}. Use a spoon for the correct dose.`;
    } else {
      advice = `Take ${name} ${dosage} ${humanTiming}. Follow the instructions carefully.`;
    }

    return {
      name,
      doctor_explanation: advice,
      warnings: ["Follow the doctor's instructions properly. Do not skip doses."]
    };
  });

  const unique = [];
  const seen = new Set();
  medicines.forEach(m => {
    const key = m.name.toLowerCase();
    if (!seen.has(key) && m.name.length >= 3) {
      seen.add(key);
      unique.push(m);
    }
  });

  return {
    medicines: unique,
    overall_summary: "🩺 Hello! I have reviewed your prescription. Please follow these simple instructions for your recovery. Do not skip doses and if you feel any side effects, consult your doctor."
  };
}

// --- ROUTES ---

router.post('/image', upload.single('image'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No image uploaded" });
  
  const { language = 'English' } = req.body;
  const imagePath = req.file.path;
  
  try {
    const modelsToTry = ["gemini-2.0-flash", "gemini-2.5-flash", "gemini-flash-latest"];
    let aiParsed = null;

    if (process.env.GEMINI_API_KEY) {
      const imageBuffer = fs.readFileSync(imagePath);
      const base64Image = imageBuffer.toString('base64');

      for (const modelName of modelsToTry) {
        try {
          const model = genAI.getGenerativeModel({ model: modelName });
          const prompt = `You are a professional doctor explaining a prescription to a patient in ${language}. 
          
          GUIDELINES:
          1. Act like a doctor. Use a friendly and clear tone.
          2. Convert everything into simple, human-friendly guidance sentences.
          3. DO NOT use technical arrays, dosages like "200MG" alone, or slashes (/).
          4. Convert "twice daily" to "morning and night", "night" to "at night before sleeping".
          5. Add helpful context: Shampoos -> "apply on scalp and rinse", Tablets -> "swallow with water".
          6. Format each medicine into a single clear instruction.
          
          OUTPUT JSON FORMAT:
          {
            "medicines": [
              {
                "name": "Medicine Name",
                "doctor_explanation": "🩺 Medicine: Clear instruction like: Take one tablet in the morning after eating...",
                "warnings": ["Follow doctor instructions प्रॉपर्ली. Do not skip doses."]
              }
            ],
            "overall_summary": "🩺 Friendly greeting and overall guidance summary. Include side effect warning at the end."
          }`;
          
          const result = await model.generateContent([prompt, { inlineData: { data: base64Image, mimeType: req.file.mimetype } }]);
          aiParsed = JSON.parse(result.response.text().replace(/```json\s*|```/g, '').trim());
          if (aiParsed) break;
        } catch (e) {}
      }
    }

    if (aiParsed) {
      fs.unlinkSync(imagePath);
      return res.json(aiParsed);
    }

    const result = await Tesseract.recognize(imagePath, 'eng');
    const text = result.data.text;
    fs.unlinkSync(imagePath);
    res.json(doctorGuidanceParser(text));

  } catch (err) {
    console.error("FATAL ERROR:", err);
    if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
    res.json(doctorGuidanceParser("Medicine detected."));
  }
});

router.post('/text', async (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: "No text provided" });
  res.json(doctorGuidanceParser(text));
});

export default router;
