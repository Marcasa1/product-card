import React from "react";
import { Card, Container, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";
import "./App.css";

const firstName = "Marcus";

function App() {
  return (
    <Container className="d-flex flex-column align-items-center my-5">
      <Card
        className="shadow-lg border-0 rounded-4"
        style={{ width: "22rem", overflow: "hidden" }}
      >
        <div style={{ height: "260px", overflow: "hidden" }}>
          <Image />
        </div>

        <Card.Body className="text-center p-4">
          <Name />
          <Price />
          <hr />
          <Description />
          <Button
            variant="dark"
            className="mt-3 rounded-pill px-4"
            onClick={() => alert("Thanks for shopping with us! 🛒")}
          >
            Add to Cart
          </Button>
        </Card.Body>
      </Card>

      <h4 className="mt-4 fw-semibold">
        {firstName ? `Hello, ${firstName}! 👋` : "Hello, there! 👋"}
      </h4>

      {firstName && (
        <div
          className="mt-3 rounded-circle overflow-hidden shadow"
          style={{ width: "120px", height: "120px" }}
        >
          <Image />
        </div>
      )}
    </Container>
  );
}

export default App;
