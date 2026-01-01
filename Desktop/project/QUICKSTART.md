# Quick Start Guide

## Prerequisites
Before you begin, ensure you have:
- Node.js (v14+)
- npm or yarn
- MongoDB (local or MongoDB Atlas account)
- OpenAI API key (get from https://platform.openai.com/api-keys)

## Step 1: Setup Backend

```bash
cd backend
npm install
```

Create `.env` file:
```bash
cp .env.example .env
```

Edit `.env` and add your values:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/document-intelligence
JWT_SECRET=your_super_secret_key_12345
OPENAI_API_KEY=sk-your_openai_key_here
CORS_ORIGIN=http://localhost:3000
NODE_ENV=development
```

Start MongoDB (if local):
```bash
mongod
```

Start backend server:
```bash
npm start
```

Expected output:
```
Server running on port 5000
MongoDB connected successfully
```

## Step 2: Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm start
```

The app will open at `http://localhost:3000`

## Step 3: Using the Application

1. **Sign Up**
   - Go to http://localhost:3000/signup
   - Enter name, email, password
   - Click "Sign Up"

2. **Upload Documents**
   - Click "Documents" or Dashboard tab
   - Select a PDF or TXT file (max 10MB)
   - File will be uploaded and processed automatically

3. **Ask Questions**
   - Click "Search" tab
   - Enter your question about the documents
   - AI will generate an answer with references

4. **View History**
   - Click "History" tab
   - See all your previous searches
   - Delete queries as needed

## Troubleshooting

### Backend won't start
```
Error: connect ECONNREFUSED
```
- Ensure MongoDB is running
- Check MONGODB_URI in .env

### Frontend can't reach backend
```
Network error: Failed to connect to server
```
- Ensure backend is running on port 5000
- Check CORS_ORIGIN in backend .env matches frontend URL

### OpenAI API Error
```
401 Unauthorized
```
- Verify API key is correct
- Check API key has sufficient credits
- Ensure API key is not revoked

### File upload fails
```
413 Payload Too Large
```
- File is larger than 10MB
- Try with a smaller file

## Getting Your OpenAI API Key

1. Visit https://platform.openai.com/account/api-keys
2. Sign up or login with your account
3. Click "Create new secret key"
4. Copy the key (you'll only see it once)
5. Paste into your `.env` file

## MongoDB Setup

### Local MongoDB
```bash
# Mac with Homebrew
brew install mongodb-community
brew services start mongodb-community

# Or run directly
mongod
```

### MongoDB Atlas (Cloud)
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Use as MONGODB_URI in .env

## File Limits
- Maximum file size: 10MB
- Supported formats: PDF (.pdf), Text (.txt)

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| "No documents found" | Upload a document first from Dashboard |
| "Invalid token" | Login again and ensure token is saved |
| PDF not extracting text | PDF might be image-based; try text files |
| Slow responses | Large documents take longer; start with smaller ones |

## Development Tips

- Backend auto-reloads with nodemon: `npm run dev`
- Frontend auto-reloads on file changes
- Check browser console (F12) for frontend errors
- Check terminal for backend errors
- Use MongoDB Compass to visualize database

## Next Steps

1. Read the full [README.md](../README.md) for detailed documentation
2. Explore the API endpoints
3. Customize UI and styling as needed
4. Deploy to production when ready

## Support

If you encounter issues:
1. Check MongoDB is running
2. Verify all .env variables are set correctly
3. Check terminal for error messages
4. Review browser console (F12) for frontend errors

Happy developing! 🚀
