# 🌱 ReWearth - Sustainable Clothing Swap Platform

ReWearth is a sustainability-focused platform that helps students reduce fast fashion waste. It displays eco-tags showing the environmental cost of clothing and enables college-based outfit swapping, allowing users to exchange clothes for events instead of buying new ones.

A full-stack clothing swap platform with coin-based economy, structured chat negotiation, and secure OTP verification.

## 🚀 **One-Click Deploy**

### **Deploy Backend to Railway**
[![Deploy on Railway](https://railway.app/button.svg)](https://railway.app/template/rewearth-backend?referralCode=rewearth)

### **Deploy Frontend to Vercel**
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/saidakshinsridhar/rewearth---hack-nocturne&env=VITE_API_URL&envDescription=Backend%20API%20URL&envLink=https://railway.app)

### **Deploy Frontend to Netlify**
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/saidakshinsridhar/rewearth---hack-nocturne)

---

## 🚀 Quick Start

### **Local Development**
```bash
# Backend
cd backend
pip install -r requirements.txt
python -m uvicorn app.main:app --reload

# Frontend
npm install
npm run dev
```

### **Deploy to Production**
See **[DEPLOY_WALKTHROUGH.md](DEPLOY_WALKTHROUGH.md)** for step-by-step deployment instructions.

## ✨ Features

- 🪙 **Coin System**: Users start with 120 coins, swaps cost 20 coins per user
- 💬 **Structured Chat**: Predefined message types for swap negotiation
- 🔄 **State Machine**: Strict workflow validation for swaps
- 🔐 **OTP Verification**: Secure dual confirmation system
- 📱 **Responsive UI**: Beautiful, accessible interface
- 🔒 **Secure**: Input validation, authorization checks, CORS protection

## 🏗️ Tech Stack

### **Backend**
- FastAPI (Python)
- SQLAlchemy ORM
- PostgreSQL / SQLite
- Pydantic validation

### **Frontend**
- React + TypeScript
- Vite
- TailwindCSS
- Framer Motion

## 📚 Documentation

- **[DEPLOY_WALKTHROUGH.md](DEPLOY_WALKTHROUGH.md)** - Step-by-step deployment guide
- **[DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md)** - Complete deployment checklist
- **[API_KEYS_GUIDE.md](API_KEYS_GUIDE.md)** - API keys and configuration
- **[INTEGRATION.md](INTEGRATION.md)** - Frontend-backend integration
- **[QUICKSTART.md](QUICKSTART.md)** - 5-minute setup guide
- **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - Complete project overview
- **[TEST_RESULTS.md](TEST_RESULTS.md)** - Test results and validation

## 🎯 Project Structure

```
rewearth/
├── backend/              # FastAPI backend
│   ├── app/
│   │   ├── main.py      # FastAPI app
│   │   ├── models.py    # Database models
│   │   ├── schemas.py   # Pydantic schemas
│   │   ├── routes/      # API endpoints
│   │   ├── services/    # Business logic
│   │   └── utils/       # Utilities
│   └── tests/           # Backend tests
├── src/                 # React frontend
│   ├── app/
│   │   ├── pages/       # Page components
│   │   └── components/  # UI components
│   ├── services/        # API client
│   └── hooks/           # Custom hooks
└── docs/                # Documentation
```

## 🧪 Testing

### **Backend Demo**
```bash
cd backend
python demo_api.py
```

### **Run Tests**
```bash
cd backend
pytest tests/
```

## 🌐 API Endpoints

### **Users**
- `POST /users/` - Create user
- `GET /users/{user_id}` - Get user
- `GET /users/` - List users

### **Wardrobe**
- `POST /wardrobe/` - Add item
- `GET /wardrobe/{item_id}` - Get item
- `GET /wardrobe/user/{user_id}` - User's wardrobe
- `GET /wardrobe/` - Available items

### **Swaps**
- `POST /swaps/create` - Create swap
- `GET /swaps/{swap_id}` - Get swap
- `POST /swaps/generate-otp` - Generate OTP
- `POST /swaps/verify-otp` - Verify OTP

### **Chat**
- `POST /chat/send-message` - Send message
- `GET /chat/swap/{swap_id}` - Get messages

## 💰 Deployment Costs

### **Free Tier (MVP)**
- Supabase: Free (500MB)
- Railway: $5/month
- Vercel: Free
- **Total: $5/month**

### **Production Scale**
- Supabase Pro: $25/month
- Railway Pro: $20/month
- Vercel Pro: $20/month
- **Total: $65/month**

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🆘 Support

- **Documentation**: See docs folder
- **Issues**: Open a GitHub issue
- **Deployment Help**: See DEPLOY_WALKTHROUGH.md

## 🎉 Acknowledgments

Built with ❤️ for sustainable fashion and the circular economy.

---

**Ready to deploy?** Check out [DEPLOY_WALKTHROUGH.md](DEPLOY_WALKTHROUGH.md) to get started! 🚀
