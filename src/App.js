import React from "react";
import PlayersList from "./PlayersList";

function App() {
  return (
    <div>
      <h1
        style={{
          textAlign: "center",
          marginTop: "20px",
          color: "#198754",
        }}
      >
        FIFA Player Cards
      </h1>

      <PlayersList />
    </div>
  );
}

export default App;