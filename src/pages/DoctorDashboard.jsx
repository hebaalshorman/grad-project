import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const DoctorDashboard = () => {
  return (
    <Container className="mt-5">
      <h2 className="mb-4 fw-bold">Doctor Dashboard</h2>
      <Row className="g-4">
        <Col md={4}>
          <Card className="h-100 shadow-sm border-0 hover-card text-center text-decoration-none" as={Link} to="/review-requests">
            <Card.Body className="d-flex flex-column justify-content-center align-items-center p-5">
              <h4 className="fw-bold mb-0 text-primary">Review Pending Requests</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="h-100 shadow-sm border-0 text-center">
            <Card.Body className="d-flex flex-column justify-content-center align-items-center p-5">
              <h4 className="fw-bold mb-0 text-success">Approved Requests</h4>
              <p className="display-4 fw-bold mt-3 mb-0">12</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="h-100 shadow-sm border-0 text-center">
            <Card.Body className="d-flex flex-column justify-content-center align-items-center p-5">
              <h4 className="fw-bold mb-0 text-danger">Rejected Requests</h4>
              <p className="display-4 fw-bold mt-3 mb-0">3</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default DoctorDashboard;
