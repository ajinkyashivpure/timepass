import './App.css';
import { useState } from 'react';

function App() {

  const [message, setMessage] = useState("");

  const responses = [
    "Madhura really said 'let me be cute AND mysterious' 😏",
    "You’re hiding those pics like I won’t fall harder 😂",
    "Be honest Madhura… 100 photos, 2 final picks? 👀",
    "This is illegal levels of cuteness hiding 🚨",
    "I would’ve hyped you up… but madam chose attitude 🤨",
    "Madhura vs beach sunset… I’m betting on Madhura 😌",
    "You’re gatekeeping beauty now? That’s new 😤",
    "You looked too good and now you’re acting innocent 😂",
    "At this point I deserve those photos legally 😏",
    "Stop being cute and just send them already ❤️"
  ];

  const tryLuck = () => {
    const random = responses[Math.floor(Math.random() * responses.length)];
    setMessage(random);
  };

  const finalWarning = () => {
    setMessage("Okay Madhura… jokes apart 😌\nJust send me the photos.\nI wanna see how beautiful you looked… and remind you again ❤️");
  };

  return (
      <div style={styles.body}>
        <div style={styles.card}>
          <h1 style={styles.title}>Madhura 🌊👀</h1>

          <p>So you went to the beach...</p>
          <p>Clicked cute photos...</p>
          <p>And decided I don’t deserve them?? 🤨</p>

          <button style={styles.button} onClick={tryLuck}>
            Fine, Let Me Try 😌
          </button>

          <button style={styles.button} onClick={finalWarning}>
            Okay Fine, Last Chance 😤
          </button>

          <div style={styles.message}>
            {message}
          </div>

          <div style={styles.footer}>
            <p>PS: I already know you looked stunning… don’t act pricey now 😌❤️</p>
          </div>
        </div>
      </div>
  );
}

const styles = {
  body: {
    margin: 0,
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    background: "linear-gradient(to bottom, #87CEEB, #FFDAB9)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    padding: "20px"
  },
  card: {
    background: "white",
    borderRadius: "20px",
    padding: "25px 20px",
    maxWidth: "350px",
    width: "100%",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    textAlign: "center"
  },
  title: {
    fontSize: "1.8rem",
    marginBottom: "10px"
  },
  button: {
    width: "100%",
    padding: "14px",
    marginTop: "10px",
    border: "none",
    borderRadius: "12px",
    backgroundColor: "#ff6b81",
    color: "white",
    fontSize: "1rem",
    fontWeight: "600",
    cursor: "pointer"
  },
  message: {
    marginTop: "20px",
    fontSize: "1.1rem",
    fontWeight: "600",
    minHeight: "60px",
    whiteSpace: "pre-line"
  },
  footer: {
    marginTop: "20px",
    fontSize: "0.9rem",
    color: "#666"
  }
};

export default App;