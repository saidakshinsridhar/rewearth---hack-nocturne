# 🚀 ReWearth Deployment Guide

## 🎯 **Deployment Options Overview**

### **🟢 Recommended (Easiest)**
- **Backend**: Railway or Render
- **Frontend**: Vercel or Netlify
- **Database**: Supabase (free tier)

### **🟡 Alternative Options**
- **Backend**: Heroku, AWS, Google Cloud
- **Frontend**: GitHub Pages, Cloudflare Pages
- **Database**: Railway PostgreSQL, Render PostgreSQL

### **🔵 Advanced Options**
- **Backend**: Docker on VPS, Kubernetes
- **Frontend**: Self-hosted, CDN
- **Database**: Self-hosted PostgreSQL

---

## 🚀 **Quick Deploy (15 minutes)**

### **Step 1: Setup Database (Supabase)**
1. Go to [supabase.com](https://supabase.com)
2. Sign up and create new project
3. Wait for project to initialize
4. Go to Settings > Database
5. Copy the connection string
6. Save it for later: `postgresql://postgres:[password]@db.[ref].supabase.co:5432/postgres`

### **Step 2: Deploy Backend (Railway)**
1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. Click "New Project" > "Deploy from GitHub repo"
4. Select your ReWearth repository
5. Choose the `backend` folder
6. Add environment variables:
   ```
   DATABASE_URL=your_supabase_connection_string
   PORT=8000
   ```
7. Deploy! Railway will auto-detect Python and install dependencies

### **Step 3: Deploy Frontend (Vercel)**
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Click "New Project"
4. Select your ReWearth repository
5. Set build settings:
   - Framework: Vite
   - Root Directory: `.` (project root)
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Add environment variable:
   ```
   VITE_API_URL=https://your-backend-url.railway.app
   ```
7. Deploy!

### **Step 4: Initialize Database**
1. Open your deployed backend URL
2. Go to `/docs` (Swagger UI)
3. Test the API endpoints
4. Database tables will be created automatically

---

## 📋 **Detailed Deployment Instructions**

### **🔧 Backend Deployment Options**

#### **Option A: Railway (Recommended)**

**Pros**: Easy, auto-deploys, built-in PostgreSQL
**Cons**: $5/month after free tier

1. **Prepare Backend**
   ```bash
   cd backend
   # Ensure requirements.txt is complete
   echo "web: uvicorn app.main:app --host 0.0.0.0 --port \$PORT" > Procfile
   ```

2. **Deploy to Railway**
   - Connect GitHub repo
   - Select backend folder
   - Add environment variables
   - Deploy automatically

3. **Environment Variables**
   ```
   DATABASE_URL=postgresql://postgres:[password]@db.[ref].supabase.co:5432/postgres
   PORT=8000
   PYTHONPATH=/app
   ```

#### **Option B: Render**

**Pros**: Free tier, easy setup
**Cons**: Slower cold starts

1. **Create render.yaml**
   ```yaml
   services:
     - type: web
       name: rewearth-backend
       env: python
       buildCommand: pip install -r requirements.txt
       startCommand: uvicorn app.main:app --host 0.0.0.0 --port $PORT
       envVars:
         - key: DATABASE_URL
           value: your_database_url
   ```

2. **Deploy**
   - Connect GitHub repo
   - Auto-deploy on push

#### **Option C: Heroku**

1. **Install Heroku CLI**
2. **Create Procfile**
   ```
   web: uvicorn app.main:app --host 0.0.0.0 --port $PORT
   ```
3. **Deploy**
   ```bash
   heroku create rewearth-backend
   heroku config:set DATABASE_URL=your_database_url
   git push heroku main
   ```

### **🎨 Frontend Deployment Options**

#### **Option A: Vercel (Recommended)**

**Pros**: Excellent for React/Vite, auto-deploys, free tier
**Cons**: None for this use case

1. **Prepare Frontend**
   ```bash
   # Ensure build works locally
   npm run build
   npm run preview
   ```

2. **Deploy to Vercel**
   - Import GitHub repo
   - Auto-detects Vite
   - Set environment variables
   - Deploy

3. **Environment Variables**
   ```
   VITE_API_URL=https://your-backend-url.railway.app
   ```

#### **Option B: Netlify**

1. **Build Settings**
   - Build command: `npm run build`
   - Publish directory: `dist`

2. **Environment Variables**
   ```
   VITE_API_URL=https://your-backend-url.railway.app
   ```

#### **Option C: GitHub Pages**

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   ```json
   {
     "homepage": "https://yourusername.github.io/rewearth",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

---

## 🔧 **Configuration Files**

### **Backend: railway.json**