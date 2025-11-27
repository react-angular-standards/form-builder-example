import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import FormList from "./pages/FormList";
import FormEngineBuilderPage from "./pages/FormEngineBuilderPage";
import FormEngineRenderer from "./components/FormEngineRenderer";
import FormSubmissions from "./pages/FormSubmissions";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<FormList />} />
          <Route path="/builder" element={<FormEngineBuilderPage />} />
          <Route path="/builder/:id" element={<FormEngineBuilderPage />} />
          <Route path="/form/:id" element={<FormEngineRenderer />} />
          <Route path="/submissions/:id" element={<FormSubmissions />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
