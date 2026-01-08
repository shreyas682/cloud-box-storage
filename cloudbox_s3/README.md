CloudBox — S3-ready file upload starter (server-side upload)

Overview
- Backend: Node.js + Express (uploads files to S3 when USE_S3=true)
- Frontend: Attractive FilePond + Tailwind UI served from backend/public
- Configure AWS creds in backend/.env (copy .env.example)

Quickstart
1) Unzip and open terminal in backend folder:
   cd backend

2) Copy .env.example to .env and edit with your keys:
   USE_S3=true
   AWS_ACCESS_KEY_ID=YOUR_KEY
   AWS_SECRET_ACCESS_KEY=YOUR_SECRET
   AWS_REGION=us-east-1
   S3_BUCKET=my-cloudbox-uploads-123

3) Install dependencies:
   npm install

4) Start server:
   npm start

5) Open http://localhost:3000 and upload files. They will appear in your S3 bucket if configured.

Security notes
- Do NOT commit .env with your keys. Use IAM least-privilege policies in production.
- For production, consider presigned direct uploads and IAM roles instead of static keys.
