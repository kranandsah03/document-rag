# Project File Structure

This document outlines the complete file structure of the Document Intelligence and Knowledge Search Hub project.

## Complete Directory Tree

```
project/
│
├── backend/
│   ├── controllers/
│   │   ├── authController.js          # Authentication logic (signup, login)
│   │   ├── documentController.js      # Document upload, retrieval, deletion
│   │   └── queryController.js         # Q&A logic and history management
│   │
│   ├── middleware/
│   │   └── authMiddleware.js          # JWT authentication middleware
│   │
│   ├── models/
│   │   ├── User.js                    # User schema with password hashing
│   │   ├── Document.js                # Document schema with extraction status
│   │   └── Query.js                   # Query schema with references
│   │
│   ├── routes/
│   │   ├── authRoutes.js              # Auth endpoints
│   │   ├── documentRoutes.js          # Document endpoints with multer
│   │   └── queryRoutes.js             # Query endpoints
│   │
│   ├── utils/
│   │   ├── textExtractor.js           # PDF and text extraction logic
│   │   └── aiHelper.js                # OpenAI integration and relevance scoring
│   │
│   ├── uploads/                       # Temporary directory for uploaded files
│   │
│   ├── .env.example                   # Environment variables template
│   ├── .gitignore                     # Git ignore rules
│   ├── package.json                   # Backend dependencies
│   └── server.js                      # Main Express server
│
├── frontend/
│   ├── public/
│   │   └── index.html                 # HTML entry point
│   │
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.js               # Login form component
│   │   │   ├── Signup.js              # Signup form component
│   │   │   ├── Dashboard.js           # Document management dashboard
│   │   │   ├── Search.js              # Q&A search interface
│   │   │   └── History.js             # Query history component
│   │   │
│   │   ├── utils/
│   │   │   └── api.js                 # Axios API client setup
│   │   │
│   │   ├── styles/
│   │   │   └── index.css              # Global CSS styling
│   │   │
│   │   ├── App.js                     # Main App component with routing
│   │   └── index.js                   # React entry point
│   │
│   ├── .env.example                   # Frontend environment variables
│   ├── .gitignore                     # Git ignore rules
│   └── package.json                   # Frontend dependencies
│
├── .gitignore                         # Root git ignore
├── package.json                       # Root package.json for convenience scripts
├── README.md                          # Main project documentation
├── QUICKSTART.md                      # Quick start guide
├── API.md                             # API documentation
└── FILE_STRUCTURE.md                  # This file
```

## File Descriptions

### Backend Files

#### server.js
- Entry point for Express server
- Configures middleware (CORS, JSON parsing)
- Connects to MongoDB
- Sets up all routes
- Error handling middleware

#### models/
- **User.js**: User schema with bcrypt password hashing and comparison methods
- **Document.js**: Document metadata, text extraction status, and extracted content
- **Query.js**: Stores questions, answers, and references to source documents

#### controllers/
- **authController.js**: Handles signup and login with JWT token generation
- **documentController.js**: File upload, text extraction, retrieval, and deletion
- **queryController.js**: Q&A processing, relevance scoring, and history management

#### routes/
- **authRoutes.js**: POST /signup, POST /login
- **documentRoutes.js**: POST /upload, GET /, GET /:id, DELETE /:id
- **queryRoutes.js**: POST /ask, GET /history, GET /:id, DELETE /:id

#### utils/
- **textExtractor.js**: PDF parsing with pdf-parse, text file reading
- **aiHelper.js**: OpenAI integration, excerpt extraction, relevance scoring

#### middleware/
- **authMiddleware.js**: JWT verification, user identification

### Frontend Files

#### src/App.js
- React Router setup
- Protected routes with authentication
- Main application structure

#### src/components/
- **Login.js**: User login form with email/password
- **Signup.js**: User registration with validation
- **Dashboard.js**: Document list, upload interface, status display
- **Search.js**: Q&A interface with answer display and references
- **History.js**: Query history with pagination and deletion

#### src/utils/
- **api.js**: Axios instance with Bearer token interceptor, API endpoints

#### src/styles/
- **index.css**: Complete styling for all components, responsive design

### Root Files

#### package.json
- Convenience scripts for installing dependencies
- Scripts to start both frontend and backend

#### README.md
- Comprehensive documentation
- Installation instructions
- Feature descriptions
- Troubleshooting guide
- Deployment instructions

#### QUICKSTART.md
- Step-by-step setup guide
- Common issues and solutions
- File limits and configuration

#### API.md
- Complete API endpoint documentation
- Request/response examples
- Status codes and error handling
- Example cURL and fetch requests

