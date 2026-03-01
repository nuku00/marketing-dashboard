# Marketing Dashboard

⚠️ IMPORTANT  
This project uses Vercel serverless functions.  
Run with `vercel dev`, NOT `npm run dev`.

---

## Local Development Setup

### 1. Clone the repository

git clone https://github.com/nuku00/marketing-dashboard.git
cd marketing-dashboard

### 2. Checkout the correct branch

git checkout creatives-Airtable-connection

### 3. Install dependencies

npm install

### 4. Install Vercel CLI (if not already installed)

npm i -g vercel

### 5. Link the project locally (first time only)

vercel link

- Select your personal account  
- Do NOT connect to GitHub  
- Accept default project name  

### 6. Add required environment variables

Run:

vercel env add AIRTABLE_TOKEN  
vercel env add AIRTABLE_BASE_ID_UA  

When prompted:  
✔ Select Development  
✔ Select Preview  
✔ Select Production  

Then pull them locally:

vercel env pull .env.local  

### 7. Start the project

vercel dev

Open:  
http://localhost:3000

---

## Troubleshooting

If you see:

"Unexpected token '/', '// api/cre...' is not valid JSON"

It means you are running the wrong dev command.  
Stop the server and run:

vercel dev