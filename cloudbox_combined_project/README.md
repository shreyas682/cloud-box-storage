CloudBox Combined Project (Backend + Frontend)

Structure:
- backend/    -> Node.js Express backend (uploads to S3 or local)
- frontend/   -> Static frontend (drag & drop) that calls backend endpoints

How to run:
1) Unzip the project.
2) Configure backend: open backend/.env.example, copy to backend/.env and fill values:
   USE_S3=true
   AWS_ACCESS_KEY_ID=YOUR_KEY
   AWS_SECRET_ACCESS_KEY=YOUR_SECRET
   AWS_REGION=us-east-1
   S3_BUCKET=my-cloudbox-uploads-123
   PORT=3000

3) Install & start backend:
   cd backend
   npm install
   npm start

4) The backend serves the frontend automatically. Open in your browser:
   http://localhost:3000/index.html   (or just http://localhost:3000)

Notes:
- The frontend is also present in frontend/ so you can edit it separately.
- Don't commit .env with real credentials.
