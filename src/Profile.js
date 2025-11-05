import React from "react";

function Profile({ name, profession, age }) {
  return (
    <div style={styles.card}>
      <div style={styles.avatarWrapper}>
        <img
          src="/Photo.webp"
          alt="Profile"
          style={styles.avatar}
        />
      </div>
      <h2 style={styles.name}>{name}</h2>
      <p style={styles.profession}>{profession}</p>
      <div style={styles.infoBox}>
        <p style={styles.age}>🎂 Age: {age}</p>
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: "white",
    borderRadius: "25px",
    padding: "35px 25px",
    width: "320px",
    textAlign: "center",
    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    cursor: "pointer",
    marginBottom: "20px",
  },
  avatarWrapper: {
    width: "130px",
    height: "130px",
    borderRadius: "50%",
    overflow: "hidden",
    margin: "0 auto 20px",
    border: "4px solid #6C63FF",
    boxShadow: "0 6px 20px rgba(108, 99, 255, 0.3)",
  },
  avatar: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  name: {
    color: "#6C63FF",
    fontSize: "1.5rem",
    fontWeight: "bold",
    marginBottom: "10px",
  },
  profession: {
    color: "#444",
    fontStyle: "italic",
    fontSize: "1rem",
    marginBottom: "15px",
  },
  infoBox: {
    backgroundColor: "#f5f5ff",
    padding: "10px",
    borderRadius: "12px",
  },
  age: {
    color: "#333",
    margin: 0,
  },
};
<img
  src="https://i.pravatar.cc/150?img=47"
  alt="Profile"
  style={{ borderRadius: "50%", width: "100px", marginBottom: "10px" }}
/>


export default Profile;
