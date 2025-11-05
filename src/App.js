import React from "react";
import Profile from "./Profile.js";

class App extends React.Component {
  state = {
    name: "Islem Harrabi",
    profession: "Frontend Developer",
    age: 25,
  };

  changeName = () => {
    this.setState({
      name:
        this.state.name === "Islem Harrabi" ? "Myriam Harrabi" : "Islem Harrabi",
    });
  };

  render() {
    return (
      <div style={styles.page}>
        <div style={styles.card}>
          <h1 style={styles.title}>⚡ Debug Checkpoint</h1>
          <p style={styles.subtitle}>
            Inspect, Fix, and Style with{" "}
            <span style={{ color: "#7b5cff", fontWeight: "600" }}>
              React DevTools
            </span>
          </p>

          <Profile
            name={this.state.name}
            profession={this.state.profession}
            age={this.state.age}
          />

          <button
            style={styles.button}
            onClick={this.changeName}
            onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
            onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
          >
            Change Name
          </button>
        </div>

        <footer style={styles.footer}>
          <p>Made with 💜 Harrabi Islem — {new Date().getFullYear()}</p>
        </footer>
      </div>
    );
  }
}

const styles = {
  page: {
    fontFamily: "'Inter', sans-serif",
    background:
      "linear-gradient(135deg, #c3cfe2 0%, #f5f7fa 100%)",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    background: "rgba(255, 255, 255, 0.15)",
    backdropFilter: "blur(12px)",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    borderRadius: "20px",
    padding: "40px",
    textAlign: "center",
    boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
    transition: "0.3s ease",
    width: "350px",
  },
  title: {
    color: "#2c2c54",
    fontSize: "1.8rem",
    marginBottom: "10px",
  },
  subtitle: {
    color: "#555",
    fontSize: "0.95rem",
    marginBottom: "25px",
  },
  button: {
    background: "linear-gradient(90deg, #7b5cff, #5c89ff)",
    color: "white",
    border: "none",
    padding: "12px 35px",
    borderRadius: "30px",
    fontWeight: "600",
    fontSize: "15px",
    marginTop: "20px",
    cursor: "pointer",
    transition: "0.3s ease",
    boxShadow: "0 6px 12px rgba(123, 92, 255, 0.3)",
  },
  footer: {
    marginTop: "30px",
    color: "#777",
    fontSize: "13px",
  },
};

export default App;
