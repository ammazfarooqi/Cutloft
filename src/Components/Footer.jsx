import React from "react";
import { Container, Row, Col, Button, Form } from "react-bootstrap";
import { FaFacebookF, FaTwitter, FaGoogle, FaInstagram, FaHome, FaEnvelope, FaPhone, FaPrint } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="footer-wrapper">
    <Container fluid className="footer text-dark py-4">
      <Container className="p-4 pb-0">
        <Row>
        <Col md={4} lg={3} xl={3} className="mx-auto mt-3">
            <h6 className="text-uppercase mb-4 font-weight-bold">Contact</h6>
            <p><FaHome className="me-2 mb-2" /> 21 Km Ferozpur Road Lahore Pakistan.</p>
            <p><FaEnvelope className="me-2 mb-2" /> nishatonline@nishatmills.com</p>
            <p><FaPhone className="me-2 mb-2" /> +92 42 111 647 428</p>
          </Col>

          <Col md={2} lg={2} xl={2} className="mx-auto mt-3">
            <h6 className="text-uppercase mb-4 font-weight-bold">Information</h6>
            <p><a href="#" className="text-dark">Blogs</a></p>
            <p><a href="#" className="text-dark">About Us</a></p>
            <p><a href="#" className="text-dark">Catalogues</a></p>
            <p><a href="#" className="text-dark">Privacy Policy</a></p>
            <p><a href="#" className="text-dark">Terms & Conditions</a></p>
          </Col>

          <Col md={3} lg={2} xl={2} className="mx-auto mt-3">
            <h6 className="text-uppercase mb-4 font-weight-bold">Customer Services</h6>
            <p><a href="#" className="text-dark">FAQs</a></p>
            <p><a href="#" className="text-dark">Order Tracking</a></p>
            <p><a href="#" className="text-dark">Store Locator</a></p>
            <p><a href="#" className="text-dark">Contact Us</a></p>
            <p><a href="#" className="text-dark">Return & Exchange Policy</a></p>

          </Col>

          <Col md={3} lg={3} xl={3} className="mx-auto mt-3">
            <h6 className="text-uppercase mb-4 font-weight-bold">Newsletter Signup</h6>
            <p className="mb-3">Subscribe to our newsletter and get latest updates.</p>
            <Form className="newsletter-form d-flex">
              <Form.Control type="email" placeholder="your email Address" className="me-2" />
              {/* <Button variant="light" className="subcribe">Subscribe</Button> */}
            </Form>
          </Col>
         
        </Row>

        <hr className="my-3" />

        <Row className="align-items-center">
          <Col md={7} lg={8} className="text-center text-md-start">
            <p className="p-3">© 2025 Copyright: <a href="https://mdbootstrap.com/" className="text-dark">All rights reserved</a></p>
          </Col>
          <Col md={5} lg={4} className="text-center text-md-end">
            <Button variant="outline-light" className="m-1"><FaFacebookF /></Button>
            <Button variant="outline-light" className="m-1"><FaTwitter /></Button>
            <Button variant="outline-light" className="m-1"><FaGoogle /></Button>
            <Button variant="outline-light" className="m-1"><FaInstagram /></Button>
          </Col>
        </Row>
      </Container>
    </Container>
    </div>
  );
};

export default Footer;
