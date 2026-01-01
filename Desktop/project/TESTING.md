# Testing Guide

## Manual Testing Checklist

Complete this checklist to verify all features work correctly.

### Setup
- [ ] Backend running on http://localhost:5000
- [ ] Frontend running on http://localhost:3000
- [ ] MongoDB connected
- [ ] OpenAI API key configured
- [ ] No console errors (F12 to check)

## Authentication Tests

### Test 1: Sign Up
1. Navigate to `http://localhost:3000/signup`
2. Fill in form:
   - Name: "Test User"
   - Email: "test@example.com"
   - Password: "password123"
   - Confirm: "password123"
3. Click "Sign Up"
4. **Expected**: Redirects to dashboard, token in localStorage

**Verification**:
```javascript
// In browser console
localStorage.getItem('token')  // Should return token
```

### Test 2: Sign Up Validation
1. Try signing up with:
   - [ ] Empty fields
   - [ ] Non-matching passwords
   - [ ] Invalid email format
   - [ ] Duplicate email
2. **Expected**: Shows appropriate error messages

### Test 3: Login
1. Navigate to `http://localhost:3000/login`
2. Enter email: "test@example.com"
3. Enter password: "password123"
4. Click "Login"
5. **Expected**: Redirects to dashboard

### Test 4: Invalid Login
1. Try logging in with:
   - [ ] Wrong password
   - [ ] Non-existent email
2. **Expected**: Error message appears

### Test 5: Protected Routes
1. Logout or open new private browser
2. Try accessing `/dashboard` directly
3. **Expected**: Redirects to login page

### Test 6: Logout
1. Click "Logout" button
2. Try accessing `/dashboard`
3. **Expected**: Redirected to login

## Document Upload Tests

### Test 7: Upload Text File
1. On Dashboard, click "Select PDF or Text File"
2. Upload a `.txt` file (create one if needed)
3. **Expected**: File appears in document list

**Test File Creation**:
```bash
# Create test.txt
echo "This is a test document. It contains sample text for testing the extraction functionality." > test.txt
```

### Test 8: Upload PDF File
1. Download or create a test PDF (can use online generators)
2. Upload to Dashboard
3. **Expected**: PDF appears in document list

### Test 9: Upload Invalid File
1. Try uploading:
   - [ ] `.doc` file (Word)
   - [ ] `.zip` file
   - [ ] Image file
2. **Expected**: Error message or rejection

### Test 10: File Size Limit
1. Create large file > 10MB
2. Try uploading
3. **Expected**: Error message about file size

**Test Large File**:
```bash
# Create 11MB test file
dd if=/dev/zero of=large.txt bs=1M count=11
```

### Test 11: Document Display
1. Upload a document
2. Check Dashboard
3. **Expected**: Shows:
   - [ ] Filename
   - [ ] File type (PDF/TXT)
   - [ ] File size
   - [ ] Upload date
   - [ ] Status badge

### Test 12: Delete Document
1. Upload a document
2. Click "Delete" button
3. Confirm deletion
4. **Expected**: Document removed from list

### Test 13: Multiple Documents
1. Upload 3-5 documents
2. Check Dashboard display
3. **Expected**: All documents listed correctly

## Search & Q&A Tests

### Test 14: Ask Question
1. Ensure at least one document is uploaded
2. Go to "Search" tab
3. Enter question: "What is the main topic?"
4. Click "Ask"
5. **Expected**: Answer appears with references

### Test 15: Question Validation
1. Click "Ask" without entering question
2. **Expected**: Error message

### Test 16: Answer Quality
1. Upload a document with specific information
2. Ask a targeted question
3. **Expected**: 
   - [ ] Answer addresses the question
   - [ ] Answer based on document content
   - [ ] References shown

### Test 17: References
1. Ask a question
2. Check "Supporting References" section
3. **Expected**: Shows:
   - [ ] Document name
   - [ ] Excerpt from document
   - [ ] Relevance score (if shown)

### Test 18: Multiple Questions
1. Ask 2-3 different questions
2. **Expected**: All get answers with references

### Test 19: Question Without Documents
1. Logout and sign up as new user
2. Try asking question without uploading documents
3. **Expected**: Error message

### Test 20: Long Questions
1. Ask a long, complex question
2. **Expected**: Proper answer generated

## History Tests

### Test 21: View History
1. Ask at least 2 questions
2. Go to "History" tab
3. **Expected**: All previous questions visible

### Test 22: History Display
1. Check History tab
2. **Expected**: Shows:
   - [ ] Question text
   - [ ] Full answer
   - [ ] References
   - [ ] Timestamp
   - [ ] Delete button

### Test 23: Delete from History
1. Go to History
2. Click "Delete" on a query
3. Confirm
4. **Expected**: Query removed from history

### Test 24: History Ordering
1. Ask multiple questions
2. Check History tab
3. **Expected**: Newest questions appear first

### Test 25: Empty History
1. Create new user account
2. Check History tab
3. **Expected**: Message "No queries yet"

## Navigation Tests

### Test 26: Navigation Menu
1. Click each tab:
   - [ ] Documents (Dashboard)
   - [ ] Search
   - [ ] History
2. **Expected**: Correct page loads

### Test 27: Navigation Between Tabs
1. From Search, go to History
2. From History, go to Documents
3. From Documents, go to Search
4. **Expected**: All transitions smooth

## Error Handling Tests

### Test 28: Network Error
1. Stop backend server
2. Try to use app
3. **Expected**: Error message displayed

### Test 29: Database Error
1. Stop MongoDB
2. Try operations
3. **Expected**: Error messages appear

### Test 30: API Key Error
1. Use invalid OpenAI API key
2. Ask a question
3. **Expected**: Error message about API

