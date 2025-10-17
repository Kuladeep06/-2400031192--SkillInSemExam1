import React, { useState } from "react";
import "./ClickEvent.css";

function ClickEvent() {
  const [message, setMessage] = useState("Click the button below!");

  const handleClick = () => {
    alert("Button Clicked!");
    setMessage("You clicked the button! 🎉");
  };

  return (
    <div className="click-container">
      <h2 className="message">{message}</h2>
      <button className="click-btn" onClick={handleClick}>
        Click Me
      </button>
    </div>
  );
}

export default ClickEvent;
