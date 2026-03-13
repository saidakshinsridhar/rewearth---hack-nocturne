# ReWearth API Keys & Setup Guide

## 🎯 **TL;DR - What You Need**

### **For Testing/Development**
**✅ NOTHING!** - Works with SQLite locally, no API keys required.

### **For Production**
**✅ Database only** - Supabase (free tier) or any PostgreSQL provider.

---

## 🚀 **Setup Options (Easiest to Advanced)**

### **Level 1: Local Testing (0 API Keys)**
```bash
# Just run it locally with SQLite
cd backend
python demo_api.py  # Already works!
```

### **Level 2: Supabase Database (1 Free Account)**
1. **Sign up**: [supabase.com](https://supabase.com) (free)
2. **Create project**: Click "New Project"
3. **Get connection**: Settings > Database > Connection String
4. **Update .env**:
```env
DATABASE_URL=postgresql://postgres:[password]@db.[project-ref].supabase.co:5432/postgres
```

### **Level 3: Full Production (Multiple Services)**
Add optional services as needed for enhanced features.

---

## 📋 **API Key Breakdown**

### **🔴 REQUIRED (Choose One)**

#### **Option A: Supabase (Recommended)**
- **Cost**: Free tier available
- **Setup**: 2 minutes
- **Get it**: [supabase.com](https://supabase.com)
- **What you get**:
  ```env
  DATABASE_URL=postgresql://postgres:[password]@db.[project-ref].supabase.co:5432/postgres
  SUPABASE_URL=https://[project-id].supabase.co
  SUPABASE_KEY=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...
  ```

#### **Option B: Railway**
- **Cost**: $5/month
- **Setup**: 1 minute
- **Get it**: [railway.app](https://railway.app)
- **What you get**:
  ```env
  DATABASE_URL=postgresql://postgres:password@host:port/database
  ```

#### **Option C: Render**
- **Cost**: Free tier available
- **Setup**: 2 minutes  
- **Get it**: [render.com](https://render.com)

### **🟡 OPTIONAL (For Enhanced Features)**

#### **Email Service (OTP via Email)**
**Recommended**: SendGrid
- **Cost**: Free tier (100 emails/day)
- **Setup**: [sendgrid.com](https://sendgrid.com)
- **What you get**:
  ```env
  SENDGRID_API_KEY=SG.xxx
  ```

#### **SMS Service (OTP via SMS)**
**Recommended**: Twilio
- **Cost**: Pay per SMS (~$0.0075/SMS)
- **Setup**: [twilio.com](https://twilio.com)
- **What you get**:
  ```env
  TWILIO_ACCOUNT_SID=xxx
  TWILIO_AUTH_TOKEN=xxx
  TWILIO_PHONE_NUMBER=xxx
  ```

#### **File Storage (Images)**
**Recommended**: Cloudinary
- **Cost**: Free tier (25GB)
- **Setup**: [cloudinary.com](https://cloudinary.com)
- **What you get**:
  ```env
  CLOUDINARY_URL=cloudinary://xxx
  ```

---

## 🛠 **Step-by-Step Setup**

### **Minimal Production Setup (Supabase)**

1. **Create Supabase Account**
   - Go to [supabase.com](https://supabase.com)
   - Sign up (free)
   - Create new project

2. **Get Database URL**
   - Go to Settings > Database
   - Copy "Connection string"
   - Replace `[password]` with your actual password

3. **Update Environment**
   ```bash
   cd backend
   cp .env.template .env
   # Edit .env with your DATABASE_URL
   ```

4. **Deploy**
   ```bash
   # Local test
   python -m uvicorn app.main:app --reload
   
   # Or deploy to Railway/Render/Vercel
   ```

### **Full Production Setup**

1. **Database**: Supabase (as above)
2. **Email**: SendGrid
   - Sign up at [sendgrid.com](https://sendgrid.com)
   - Create API key
   - Add to `.env`: `SENDGRID_API_KEY=SG.xxx`
3. **SMS**: Twilio
   - Sign up at [twilio.com](https://twilio.com)
   - Get Account SID, Auth Token, Phone Number
   - Add to `.env`
4. **Storage**: Cloudinary
   - Sign up at [cloudinary.com](https://cloudinary.com)
   - Get Cloudinary URL
   - Add to `.env`

---

## 💰 **Cost Breakdown**

### **Free Tier (Recommended for MVP)**
- **Database**: Supabase Free (500MB, 2 projects)
- **Email**: SendGrid Free (100 emails/day)
- **Storage**: Cloudinary Free (25GB)
- **Hosting**: Railway/Render Free tier
- **Total**: $0/month

### **Production Scale**
- **Database**: Supabase Pro ($25/month)
- **Email**: SendGrid Essentials ($15/month)
- **SMS**: Twilio (~$10/month for 1000 SMS)
- **Storage**: Cloudinary Plus ($99/month)
- **Hosting**: Railway Pro ($20/month)
- **Total**: ~$170/month for high-scale production

---

## 🔒 **Security Best Practices**

### **Environment Variables**
```bash
# Never commit these to git
echo ".env" >> .gitignore

# Use different keys for different environments
# .env.development
# .env.staging  
# .env.production
```

### **API Key Security**
- ✅ Use environment variables
- ✅ Rotate keys regularly
- ✅ Use least privilege access
- ✅ Monitor usage
- ❌ Never hardcode in source code
- ❌ Never commit to version control

---

## 🚨 **Common Issues & Solutions**

### **"Database connection failed"**
- Check DATABASE_URL format
- Verify credentials
- Ensure database exists
- Check firewall/network access

### **"API key invalid"**
- Verify key is correct
- Check key permissions
- Ensure key is active
- Try regenerating key

### **"CORS errors"**
- Update CORS_ORIGINS in .env
- Check frontend URL matches

---

## 📞 **Getting Help**

### **Free Resources**
- Supabase: [docs.supabase.com](https://docs.supabase.com)
- SendGrid: [docs.sendgrid.com](https://docs.sendgrid.com)
- Twilio: [docs.twilio.com](https://docs.twilio.com)

### **Quick Test**
```bash
# Test if everything works
cd backend
python demo_api.py
```

If the demo runs successfully, your setup is working! 🎉

---

## ✅ **Summary**

**For MVP/Testing**: No API keys needed
**For Production**: Just Supabase (free tier)
**For Scale**: Add email/SMS/storage as needed

The ReWearth backend is designed to work with minimal dependencies and scale up as needed! 🌱