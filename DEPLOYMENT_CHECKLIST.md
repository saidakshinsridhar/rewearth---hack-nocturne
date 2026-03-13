# 🚀 ReWearth Deployment Checklist

## ✅ Pre-Deployment Checklist

### **Backend Preparation**
- [x] ✅ All Python files created
- [x] ✅ requirements.txt complete
- [x] ✅ Procfile created
- [x] ✅ runtime.txt created
- [x] ✅ Database models defined
- [x] ✅ API endpoints implemented
- [x] ✅ CORS configured
- [x] ✅ Environment variables documented
- [x] ✅ Health check endpoint added
- [x] ✅ SQLite fallback configured

### **Frontend Preparation**
- [x] ✅ All React components created
- [x] ✅ API client implemented
- [x] ✅ Environment variables configured
- [x] ✅ Build command tested
- [x] ✅ vercel.json created
- [x] ✅ netlify.toml created
- [x] ✅ Routing configured

### **Configuration Files**
- [x] ✅ backend/Procfile
- [x] ✅ backend/runtime.txt
- [x] ✅ backend/requirements.txt
- [x] ✅ backend/render.yaml
- [x] ✅ vercel.json
- [x] ✅ netlify.toml
- [x] ✅ .github/workflows/deploy-backend.yml
- [x] ✅ .github/workflows/deploy-frontend.yml

---

## 📋 Deployment Steps

### **Step 1: Database Setup**
- [ ] Create Supabase account
- [ ] Create new project
- [ ] Copy connection string
- [ ] Save DATABASE_URL

### **Step 2: Backend Deployment**
Choose one:
- [ ] **Railway**: Connect repo, add env vars, deploy
- [ ] **Render**: Connect repo, configure service, deploy
- [ ] **Heroku**: Install CLI, create app, deploy

### **Step 3: Backend Verification**
- [ ] Visit backend URL
- [ ] Check `/health` endpoint
- [ ] Check `/docs` endpoint
- [ ] Test API endpoints
- [ ] Verify database connection

### **Step 4: Frontend Deployment**
Choose one:
- [ ] **Vercel**: Import repo, add env vars, deploy
- [ ] **Netlify**: Import repo, configure build, deploy

### **Step 5: Frontend Verification**
- [ ] Visit frontend URL
- [ ] Check console for errors
- [ ] Test navigation
- [ ] Test API calls
- [ ] Verify CORS working

### **Step 6: Integration Testing**
- [ ] Create test user
- [ ] Add wardrobe item
- [ ] Create swap
- [ ] Send messages
- [ ] Test coin system
- [ ] Test OTP flow

---

## 🔧 Environment Variables

### **Backend (Railway/Render/Heroku)**
```env
DATABASE_URL=postgresql://postgres:[password]@db.[ref].supabase.co:5432/postgres
PORT=8000
PYTHON_VERSION=3.11.0
```

### **Frontend (Vercel/Netlify)**
```env
VITE_API_URL=https://your-backend-url.railway.app
```

---

## 🧪 Testing Commands

### **Test Backend Locally**
```bash
cd backend
python -m uvicorn app.main:app --reload
# Visit http://localhost:8000/docs
```

### **Test Frontend Locally**
```bash
npm install
npm run dev
# Visit http://localhost:5173
```

### **Test Production Backend**
```bash
curl https://your-backend-url.railway.app/health
curl https://your-backend-url.railway.app/
```

### **Test Production Frontend**
```bash
# Open in browser
open https://your-frontend-url.vercel.app
```

---

## 🐛 Common Issues & Solutions

### **Backend Issues**

**Issue**: "Application Error"
- **Solution**: Check logs, verify DATABASE_URL, ensure requirements.txt is complete

**Issue**: "Database connection failed"
- **Solution**: Verify Supabase URL, check password, ensure project is active

**Issue**: "Module not found"
- **Solution**: Add missing package to requirements.txt, redeploy

**Issue**: "Port already in use"
- **Solution**: Use $PORT environment variable in start command

### **Frontend Issues**

**Issue**: "Failed to fetch" / CORS errors
- **Solution**: Verify VITE_API_URL, check backend CORS settings

**Issue**: "404 on page refresh"
- **Solution**: Ensure netlify.toml or vercel.json has redirect rules

**Issue**: "Build failed"
- **Solution**: Check Node version, run `npm install` locally, fix import errors

**Issue**: "Environment variable not found"
- **Solution**: Add VITE_API_URL to deployment platform settings

---

## 📊 Post-Deployment Monitoring

### **Backend Monitoring**
- [ ] Check Railway/Render logs
- [ ] Monitor database usage in Supabase
- [ ] Set up error alerts
- [ ] Monitor API response times

### **Frontend Monitoring**
- [ ] Check Vercel/Netlify analytics
- [ ] Monitor build times
- [ ] Check for console errors
- [ ] Monitor page load times

---

## 🎉 Success Criteria

Your deployment is successful when:
- ✅ Backend health check returns 200
- ✅ API docs are accessible
- ✅ Frontend loads without errors
- ✅ API calls work from frontend
- ✅ Database operations work
- ✅ CORS is configured correctly
- ✅ All pages are accessible
- ✅ No console errors

---

## 📞 Support Resources

### **Platform Documentation**
- Railway: https://docs.railway.app
- Render: https://render.com/docs
- Vercel: https://vercel.com/docs
- Netlify: https://docs.netlify.com
- Supabase: https://supabase.com/docs

### **Quick Help**
- Railway Discord: https://discord.gg/railway
- Render Community: https://community.render.com
- Vercel Discord: https://vercel.com/discord
- Supabase Discord: https://discord.supabase.com

---

## ✅ Final Checklist

Before going live:
- [ ] All tests passing
- [ ] Environment variables set
- [ ] CORS configured for production domains
- [ ] Database backups enabled
- [ ] Error monitoring set up
- [ ] Custom domain configured (optional)
- [ ] SSL/HTTPS enabled (automatic)
- [ ] API rate limiting considered
- [ ] Documentation updated
- [ ] Team notified

---

## 🚀 You're Ready to Deploy!

Follow the steps in **DEPLOY_NOW.md** for detailed instructions.

**Estimated Time**: 10-15 minutes
**Difficulty**: Easy
**Cost**: Free tier available

Good luck! 🌱♻️