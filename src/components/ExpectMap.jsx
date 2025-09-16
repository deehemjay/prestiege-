import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import img1 from "../images/Assets/image1.png";
import img2 from "../images/Assets/image2.png";
import img3 from "../images/Assets/image3.png";
import img4 from "../images/Assets/image4.png";
import icon1 from "../images/Icons/Vector.png"
import icon2 from "../images/Icons/Vector (1).png"
import icon3 from "../images/Icons/Vector (2).png"
import icon4 from "../images/Icons/Group@2x.png"

const cardData = [
  {
    icon: icon1,
    title: "Saves Time and Energy",
    text: "Life is busy. Letting professionals handle the cleaning frees up your time for work, family, or relaxation.",
    image: img1,
  },
  {
    icon: icon2,
    title: "Healthier Living Environment",
    text: "Regular cleaning reduces dust, allergens, mold, and bacteria—leading to cleaner air and a healthier home for you and your family.",
    image: img2,
  },
  {
    icon: icon3,
    title: "Eco-Friendly",
    text: "Many cleaning services offer green cleaning solutions that are safe for children, pets, and the planet.",
    image: img3,
  },
  {
    icon: icon4,
    title: "Reduced Stress and Clutter",
    text: "A clean space is a peaceful space. Enjoy mental clarity, reduced anxiety, and an overall better mood in a tidy home.",
    image: img4,
  },
];

const ExpectMap = () => {
  return (
    <Container>
      <Row className="justify-content-center">
        {cardData.map((card, idx) => (
          <Col
            key={idx}
            md={6} // 2 cards per row on medium+ screens
            className="d-flex justify-content-center mb-4"
          >
            <Card
              className="position-relative shadow-sm"
              style={{
                width: "340px",
                height: "180px",
                borderRadius: "5px",
                border: "1px solid #ddd",
                opacity: 1,
                padding: "16px",
              }}
            >
              {/* Icon Top Left */}
              <div className="position-absolute top-0 ms-2 mt-3">
              <img
              src={card.icon}
              alt="icon"
              style={{
              width: "20px",
              height: "24px",
              objectFit: "contain",
              }}
                />
              </div>

              {/* Image Top Right */}
              <div className="position-absolute top-0 end-0 ">
                <img
                  src={card.image}
                  alt={card.title}
                  style={{
                    width: "100px",
                    height: "80px",
                    objectFit: "cover",
                  }}
                />
              </div>

              {/* Body Content */}
              <Card.Body className=" mt-4">
                <Card.Title
                  className="fw-bold"
                  style={{ fontSize: "16px", marginBottom: "8px" }}
                >
                  {card.title}
                </Card.Title>
                <Card.Text style={{ fontSize: "14px", lineHeight: "1.4" }}>
                  {card.text}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default ExpectMap;
