import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Alert, Spinner, Navbar, Nav, Collapse, Badge } from 'react-bootstrap';
import { FaHistory, FaTrash, FaSignOutAlt, FaChevronDown, FaQuestionCircle } from 'react-icons/fa';
import { queryAPI } from '../utils/api';
import '../styles/history.css';

const History = () => {
  const [queries, setQueries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expandedQuery, setExpandedQuery] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
    } else {
      fetchHistory();
    }
  }, [navigate]);

  const fetchHistory = async () => {
    try {
      const response = await queryAPI.getHistory();
      setQueries(response.data.queries);
    } catch (err) {
      setError('Failed to load query history');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this query?')) {
      try {
        await queryAPI.deleteQuery(id);
        fetchHistory();
      } catch (err) {
        setError('Failed to delete query');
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
          <p className="text-muted">Loading your search history...</p>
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
            <h1 className="fw-bold mb-2">
              <FaHistory className="me-3" />
              Search History
            </h1>
            <p className="text-muted">Review and manage your previous search queries and answers</p>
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

          {/* Queries Section */}
          <div className="slide-up">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h3 className="fw-bold mb-0">
                Query History <Badge bg="secondary">{queries.length}</Badge>
              </h3>
            </div>

            {queries.length === 0 ? (
              <Card className="bg-light border-0 text-center p-5 scale-in">
                <FaQuestionCircle size={48} className="text-muted mb-3" />
                <p className="text-muted">
                  No queries yet. <a href="/search">Start searching</a> to build your history.
                </p>
              </Card>
            ) : (
              <div className="queries-container">
                {queries.map((query, index) => (
                  <Card 
                    key={query._id} 
                    className="query-card mb-3 shadow-sm"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div 
                      className="query-header"
                      onClick={() => setExpandedQuery(expandedQuery === query._id ? null : query._id)}
                    >
                      <div className="d-flex justify-content-between align-items-start w-100">
                        <div className="flex-grow-1">
                          <div className="d-flex align-items-center gap-3 mb-2">
                            <Badge bg="info">Q</Badge>
                            <h6 className="fw-bold mb-0 text-truncate">
                              {query.question.substring(0, 60)}
                              {query.question.length > 60 ? '...' : ''}
                            </h6>
                          </div>
                          <p className="text-muted small mb-0">
                            {new Date(query.createdAt).toLocaleString()}
                          </p>
                        </div>
                        <FaChevronDown
                          className={`transition-icon ${expandedQuery === query._id ? 'expanded' : ''}`}
                        />
                      </div>
                    </div>

                    <Collapse in={expandedQuery === query._id}>
                      <div className="query-content">
                        {/* Question */}
                        <div className="question-section mb-4">
                          <h6 className="fw-bold mb-2">Question:</h6>
                          <p className="text-secondary">{query.question}</p>
                        </div>

                        {/* Answer */}
                        <div className="answer-section mb-4">
                          <h6 className="fw-bold mb-2">
                            <span className="badge bg-success me-2">A</span>
                            Answer:
                          </h6>
                          <div className="answer-text">
                            {query.answer}
                          </div>
                        </div>

                        {/* References */}
                        {query.references && query.references.length > 0 && (
                          <div className="references-section mb-4">
                            <h6 className="fw-bold mb-3">
                              📎 References ({query.references.length})
                            </h6>
                            <div className="references-list">
                              {query.references.map((ref, refIndex) => (
                                <div key={refIndex} className="reference-item">
                                  <p className="fw-bold mb-2">
                                    📄 {ref.documentName}
                                  </p>
                                  <p className="text-muted small mb-0">
                                    <em>"{ref.excerpt.substring(0, 100)}..."</em>
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Delete Button */}
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => handleDelete(query._id)}
                          className="w-100"
                        >
                          <FaTrash className="me-2" />
                          Delete Query
                        </Button>
                      </div>
                    </Collapse>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </Container>
      </main>
    </div>
  );
};

export default History;
