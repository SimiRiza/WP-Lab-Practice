import { useState } from "react";
import './App.css';

function App() {
  return (
    <div style={styles.body}>
      
      <h1 style={styles.heading}>Node.js & npm Installation</h1>

      <table style={styles.table}>
        <tbody>
          <tr>
            <td>Check Node:</td>
            <td>node -v</td>
          </tr>
          <tr>
            <td>Check npm:</td>
            <td>npm -v</td>
          </tr>
          <tr>
            <td>Install:</td>
            <td>Download from official website</td>
          </tr>
        </tbody>
      </table>

      <br />

      <a href="https://nodejs.org" target="_blank" rel="noreferrer">
        Download Node.js
      </a>

      <br /><br />

      <div style={styles.box1}>Box 1</div>
      <div style={styles.box2}>Box 2 (on top)</div>

    </div>
  );
}

const styles = {
  body: {
    minHeight: "100vh",
    padding: "20px",
    backgroundImage: "url('https://picsum.photos/1000/800')",
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
    cursor: "crosshair"
  },

  heading: {
    textAlign: "center",
    color: "black",
  },

  table: {
    border: "2px solid black",
    backgroundColor: "white",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  box1: {
    position: "relative",
    zIndex: 1,
    backgroundColor: "pink",
    padding: "10px",
  },

  box2: {
    position: "relative",
    zIndex: 2,
    backgroundColor: "orange",
    padding: "10px",
    top: "-20px"
  }
};

export default App;