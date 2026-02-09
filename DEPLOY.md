# Deploy to Vercel

## Quick Deploy Steps:

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

### 2. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure:
   - Framework Preset: **Next.js** (auto-detected)
   - Root Directory: `./`
   - Build Command: `npm run build` (auto-detected)
   - Output Directory: `.next` (auto-detected)

### 3. Add Environment Variable

In Vercel project settings, add:
- **Key:** `STUDENT_BOT_API_URL`
- **Value:** Your deployed backend API URL (e.g., `https://your-backend.com/api/chat`)

### 4. Deploy

Click "Deploy" and wait for build to complete.

## Important Notes:

⚠️ **Backend API Must Be Publicly Accessible**
- Your Flask backend at `http://localhost:5000` won't work on Vercel
- Deploy your backend first (Railway, Render, or AWS)
- Update `STUDENT_BOT_API_URL` with the public URL

## Deploy Backend Options:

### Option 1: Railway
```bash
# Install Railway CLI
npm i -g @railway/cli

# Login and deploy
railway login
railway init
railway up
```

### Option 2: Render
1. Go to [render.com](https://render.com)
2. Create new Web Service
3. Connect your backend repo
4. Deploy

### Option 3: AWS/EC2
Deploy your Flask app on EC2 and get public URL

---

After deploying both frontend and backend, update the environment variable in Vercel with your backend URL.
