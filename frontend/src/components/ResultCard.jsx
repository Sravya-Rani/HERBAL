import React from "react";

const ResultCard = ({ data }) => {
  return (
    <div style={styles.card}>
      <h3>✅ Herb Identified</h3>
<<<<<<< HEAD
      <p><strong>Common Name:</strong> {data.name}</p>
      <p><strong>Scientific Name:</strong> {data.scientific_name}</p>
      <p><strong>Use:</strong> {data.use}</p>
=======
      <p><strong>Common Name:</strong> {data.common_name}</p>
      <p><strong>Scientific Name:</strong> {data.scientific_name}</p>
      <p><strong>Uses:</strong> {data.uses}</p>
>>>>>>> 4656961 (herbalproject)
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: "#e8f5e9",
    border: "1px solid #2db832ff",
    borderRadius: "10px",
    padding: "20px",
    width: "300px",
    margin: "20px auto",
    boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
    textAlign: "left",
  },
};

export default ResultCard;
<<<<<<< HEAD
=======

>>>>>>> 4656961 (herbalproject)
