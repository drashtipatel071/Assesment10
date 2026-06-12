<<<<<<< HEAD
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
=======
import React from "react";
import ReactDOM from "react-dom/client"; // ✅ React 18 uses this
import App from "./App";

// Make sure your public/index.html has <div id="root"></div>
const root = ReactDOM.createRoot(document.getElementById("root"));
>>>>>>> 299fb121ab8fbac17b3fcf6abba82709f787b8e0
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
<<<<<<< HEAD
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
=======
);
>>>>>>> 299fb121ab8fbac17b3fcf6abba82709f787b8e0
