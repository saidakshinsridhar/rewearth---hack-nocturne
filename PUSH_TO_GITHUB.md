# 📤 Push ReWearth to GitHub

## ✅ Your Code is Ready!

Your repository is already set up at:
**https://github.com/saidakshinsridhar/rewearth---hack-nocturne**

---

## 🔐 Authentication Required

You need to authenticate with GitHub. Choose one method:

### **Method 1: GitHub Desktop (Easiest)**

1. Download [GitHub Desktop](https://desktop.github.com/)
2. Sign in with your GitHub account
3. File → Add Local Repository
4. Select your project folder
5. Click "Publish repository"
6. Done! ✅

### **Method 2: Personal Access Token**

1. Go to GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token (classic)"
3. Give it a name: "ReWearth Deploy"
4. Select scopes: `repo` (all)
5. Click "Generate token"
6. Copy the token (save it somewhere safe!)
7. Use this command:

```bash
git push https://YOUR_TOKEN@github.com/saidakshinsridhar/rewearth---hack-nocturne.git main
```

### **Method 3: SSH Key**

1. Generate SSH key:
```bash
ssh-keygen -t ed25519 -C "your_email@example.com"
```

2. Add to GitHub:
   - Copy the public key: `cat ~/.ssh/id_ed25519.pub`
   - Go to GitHub → Settings → SSH and GPG keys
   - Click "New SSH key"
   - Paste and save

3. Change remote to SSH:
```bash
git remote set-url origin git@github.com:saidakshinsridhar/rewearth---hack-nocturne.git
git push -u origin main
```

---

## 🚀 After Pushing to GitHub

Once your code is on GitHub, follow these steps:

### **Step 1: Deploy Backend to Railway**

1. Go to [railway.app](https://railway.app)
2. Sign in with GitHub
3. Click "New Project"
4. Select "Deploy from GitHub repo"
5. Choose `rewearth---hack-nocturne`
6. Railway will auto-detect Python
7. Add environment variable:
   ```
   DATABASE_URL = sqlite:///./rewearth.db
   ```
8. Click "Deploy"
9. Wait 2-3 minutes
10. Copy your backend URL (e.g., `https://rewearth-production.up.railway.app`)

### **Step 2: Deploy Frontend to Vercel**

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "Add New..." → "Project"
4. Import `rewearth---hack-nocturne`
5. Vercel auto-detects Vite
6. Add environment variable:
   ```
   VITE_API_URL = https://your-railway-backend-url.railway.app
   ```
7. Click "Deploy"
8. Wait 2-3 minutes
9. Your app is live! 🎉

---

## 🧪 Test Your Deployment

### **Test Backend**
```bash
# Replace with your Railway URL
curl https://your-backend.railway.app/health
```

Should return: `{"status":"healthy"}`

### **Test Frontend**
Open your Vercel URL in browser and check:
- ✅ Pages load correctly
- ✅ No console errors (F12)
- ✅ API calls work

---

## 📋 Quick Checklist

- [ ] Code pushed to GitHub
- [ ] Backend deployed to Railway
- [ ] Frontend deployed to Vercel
- [ ] Environment variables set
- [ ] Backend health check passing
- [ ] Frontend loads without errors
- [ ] API integration working

---

## 🎉 You're Almost There!

Just push to GitHub and deploy - your app will be live in ~10 minutes!

**Need help?** Check [DEPLOY_NOW.md](DEPLOY_NOW.md) for detailed instructions.