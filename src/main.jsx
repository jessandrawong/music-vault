import React from "react";
import ReactDOM from "react-dom/client";

// This imports the main application from App.jsx
import App from "./App.jsx";

// Load CSS styling
import "./index.css";

// Find the root element in index.html
const rootElement = document.getElementById("root");

// Create a React root. JavaScript finds the HTML element with the ID root
const root = ReactDOM.createRoot(rootElement);

// Display the App component. React prepares this HTML element so it can control and update it.
root.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);