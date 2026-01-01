# Setup Checklist

## Pre-Setup Requirements

- [ ] Node.js v14+ installed
- [ ] npm or yarn installed
- [ ] MongoDB installed or MongoDB Atlas account created
- [ ] OpenAI API key obtained (https://platform.openai.com/api-keys)
- [ ] Code editor (VS Code recommended)

## Backend Setup

- [ ] Navigate to `/backend` directory
- [ ] Run `npm install` to install dependencies
- [ ] Create `.env` file from `.env.example`
- [ ] Set `PORT=5000` in .env
- [ ] Set `MONGODB_URI` in .env
  - Local: `mongodb://localhost:27017/document-intelligence`
  - Atlas: `mongodb+srv://user:pass@cluster.mongodb.net/document-intelligence`
- [ ] Set `JWT_SECRET` in .env (use a strong random string)
- [ ] Set `OPENAI_API_KEY` in .env (your OpenAI API key)
- [ ] Set `CORS_ORIGIN=http://localhost:3000` in .env
- [ ] Set `NODE_ENV=development` in .env
- [ ] Ensure MongoDB is running
- [ ] Test backend: `npm start` (should see "Server running on port 5000")
- [ ] Test MongoDB: `npm start` (should see "MongoDB connected successfully")

## Frontend Setup

- [ ] Navigate to `/frontend` directory
- [ ] Run `npm install` to install dependencies
- [ ] Create `.env` file from `.env.example` (optional, has default)
- [ ] Set `REACT_APP_API_URL=http://localhost:5000/api` in .env
- [ ] Start frontend: `npm start` (should open http://localhost:3000)

## Initial Testing

- [ ] Can sign up with email/password
- [ ] Can login with credentials
- [ ] Dashboard loads with empty state
- [ ] Can upload a text file (.txt)
- [ ] Can upload a PDF file (.pdf)
- [ ] Document appears in dashboard after upload
- [ ] Can navigate to Search tab
- [ ] Can ask a question (ensure documents exist first)
- [ ] Answer appears with references
- [ ] Can view query history
- [ ] Can logout and login works again

## Configuration

- [ ] MongoDB connection verified
- [ ] OpenAI API key working
- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] CORS configured properly
- [ ] JWT secret set securely

## Git Setup (Optional but Recommended)

- [ ] Initialize git: `git init`
- [ ] Create `.gitignore` (already provided)
- [ ] Add all files: `git add .`
- [ ] Initial commit: `git commit -m "Initial commit: Document Intelligence Hub"`
- [ ] Create GitHub repository
- [ ] Add remote: `git remote add origin <github-url>`
- [ ] Push: `git push -u origin main`

## Documentation Review

- [ ] Read README.md for complete documentation
- [ ] Read QUICKSTART.md for quick reference
- [ ] Read API.md for endpoint information
- [ ] Read FILE_STRUCTURE.md for code organization
- [ ] Read TESTING.md for testing procedures

## API Key Setup Details

### Getting OpenAI API Key

1. Visit https://platform.openai.com/account/api-keys
2. Sign up or login to OpenAI account
3. Click "Create new secret key"
4. Copy the key (you'll only see it once)
5. Add to backend `.env` file

### Testing API Key

```bash
cd backend
node -e "
const { OpenAI } = require('openai');
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
console.log('API Key configured:', !!openai.apiKey);
"
```

## MongoDB Setup Details

### Local MongoDB

```bash
# Mac (Homebrew)
brew install mongodb-community
brew services start mongodb-community

# Windows
# Download from https://www.mongodb.com/try/download/community

# Verify running
mongo  # or mongosh for newer versions
```

### MongoDB Atlas (Cloud)

1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Create a database user
4. Get connection string
5. Add to `.env` MONGODB_URI

## Common Issues & Solutions

### "Cannot find module" errors
```bash
# Solution: Install dependencies
cd backend
npm install
cd ../frontend
npm install
```

### "Port 5000 already in use"
```bash
# Solution: Use different port
PORT=5001 npm start  # in backend
```

### "MongoDB connection refused"
```bash
# Solution: Start MongoDB
mongod  # or check if already running
```

### "OpenAI API 401 Unauthorized"
```bash
# Solution: Check API key
# 1. Verify key is correct in .env
# 2. Check key hasn't expired
# 3. Test with: curl https://api.openai.com/v1/models -H "Authorization: Bearer <key>"
```

### "CORS error in browser"
```bash
# Solution: Check CORS_ORIGIN in backend .env
# Should be: http://localhost:3000
```

## Performance Tips

- Use MongoDB indexes for better query performance
- Enable response caching in frontend
- Optimize PDF extraction for large files
- Use pagination for document lists
- Consider Redis caching for frequently asked questions

## Security Checklist

- [ ] JWT_SECRET is a strong random string
- [ ] .env file is in .gitignore
- [ ] No sensitive data in code comments
- [ ] CORS properly configured
- [ ] File upload validation implemented
- [ ] Input validation on all endpoints
- [ ] Password hashing enabled (bcryptjs)

## Browser Support

- [ ] Chrome/Chromium ✅
- [ ] Firefox ✅
- [ ] Safari ✅
- [ ] Edge ✅
- [ ] Mobile browsers (responsive) ✅

## Final Verification

```bash
# Root directory - verify all exists
ls -la

# Backend verification
cd backend
npm list  # Check dependencies
node server.js  # Test start (Ctrl+C to stop)

# Frontend verification
cd ../frontend
npm list  # Check dependencies
npm start  # Test start (should open browser)
```

## Deployment Preparation

- [ ] Create GitHub repository
- [ ] Add production .env secrets
- [ ] Build frontend: `npm run build`
- [ ] Set up MongoDB Atlas
- [ ] Choose hosting platform
- [ ] Configure environment variables on hosting
- [ ] Test deployment URLs
- [ ] Set up custom domain (optional)

## Support Resources

- **Issues**: Check TESTING.md for debugging
- **API Questions**: Refer to API.md
- **Setup Help**: Read QUICKSTART.md
- **Code Structure**: See FILE_STRUCTURE.md
- **Full Docs**: Check README.md

## Backup & Maintenance

- [ ] Regular database backups enabled
- [ ] Monitor API usage and costs
- [ ] Update dependencies regularly
- [ ] Monitor disk space for uploads
- [ ] Check logs for errors
- [ ] Plan for scaling if needed

## Next Steps After Setup

1. **Development**
   - Create feature branches
   - Test all features thoroughly
   - Follow coding standards
   - Document changes

2. **Deployment**
   - Deploy backend to production
   - Deploy frontend to production
   - Set up monitoring
   - Plan for scaling

3. **Maintenance**
   - Regular backups
   - Update dependencies
   - Monitor performance
   - Plan improvements

## Useful Commands

```bash
# Backend
cd backend
npm install              # Install dependencies
npm start               # Start server
npm run dev             # Start with auto-reload
npm test                # Run tests

# Frontend
cd frontend
npm install              # Install dependencies
npm start               # Start dev server
npm run build           # Build for production
npm test                # Run tests

# MongoDB (if local)
mongod                  # Start MongoDB
mongo                   # Connect to MongoDB
show dbs                # List databases
use document-intelligence  # Switch database
db.users.find()        # View users
```

## Documentation Hierarchy

1. **START HERE**: QUICKSTART.md (5-minute setup)
2. **API USAGE**: API.md (endpoint reference)
3. **FULL INFO**: README.md (comprehensive guide)
4. **CODE STRUCTURE**: FILE_STRUCTURE.md (file organization)
5. **TESTING**: TESTING.md (quality assurance)
6. **GIT/GITHUB**: GITHUB_SETUP.md (version control)

---

**Status**: Not Started  
**Completion**: 0/55 items

Mark items as you complete them!

Last Updated: January 1, 2026
