# CloudBox - Local Dropbox-like Starter (Local Storage)

## What this scaffold includes
- **Backend**: Node.js + Express that:
  - Serves a simple drag-and-drop frontend
  - Accepts file uploads (`POST /upload`) and saves to `./uploads/`
  - Lists files (`GET /files`)
  - Serves file downloads (`GET /files/:filename`)
- **Dockerfile** to containerize the backend
- **.dockerignore**
- Example **.env.example**
- `uploads/` folder (where files are stored locally)

## Quickstart (local)
1. Install Node.js (v16+ or v18+) and npm.
2. Open a terminal in the `backend` folder:
   ```bash
   cd backend
   npm install
   npm start
   ```
3. Open `http://localhost:3000` in your browser. Drag & drop files to upload.

## Using Docker (optional)
Build the image:
```bash
docker build -t cloudbox-local .
```
Run a container (map port 3000 and mount uploads for persistence):
```bash
docker run -p 3000:3000 -v "$(pwd)/uploads:/usr/src/app/uploads" --name cloudbox cloudbox-local
```
Then open `http://localhost:3000`.

## Project structure
```
cloudbox_local/
 ├─ backend/
 │  ├─ index.js
 │  ├─ package.json
 │  ├─ Dockerfile
 │  ├─ .dockerignore
 │  ├─ .env.example
 │  └─ uploads/   <-- persisted files
 ```

## Next steps (cloud)
- Replace local storage with MinIO or AWS S3 SDK.
- Add authentication (JWT) and per-user folders.
- Add PostgreSQL for metadata and deploy to Kubernetes / Helm.
