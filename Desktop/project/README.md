# Document Intelligence and Knowledge Search Hub

A full-stack MERN application that allows users to upload documents, extract content, and search through information using an AI-powered question answering feature.

## Features

✅ **User Authentication**: Simple login and signup with JWT tokens
✅ **Document Management**: Upload PDF and text files
✅ **Text Extraction**: Automatic text extraction from uploaded documents
✅ **AI-Powered Search**: Ask questions about documents and get AI-generated answers
✅ **Document References**: Every answer includes supporting references with excerpts
✅ **Query History**: View and manage previous searches
✅ **Dashboard**: See all uploaded documents and their processing status
✅ **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

### Backend
- **Node.js & Express.js** - RESTful API server
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Multer** - File upload handling
- **OpenAI API** - AI-powered Q&A
- **pdf-parse** - PDF text extraction

### Frontend
- **React 18** - UI framework
- **React Router v6** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Styling

## Project Structure

```
project/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Document.js
│   │   └── Query.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── documentRoutes.js
│   │   └── queryRoutes.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── documentController.js
│   │   └── queryController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── utils/
│   │   ├── textExtractor.js
│   │   └── aiHelper.js
│   ├── uploads/
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.js
│   │   │   ├── Signup.js
│   │   │   ├── Dashboard.js
│   │   │   ├── Search.js
│   │   │   └── History.js
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── styles/
│   │   │   └── index.css
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── .gitignore
│
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- OpenAI API key (or Gemini API key)
- npm or yarn package manager

### Backend Setup

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create .env file:**
```bash
cp .env.example .env
```

4. **Configure .env file:**
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/document-intelligence
JWT_SECRET=your_jwt_secret_key_here_change_in_production
JWT_EXPIRE=7d
OPENAI_API_KEY=your_openai_api_key_here
GEMINI_API_KEY=your_gemini_api_key_here_optional
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

5. **Start MongoDB:**
   - If using local MongoDB:
   ```bash
   mongod
   ```
   - If using MongoDB Atlas, ensure your connection string is in `MONGODB_URI`

6. **Start the backend server:**
```bash
npm start
```

Server will run on `http://localhost:5000`

For development with auto-reload:
```bash
npm run dev
```

### Frontend Setup

1. **Navigate to frontend directory:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create .env file (optional):**
```
REACT_APP_API_URL=http://localhost:5000/api
```

4. **Start the React development server:**
```bash
npm start
```

The app will open at `http://localhost:3000`

### Environment Variables

#### Backend (.env)

| Variable | Description | Example |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/document-intelligence |
| JWT_SECRET | Secret key for JWT signing | your_secret_key_here |
| JWT_EXPIRE | JWT expiration time | 7d |
| OPENAI_API_KEY | OpenAI API key | sk-... |
| GEMINI_API_KEY | Google Gemini API key (optional) | AIzaSy... |
| NODE_ENV | Environment type | development/production |
| CORS_ORIGIN | Frontend URL for CORS | http://localhost:3000 |

#### Frontend (.env)

| Variable | Description | Example |
|----------|-------------|---------|
| REACT_APP_API_URL | Backend API URL | http://localhost:5000/api |

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login user

### Documents
- `POST /api/documents/upload` - Upload a document
- `GET /api/documents` - Get all user documents
- `GET /api/documents/:documentId` - Get specific document
- `DELETE /api/documents/:documentId` - Delete a document

### Queries
- `POST /api/queries/ask` - Ask a question
- `GET /api/queries/history` - Get query history
- `GET /api/queries/:queryId` - Get specific query
- `DELETE /api/queries/:queryId` - Delete a query

## How to Use

1. **Sign Up**: Create an account with name, email, and password
2. **Upload Documents**: Go to Dashboard and upload PDF or text files
3. **Ask Questions**: Navigate to Search tab and ask questions about your documents
4. **View Answers**: Get AI-generated answers with document references
5. **Check History**: Visit History tab to see all previous searches
6. **Manage Documents**: Delete documents you no longer need from the Dashboard

## Features in Detail

### Document Upload
- Supports PDF and text files
- Maximum file size: 10MB
- Automatic text extraction
- File metadata storage (name, size, upload time)

### Question Answering
- Uses OpenAI GPT-3.5-turbo by default
- Generates answers based strictly on document content
- Returns relevant document excerpts as references
- Maintains search history

### Text Extraction
- **PDF Files**: Uses pdf-parse library
- **Text Files**: Direct text reading

