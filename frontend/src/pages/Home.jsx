// src/pages/Home.jsx
import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import "./EventSlider.css";

const images = [
  "https://res.cloudinary.com/https-highape-com/image/upload/v1538570255/hbiwuremlnmzemrzmdpc.jpg",
  "https://plus.unsplash.com/premium_photo-1683121073242-7bde1375c742?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmlydGhkYXklMjBwYXJ0eXxlbnwwfHwwfHx8MA%3D%3D",
  "https://images.pexels.com/photos/196652/pexels-photo-196652.jpeg",
  "https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg",
  "https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg"
];

function Home() {
  const { user } = useContext(AuthContext);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % images.length);
    }, 3000); // slide every 3 sec

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div>
        <h1 style={{ textAlign: "center", marginTop: 20 }}>
          Welcome {user?.name || user?.email}
        </h1>      
      </div>
      <div className="slider-container">
        <div
          className="slider-wrapper"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {images.map((img, index) => (
            <div className="slide" key={index}>
              <img src={img} alt={`Event ${index + 1}`} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Home;
