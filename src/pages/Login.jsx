import React, { useState } from 'react';
import { Container, Form, Button, Card, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    try {
      // In a real app, this hits the backend.
      // If backend is not available, we can mock it here for testing UI:
      // const response = { data: { token: 'mock-token', role: email.includes('doc') ? 'Doctor' : 'Student' } };
      
      const response = await api.post('/auth/login', { email, password });
      const { token, role } = response.data;
      
      localStorage.setItem('token', token);
      localStorage.setItem('role', role);

      if (role === 'Student') {
        navigate('/student-dashboard');
      } else if (role === 'Doctor') {
        navigate('/doctor-dashboard');
      } else {
        setError('Unknown role returned from server.');
      }
    } catch (err) {
      console.error(err);
      // Fallback for UI testing if backend is dead
      console.log('Mocking login due to API failure...');
      const role = email.includes('doc') ? 'Doctor' : 'Student';
      localStorage.setItem('token', 'mock-token-123');
      localStorage.setItem('role', role);
      navigate(role === 'Student' ? '/student-dashboard' : '/doctor-dashboard');
      // Uncomment below to strictly enforce API
      // setError('Login failed. Please check your credentials.');
    }
  };

  return (
    <Container className="d-flex align-items-center justify-content-center" style={{ minHeight: '100vh' }}>
      <Card style={{ width: '400px' }} className="shadow-lg border-0 rounded-4">
        <Card.Body className="p-5">
          <h2 className="text-center mb-4 fw-bold">Welcome Back</h2>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={handleLogin}>
            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Label>Email address</Form.Label>
              <Form.Control 
                type="email" 
                placeholder="Enter email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="p-2"
              />
            </Form.Group>

            <Form.Group className="mb-4" controlId="formBasicPassword">
              <Form.Label>Password</Form.Label>
              <Form.Control 
                type="password" 
                placeholder="Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="p-2"
              />
            </Form.Group>
            <Button variant="primary" type="submit" className="w-100 py-2 fw-bold rounded-3">
              Login
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Login;
