# 🩺 MedGuide AI

MedGuide AI is a **mobile-first, AI-powered healthcare web application** that simplifies complex medicine labels into clear, personalized, and actionable instructions designed specifically for elderly patients. 

## ✨ Key Features
- **Smart OCR Input**: Snap a photo of a medicine label or prescription, and our system extracts the text using Tesseract.js.
- **AI Processing Engine**: Powered by Google Gemini 1.5 Flash, it converts medical jargon into simple, 60-year-old friendly English. It intelligently structures data into Dosage, Frequency, and Warnings.
- **Dynamic Translation**: Users can select their preferred language (English, Hindi, Spanish, French, Kannada, Tamil, Telugu), and the AI translates the instructions seamlessly.
- **Smart Routine Generator**: Scanned medicines can be saved to the user's "Routine", automatically organizing them by time of day (Sunrise, Sun, Moon).
- **Caregiver Mode**: A secondary dashboard specifically designed for doctors or family members to monitor the patient's routine and track active medicine warnings.
- **Elder-Friendly UI**: Large fonts, high-contrast colors, clear icons, and built-in Text-to-Speech functionality.

## 🚀 Tech Stack
- **Frontend**: React.js, Tailwind CSS, Vite, Lucide Icons, React Router.
- **Backend**: Node.js, Express.js, Multer (for image handling).
- **AI & Processing**: `@google/generative-ai` (Gemini API) and `tesseract.js` (Optical Character Recognition).
- **Database/Storage**: LocalStorage (MVP state persistence).

## 🛠️ How to Run Locally

1. **Clone and Install Dependencies**
   Open your terminal and navigate to the project directory.
   ```bash
   cd frontend
   npm install
   
   cd ../backend
   npm install
   ```

2. **Set up Environment Variables**
   In the `backend` folder, create a `.env` file and add your Google Gemini API key:
   ```env
   PORT=5000
   GEMINI_API_KEY=your_actual_api_key_here
   ```
   *(Note: If you do not provide an API key, the backend will return mock JSON data so you can still test the UI!)*

3. **Start the Development Servers**
   You will need two terminal windows.
   
   Terminal 1 (Backend):
   ```bash
   cd backend
   npm run dev
   ```

   Terminal 2 (Frontend):
   ```bash
   cd frontend
   npm run dev
   ```

4. **Access the App**
   Open your browser and navigate to `http://localhost:5173`.

---
*Built with care to make healthcare accessible and safe for everyone.*
