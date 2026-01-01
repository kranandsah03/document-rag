# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication

All protected endpoints require a Bearer token in the Authorization header:

```
Authorization: Bearer <token>
```

## Endpoints

### Auth Endpoints

#### Sign Up
- **POST** `/auth/signup`
- **Description**: Register a new user account
- **Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```
- **Response (201)**:
```json
{
  "message": "User created successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "123abc",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### Login
- **POST** `/auth/login`
- **Description**: Authenticate user and get token
- **Body**:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
- **Response (200)**:
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "123abc",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### Document Endpoints

#### Upload Document
- **POST** `/documents/upload`
- **Auth**: Required (Bearer token)
- **Description**: Upload a PDF or text file
- **Content-Type**: `multipart/form-data`
- **Form Data**:
  - `file`: File object (PDF or TXT, max 10MB)
- **Response (201)**:
```json
{
  "message": "Document uploaded and processed successfully",
  "document": {
    "id": "doc123",
    "originalFileName": "document.pdf",
    "fileType": "pdf",
    "uploadedAt": "2024-01-15T10:30:00Z",
    "processingStatus": "completed"
  }
}
```

#### Get All Documents
- **GET** `/documents`
- **Auth**: Required (Bearer token)
- **Description**: Get all documents uploaded by the user
- **Response (200)**:
```json
{
  "documents": [
    {
      "_id": "doc123",
      "originalFileName": "document.pdf",
      "fileType": "pdf",
      "fileSize": 524288,
      "processingStatus": "completed",
      "uploadedAt": "2024-01-15T10:30:00Z",
      "processedAt": "2024-01-15T10:35:00Z"
    }
  ],
  "total": 1
}
```

#### Get Specific Document
- **GET** `/documents/:documentId`
- **Auth**: Required (Bearer token)
- **Description**: Get details of a specific document
- **Parameters**: `documentId` - Document ID
- **Response (200)**:
```json
{
  "document": {
    "_id": "doc123",
    "originalFileName": "document.pdf",
    "fileType": "pdf",
    "fileSize": 524288,
    "extractedText": "This is the extracted text from the PDF...",
    "processingStatus": "completed",
    "uploadedAt": "2024-01-15T10:30:00Z"
  }
}
```

#### Delete Document
- **DELETE** `/documents/:documentId`
- **Auth**: Required (Bearer token)
- **Description**: Delete a document and its associated data
- **Parameters**: `documentId` - Document ID
- **Response (200)**:
```json
{
  "message": "Document deleted successfully"
}
```

### Query Endpoints

#### Ask Question
- **POST** `/queries/ask`
- **Auth**: Required (Bearer token)
- **Description**: Ask a question about uploaded documents
- **Body**:
```json
{
  "question": "What is the main topic of the document?"
}
```
- **Response (201)**:
```json
{
  "message": "Answer generated successfully",
  "query": {
    "id": "query123",
    "question": "What is the main topic of the document?",
    "answer": "The main topic of the document is about...",
    "references": [
      {
        "documentName": "document.pdf",
        "excerpt": "...relevant excerpt from the document...",
        "relevanceScore": 5
      }
    ],
    "createdAt": "2024-01-15T11:00:00Z"
  }
}
```

#### Get Query History
- **GET** `/queries/history`
- **Auth**: Required (Bearer token)
- **Description**: Get all queries made by the user (newest first)
- **Response (200)**:
```json
{
  "queries": [
    {
      "_id": "query123",
      "question": "What is the main topic?",
      "answer": "The main topic is...",
      "references": [...],
      "createdAt": "2024-01-15T11:00:00Z"
    }
  ],
  "total": 5
}
```

#### Get Specific Query
- **GET** `/queries/:queryId`
- **Auth**: Required (Bearer token)
- **Description**: Get details of a specific query
- **Parameters**: `queryId` - Query ID
- **Response (200)**:
```json
{
  "query": {
    "_id": "query123",
    "question": "What is the main topic?",
    "answer": "The main topic is...",
    "references": [...]
  }
}
```

#### Delete Query
- **DELETE** `/queries/:queryId`
- **Auth**: Required (Bearer token)
- **Description**: Delete a query from history
- **Parameters**: `queryId` - Query ID
- **Response (200)**:
```json
{
  "message": "Query deleted successfully"
}
```

### Health Check

#### Check Server Status
- **GET** `/health`
- **Auth**: Not required
- **Description**: Check if server is running
- **Response (200)**:
```json
{
  "message": "Server is running"
}
```

## Error Responses

### 400 Bad Request
```json
{
  "message": "Error description",
  "error": "Detailed error message"
}
```

### 401 Unauthorized
```json
{
  "message": "No token provided"
}
```

### 404 Not Found
```json
{
  "message": "Document not found"
}
```

### 409 Conflict
```json
{
  "message": "User already exists"
}
```

### 500 Internal Server Error
```json
{
  "message": "Internal server error",
  "error": "Error details (only in development)"
}
```

## Status Codes Reference

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - No/invalid token |
| 404 | Not Found - Resource not found |
| 409 | Conflict - Resource already exists |
| 500 | Server Error - Internal error |

## Rate Limiting

Currently, there is no rate limiting implemented. For production, consider implementing:
- Max 10 requests per minute per IP
- Max 100 document uploads per hour
- Max 1000 queries per day

## File Upload Guidelines

- **Maximum file size**: 10MB
- **Supported formats**: PDF (.pdf), Text (.txt)
- **Minimum file size**: 1 byte
- **File type validation**: Server-side MIME type checking

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Tokens:
- Expire after 7 days by default
- Should be stored securely (localStorage in frontend)
- Must be sent in Authorization header as Bearer token

## Example Requests

### Using cURL

#### Sign Up
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "confirmPassword": "password123"
  }'
```

#### Upload Document
```bash
curl -X POST http://localhost:5000/api/documents/upload \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "file=@document.pdf"
```

#### Ask Question
```bash
curl -X POST http://localhost:5000/api/queries/ask \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"question": "What is mentioned in the document?"}'
```

### Using JavaScript/Fetch

```javascript
// Sign Up
const response = await fetch('http://localhost:5000/api/auth/signup', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    confirmPassword: 'password123'
  })
});
const data = await response.json();
localStorage.setItem('token', data.token);

// Ask Question
const response = await fetch('http://localhost:5000/api/queries/ask', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${localStorage.getItem('token')}`
  },
  body: JSON.stringify({ question: 'What is the main topic?' })
});
const answer = await response.json();
```

## Data Validation Rules

### User
- Name: Required, string, max 100 chars
- Email: Required, valid email format, unique
- Password: Required, min 6 chars

### Document
- File: Required, PDF or TXT
- File size: Max 10MB
- User: Required (from auth token)

### Query
- Question: Required, non-empty string
- User: Required (from auth token)
- Documents: At least one document required to ask questions

## Best Practices

1. **Always use HTTPS** in production
2. **Validate input** on both frontend and backend
3. **Handle errors gracefully** with meaningful messages
4. **Use environment variables** for sensitive data
5. **Implement rate limiting** for production
6. **Log all API calls** for debugging
7. **Use pagination** for large result sets
8. **Cache responses** when appropriate
9. **Implement CSRF protection** if using cookies
10. **Regular security audits** of API endpoints
