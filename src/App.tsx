import React from "react";
import "./Assets/css/index.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Auth from "./Views/Pages/Auth";
import Test from "./Views/Pages/Test";

export function App() {
  return (
    <React.StrictMode>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Auth/>} />
          <Route path="/test" element={<Test/>} />
        </Routes>
      </BrowserRouter>
    </React.StrictMode>
  );
}

export default App;
