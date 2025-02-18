import React from "react";
import { Card, Row, Col } from "react-bootstrap";
import { FaShoppingCart } from "react-icons/fa";
import img1 from "../images/img1.webp";
import img2 from "../images/img2.webp";
import img3 from "../images/img3.webp";
import img4 from "../images/img4.webp";
import img5 from "../images/img5.webp";
import img6 from "../images/img6.webp";
import img7 from "../images/img7.webp";
import img8 from "../images/img8.webp";
import img9 from "../images/img9.webp";
import img10 from "../images/img10.webp";
import img12 from "../images/img12.webp";
import img13 from "../images/img13.webp";

function Cards() {
  const products = [
    { id: 1, img: img1, title: "2 Piece - Printed Embroidered Suit - PS25-13" , price: "Rs. 5,290.00" },
    { id: 2, img: img2, title: "2 Piece - Printed Embroidered Suit - PS25-13" , price: "Rs. 5,290.00" },
    { id: 3, img: img3, title: "2 Piece - Printed Embroidered Suit - PS25-13" , price: "Rs. 5,290.00" },
    { id: 4, img: img4, title: "2 Piece - Printed Embroidered Suit - PS25-13" , price: "Rs. 5,290.00" },
    { id: 5, img: img5, title: "2 Piece - Printed Embroidered Suit - PS25-13" , price: "Rs. 5,290.00" },
    { id: 6, img: img6, title: "2 Piece - Printed Embroidered Suit - PS25-13" , price: "Rs. 5,290.00" },
    { id: 7, img: img7, title: "2 Piece - Printed Embroidered Suit - PS25-13" , price: "Rs. 5,290.00" },
    { id: 8, img: img8, title: "2 Piece - Printed Embroidered Suit - PS25-13" , price: "Rs. 5,290.00" },
    { id: 9, img: img9, title: "2 Piece - Printed Embroidered Suit - PS25-13" , price: "Rs. 5,290.00" },
    { id: 10, img: img10, title: "2 Piece - Printed Embroidered Suit - PS25-13" , price: "Rs. 5,290.00" },
    { id: 11, img: img13, title: "2 Piece - Printed Embroidered Suit - PS25-13" , price: "Rs. 5,290.00" },
    { id: 12, img: img12, title: "2 Piece - Printed Embroidered Suit - PS25-13" , price: "Rs. 5,290.00" },
  ];

  return (
    <div className="cards-wrapper">
      <div className="container-fluid">
        <Row>
          {products.map((product) => (
            <Col md={3} key={product.id}>
              <Card className="dress-card">
                <div className="dress-card-head">
                  <Card.Img variant="top" src={product.img} className="dress-card-img" />
                  <div className="overlay">
                    <a href="/product" className="add-to-cart">
                      <FaShoppingCart className="cart-icon" />
                    </a>
                  </div>
                </div>
                <Card.Body className="card-body-wrapper">
                  <Card.Title className="dress-title">{product.title}</Card.Title>
                  <p className="dress-card-price">{product.price}</p>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </div>
  );
}

export default Cards;