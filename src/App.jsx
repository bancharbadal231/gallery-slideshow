import React, { useState, useEffect } from "react";
import "./App.css";

import img1 from "./images/img1.jpeg";
import img2 from "./images/img2.jpeg";
import img3 from "./images/img3.jpeg";
import img4 from "./images/img4.jpeg";
import img5 from "./images/img5.jpeg";
import img6 from "./images/img6.jpeg";
import img7 from "./images/img7.jpeg";
import img8 from "./images/img8.jpeg";
import img9 from "./images/img9.jpeg";
import img10 from "./images/img10.jpeg";

function App() {
  const images = [
    img1, img2, img3, img4, img5,
    img6, img7, img8, img9, img10
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) =>
        prev === images.length - 1 ? 0 : prev + 1
      );
    }, 3500);

    return () => clearInterval(interval);
  }, [index]);

  return (
    <div className="main">
      <div className="glass-card">
        
        <img src={images[index]} alt="slide" />

        <div className="overlay">
          <h2>My Aesthetic Gallery</h2>
          <p>{index + 1} / {images.length}</p>
        </div>

        <button className="left" onClick={() =>
          setIndex(index === 0 ? images.length - 1 : index - 1)
        }>‹</button>

        <button className="right" onClick={() =>
          setIndex(index === images.length - 1 ? 0 : index + 1)
        }>›</button>

      </div>
    </div>
  );
}

export default App;