## Configuration Files

### .env Files

#### backend/.env (create from .env.example)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/document-intelligence
JWT_SECRET=your_secret_here
JWT_EXPIRE=7d
OPENAI_API_KEY=sk_...
CORS_ORIGIN=http://localhost:3000
NODE_ENV=development
```

#### frontend/.env (create from .env.example)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Installation Files

### backend/package.json
- express: Web framework
- mongoose: MongoDB ODM
- bcryptjs: Password hashing
- jsonwebtoken: JWT authentication
- multer: File upload handling
- pdf-parse: PDF text extraction
- openai: AI API client
- cors: CORS middleware
- dotenv: Environment variables

### frontend/package.json
- react: UI framework
- react-router-dom: Routing
- axios: HTTP client
- react-markdown: Markdown rendering (for answers)
- react-scripts: Create React App build tools

## Key Features by File

| Feature | Files |
|---------|-------|
| User Authentication | authController.js, authMiddleware.js, authRoutes.js, Login.js, Signup.js |
| Document Upload | documentController.js, documentRoutes.js, textExtractor.js, Dashboard.js |
| Text Extraction | textExtractor.js, Document.js |
| AI Q&A | queryController.js, aiHelper.js, Search.js |
| Document References | Query.js, aiHelper.js, Search.js, History.js |
| Query History | queryController.js, Query.js, History.js |
| API Client | api.js (all API calls) |
| Styling | index.css (all components) |

## Data Flow

### Authentication Flow
```
Signup.js → api.js → authRoutes.js → authController.js → User.js → MongoDB
↓
Token stored in localStorage
↓
authMiddleware.js validates token on each request
```

### Document Upload Flow
```
Dashboard.js → api.js → documentRoutes.js → documentController.js 
↓
textExtractor.js → pdf-parse or fs
↓
Document.js → MongoDB
```

### Q&A Flow
```
Search.js → api.js → queryRoutes.js → queryController.js
↓
Document.js (get user documents) → aiHelper.js
↓
openai API
↓
findRelevantExcerpts → Query.js → MongoDB
↓
Results to Search.js → History.js
```

## Development Workflow

1. **Backend Development**
   - Modify files in `backend/` folder
   - Server auto-reloads with nodemon
   - Test with Postman or cURL

2. **Frontend Development**
   - Modify files in `frontend/src/` folder
   - Page auto-refreshes with hot reload
   - Test in browser with DevTools

3. **Adding Features**
   - Backend: Create route → controller → utility
   - Frontend: Create component → add route → call API
   - Database: Update schema in models/

## Deployment Structure

For deployment, you'll typically:
1. Keep backend separate (Node server)
2. Build frontend with `npm run build`
3. Serve built frontend from backend or separately
4. Use environment variables for configuration
5. Use MongoDB Atlas for database
6. Deploy backend to Heroku/Railway/Render
7. Deploy frontend to Vercel/Netlify

## Customization Points

- **Styling**: Modify `frontend/src/styles/index.css`
- **API Endpoints**: Update `frontend/src/utils/api.js` and backend routes
- **AI Model**: Change model in `backend/utils/aiHelper.js`
- **UI Components**: Modify React components in `frontend/src/components/`
- **Database**: Modify schemas in `backend/models/`
- **File Limits**: Update multer config in `backend/routes/documentRoutes.js`

## Size Estimates

| Component | Approx Size |
|-----------|-------------|
| Backend | ~2 MB (with node_modules: ~500 MB) |
| Frontend | ~1 MB (with node_modules: ~400 MB) |
| Uploads | Varies (up to 10 MB per file) |
| Database | Varies (depends on documents) |

## Performance Considerations

- Large PDF files may take time to extract
- AI API calls have latency (usually 2-10 seconds)
- Database queries on large collections may slow down
- Consider adding pagination for document/query lists
- Implement caching for frequently asked questions

## Security Considerations

Files to keep secure:
- `.env` files (never commit to git)
- MongoDB credentials
- OpenAI API key
- JWT secret

All marked in `.gitignore` to prevent accidental commits.

## Testing Checklist

- [ ] Can signup with new account
- [ ] Can login with existing account
- [ ] Can upload PDF files
- [ ] Can upload text files
- [ ] Can ask questions
- [ ] Answers appear with references
- [ ] Can view query history
- [ ] Can delete documents
- [ ] Can delete queries
- [ ] Logout works and requires re-login

---

For more detailed information, refer to:
- [README.md](README.md) - Main documentation
- [QUICKSTART.md](QUICKSTART.md) - Quick start guide
- [API.md](API.md) - API documentation
