import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Form, Button, Alert, Spinner, Navbar, Nav, Collapse } from 'react-bootstrap';
import { FaSearch, FaLightbulb, FaSignOutAlt, FaChevronDown, FaCheckCircle } from 'react-icons/fa';
import { queryAPI } from '../utils/api';
import '../styles/search.css';

const Search = () => {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [references, setReferences] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [expandedRef, setExpandedRef] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
    }
  }, [navigate]);

  const handleAsk = async (e) => {
    e.preventDefault();
    if (!question.trim()) {
      setError('Please enter a question');
      return;
    }

    setLoading(true);
    setError('');
    setAnswer('');
    setReferences([]);

    try {
      const response = await queryAPI.ask(question);
      setAnswer(response.data.query.answer);
      setReferences(response.data.query.references || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to generate answer. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="page-container">
      {/* Navigation Bar */}
      <Navbar bg="light" expand="lg" sticky="top" className="border-bottom shadow-sm fade-in">
        <Container>
          <Navbar.Brand href="#" className="fw-bold text-secondary me-4">
            🔍 DocAI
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
              <FaLightbulb className="me-3" />
              Intelligent Search
            </h1>
            <p className="text-muted">Ask questions about your documents and get AI-powered answers with references</p>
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

          <Row className="g-4">
            {/* Question Input Section */}
            <Col lg={8}>
              <Card className="search-card shadow-sm scale-in">
                <Card.Body className="p-4">
                  <h5 className="fw-bold mb-4">
                    <FaSearch className="me-2" />
                    Ask a Question
                  </h5>
                  <Form onSubmit={handleAsk}>
                    <Form.Group className="mb-4">
                      <Form.Control
                        as="textarea"
                        rows={4}
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        placeholder="E.g., What are the main conclusions? What is the total revenue? Summarize the key findings..."
                        disabled={loading}
                        className="search-textarea"
                      />
                      <Form.Text className="text-muted mt-2">
                        Ask any question about your documents. Be specific for better results.
                      </Form.Text>
                    </Form.Group>
                    <Button
                      type="submit"
                      className="btn-search fw-bold"
                      disabled={loading || !question.trim()}
                      size="lg"
                    >
                      {loading ? (
                        <>
                          <Spinner
                            as="span"
                            animation="border"
                            size="sm"
                            role="status"
                            aria-hidden="true"
                            className="me-2"
                          />
                          Generating Answer...
                        </>
                      ) : (
                        <>
                          <FaSearch className="me-2" />
                          Ask Question
                        </>
                      )}
                    </Button>
                  </Form>
                </Card.Body>
              </Card>

              {/* Answer Section */}
              {answer && (
                <Card className="answer-card mt-4 scale-in">
                  <Card.Header className="bg-success bg-opacity-10 border-success">
                    <h5 className="mb-0 fw-bold text-success">
                      <FaCheckCircle className="me-2" />
                      AI Answer
                    </h5>
                  </Card.Header>
                  <Card.Body>
                    <div className="answer-text">
                      {answer}
                    </div>
                  </Card.Body>
                </Card>
              )}

              {/* References Section */}
              {references && references.length > 0 && (
                <Card className="references-card mt-4 scale-in">
                  <Card.Header>
                    <h5 className="mb-0 fw-bold">
                      📚 Supporting References ({references.length})
                    </h5>
                  </Card.Header>
                  <Card.Body className="p-0">
                    {references.map((ref, index) => (
                      <div key={index} className="reference-item border-bottom">
                        <div
                          className="reference-header"
                          onClick={() => setExpandedRef(expandedRef === index ? null : index)}
                        >
                          <div className="d-flex justify-content-between align-items-center flex-grow-1">
                            <div>
                              <p className="fw-bold mb-1">📄 {ref.documentName}</p>
                              <p className="text-muted small mb-0">
                                {ref.excerpt.substring(0, 60)}...
                              </p>
                            </div>
                            <FaChevronDown
                              className={`transition-icon ${expandedRef === index ? 'expanded' : ''}`}
                            />
                          </div>
                        </div>
                        <Collapse in={expandedRef === index}>
                          <div className="reference-content">
                            <div className="reference-excerpt">
                              <strong>Excerpt:</strong>
                              <p className="mt-2">"{ref.excerpt}"</p>
                            </div>
                            {ref.relevanceScore && (
                              <div className="reference-score">
                                <strong>Relevance Score:</strong>
                                <p>{ref.relevanceScore}</p>
                              </div>
                            )}
                          </div>
                        </Collapse>
                      </div>
                    ))}
                  </Card.Body>
                </Card>
              )}
            </Col>

            {/* Sidebar Tips */}
            <Col lg={4}>
              <Card className="tips-card shadow-sm sticky-lg-top scale-in" style={{ top: '100px' }}>
                <Card.Body>
                  <h6 className="fw-bold mb-3">💡 Tips for Better Results</h6>
                  <ul className="list-unstyled text-small">
                    <li className="mb-2">✓ Be specific with your questions</li>
                    <li className="mb-2">✓ Ask about specific topics or dates</li>
                    <li className="mb-2">✓ Use keywords from your documents</li>
                    <li className="mb-2">✓ Ask one question at a time</li>
                    <li className="mb-2">✓ Review references for accuracy</li>
                  </ul>
                  <hr />
                  <p className="text-muted small mb-0">
                    Results are powered by Google Gemini AI and based on your uploaded documents.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </main>
    </div>
  );
};

export default Search;
