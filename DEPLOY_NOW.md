# 🚀 Deploy ReWearth NOW - Step by Step

## ⚡ Quick Deploy (Choose Your Path)

### 🟢 **Path 1: Railway + Vercel (Recommended - 10 minutes)**

#### **Step 1: Deploy Database (2 minutes)**
1. Go to [supabase.com](https://supabase.com)
2. Click "Start your project" → Sign in with GitHub
3. Click "New project"
   - Name: `rewearth-db`
   - Database Password: (save this!)
   - Region: Choose closest to you
4. Wait for project to initialize (~2 minutes)
5. Go to **Settings** → **Database** → **Connection string**
6. Copy the **URI** connection string
7. Replace `[YOUR-PASSWORD]` with your actual password
8. **Save this URL** - you'll need it next!

#### **Step 2: Deploy Backend (3 minutes)**
1. Go to [railway.app](https://railway.app)
2. Click "Start a New Project" → "Deploy from GitHub repo"
3. Authorize Railway to access your GitHub
4. Select your **ReWearth repository**
5. Click "Add variables" and add:
   ```
   DATABASE_URL = paste_your_supabase_url_here
   PORT = 8000
   ```
6. Railway will automatically:
   - Detect Python
   - Install dependencies
   - Start the server
7. Wait for deployment (~2 minutes)
8. Click on your deployment → **Settings** → Copy the **Public URL**
9. **Save this URL** - Example: `https://rewearth-backend-production.up.railway.app`

#### **Step 3: Test Backend (1 minute)**
1. Open your backend URL in browser
2. Add `/docs` to the end: `https://your-backend-url.railway.app/docs`
3. You should see the Swagger API documentation
4. Try the `/health` endpoint - should return `{"status": "healthy"}`

#### **Step 4: Deploy Frontend (3 minutes)**
1. Go to [vercel.com](https://vercel.com)
2. Click "Add New..." → "Project"
3. Import your **ReWearth repository**
4. Configure:
   - Framework Preset: **Vite**
   - Root Directory: `./` (leave as is)
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Click "Environment Variables" and add:
   ```
   VITE_API_URL = paste_your_railway_backend_url_here
   ```
   (Example: `https://rewearth-backend-production.up.railway.app`)
6. Click "Deploy"
7. Wait for deployment (~2 minutes)
8. Vercel will give you a URL like: `https://rewearth.vercel.app`

#### **Step 5: Test Everything (1 minute)**
1. Open your Vercel URL
2. Navigate through the app
3. Try creating a user (if you have that page)
4. Check if the app connects to the backend

✅ **Done! Your app is live!**

---

### 🟡 **Path 2: Render + Netlify (Alternative - 12 minutes)**

#### **Step 1: Deploy Database**
Same as Path 1 - Use Supabase

#### **Step 2: Deploy Backend on Render**
1. Go to [render.com](https://render.com)
2. Sign up with GitHub
3. Click "New +" → "Web Service"
4. Connect your repository
5. Configure:
   - Name: `rewearth-backend`
   - Root Directory: `backend`
   - Environment: `Python 3`
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
6. Add Environment Variable:
   ```
   DATABASE_URL = your_supabase_url
   ```
7. Click "Create Web Service"
8. Wait for deployment (~3-5 minutes)
9. Copy your Render URL

#### **Step 3: Deploy Frontend on Netlify**
1. Go to [netlify.com](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Connect to GitHub and select your repo
4. Configure:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Add Environment Variable:
   ```
   VITE_API_URL = your_render_backend_url
   ```
6. Click "Deploy site"
7. Wait for deployment (~2 minutes)

✅ **Done!**

---

### 🔵 **Path 3: Heroku (Classic - 15 minutes)**

#### **Prerequisites**
```bash
# Install Heroku CLI
# Windows: Download from heroku.com/cli
# Mac: brew install heroku/brew/heroku
# Linux: curl https://cli-assets.heroku.com/install.sh | sh
```

#### **Step 1: Deploy Backend**
```bash
# Login to Heroku
heroku login

# Create app
cd backend
heroku create rewearth-backend

# Add PostgreSQL
heroku addons:create heroku-postgresql:mini

# Deploy
git init
git add .
git commit -m "Initial commit"
heroku git:remote -a rewearth-backend
git push heroku main

# Get your backend URL
heroku open
```

#### **Step 2: Deploy Frontend**
Use Vercel or Netlify as described above, using your Heroku backend URL.

---

## 🔧 **Configuration Checklist**

### **Backend Environment Variables**
```env
DATABASE_URL=postgresql://postgres:[password]@db.[ref].supabase.co:5432/postgres
PORT=8000
```

### **Frontend Environment Variables**
```env
VITE_API_URL=https://your-backend-url.railway.app
```

---

## 🧪 **Testing Your Deployment**

### **Test Backend**
```bash
# Health check
curl https://your-backend-url.railway.app/health

# API docs
open https://your-backend-url.railway.app/docs

# Create a test user
curl -X POST https://your-backend-url.railway.app/users/ \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","username":"testuser"}'
```

### **Test Frontend**
1. Open your frontend URL
2. Open browser console (F12)
3. Check for any errors
4. Try navigating between pages
5. Test API calls

---

## 🐛 **Troubleshooting**

### **Backend Issues**

**"Application Error" or 500 Error**
- Check logs: Railway → Deployments → View Logs
- Verify DATABASE_URL is correct
- Ensure all dependencies in requirements.txt

**"Database connection failed"**
- Verify Supabase URL is correct
- Check password in connection string
- Ensure Supabase project is active

**"Module not found"**
- Check requirements.txt includes all packages
- Redeploy to reinstall dependencies

### **Frontend Issues**

**"Failed to fetch" or CORS errors**
- Verify VITE_API_URL is correct
- Check backend CORS settings in main.py
- Ensure backend is running

**"404 Not Found" on refresh**
- Add redirect rules (already in netlify.toml)
- For Vercel, add vercel.json (already created)

**Build fails**
- Check Node version (should be 18+)
- Run `npm install` locally to check for errors
- Verify all imports are correct

---

## 📊 **Deployment Status Dashboard**

After deployment, bookmark these URLs:

### **Production URLs**
- Frontend: `https://rewearth.vercel.app`
- Backend: `https://rewearth-backend.railway.app`
- API Docs: `https://rewearth-backend.railway.app/docs`
- Database: Supabase Dashboard

### **Monitoring**
- Railway: Check deployment logs
- Vercel: Check deployment status
- Supabase: Monitor database usage

---

## 🎉 **Post-Deployment**

### **Share Your App**
```
🌱 ReWearth is live!

Frontend: https://rewearth.vercel.app
API: https://rewearth-backend.railway.app/docs

Try it out and let me know what you think!
```

### **Next Steps**
1. ✅ Set up custom domain (optional)
2. ✅ Configure SSL (automatic on Vercel/Railway)
3. ✅ Set up monitoring (Railway/Vercel built-in)
4. ✅ Add analytics (Google Analytics, Plausible)
5. ✅ Set up error tracking (Sentry)

---

## 💰 **Cost Breakdown**

### **Free Tier (Recommended for MVP)**
- Supabase: Free (500MB, 2 projects)
- Railway: $5/month (500 hours free trial)
- Vercel: Free (100GB bandwidth)
- **Total: $5/month** (or free during Railway trial)

### **Production Scale**
- Supabase Pro: $25/month
- Railway Pro: $20/month
- Vercel Pro: $20/month
- **Total: $65/month**

---

## 🆘 **Need Help?**

### **Quick Fixes**
```bash
# Backend not starting?
cd backend
python -m uvicorn app.main:app --reload

# Frontend not building?
npm install
npm run build
npm run preview

# Database issues?
python -c "from app.database import engine; print(engine.url)"
```

### **Get Support**
- Railway: [railway.app/help](https://railway.app/help)
- Vercel: [vercel.com/support](https://vercel.com/support)
- Supabase: [supabase.com/docs](https://supabase.com/docs)

---

## ✅ **Deployment Complete!**

Your ReWearth app is now live and accessible worldwide! 🎊

**What you've accomplished:**
- ✅ Backend API deployed and running
- ✅ Frontend app deployed and accessible
- ✅ Database connected and operational
- ✅ CORS configured correctly
- ✅ Environment variables set
- ✅ SSL/HTTPS enabled automatically

**Your app is production-ready!** 🚀🌱♻️