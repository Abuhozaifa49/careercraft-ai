# CareerCraft AI

CareerCraft AI is a premium MERN SaaS application for building ATS-friendly resumes, generating portfolio pages, exporting PDFs, and improving career content with Google Gemini.

## Stack

- Frontend: React, Vite, Tailwind CSS, Framer Motion, React Router, Context API, React Hook Form, Axios
- Backend: Node.js, Express, MongoDB Atlas, Mongoose, JWT, bcryptjs
- AI: Google Gemini API
- PDF: html2pdf.js and jsPDF-ready dependencies
- Deployment: Vercel for `client`, Render for `server`

## Folder Structure

```text
careercraft-ai/
  client/
    src/
      components/
      layouts/
      lib/
      pages/
      context/
      components/ai/
  server/
    src/
      config/
      controllers/
      middleware/
      models/
      routes/
      utils/
```

## Quick Start

```bash
cd careercraft-ai/client
npm install
npm run dev
```

```bash
cd careercraft-ai/server
npm install
npm run dev
```

Create environment files from the examples:

```bash
cp client/.env.example client/.env
cp server/.env.example server/.env
```

## Environment Variables

Client:

```env
VITE_API_URL=http://localhost:5000/api
```

Server:

```env
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/careercraft-ai
JWT_SECRET=careerCraftSecret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
GEMINI_API_KEY=your-free-google-gemini-api-key
```

## API Routes

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/resumes`
- `POST /api/resumes`
- `GET /api/resumes/:id`
- `PUT /api/resumes/:id`
- `DELETE /api/resumes/:id`
- `GET /api/portfolios/public/:username`
- `GET /api/portfolios/me`
- `PUT /api/portfolios/me`
- `POST /api/ai/summary`
- `POST /api/ai/skills`
- `POST /api/ai/tips`
- `POST /api/ai/interview`
- `POST /api/assignments/generate`
- `POST /api/ppt/generate`
- `POST /api/ppt/download`
- `POST /api/assistant/ask`
- `POST /api/notes/generate`
- `POST /api/interview/generate`
- `POST /api/career/plan`

## Frontend Pages

- `/` landing page
- `/login`
- `/signup`
- `/forgot-password`
- `/dashboard`
- `/resume-builder`
- `/portfolio/:username`
- `/assignments`
- `/ppt-generator`
- `/ai-assistant`
- `/notes-generator`
- `/interview-prep`
- `/career-assistant`
- `/settings`
- `*` 404 page

## Deployment

### Vercel Frontend

1. Set the project root to `client`.
2. Build command: `npm run build`.
3. Output directory: `dist`.
4. Add `VITE_API_URL=https://your-render-api.onrender.com/api`.

### Render Backend

1. Set the root directory to `server`.
2. Build command: `npm install`.
3. Start command: `npm start`.
4. Add all server environment variables.
5. Set `CLIENT_URL` to the Vercel domain.

## Notes

The frontend includes demo fallbacks for auth and AI so the UI can be reviewed before MongoDB Atlas and Gemini are configured. Once the backend environment variables are set, the same screens use the real APIs.

## Platform Features

- AI resume builder and ATS PDF export
- AI portfolio generator at `/portfolio/:username`
- AI assignment generator with PDF and DOCX export
- AI PPT generator with downloadable `.pptx`
- Academic AI assistant with chat history
- Notes generator for short, detailed, and exam preparation notes
- Interview preparation workspace
- Personalized AI career assistant
