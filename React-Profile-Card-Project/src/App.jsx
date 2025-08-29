import React from "react";
import ProfileCard from "./components/ProfileCard";
import Header from "./components/Header";
import "./App.css";
import Tim from "./assets/Tim.jpg";
import LipBu from "./assets/LipBu.jpg";
import Sundar from "./assets/Sundar.jpg";

function App() {
  return (
    <div>
      <Header />
      <div className="container">
      <ProfileCard
        name="Tim Cook"
        image={Tim}
        description="An American business executive who is the current chief executive officer of Apple Inc."
      />

      <ProfileCard
        name="Lip-BU Tan"
        image={LipBu}
        description="An American business executive, who has been the chief executive officer of Intel since March 2025. "
      />

      <ProfileCard
        name="Sundar Pichai"
        image={Sundar}
        description="Better known as Sundar Pichai, is an Indian-American business executive. He is the chief executive officer of Alphabet Inc. and its subsidiary Google."
      />
    </div>
    </div>
  );
}

export default App;
