import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Alert, Spinner, Badge, Navbar, Nav } from 'react-bootstrap';
import { FaUpload, FaFile, FaTrash, FaSignOutAlt, FaFileAlt, FaCheckCircle, FaClock } from 'react-icons/fa';
import { documentAPI } from '../utils/api';
import '../styles/dashboard.css';

const Dashboard = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      const response = await documentAPI.getDocuments();
      setDocuments(response.data.documents);
    } catch (err) {
      setError('Failed to load documents');
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (file) => {
    if (!file) return;

    // Validate file type
    if (!file.name.endsWith('.pdf') && !file.name.endsWith('.txt')) {
      setError('Please upload a PDF or TXT file');
      return;
    }

    setUploading(true);
    setError('');

    try {
      await documentAPI.upload(file);
      fetchDocuments();
    } catch (err) {
      setError(err.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const files = e.dataTransfer.files;
    if (files && files[0]) {
      handleFileUpload(files[0]);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this document?')) {
      try {
        await documentAPI.deleteDocument(id);
        fetchDocuments();
      } catch (err) {
        setError('Failed to delete document');
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
        <div className="text-center">
          <Spinner animation="border" role="status" className="mb-3">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
          <p className="text-muted">Loading your documents...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      {/* Navigation Bar */}
      <Navbar bg="light" expand="lg" sticky="top" className="border-bottom shadow-sm fade-in">
        <Container>
          <Navbar.Brand href="#" className="fw-bold text-secondary me-4">
            📚 DocAI
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link href="/dashboard" className="fw-600">
                Documents
              </Nav.Link>
              <Nav.Link href="/search" className="fw-600">
                Search
              </Nav.Link>
              <Nav.Link href="/history" className="fw-600">
                History
              </Nav.Link>
              <Button
                variant="outline-secondary"
                size="sm"
                onClick={handleLogout}
                className="ms-3 fw-600"
              >
                <FaSignOutAlt className="me-2" />
                Logout
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <main className="main-content">
        <Container>
          {/* Header Section */}
          <div className="mb-5 slide-up">
            <h1 className="fw-bold mb-2">📄 Document Management</h1>
            <p className="text-muted">Upload and manage your documents for intelligent search and analysis</p>
          </div>

          {/* Error Alert */}
          {error && (
            <Alert 
              variant="danger" 
              onClose={() => setError('')} 
              dismissible
              className="fade-in mb-4"
            >
              <div className="d-flex align-items-center gap-2">
                <span>⚠️</span>
                <span>{error}</span>
              </div>
            </Alert>
          )}

          {/* Upload Section */}
          <Card className="upload-card mb-5 scale-in">
            <Card.Body className="p-5">
              <h5 className="fw-bold mb-4">
                <FaUpload className="me-2" />
                Upload Document
              </h5>
              <div
                className={`upload-zone ${dragActive ? 'active' : ''}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <input
                  type="file"
                  id="fileInput"
                  accept=".pdf,.txt"
                  onChange={(e) => handleFileUpload(e.target.files[0])}
                  disabled={uploading}
                  className="d-none"
                />
                <label htmlFor="fileInput" className="w-100 mb-0 cursor-pointer">
                  <div className="text-center py-4">
                    <FaFile size={48} className="text-muted mb-3" />
                    <p className="fw-bold text-secondary mb-2">
                      Drag & drop your file here
                    </p>
                    <p className="text-muted small">
                      or click to browse (PDF or TXT files only)
                    </p>
                  </div>
                </label>
              </div>
              {uploading && (
                <div className="mt-3 text-center fade-in">
                  <Spinner animation="border" size="sm" className="me-2" />
                  <span className="text-muted">Uploading and processing...</span>
                </div>
              )}
            </Card.Body>
          </Card>

          {/* Documents Section */}
          <div className="mb-4 slide-up">
            <h3 className="fw-bold mb-4">
              Your Documents <Badge bg="secondary">{documents.length}</Badge>
            </h3>

            {documents.length === 0 ? (
              <Card className="bg-light border-0 text-center p-5">
                <FaFile size={48} className="text-muted mb-3" />
                <p className="text-muted">
                  No documents uploaded yet. Start by uploading a document above.
                </p>
              </Card>
            ) : (
              <Row className="g-4">
                {documents.map((doc, index) => (
                  <Col md={6} lg={4} key={doc._id}>
                    <Card className="document-card h-100 shadow-sm" style={{ animationDelay: `${index * 0.1}s` }}>
                      <Card.Body>
                        <div className="d-flex align-items-start justify-content-between mb-3">
                          <div>
                            <h6 className="fw-bold text-truncate mb-1">
                              <FaFileAlt className="me-2 text-secondary" />
                              {doc.originalFileName}
                            </h6>
                            <p className="text-muted small mb-0">
                              {doc.fileType.toUpperCase()} • {(doc.fileSize / 1024).toFixed(2)} KB
                            </p>
                          </div>
                        </div>

                        <div className="mb-3">
                          {doc.processingStatus === 'completed' ? (
                            <Badge bg="success" className="d-flex align-items-center w-fit">
                              <FaCheckCircle className="me-2" />
                              Processed
                            </Badge>
                          ) : (
                            <Badge bg="warning" className="d-flex align-items-center w-fit">
                              <FaClock className="me-2" />
                              Processing
                            </Badge>
                          )}
                        </div>

                        <p className="text-muted small mb-3">
                          Uploaded {new Date(doc.uploadedAt).toLocaleDateString()}
                        </p>

                        <Button
                          variant="danger"
                          size="sm"
                          className="w-100"
                          onClick={() => handleDelete(doc._id)}
                        >
                          <FaTrash className="me-2" />
                          Delete
                        </Button>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            )}
          </div>
        </Container>
      </main>
    </div>
  );
};

export default Dashboard;