## Browser Tests

### Test 31: Responsive Design
Test on different screen sizes:
- [ ] Desktop (1920x1080)
- [ ] Laptop (1366x768)
- [ ] Tablet (768x1024)
- [ ] Mobile (375x667)

**Expected**: Layout adapts properly

### Test 32: Mobile Navigation
1. On mobile device
2. Test all features
3. **Expected**: All touch targets clickable

### Test 33: Cross-Browser
Test on:
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge

**Expected**: All features work

## Performance Tests

### Test 34: Response Time
1. Upload document
2. Check console (F12 → Network)
3. **Expected**: Upload < 30 seconds

### Test 35: Answer Generation Time
1. Ask question
2. Monitor response time
3. **Expected**: Answer < 15 seconds

### Test 36: List Loading
1. Upload 10 documents
2. Load Dashboard
3. **Expected**: Loads without lag

## Data Persistence Tests

### Test 37: Refresh Page
1. Ask a question
2. Refresh browser (F5)
3. **Expected**: Still logged in, data preserved

### Test 38: Close & Reopen
1. Ask questions
2. Close browser
3. Reopen and login
4. **Expected**: Questions in History

### Test 39: Token Persistence
1. Login
2. Close tab
3. Open new tab to app
4. **Expected**: Still logged in

### Test 40: Local Storage
```javascript
// Check in console
localStorage.getItem('token')      // Should exist
localStorage.getItem('user')       // Should have user data
```

## Stress Tests

### Test 41: Large Document
1. Upload large PDF (5-10MB)
2. Extract text
3. Ask questions
4. **Expected**: No crashes, works (may be slow)

### Test 42: Many Questions
1. Ask 20+ questions in sequence
2. **Expected**: All stored in history, no data loss

### Test 43: Concurrent Operations
1. Upload file while answering question
2. Delete document while viewing history
3. **Expected**: Operations don't interfere

## Security Tests

### Test 44: Token Validation
1. Manually modify token in localStorage
2. Try API call
3. **Expected**: 401 Unauthorized error

### Test 45: SQL Injection
1. Try entering SQL in question: `'; DROP TABLE users; --`
2. **Expected**: No effect, treated as text

### Test 46: XSS Attempts
1. Try uploading file with special characters
2. Try HTML in question: `<script>alert('xss')</script>`
3. **Expected**: Escaped safely

### Test 47: CORS
1. Try accessing API from different origin
2. **Expected**: CORS error (as configured)

## Accessibility Tests

### Test 48: Keyboard Navigation
1. Press Tab through all interactive elements
2. Enter to activate buttons
3. **Expected**: Full keyboard support

### Test 49: Screen Reader
1. Use screen reader or test tools
2. Navigate app
3. **Expected**: All content readable

### Test 50: Color Contrast
1. Check text contrast ratios
2. **Expected**: WCAG AA compliance

## Database Tests

### Test 51: Database Connection
```bash
# Check MongoDB connection
mongo  # or mongosh for newer versions
use document-intelligence
db.users.find().count()
db.documents.find().count()
db.queries.find().count()
```

### Test 52: Data Integrity
1. Create user, upload doc, ask question
2. Verify data in database:
   ```javascript
   // In MongoDB
   db.users.findOne({email: "test@example.com"})
   db.documents.findOne({userId: ObjectId("...")})
   db.queries.findOne({userId: ObjectId("...")})
   ```

### Test 53: No SQL Injection
1. Try various injection attempts
2. **Expected**: All safely handled

## API Tests

### Test 54: Test All Endpoints
Use Postman or cURL to test:

```bash
# Signup
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","password":"123456","confirmPassword":"123456"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"123456"}'

# Get Documents (after getting token)
curl -X GET http://localhost:5000/api/documents \
  -H "Authorization: Bearer <token>"
```

### Test 55: Status Codes
- [ ] 200 for successful GET
- [ ] 201 for successful POST
- [ ] 400 for bad request
- [ ] 401 for unauthorized
- [ ] 404 for not found
- [ ] 500 for server error

## Test Results Summary

**Date**: ___________
**Tester**: ___________

### Passed Tests: __/55
### Failed Tests: __/55
### Known Issues:
- [ ] Issue 1
- [ ] Issue 2

### Recommendations:
- 
- 

## Automated Testing (Optional)

### Jest Unit Tests

Create `backend/__tests__/auth.test.js`:
```javascript
describe('Authentication', () => {
  test('Signup should create user', async () => {
    // Test implementation
  });

  test('Login should return token', async () => {
    // Test implementation
  });
});
```

### React Testing Library

```javascript
import { render, screen } from '@testing-library/react';
import Login from '../components/Login';

test('renders login form', () => {
  render(<Login />);
  expect(screen.getByText('Login')).toBeInTheDocument();
});
```

## Continuous Testing

1. Run tests before each commit
2. Check console for errors regularly
3. Monitor API response times
4. Check database size growth
5. Regular security audits

## Test Environment Setup

### Test Database
```bash
# Use separate test database
MONGODB_URI=mongodb://localhost:27017/test-db
```

### Test Data
```bash
# Create test users and documents
node scripts/seed-test-data.js
```

## Cleanup After Testing

```bash
# Reset test database
db.dropDatabase()

# Clear uploads folder
rm -rf uploads/*

# Clear localStorage in browser
localStorage.clear()
```

---

## Checklist Summary

- [ ] All 55 tests passed
- [ ] No console errors
- [ ] Responsive on all devices
- [ ] No security vulnerabilities
- [ ] Performance acceptable
- [ ] Database integrity verified
- [ ] API endpoints working
- [ ] Error handling proper

Once all tests pass, you're ready for deployment! 🎉

See [README.md](README.md) for deployment instructions.
