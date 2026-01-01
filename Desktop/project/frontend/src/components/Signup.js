import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Container, Row, Col, Card, Form, Button, Alert, Spinner } from 'react-bootstrap';
import { FaUser, FaEnvelope, FaLock, FaCheck } from 'react-icons/fa';
import { authAPI } from '../utils/api';
import '../styles/auth.css';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    // Calculate password strength
    if (name === 'password') {
      if (value.length < 6) {
        setPasswordStrength('');
      } else if (value.length < 10) {
        setPasswordStrength('weak');
      } else if (value.length < 15 || !/[A-Z]/.test(value)) {
        setPasswordStrength('medium');
      } else {
        setPasswordStrength('strong');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    try {
      const response = await authAPI.signup(
        formData.name,
        formData.email,
        formData.password,
        formData.confirmPassword
      );
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed. Please try again.');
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
                  <h2 className="fw-bold text-secondary mb-2">Create Account</h2>
                  <p className="text-muted">Join our document intelligence platform</p>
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

                <Form onSubmit={handleSubmit} className="signup-form">
                  <Form.Group className="mb-3 form-group">
                    <Form.Label className="fw-600 mb-2">
                      <FaUser className="me-2" />
                      Full Name
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="name"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      disabled={loading}
                      className="form-control-lg"
                    />
                  </Form.Group>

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

                  <Form.Group className="mb-3 form-group">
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
                    {passwordStrength && (
                      <div className={`password-strength ${passwordStrength}`}>
                        {passwordStrength === 'weak' && '🔴 Weak'}
                        {passwordStrength === 'medium' && '🟡 Medium'}
                        {passwordStrength === 'strong' && '🟢 Strong'}
                      </div>
                    )}
                  </Form.Group>

                  <Form.Group className="mb-4 form-group">
                    <Form.Label className="fw-600 mb-2">
                      <FaCheck className="me-2" />
                      Confirm Password
                    </Form.Label>
                    <Form.Control
                      type="password"
                      name="confirmPassword"
                      placeholder="••••••••"
                      value={formData.confirmPassword}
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
                    disabled={loading || formData.password !== formData.confirmPassword}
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
                        Creating Account...
                      </>
                    ) : (
                      'Sign Up'
                    )}
                  </Button>
                </Form>

                <div className="text-center mt-4 pt-3 border-top border-light">
                  <p className="text-muted mb-0">
                    Already have an account?{' '}
                    <Link to="/login" className="fw-bold text-secondary">
                      Login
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

export default Signup;
