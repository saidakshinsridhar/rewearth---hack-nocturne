# 🚀 ReWearth Deployment Walkthrough

## ✅ Current Status
- [x] Code successfully pushed to GitHub
- [x] Repository: https://github.com/saidakshinsridhar/rewearth---hack-nocturne
- [ ] Backend deployment (Railway)
- [ ] Frontend deployment (Vercel)

---

## 🔧 PART 1: Deploy Backend to Railway (5 minutes)

### **Step 1.1: Access Railway**
1. Open your browser
2. Go to: **[railway.app](https://railway.app)**
3. Click **"Login"**
4. Select **"Continue with GitHub"**
5. Sign in with your GitHub account
6. Authorize Railway to access your repositories

### **Step 1.2: Create New Project**
1. Click **"New Project"** (big button on dashboard)
2. Select **"Deploy from GitHub repo"**
3. You'll see a list of your repositories
4. Find and click **"saidakshinsridhar/rewearth---hack-nocturne"**
5. Railway will automatically:
   - Detect it's a Python project
   - Start building and deploying
   - This takes about 2-3 minutes

### **Step 1.3: Add Environment Variable**
1. While it's deploying, click on your project
2. Click the **"Variables"** tab
3. Click **"New Variable"**
4. Add:
   - **Name**: `DATABASE_URL`
   - **Value**: `sqlite:///./rewearth.db`
5. Click **"Add"**
6. Railway will automatically redeploy with the new variable

### **Step 1.4: Get Your Backend URL**
1. Go to **"Settings"** tab
2. Under **"Domains"** section
3. Click **"Generate Domain"**
4. Copy the URL (looks like: `https://rewearth-production-abc123.up.railway.app`)
5. **SAVE THIS URL** - you'll need it for the frontend!

### **Step 1.5: Test Backend**
1. Open your backend URL in a new tab
2. Add `/health` to the end: `https://your-url.railway.app/health`
3. You should see: `{"status":"healthy"}`
4. Try `/docs`: `https://your-url.railway.app/docs`
5. You should see the Swagger API documentation

✅ **Backend deployed successfully!**

---

## 🎨 PART 2: Deploy Frontend to Vercel (3 minutes)

### **Step 2.1: Access Vercel**
1. Open a new browser tab
2. Go to: **[vercel.com](https://vercel.com)**
3. Click **"Sign Up"** (or "Login" if you have an account)
4. Select **"Continue with GitHub"**
5. Sign in with your GitHub account
6. Authorize Vercel

### **Step 2.2: Import Your Project**
1. Click **"Add New..."** → **"Project"**
2. You'll see your GitHub repositories
3. Find **"saidakshinsridhar/rewearth---hack-nocturne"**
4. Click **"Import"**

### **Step 2.3: Configure Build Settings**
Vercel should auto-detect everything, but verify:
- **Framework Preset**: Vite ✅
- **Root Directory**: `./` ✅
- **Build Command**: `npm run build` ✅
- **Output Directory**: `dist` ✅

### **Step 2.4: Add Environment Variable**
1. Click **"Environment Variables"** (before deploying)
2. Add:
   - **Name**: `VITE_API_URL`
   - **Value**: `https://your-railway-backend-url.railway.app`
   - (Use the URL you saved from Step 1.4)
3. Click **"Add"**

### **Step 2.5: Deploy**
1. Click **"Deploy"**
2. Vercel will:
   - Install dependencies
   - Build your React app
   - Deploy it
   - This takes about 2-3 minutes

### **Step 2.6: Get Your Frontend URL**
1. After deployment completes
2. Vercel shows your live URL
3. It looks like: `https://rewearth-hack-nocturne.vercel.app`
4. Click **"Visit"** to open your app

✅ **Frontend deployed successfully!**

---

## 🧪 PART 3: Test Everything (2 minutes)

### **Test Backend**
1. **Health Check**: `https://your-backend.railway.app/health`
   - Should return: `{"status":"healthy"}`

2. **API Documentation**: `https://your-backend.railway.app/docs`
   - Should show Swagger interface
   - Try the `/users/` endpoint

### **Test Frontend**
1. **Open your app**: `https://your-frontend.vercel.app`
2. **Check pages load**:
   - Landing page ✅
   - Marketplace ✅
   - Messaging ✅
   - Profile ✅

3. **Check browser console** (F12):
   - Should be no red errors
   - API calls should work

### **Test Integration**
1. Open browser developer tools (F12)
2. Go to **Network** tab
3. Navigate through your app
4. You should see API calls to your Railway backend
5. No CORS errors

---

## 🎉 SUCCESS CRITERIA

Your deployment is successful when:
- ✅ Backend health check returns 200
- ✅ API docs are accessible
- ✅ Frontend loads without errors
- ✅ No CORS errors in console
- ✅ Pages navigate correctly

---

## 📋 Your Live URLs

After deployment, you'll have:
- **Frontend**: `https://rewearth-hack-nocturne.vercel.app`
- **Backend**: `https://rewearth-production-abc123.up.railway.app`
- **API Docs**: `https://rewearth-production-abc123.up.railway.app/docs`

---

## 🐛 Troubleshooting

### **Backend Issues**
- **"Application Error"**: Check Railway logs, verify requirements.txt
- **"Database Error"**: DATABASE_URL should be `sqlite:///./rewearth.db`
- **"Build Failed"**: Check Python version in runtime.txt

### **Frontend Issues**
- **"Build Failed"**: Check package.json, run `npm install` locally first
- **"CORS Error"**: Verify VITE_API_URL is correct
- **"404 on refresh"**: netlify.toml should handle redirects

### **Integration Issues**
- **"Failed to fetch"**: Check VITE_API_URL matches Railway URL exactly
- **"Network Error"**: Ensure backend is running and accessible

---

## 💡 Pro Tips

1. **Always test locally first**: `npm run dev` and `uvicorn app.main:app --reload`
2. **Check logs**: Railway and Vercel both have deployment logs
3. **Environment variables**: Double-check they're set correctly
4. **HTTPS**: Both platforms provide HTTPS automatically

---

## 🆘 Need Help?

If you encounter issues:
1. Check the platform logs (Railway/Vercel dashboard)
2. Verify environment variables are set
3. Test the backend URL directly in browser
4. Check browser console for frontend errors

---

**Ready to deploy? Follow the steps above and your ReWearth app will be live in ~10 minutes!** 🚀🌱