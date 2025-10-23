import React, { useState, useRef } from "react";
import Webcam from "react-webcam";
import ResultCard from "./ResultCard";
import "../index.css";

function UploadImage() {
  const [image, setImage] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const webcamRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setResult(null);
    setError(null);
  };

  const capturePhoto = () => {
    const imageSrc = webcamRef.current.getScreenshot();
    fetch(imageSrc)
      .then((res) => res.blob())
      .then((blob) => {
        const file = new File([blob], "photo.jpg", { type: "image/jpeg" });
        setImage(file);
        setIsCameraOpen(false);
      });
  };

  const uploadToBackend = async () => {
    if (!image) {
      setError("Please upload or capture an image first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", image);

    try {
      const response = await fetch("http://127.0.0.1:8000/user/predict", { // Use the correct backend URL & endpoint
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errData = await response.json();
        setError(errData.detail || "Identification failed");
        setResult(null);
        return;
      }

      const data = await response.json();
      setResult(data);
      setError(null);
    } catch (err) {
      setError("Error connecting to the server.");
      setResult(null);
    }
  };

  return (
    <div className="herbal-container">
      <div className="herbal-card">
        <h1 className="herbal-title">🌿 Herbal Identification System</h1>
        <p className="subtitle">Upload or capture an image to identify your herb</p>

        <div className="button-group">
          <label htmlFor="upload" className="btn upload-btn">Upload Image</label>
          <input
            id="upload"
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            style={{ display: "none" }}
          />
          <button className="btn camera-btn" onClick={() => setIsCameraOpen(!isCameraOpen)}>
            {isCameraOpen ? "Close Camera" : "Take Photo"}
          </button>
        </div>

        {isCameraOpen && (
          <div className="webcam-container">
            <Webcam ref={webcamRef} screenshotFormat="image/jpeg" className="webcam" />
            <button className="btn capture-btn" onClick={capturePhoto}>📸 Capture</button>
          </div>
        )}

        {image && (
          <div className="preview-section">
            <img src={URL.createObjectURL(image)} alt="preview" className="preview-img" />
            <button className="btn upload-main-btn" onClick={uploadToBackend}>🔍 Identify Herb</button>
          </div>
        )}

        {error && <p className="error-message">⚠️ {error}</p>}

        {result && <ResultCard data={result} />}
      </div>
    </div>
  );
}

export default UploadImage;
