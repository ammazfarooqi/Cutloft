import React from 'react'
import MainHeader from '../Components/MainHeader'
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import Footer from '../Components/Footer';
import { FaRegClock } from "react-icons/fa6";


function Contact() {
  return (
    <div className='contact-wrapper'>
        <MainHeader/>
      {/* Google Maps Banner */}
      <div className="map-banner">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.190071612295!2d74.32715247519852!3d31.52037087432066!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391903ddb7e56d4b%3A0x3f5e8c2c0bcd57e!2sFerozepur%20Road%2C%20Lahore%2C%20Pakistan!5e0!3m2!1sen!2s!4v1708179512345"
          width="100%"
          height="400"
          allowFullScreen
          loading="lazy"
          className="map-iframe"
        ></iframe>
      </div>

      <Container className="py-5">
        <Row>
          {/* Left Column: Drop Us A Line */}
          <Col md={6}>
            <h2 className="section-title">Drop Us A Line</h2>
            <Form>
              <Form.Group controlId="name" className="mb-3">
                <Form.Label>Your Name (required)</Form.Label>
                <Form.Control type="text" placeholder="" />
              </Form.Group>
              <Form.Group controlId="email" className="mb-3">
                <Form.Label>Your Email (required)</Form.Label>
                <Form.Control type="email" placeholder="" />
              </Form.Group>
              <Form.Group controlId="phone" className="mb-3">
                <Form.Label>Your Phone Number</Form.Label>
                <Form.Control type="text" placeholder="" />
              </Form.Group>
              <Form.Group controlId="message" className="mb-3">
                <Form.Label>Your Message</Form.Label>
                <Form.Control as="textarea" rows={4} placeholder="" />
              </Form.Group>
              <Button variant="primary" type="submit" className="submit-btn">
                Send Message
              </Button>
            </Form>
          </Col>

          {/* Right Column: Contact Information */}
          <Col md={6}>
            <h2 className="section-title">Contact Information</h2>
            <p className='section-p'>
            We love to hear from you on our customer service, merchandise, website or any topics you want to share with us. Your comments and suggestions will be appreciated. Please complete the form below.
            </p>
            <div className="contact-info">
              <div className="contact-item mb-2">
                <FaMapMarkerAlt className="contact-icon" />
                <p>21 Km Ferozpur Road, Lahore, Pakistan</p>
              </div>
              <div className="contact-item mb-2">
                <FaPhoneAlt className="contact-icon" />
                <p>+92 42 111 647 428</p>
              </div>
              <div className="contact-item mb-2">
                <FaEnvelope className="contact-icon" />
                <p>nishatonline@nishatmills.com</p>
              </div>
              <div className="contact-item">
              <FaRegClock  className="contact-icon" />
                <p>Everyday 9:00 AM to 10:00 PM</p>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    
    <Footer/>
    </div>
  )
}

export default Contact