# PrepForge

PrepForge is an interview preparation project that turns a job description and evidence about a candidate into technical and behavioral practice, skill gaps, and a preparation roadmap. It separates supported skills from things a candidate should practice instead of claim.

## Try it with no account, API key, or database

Use Node.js 24 LTS and npm from this checkout. From the repository root:

```sh
cd Frontend
npm ci
npm run dev
```

Open `http://localhost:5173/demo`. Pick one of the two fictional roles, compare the job requirements to the fictional candidate's evidence, and open the technical questions. For example, the Junior Backend Engineer sample lists SQL as a practice gap, not résumé experience. The sample logic runs entirely in the browser and neither sends nor stores anything. The sample is deterministic, not an AI response.

## Run the full app locally

Start MongoDB on your own machine. In `Backend/.env`, set:

```dotenv
MONGO_URI=mongodb://127.0.0.1:27017/prepforge
JWT_SECRET=replace-with-a-long-random-local-secret
GOOGLE_GENAI_API_KEY=replace-with-your-own-key
```

In one terminal:

```sh
cd Backend
npm ci
npm start
```

In a second terminal:

```sh
cd Frontend
npm ci
npm run dev
```

Open `http://localhost:5173`. The Express app runs on port 3000. Create a local sample account and use a fictional job plus a synthetic candidate profile (plain text or PDF up to 3 MB). Never commit credentials. The full mode sends the provided résumé/profile and job description to Gemini and saves them in your configured MongoDB so you can reopen reports. A configured local Puppeteer browser is needed for PDF rendering. The sample route needs none of those services.

## Checks

From the repository root:

```sh
node --test Frontend/src/features/demo/scenarios.test.mjs
npm --prefix Frontend run lint
npm --prefix Frontend run build
```

The automated sample checks cover evidence classification and gap-specific practice. Full MongoDB and Gemini flows are separate and are not exercised by those tests.

## Code map

- `Frontend/src/features/demo/`: in-browser fictional inputs, evidence matching and sample plan.
- `Frontend/src/features/interview/`: authenticated report form, saved plans and report views.
- `Backend/src/routes/`: authentication and interview endpoints.
- `Backend/src/services/ai.service.js`: report generation and PDF rendering.
