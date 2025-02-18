import React from 'react'
import { Container, Row, Col, Form, Button } from "react-bootstrap";

function OrderTracking() {
  return (
    <div className="tracking-page">
    <Container className="tracking-container">
      <Row>
        <Col md={12}>
          <h2 className="section-title">Track Your Order</h2>
          <Form>
            {/* Order ID */}
            <Form.Group controlId="orderId" className="mb-3">
              <Form.Label>Order ID</Form.Label>
              <Form.Control type="text" placeholder="Enter Order ID" />
            </Form.Group>

            {/* Phone Number / Email */}
            <Form.Group controlId="phoneEmail" className="mb-3">
              <Form.Label>Phone Number / Email</Form.Label>
              <Form.Control type="text" placeholder="Enter Phone Number or Email" />
            </Form.Group>

            {/* Submit Button */}
            <Button variant="primary" type="submit" className="track-btn">
              Track Order
            </Button>
          </Form>

          {/* Powered By */}
          <div className="powered-by">Powered by Your Company</div>
        </Col>
      </Row>
    </Container>
  </div>
  )
}

export default OrderTracking