## Known Limitations & Assumptions

1. **File Size Limit**: Maximum 10MB per file to prevent memory issues
2. **Text Extraction**: Complex PDFs with images/scans may not extract perfectly
3. **API Costs**: OpenAI API calls will incur costs - monitor your usage
4. **Document Context**: Very large documents might exceed AI model context limits
5. **Single Language**: Currently optimized for English documents
6. **Concurrent Uploads**: Limited concurrent file uploads (1 at a time recommended)
7. **Storage**: Files are stored on disk - ensure sufficient storage available
8. **Rate Limiting**: No built-in rate limiting - consider adding for production
9. **Search Performance**: Large document collections may have slower search times
10. **Token Persistence**: JWT tokens are stored in localStorage (consider using httpOnly cookies for production)

## Database Schema

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  createdAt: Date
}
```

### Document Model
```javascript
{
  userId: ObjectId,
  originalFileName: String,
  filePath: String,
  fileType: String (pdf|text),
  fileSize: Number,
  extractedText: String,
  processingStatus: String (pending|processing|completed|failed),
  errorMessage: String,
  uploadedAt: Date,
  processedAt: Date
}
```

### Query Model
```javascript
{
  userId: ObjectId,
  question: String,
  answer: String,
  references: [{
    documentId: ObjectId,
    documentName: String,
    excerpt: String,
    relevanceScore: Number
  }],
  createdAt: Date
}
```

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check connection string in .env
- Verify network access if using MongoDB Atlas

### OpenAI API Key Invalid
- Verify API key in .env
- Check API key permissions in OpenAI dashboard
- Ensure API key has not expired

### File Upload Failed
- Check file format (PDF or TXT only)
- Ensure file size < 10MB
- Check backend logs for detailed error

### Frontend Cannot Reach Backend
- Ensure backend server is running on port 5000
- Check CORS_ORIGIN in backend .env
- Verify REACT_APP_API_URL in frontend .env

## Performance Optimization Tips

1. **Batch Questions**: Ask multiple questions to reduce API overhead
2. **Document Size**: Keep documents reasonably sized for better extraction
3. **Database Indexing**: Add indexes on frequently queried fields
4. **Caching**: Implement result caching for similar questions
5. **Pagination**: Add pagination for document and query lists

## Security Considerations

1. **JWT Secret**: Use a strong, random secret in production
2. **API Key**: Never commit .env file to repository
3. **Input Validation**: Validate all user inputs on backend
4. **CORS**: Configure CORS properly for production
5. **HTTPS**: Use HTTPS in production
6. **File Validation**: Validate file types and sizes on both client and server
7. **Rate Limiting**: Implement rate limiting for API endpoints
8. **Database**: Use MongoDB authentication in production

## Deployment

### Backend Deployment (Heroku example)
```bash
cd backend
heroku create your-app-name
git push heroku main
heroku config:set MONGODB_URI=your_connection_string
heroku config:set OPENAI_API_KEY=your_key
heroku config:set JWT_SECRET=your_secret
```

### Frontend Deployment (Vercel example)
```bash
cd frontend
npm run build
# Deploy to Vercel using Vercel CLI or connect GitHub repo
```

## Testing

### Manual Testing Checklist
- [ ] User can sign up with valid credentials
- [ ] User can login with correct credentials
- [ ] File upload works for PDF and TXT files
- [ ] File upload rejects invalid file types
- [ ] Question answering generates responses
- [ ] Document references display correctly
- [ ] Query history saves and displays
- [ ] User can delete documents
- [ ] User can delete queries
- [ ] Logout clears session

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues and questions:
- Check existing GitHub issues
- Create a new issue with detailed description
- Include error logs and steps to reproduce

## Future Enhancements

- [ ] Support for more file formats (Word, Excel, etc.)
- [ ] Multi-language support
- [ ] Advanced search filters
- [ ] Gemini API integration
- [ ] Document sharing between users
- [ ] Real-time collaboration features
- [ ] Advanced analytics and usage statistics
- [ ] Improved UI/UX with modern design
- [ ] Mobile app (React Native)
- [ ] Document versioning
- [ ] OCR for scanned documents
- [ ] Custom prompts for Q&A

## Changelog

### Version 1.0.0
- Initial release
- Core features: authentication, document upload, AI Q&A
- Document references support
- Query history

---

**Created**: January 1, 2026
**Last Updated**: January 1, 2026

For more information and updates, visit the project repository.
