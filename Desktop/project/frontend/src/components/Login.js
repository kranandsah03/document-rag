import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Container, Row, Col, Card, Form, Button, Alert, Spinner } from 'react-bootstrap';
import { FaEnvelope, FaLock } from 'react-icons/fa';
import { authAPI } from '../utils/api';
import '../styles/auth.css';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await authAPI.login(formData.email, formData.password);
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page slide-up">
      <Container className="h-100 d-flex align-items-center justify-content-center">
        <Row className="w-100">
          <Col md={6} lg={4} className="mx-auto">
            <Card className="auth-card shadow-sm scale-in">
              <Card.Body className="p-5">
                <div className="text-center mb-4">
                  <h2 className="fw-bold text-secondary mb-2">Welcome Back</h2>
                  <p className="text-muted">Access your document library</p>
                </div>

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

                <Form onSubmit={handleSubmit} className="auth-form">
                  <Form.Group className="mb-3 form-group">
                    <Form.Label className="fw-600 mb-2">
                      <FaEnvelope className="me-2" />
                      Email Address
                    </Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      disabled={loading}
                      className="form-control-lg"
                    />
                    <Form.Text className="text-muted mt-1">
                      We'll never share your email
                    </Form.Text>
                  </Form.Group>

                  <Form.Group className="mb-4 form-group">
                    <Form.Label className="fw-600 mb-2">
                      <FaLock className="me-2" />
                      Password
                    </Form.Label>
                    <Form.Control
                      type="password"
                      name="password"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      disabled={loading}
                      className="form-control-lg"
                    />
                  </Form.Group>

                  <Button
                    variant="secondary"
                    type="submit"
                    className="w-100 btn-lg fw-bold"
                    disabled={loading}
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
                        Logging in...
                      </>
                    ) : (
                      'Login'
                    )}
                  </Button>
                </Form>

                <div className="text-center mt-4 pt-3 border-top border-light">
                  <p className="text-muted mb-0">
                    Don't have an account?{' '}
                    <Link to="/signup" className="fw-bold text-secondary">
                      Sign Up
                    </Link>
                  </p>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Login;
