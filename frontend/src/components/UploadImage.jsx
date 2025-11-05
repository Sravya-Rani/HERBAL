import React, { useState, useRef } from "react";
import Webcam from "react-webcam";
<<<<<<< HEAD
import ResultCard from "./ResultCard";
=======
import ResultCard from "./ResultCard"; // Import your ResultCard
>>>>>>> 4656961 (herbalproject)
import "../index.css";

function UploadImage() {
  const [image, setImage] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
<<<<<<< HEAD
=======
  const [loading, setLoading] = useState(false); // added loading state
>>>>>>> 4656961 (herbalproject)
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
<<<<<<< HEAD
=======
        setResult(null);
        setError(null);
>>>>>>> 4656961 (herbalproject)
        setIsCameraOpen(false);
      });
  };

  const uploadToBackend = async () => {
    if (!image) {
      setError("Please upload or capture an image first.");
      return;
    }

<<<<<<< HEAD
=======
    setLoading(true);
    setError(null);

>>>>>>> 4656961 (herbalproject)
    const formData = new FormData();
    formData.append("file", image);

    try {
<<<<<<< HEAD
      const response = await fetch("http://127.0.0.1:8000/user/predict", { // Use the correct backend URL & endpoint
=======
      const response = await fetch("http://127.0.0.1:8000/predict", {
>>>>>>> 4656961 (herbalproject)
        method: "POST",
        body: formData,
      });

<<<<<<< HEAD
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
=======
      const data = await response.json();

      if (data.error) {
        setError(data.error);
        setResult(null);
      } else {
        setResult(data);
        setError(null);
      }
    } catch (err) {
      setError("Error connecting to the server.");
      setResult(null);
    } finally {
      setLoading(false);
>>>>>>> 4656961 (herbalproject)
    }
  };

  return (
    <div className="herbal-container">
      <div className="herbal-card">
        <h1 className="herbal-title">🌿 Herbal Identification System</h1>
        <p className="subtitle">Upload or capture an image to identify your herb</p>

        <div className="button-group">
<<<<<<< HEAD
          <label htmlFor="upload" className="btn upload-btn">Upload Image</label>
=======
          <label htmlFor="upload" className="btn upload-btn">
            Upload Image
          </label>
>>>>>>> 4656961 (herbalproject)
          <input
            id="upload"
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            style={{ display: "none" }}
          />
<<<<<<< HEAD
          <button className="btn camera-btn" onClick={() => setIsCameraOpen(!isCameraOpen)}>
=======

          <button
            className="btn camera-btn"
            onClick={() => setIsCameraOpen(!isCameraOpen)}
          >
>>>>>>> 4656961 (herbalproject)
            {isCameraOpen ? "Close Camera" : "Take Photo"}
          </button>
        </div>

        {isCameraOpen && (
          <div className="webcam-container">
            <Webcam ref={webcamRef} screenshotFormat="image/jpeg" className="webcam" />
<<<<<<< HEAD
            <button className="btn capture-btn" onClick={capturePhoto}>📸 Capture</button>
=======
            <button className="btn capture-btn" onClick={capturePhoto}>
              📸 Capture
            </button>
>>>>>>> 4656961 (herbalproject)
          </div>
        )}

        {image && (
          <div className="preview-section">
<<<<<<< HEAD
            <img src={URL.createObjectURL(image)} alt="preview" className="preview-img" />
            <button className="btn upload-main-btn" onClick={uploadToBackend}>🔍 Identify Herb</button>
=======
            <img
              src={URL.createObjectURL(image)}
              alt="preview"
              className="preview-img"
            />
            <div className="center-btn">
              <button className="btn upload-main-btn" onClick={uploadToBackend} disabled={loading}>
                {loading ? "Identifying..." : "🔍 Identify Herb"}
              </button>
            </div>
>>>>>>> 4656961 (herbalproject)
          </div>
        )}

        {error && <p className="error-message">⚠️ {error}</p>}

        {result && <ResultCard data={result} />}
      </div>
    </div>
  );
}

export default UploadImage;
