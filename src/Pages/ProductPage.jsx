import { useState } from "react";
import { Container, Row, Col, Button, Card, Image } from "react-bootstrap";
import { FaMinus, FaPlus } from "react-icons/fa";
import MainHeader from "../Components/MainHeader";
import img1 from "../images/img1.webp";
import img2 from "../images/img2.webp";
import img3 from "../images/img3.webp";
import img4 from "../images/img4.webp";
import img5 from "../images/img5.webp";
import img6 from "../images/img6.webp";
import Cards from "../Components/Cards";
import Footer from "../Components/Footer";

const product = {
  name: "2 Piece - Embroidered Suit - KFS25-12",
  price: 11990,
  sku: "001366880407",
  sizes: ["XS", "S", "M", "L"],
  images: [img1, img2, img3, img4, img5, img6],
  details: {
    description: "Keep your look ever classy with this embroidered two-piece suit from the latest luxury pret summer collection.",
    shirt: {
      neckline: "Round Band Neckline With Slit",
      embroidery: "Embroidered Front & Sleeves Edges, Short Embroidered Paneled Shirt",
      fabric: "Handmade Loom",
      color: "Off White",
    },
    culottes: {
      embroidery: "Embroidered Hem",
      fabric: "Handmade Loom",
      color: "Off White",
    },
    note: "Product color may vary slightly due to photographic lighting sources or monitor settings. All measurements are in inches with slight tolerance."
  },
};

const ProductPage = () => {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(product.images[0]);

  return (
    <div className="product-page">
      <MainHeader />
      <Container fluid className="mt-5">
        <Row>
          <Col md={6} className="image-section">
            <Image src={selectedImage} alt="Product" className="img-fluid main-image" />
            <div className="thumbnail-images">
              {product.images.map((img, idx) => (
                <Image
                  key={idx}
                  src={img}
                  alt="Thumbnail"
                  className={`thumbnail ${selectedImage === img ? 'active' : ''}`}
                  onClick={() => setSelectedImage(img)}
                />
              ))}
            </div>
          </Col>

          <Col md={6} className="details-section">
            <h2 className="product-title">{product.name}</h2>
            <p className="price">Rs. {product.price}.00</p>
            <p className="sku">SKU: {product.sku}</p>

            <div className="size-options">
              {product.sizes.map((size, index) => (
                <Button key={index} className="size-btn">{size}</Button>
              ))}
            </div>

            <div className="quantity-cart-wrapper">
              <div className="quantity-selector">
                <Button onClick={() => setQuantity(quantity > 1 ? quantity - 1 : 1)}><FaMinus /></Button>
                <span className="quantity">{quantity}</span>
                <Button onClick={() => setQuantity(quantity + 1)}><FaPlus /></Button>
              </div>
              <Button className="add-to-cart">ADD TO CART</Button>
            </div>

            <div className="product-tabs">
              <Button className="tab">Reviews</Button>
              <Button className="tab">Description</Button>
            </div>

            <div className="product-details">
              <h5>Product Details</h5>
              <p>{product.details.description}</p>
              <h6>Shirt</h6>
              <p><strong>Neckline:</strong> {product.details.shirt.neckline}</p>
              <p><strong>Embroidery:</strong> {product.details.shirt.embroidery}</p>
              <p><strong>Fabric:</strong> {product.details.shirt.fabric}</p>
              <p><strong>Color:</strong> {product.details.shirt.color}</p>
              <h6>Culottes</h6>
              <p><strong>Embroidery:</strong> {product.details.culottes.embroidery}</p>
              <p><strong>Fabric:</strong> {product.details.culottes.fabric}</p>
              <p><strong>Color:</strong> {product.details.culottes.color}</p>
              <h5>Note</h5>
              <p className="note">{product.details.note}</p>
            </div>
          </Col>
        </Row>
      </Container>
       <div className="contaent-wrarrper">
        <h2>You May Also Like</h2>
       </div>
      <Cards/>
      <Footer/>
    </div>
  );
};

export default ProductPage;
