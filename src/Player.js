import React from "react";
import Card from "react-bootstrap/Card";

const Player = ({
  name,
  team,
  nationality,
  jerseyNumber,
  age,
  image,
}) => {
  return (
    <Card
      style={{
        width: "18rem",
        margin: "15px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
        borderRadius: "15px",
      }}
    >
      <Card.Img
        variant="top"
        src={image}
        style={{
          height: "300px",
          objectFit: "cover",
        }}
      />

      <Card.Body>
        <Card.Title>{name}</Card.Title>

        <Card.Text>
          <strong>Team:</strong> {team}
        </Card.Text>

        <Card.Text>
          <strong>Nationality:</strong> {nationality}
        </Card.Text>

        <Card.Text>
          <strong>Jersey Number:</strong> {jerseyNumber}
        </Card.Text>

        <Card.Text>
          <strong>Age:</strong> {age}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

// Default Props
Player.defaultProps = {
  name: "Unknown Player",
  team: "Unknown Team",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: 0,
  image:
    "https://via.placeholder.com/300x300.png?text=Player+Image",
};

export default Player;